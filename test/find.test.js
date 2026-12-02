import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { barHeight, barWidth, countLabel, findBarBounds, rightGap } from '../src/find/bounds.js';

describe('findBarBounds', () => {
  it('sits at the top right, clear of the scrollbar', () => {
    assert.deepEqual(findBarBounds({ width: 1400 }), {
      x: 1400 - barWidth - rightGap,
      y: 0,
      width: barWidth,
      height: barHeight,
    });
  });

  it('shrinks to fit a narrow window', () => {
    assert.deepEqual(findBarBounds({ width: 200 }), { x: 0, y: 0, width: 200, height: barHeight });
  });

  it('never goes negative', () => {
    assert.deepEqual(findBarBounds({ width: 0 }), { x: 0, y: 0, width: 0, height: barHeight });
  });
});

describe('countLabel', () => {
  it('shows the active match out of the total', () => {
    assert.equal(countLabel({ active: 2, matches: 7 }), '2/7');
  });

  it('shows 0/0 when nothing matches', () => {
    assert.equal(countLabel({ active: 1, matches: 0 }), '0/0');
  });

  it('is empty while the total is unknown', () => {
    assert.equal(countLabel({ active: 1 }), '');
  });
});
