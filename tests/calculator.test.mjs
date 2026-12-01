import test from 'node:test';import assert from 'node:assert/strict';import {calculate} from '../src/calculator.mjs';
const base={leads:1000,cpl:4,confirmation:60,delivery:40,price:49,product:8,confirmFee:.5,shipFee:10,failedFee:3,overhead:0};
test('expected orders and costs',()=>{const r=calculate(base);assert.equal(r.confirmed,600);assert.equal(r.delivered,240);assert.equal(r.failed,360);assert.equal(r.revenue,11760);assert.equal(r.fulfillment,5700);assert.equal(r.cost,9700);assert.equal(r.profit,2060);assert.equal(r.breakEvenCpl,6.06);});
test('break-even CPL yields zero profit',()=>{assert.ok(Math.abs(calculate({...base,cpl:calculate(base).breakEvenCpl}).profit)<1e-8);});
test('no leads and overhead',()=>{const r=calculate({...base,leads:0,overhead:100});assert.equal(r.profit,-100);assert.equal(r.margin,null);assert.equal(r.breakEvenCpl,null);assert.equal(r.cpa,null);});
test('all confirmed orders fail',()=>{const r=calculate({...base,delivery:0});assert.equal(r.failed,600);assert.equal(r.profit,-6100);});
test('all orders delivered',()=>{const r=calculate({...base,confirmation:100,delivery:100});assert.equal(r.failed,0);assert.equal(r.delivered,1000);});
test('invalid inputs rejected',()=>{for(const patch of [{delivery:101},{leads:1.5},{price:-1},{cpl:NaN},{product:Infinity}])assert.throws(()=>calculate({...base,...patch}),RangeError);});
test('overhead included',()=>assert.equal(calculate({...base,overhead:200}).profit,1860));
