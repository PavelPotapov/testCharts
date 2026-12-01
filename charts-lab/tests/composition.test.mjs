import assert from 'node:assert/strict';
import test from 'node:test';
import { findCategoryIndex, groupCategories, normalizeCategories, otherCategoryKey } from '../lib/core/composition.js';
import { formatShare, keepShares, prepareShares, roundShares } from '@chart-lab/charts/shares';

const row = (name, value, id) => ({ name, value, id });
const valuesOf = (parts) => parts.map(({ value }) => value);
const valueTotal = (parts) => valuesOf(parts).reduce((total, value) => total + value, 0);

test('a positive category rounded to zero keeps its meaning at either precision', () => {
  for (const [digits, label] of [[0, '<1%'], [1, '<0,1%']]) {
    const [, tiny] = prepareShares([row('A', 9999), row('B', 1)], { digits });
    assert.equal(formatShare(tiny.share, digits, tiny.value > 0), label);
  }
  assert.equal(formatShare(0), '0%');
});

test('equal labels with distinct ids keep their values and distinct keys', () => {
  const parts = prepareShares([row('A', 20, 'a1'), row('A', 40, 'a2')]);
  assert.deepEqual(valuesOf(parts), [40, 20]);
  assert.deepEqual(parts.map(({ id }) => id), ['a2', 'a1']);
  assert.equal(new Set(parts.map(({ key }) => key)).size, 2);
  assert.equal(valueTotal(parts), 60);
});

test('legacy names keep their keys and duplicate names aggregate', () => {
  const input = [row('A', 20), row('B', 40), row('A', 10), row('A', 0), row('A', -5)];
  assert.deepEqual(keepShares(input), ['B', 'A']);
  const parts = prepareShares(input, { keep: ['A', 'A', 'B'] });
  assert.deepEqual(parts.map(({ key, value }) => [key, value]), [['A', 30], ['B', 40]]);
});

test('keep aligns current and previous data by identity and groups unlisted rows', () => {
  const current = [row('A', 40, 'a1'), row('A', 50, 'a2'), row('B', 15), row('C', 10)];
  const previous = [row('A renamed', 80, 'a1'), row('B', 5), row('D', 8)];
  const keep = keepShares([...current, ...previous], { maxParts: 3 });
  const currentParts = prepareShares(current, { keep });
  const previousParts = prepareShares(previous, { keep });
  assert.deepEqual(valuesOf(currentParts), [40, 50, 25]);
  assert.deepEqual(valuesOf(previousParts), [80, 13]);
  assert.equal(previousParts[0].key, currentParts[0].key);
  assert.equal(previousParts[0].id, 'a1');
  assert.equal(previousParts[0].name, 'A renamed');
  assert.deepEqual(previousParts[1].members, ['B', 'D']);
});

test('a category key, a legacy name and the generated Other can coexist', () => {
  const id = 'other';
  const [explicitKey] = keepShares([row('Other', 40, id)]);
  const parts = prepareShares(
    [row('Other', 40, id), row('other', 30), row(explicitKey, 20), row('Tail', 10)],
    { keep: [explicitKey, 'other'], otherLabel: 'Other' }
  );
  assert.deepEqual(valuesOf(parts), [40, 30, 30]);
  assert.equal(new Set(parts.map(({ key }) => key)).size, 3);
  assert.equal(parts[2].key, otherCategoryKey);
  assert.deepEqual(parts[2].members, [explicitKey, 'Tail']);

  const previous = prepareShares([row(explicitKey, 20)], { keep: [explicitKey] });
  assert.equal(previous[0].key, otherCategoryKey);
  assert.deepEqual(previous[0].members, [explicitKey]);

  const ring = groupCategories(normalizeCategories([row('Other', 40, id), row('Other', 30)]), {
    maxParts: 0,
    otherLabel: 'Other',
    groupLegacyOther: true,
  });
  assert.deepEqual(valuesOf(ring.kept), [40]);
  assert.equal(ring.other.value, 30);
  assert.notEqual(ring.kept[0].key, ring.other.key);
});

test('the pinned category follows its key when reordered and clears when missing', () => {
  const getRows = (data) => groupCategories(normalizeCategories(data), { maxParts: 5 }).kept;
  const before = getRows([row('A', 60, 'a'), row('A', 40, 'b')]);
  const pinned = before[0].key;
  const reordered = getRows([row('A renamed', 30, 'a'), row('A', 70, 'b')]);
  assert.equal(findCategoryIndex(reordered, pinned), 1);
  assert.equal(reordered[1].name, 'A renamed');
  assert.equal(findCategoryIndex(getRows([row('A', 70, 'b')]), pinned), null);
  assert.equal(findCategoryIndex([], pinned), null);
});

test('rounded percentages fill the whole at both precisions and handle empty or zero inputs', () => {
  for (const [digits, expected] of [[0, [34, 33, 33]], [1, [33.4, 33.3, 33.3]]]) {
    const values = roundShares([1, 1, 1], digits);
    assert.deepEqual(values, expected);
    assert.equal(values.reduce((total, value) => total + Math.round(value * 10 ** digits), 0), 100 * 10 ** digits);
    assert.deepEqual(roundShares([], digits), []);
    assert.deepEqual(roundShares([0, 0], digits), [0, 0]);
  }
  assert.deepEqual(roundShares([Number.MAX_VALUE, Number.MAX_VALUE]), [50, 50]);
  assert.deepEqual(prepareShares([]), []);
  assert.deepEqual(prepareShares([row('A', 0)]), []);
});
