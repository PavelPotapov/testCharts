import assert from 'node:assert/strict';
import test from 'node:test';
import {
  categoryAt,
  clampToPlot,
  percentChange,
  previousMonth,
  rowOfCategory,
  tooltipPeak,
} from '../lib/core/bars.js';

const months = [
  { month: 'янв', actual: 38, plan: 30 },
  { month: 'фев', actual: 47, plan: 40 },
  { month: 'мар', actual: 42, plan: 45 },
  { month: 'апр', actual: 58, plan: 50 },
  { month: 'май', actual: 54, plan: 55 },
];
const byActual = [...months].sort((a, b) => a.actual - b.actual);

test('tooltip above a 100% stack stays inside the plot area', () => {
  const plot = { y: 550, height: 286 };
  const scale = (value) => plot.y + plot.height - value * plot.height;
  assert.equal(tooltipPeak([38, 30], 'share'), 1);
  assert.equal(clampToPlot(scale(tooltipPeak([38, 30], 'share')), plot), 550);
  assert.equal(clampToPlot(scale(tooltipPeak([38, 30], true)), plot), 550);
  assert.equal(clampToPlot(scale(-1), plot), 836);
  assert.equal(tooltipPeak([0, 0], 'share'), 0);
  assert.equal(tooltipPeak([-2, -3], 'share'), 1);
  assert.equal(tooltipPeak([0.2, -0.2], 'share'), 0.2);
  assert.equal(tooltipPeak([-1, 1], 'share'), 0);
  assert.equal(tooltipPeak([38, 30], true), 68);
  assert.equal(tooltipPeak([38, 30]), 38);
});

test('comparison uses the previous calendar month even when rows are reordered', () => {
  const april = months[3];
  assert.equal(byActual[byActual.indexOf(april) - 1].month, 'май');
  assert.equal(previousMonth(months, april, 'month').month, 'мар');
  assert.equal(previousMonth(byActual, april, 'month').month, 'мар');
  assert.equal(previousMonth([...byActual].reverse(), months[0], 'month'), undefined);
  const custom = [{ period: 'первая неделя' }, { period: 'вторая неделя' }];
  assert.equal(previousMonth(custom, custom[1], 'period'), custom[0]);
});

test('missing months or values and zero base do not yield a percent change', () => {
  const april = months[3];
  const noMarch = months.filter((row) => row.month !== 'мар');
  assert.equal(previousMonth(noMarch, april, 'month'), undefined);
  assert.equal(previousMonth(months, undefined, 'month'), undefined);
  assert.equal(percentChange(58, undefined), undefined);
  assert.equal(percentChange(58, null), undefined);
  assert.equal(percentChange(58, 0), undefined);
  assert.equal(percentChange(58, NaN), undefined);
  assert.equal(percentChange(null, 42), undefined);
  assert.equal(percentChange(0, 42), -100);
  assert.equal(percentChange(42, 42), 0);
});

test('a picked bar follows its category when rows are reordered and falls back when removed', () => {
  const picked = categoryAt(months, 'month', 2);
  assert.equal(picked, 'мар');
  assert.equal(rowOfCategory(months, 'month', picked), 2);
  assert.equal(rowOfCategory(byActual, 'month', picked), 1);
  assert.equal(rowOfCategory(months.filter((row) => row.month !== 'мар'), 'month', picked), undefined);
  assert.equal(rowOfCategory(months, 'month', undefined), undefined);
});

test('category selection distinguishes numeric and textual keys and skips missing labels', () => {
  const rows = [{ key: 1 }, { key: '1' }, { key: null }, { key: '' }];
  for (const index of [0, 1, 3]) {
    assert.equal(rowOfCategory(rows, 'key', categoryAt(rows, 'key', index)), index);
  }
  assert.equal(categoryAt(rows, 'key', 2), undefined);
  assert.equal(rowOfCategory(rows, 'key', null), undefined);
});
