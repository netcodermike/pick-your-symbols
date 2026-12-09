import {test} from 'node:test';
import {app} from './app.mjs';

test(app.title, () => app.check());

import assert from 'node:assert/strict';
import { square, search, feasibleTargets } from './app.mjs';

test('feasible examples are supported by actual selections on the current board', () => {
  const grid = square(4,2);
  const candidate = feasibleTargets(grid);
  assert.equal(search(grid,new Set(candidate.symbols)).best.length,4);
  assert.deepEqual(feasibleTargets(square(4)),{symbols:null,proved:true});
});
