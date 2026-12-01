import assert from 'node:assert/strict';
import test from 'node:test';
import { buildGapRows, buildPaceRows } from '../lib/core/area-plan.js';

const areaData = { title: 'Обращения', unit: 'шт.', year: 2027, currentMonth: 2 };

test('pace uses the calendar fraction of the annual plan and keeps zero actuals', () => {
  const rows = buildPaceRows({
    ...areaData,
    annualPlan: 120,
    periods: [{ month: 3, actual: 50 }, { month: 2, actual: 25 }, { month: 1, actual: 0 }],
  });

  assert.deepEqual(rows.slice(0, 3), [
    { month: 1, label: 'янв', fullLabel: 'Январь', actual: 0, cumulative: 0, gap: -10 },
    { month: 2, label: 'фев', fullLabel: 'Февраль', actual: 25, cumulative: 25, gap: 5 },
    { month: 3, label: 'мар', fullLabel: 'Март', actual: null, cumulative: null, gap: null },
  ]);
});

test('pace uses the elapsed fraction even when the current month is later in the year', () => {
  const rows = buildPaceRows({
    ...areaData,
    currentMonth: 9,
    annualPlan: 240,
    periods: Array.from({ length: 9 }, (_, index) => ({ month: index + 1, actual: 19 })),
  });

  assert.equal(rows[8].cumulative, 171);
  assert.equal(rows[8].gap, -9);
  assert.equal(rows[9].gap, null);
});

test('missing past actuals leave later pace totals unknown while preserving individual actuals', () => {
  for (const missing of [[], [{ month: 2, actual: null }], [{ month: 2, actual: Number.NaN }]]) {
    const rows = buildPaceRows({
      ...areaData,
      currentMonth: 4,
      annualPlan: 120,
      periods: [{ month: 1, actual: 10 }, ...missing, { month: 3, actual: 30 }, { month: 4, actual: 0 }],
    });

    assert.deepEqual(rows.slice(0, 4).map(({ actual, cumulative, gap }) => [actual, cumulative, gap]), [
      [10, 10, 0], [null, null, null], [30, null, null], [0, null, null],
    ]);
  }
});

test('zero annual plan is valid and a nonfinite annual plan leaves gap unknown', () => {
  const input = { ...areaData, periods: [{ month: 1, actual: 3 }] };
  assert.equal(buildPaceRows({ ...input, annualPlan: 0 })[0].gap, 3);

  const [january] = buildPaceRows({ ...input, annualPlan: Infinity });
  assert.equal(january.cumulative, 3);
  assert.equal(january.gap, null);
});

test('gap compares each month independently and keeps the future plan', () => {
  const rows = buildGapRows({
    ...areaData,
    currentMonth: 7,
    periods: [
      { month: 8, actual: 90, plan: 80 },
      { month: 6, actual: NaN, plan: 33 },
      { month: 3, actual: 84, plan: 75 },
      { month: 1, actual: 0, plan: 35 },
      { month: 7, actual: 60, plan: Infinity },
      { month: 5, actual: 0, plan: 0 },
      { month: 4, actual: 12, plan: 0 },
    ],
  });

  assert.deepEqual(rows.slice(0, 8).map(({ actual, plan, delta, percent }) => [
    actual, plan, delta, percent === null ? null : Math.round(percent),
  ]), [
    [0, 35, -35, 0],
    [null, null, null, null],
    [84, 75, 9, 112],
    [12, 0, 12, null],
    [0, 0, 0, null],
    [null, 33, null, null],
    [60, null, null, null],
    [null, 80, null, null],
  ]);
});

test('empty data still returns twelve months with unknown measurements', () => {
  const pace = buildPaceRows({ ...areaData, periods: [], annualPlan: 240 });
  const gap = buildGapRows({ ...areaData, periods: [] });
  const months = Array.from({ length: 12 }, (_, index) => index + 1);

  assert.deepEqual(pace.map(({ month }) => month), months);
  assert.deepEqual(gap.map(({ month }) => month), months);
  assert.ok(pace.every(({ actual, cumulative, gap }) => actual === null && cumulative === null && gap === null));
  assert.ok(gap.every(({ actual, plan, delta, percent }) => actual === null && plan === null && delta === null && percent === null));
});
