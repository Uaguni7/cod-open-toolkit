import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../src/calculator.mjs';

const base = {leads:1000,cpl:4,confirmation:60,delivery:40,price:49,product:8,confirmFee:0.5,shipFee:10,failedFee:3,overhead:0};
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);

test('margin, ROI and advertising CPA use distinct denominators', () => {
  const r = calculate(base);
  close(r.margin, 100 * 2060 / 11760);
  close(r.roi, 100 * 2060 / 9700);
  close(r.cpa, 4000 / 240);
});

test('negative break-even CPL signals losses even with free advertising', () => {
  const r = calculate({...base, price:10, cpl:0});
  assert.equal(r.profit, -3300);
  assert.equal(r.breakEvenCpl, -3.3);
});

test('fractional expected orders are not rounded before costing', () => {
  const r = calculate({...base, leads:3, confirmation:50, delivery:50});
  assert.equal(r.confirmed, 1.5);
  assert.equal(r.delivered, 0.75);
  assert.equal(r.failed, 0.75);
  close(r.profit, 8.25);
});

test('zero revenue and zero cost have undefined ratios', () => {
  const r = calculate({...base, leads:0});
  assert.equal(r.profit, 0);
  assert.equal(r.margin, null);
  assert.equal(r.roi, null);
  assert.equal(r.cpa, null);
  assert.equal(r.breakEvenCpl, null);
});
