import test from 'node:test';
import assert from 'node:assert/strict';
import { compareCreatives } from '../src/comparison.mjs';
import { calculate } from '../src/calculator.mjs';
const base = {leads:100,cpl:4,confirmation:60,delivery:40,price:49,product:8,confirmFee:.5,shipFee:10,failedFee:3,overhead:0};
const row = (id, overrides = {}) => ({id,input:{...base,...overrides}});
test('higher CPL can yield higher profit; reuse calculator exactly', () => {
  const a = row('A'), b = row('B',{cpl:5,confirmation:70,delivery:50});
  assert.deepEqual(compareCreatives([a,b]), [{id:'B',...calculate(b.input)},{id:'A',...calculate(a.input)}]);
  assert.equal(compareCreatives([a,b])[0].profit,445);
});
test('CPA ascending, undefined ratios last', () => {
  assert.deepEqual(compareCreatives([row('zero',{delivery:0}),row('A'),row('B',{cpl:5,confirmation:70,delivery:50})],'cpa').map(r=>r.id),['B','A','zero']);
});
test('ties preserve order and input is not mutated', () => {
  const rows = [row('B'),row('A')]; const snapshot = structuredClone(rows);
  assert.deepEqual(compareCreatives(rows,'roi').map(r=>r.id),['B','A']);
  assert.deepEqual(rows,snapshot);
});
test('invalid metric, duplicate ID and invalid financial input rejected', () => {
  assert.throws(()=>compareCreatives([], 'unknown'),RangeError);
  assert.throws(()=>compareCreatives([row('A'),row('A')]),RangeError);
  assert.throws(()=>compareCreatives([row('A',{delivery:101})]),RangeError);
  assert.throws(()=>compareCreatives([row('A',{price:Number.MAX_VALUE})]),RangeError);
});
test('empty comparison and loss-making creatives are retained', () => {
  assert.deepEqual(compareCreatives([]),[]);
  assert.ok(compareCreatives([row('loss',{delivery:0})])[0].profit<0);
});
