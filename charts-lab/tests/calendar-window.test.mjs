import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCalendarWindow, calendarDelta } from '../lib/core/calendar-window.js';

test('calendar rows retain holes and mask reports after the explicit current month', () => {
  const { rows, currentIndex } = buildCalendarWindow([
    { month: 8, value: 100 }, { month: 3, value: -2 }, { month: 1, value: 0 },
  ], 3);

  assert.equal(currentIndex, 2);
  assert.deepEqual(rows.map(({ month }) => month), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.deepEqual(rows.map(({ value }) => value), [0, null, -2, null, null, null, null, null, null, null, null, null]);
  assert.equal(calendarDelta(rows[2].value, rows[1].value), null);
  assert.equal(calendarDelta(rows[2].value, rows[0].value), -2);
});

test('the last reported month remains current even when its value is missing', () => {
  const { rows, currentIndex } = buildCalendarWindow([
    { month: 7, value: null }, { month: 4, value: 3 }, { month: 13, value: 10 },
  ]);

  assert.equal(currentIndex, 6);
  assert.equal(rows[currentIndex].value, null);
  assert.deepEqual(rows.filter(({ value }) => value !== null), [{ month: 4, value: 3 }]);
});

test('an empty report keeps the full calendar and honors an explicit deadline', () => {
  const empty = buildCalendarWindow([]);
  assert.equal(empty.currentIndex, -1);
  assert.equal(empty.rows.length, 12);
  assert.ok(empty.rows.every(({ value }) => value === null));

  const throughJune = buildCalendarWindow([{ month: 2, value: NaN }], 6);
  assert.equal(throughJune.currentIndex, 5);
  assert.deepEqual(throughJune.rows, empty.rows);
});

test('calendar deltas support zero and negative points and guard against missing values and overflow', () => {
  assert.equal(calendarDelta(0, -4), 4);
  assert.equal(calendarDelta(-4, -4), 0);
  assert.equal(calendarDelta(null, 0), null);
  assert.equal(calendarDelta(Number.MAX_VALUE, -Number.MAX_VALUE), null);
});
