import test from 'node:test';
import assert from 'node:assert/strict';
import { roster, paths } from '../src/site/roster.js';

test('the drawing and source references follow the exact comparison, including reset', () => {
  const original = roster();
  const { lines, values, visualIndex } = original;
  assert.equal(values.total, 24);
  assert.equal(values.assignment, 'P-18');
  assert.deepEqual([values.agencyRow, values.clientRow], ['07', '12']);
  assert.deepEqual([values.agencyStatus, values.clientStatus], ['Active', 'Ended']);
  assert.equal(lines.length, 24);
  assert.equal(lines.filter(Boolean).length, 1);
  assert.equal(lines[visualIndex], true);
  const { y, m } = paths(visualIndex, lines[visualIndex], lines.length);
  assert.equal(y - m, 54);
  const fixed = roster(true);
  assert.equal(fixed.values.status, '24 of 24 aligned');
  assert.equal(fixed.values.agencyStatus, fixed.values.clientStatus);
  assert.equal(fixed.lines.some(Boolean), false);
  assert.equal(paths(visualIndex, fixed.lines[visualIndex], lines.length).m, y);
  assert.deepEqual(roster(), original);
});
