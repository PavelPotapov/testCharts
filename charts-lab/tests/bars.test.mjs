import assert from 'node:assert/strict';
import test from 'node:test';
import {
  categoryAt,
  clampToPlot,
  previousInOrder,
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
  // Ось режима 100%: доли от 0 до 1, область графика по вертикали 550…836 px
  const plot = { y: 550, height: 286 };
  const scale = (v) => plot.y + plot.height - v * plot.height;
  const top = clampToPlot(scale(tooltipPeak([38, 30], 'share')), plot);
  assert.equal(top, 550);
  // Сумма значений на шкале долей уходила далеко вверх, теперь точка остаётся в области
  assert.equal(clampToPlot(scale(tooltipPeak([38, 30], true)), plot), 550);
  assert.equal(tooltipPeak([38, 30], true), 68);
  assert.equal(tooltipPeak([38, 30]), 38);
});

test('change to the previous month uses calendar order, the first month has no base', () => {
  const april = byActual.find((row) => row.month === 'апр');
  assert.equal(byActual[byActual.indexOf(april) - 1].month, 'май');
  assert.equal(previousInOrder(months, april, 'month').month, 'мар');
  assert.equal(previousInOrder(months, months[0], 'month'), undefined);
  assert.equal(previousInOrder(months, undefined, 'month'), undefined);
});

test('a picked bar follows its category when rows are reordered and resets when it disappears', () => {
  const picked = categoryAt(months, 'month', 2);
  assert.equal(picked, 'мар');
  assert.equal(rowOfCategory(months, 'month', picked), 2);
  assert.equal(rowOfCategory(byActual, 'month', picked), byActual.findIndex((row) => row.month === 'мар'));
  assert.equal(rowOfCategory(months.filter((row) => row.month !== 'мар'), 'month', picked), undefined);
  assert.equal(rowOfCategory(months, 'month', undefined), undefined);
});
