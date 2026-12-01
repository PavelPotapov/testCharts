import assert from 'node:assert/strict';
import test from 'node:test';
import { buildForecastRows } from '../lib/forecast-model.js';

const sample = { title: 'Продажи', year: 2027, unit: 'млн ₽', currentMonth: 11 };

test('trend preserves the original December forecasts with a November or August cutoff', () => {
  const actual = [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84];
  const plan = [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80];
  const periods = plan.map((value, index) => ({ month: index + 1, actual: actual[index], plan: value }));

  for (const [currentMonth, december] of [[11, 87], [8, 70]]) {
    const rows = buildForecastRows({ ...sample, periods, currentMonth });
    assert.deepEqual(rows[11], { month: 12, fact: null, plan: 80, fc: december });
    assert.deepEqual(rows[currentMonth - 1], {
      month: currentMonth,
      fact: actual[currentMonth - 1],
      plan: plan[currentMonth - 1],
      fc: actual[currentMonth - 1],
    });
    assert.ok(rows.slice(currentMonth).every(({ fact }) => fact === null));
  }
});

test('trend uses the actual calendar positions of finite observations in the last six months', () => {
  const rows = buildForecastRows({
    ...sample,
    forecastMode: 'trend',
    currentMonth: 8,
    periods: [
      { month: 8, actual: 30 },
      { month: 2, actual: 900 },
      { month: 9, actual: 300, forecast: 999 },
      { month: 5, actual: 15 },
      { month: 6, actual: null },
      { month: 7, actual: Infinity },
    ],
  });

  assert.deepEqual(rows.map(({ month }) => month), Array.from({ length: 12 }, (_, index) => index + 1));
  assert.deepEqual(rows.slice(4, 9), [
    { month: 5, fact: 15, plan: null, fc: null },
    { month: 6, fact: null, plan: null, fc: null },
    { month: 7, fact: null, plan: null, fc: null },
    { month: 8, fact: 30, plan: null, fc: 30 },
    { month: 9, fact: null, plan: null, fc: 35 },
  ]);
  assert.equal(rows[11].fc, 50);
});

test('trend requires a current actual and another actual inside the window', () => {
  const missingCurrent = buildForecastRows({
    ...sample,
    periods: [{ month: 9, actual: 10 }, { month: 10, actual: 13 }, { month: 12, forecast: 18 }],
  });
  assert.equal(missingCurrent[10].fc, null);
  assert.equal(missingCurrent[11].fc, null);

  const oneObservation = buildForecastRows({
    ...sample,
    periods: [{ month: 5, actual: 10 }, { month: 11, actual: 0 }],
  });
  assert.equal(oneObservation[10].fc, 0);
  assert.equal(oneObservation[11].fc, null);
});

test('provided forecasts preserve zero and leave gaps without filling missing plans', () => {
  const rows = buildForecastRows({
    ...sample,
    forecastMode: 'provided',
    currentMonth: 7,
    periods: [
      { month: 6, actual: 12, forecast: 900 },
      { month: 7, actual: 0, forecast: 900, plan: 0 },
      { month: 8, actual: 24, forecast: 0 },
      { month: 9, plan: 10, forecast: Number.NaN },
      { month: 11, plan: Infinity, forecast: null },
      { month: 12, forecast: 23.75 },
    ],
  });

  assert.deepEqual(rows.slice(5), [
    { month: 6, fact: 12, plan: null, fc: null },
    { month: 7, fact: 0, plan: 0, fc: 0 },
    { month: 8, fact: null, plan: null, fc: 0 },
    { month: 9, fact: null, plan: 10, fc: null },
    { month: 10, fact: null, plan: null, fc: null },
    { month: 11, fact: null, plan: null, fc: null },
    { month: 12, fact: null, plan: null, fc: 23.75 },
  ]);
});

test('provided forecasts work without a current actual', () => {
  const rows = buildForecastRows({
    ...sample,
    forecastMode: 'provided',
    periods: [{ month: 11, actual: null, forecast: 9 }, { month: 12, forecast: 11 }],
  });

  assert.deepEqual(rows[10], { month: 11, fact: null, plan: null, fc: null });
  assert.equal(rows[11].fc, 11);
});

test('trend preserves fractional units', () => {
  const rows = buildForecastRows({
    ...sample, currentMonth: 2, periods: [{ month: 1, actual: 0.1 }, { month: 2, actual: 0.2 }],
  });
  assert.ok(Math.abs(rows[2].fc - 0.3) < 1e-12);
});

test('trend leaves overflowed projections unknown', () => {
  const rows = buildForecastRows({
    ...sample,
    periods: [{ month: 10, actual: 0 }, { month: 11, actual: Number.MAX_VALUE }],
  });
  assert.equal(rows[11].fc, null);
});

test('December has no future periods and empty input still produces a full year', () => {
  const december = buildForecastRows({
    ...sample,
    currentMonth: 12,
    periods: [{ month: 11, actual: 20 }, { month: 12, actual: 0 }, { month: 13, forecast: 100 }],
  });
  assert.equal(december.length, 12);
  assert.deepEqual(december[11], { month: 12, fact: 0, plan: null, fc: 0 });

  const empty = buildForecastRows({ ...sample, periods: [] });
  assert.equal(empty.length, 12);
  assert.ok(empty.every(({ fact, plan, fc }) => fact === null && plan === null && fc === null));
});
