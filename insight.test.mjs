import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Target placement options',()=>{
  const grid=[[[0],[1]],[[1],[0]]];
  assert.deepEqual(inspect(grid,[0,1],[[0,0,0]]).map(r=>r[2]),[2,0]);
});
