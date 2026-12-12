import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../src/calculator.mjs';

const base={leads:1000,cpl:4,confirmation:60,delivery:40,price:49,product:8,confirmFee:0.5,shipFee:10,failedFee:3,overhead:0};

test('rejects lead counts outside JavaScript safe-integer precision', () => {
  assert.throws(() => calculate({...base, leads:Number.MAX_SAFE_INTEGER + 1}), RangeError);
});

test('rejects finite inputs whose derived monetary result overflows', () => {
  assert.throws(() => calculate({...base, price:Number.MAX_VALUE}), /supported numeric range/);
});

test('preserves ordinary expected-value calculations', () => {
  const result=calculate(base);
  assert.equal(result.confirmed,600);
  assert.equal(result.delivered,240);
  assert.equal(result.profit,2060);
});
