import assert from 'node:assert/strict';
import test from 'node:test';
import { buildBaselineChangeRows, compareToJanuary } from '../lib/core/baseline-change.js';

test('calendar rows retain missing months and default to the last reported calendar month', () => {
  const months = [{ month: 5, value: null }, { month: 3, value: 14 }, { month: 1, value: 0 }];

  assert.deepEqual(buildBaselineChangeRows(months), [
    { month: 1, value: 0 }, { month: 2, value: null }, { month: 3, value: 14 },
    { month: 4, value: null }, { month: 5, value: null },
  ]);
  assert.deepEqual(buildBaselineChangeRows(months, 2), [{ month: 1, value: 0 }, { month: 2, value: null }]);
});

test('an absent January leaves the comparison unknown even when later data exists', () => {
  const rows = buildBaselineChangeRows([{ month: 3, value: 12 }, { month: 2, value: -8 }]);

  assert.deepEqual(rows.map(({ value }) => value), [null, -8, 12]);
  assert.deepEqual(compareToJanuary(rows[2].value, rows[0].value), { delta: null, percent: null });
});

test('zero January permits an absolute change and negative January preserves the direction of change', () => {
  assert.deepEqual(compareToJanuary(5, 0), { delta: 5, percent: null });
  assert.deepEqual(compareToJanuary(-6, -8), { delta: 2, percent: 25 });
  assert.deepEqual(compareToJanuary(-10, -8), { delta: -2, percent: -25 });
  assert.deepEqual(compareToJanuary(0, -8), { delta: 8, percent: 100 });
  assert.deepEqual(compareToJanuary(null, 0), { delta: null, percent: null });
});

test('an explicit current month can extend the axis beyond the final known value', () => {
  assert.deepEqual(buildBaselineChangeRows([]), []);
  assert.deepEqual(buildBaselineChangeRows([{ month: 1, value: 5 }, { month: 2, value: NaN }], 3), [
    { month: 1, value: 5 }, { month: 2, value: null }, { month: 3, value: null },
  ]);
});
