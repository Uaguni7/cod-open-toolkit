/** Expected-value model. Delivery rate is conditional on confirmation. */
export function calculate(input) {
  const keys=['leads','cpl','confirmation','delivery','price','product','confirmFee','shipFee','failedFee','overhead'];
  for (const key of keys) if (!Number.isFinite(input[key]) || input[key]<0) throw new RangeError(`Invalid ${key}`);
  if (input.confirmation>100 || input.delivery>100 || !Number.isSafeInteger(input.leads)) throw new RangeError('Invalid count or rate');
  const confirmed=input.leads*input.confirmation/100;
  const delivered=confirmed*input.delivery/100;
  const failed=confirmed-delivered;
  const revenue=delivered*input.price;
  const ads=input.leads*input.cpl;
  const fulfillment=confirmed*input.confirmFee+delivered*(input.product+input.shipFee)+failed*input.failedFee;
  const cost=ads+fulfillment+input.overhead;
  const profit=revenue-cost;
  const result={confirmed,delivered,failed,revenue,ads,fulfillment,cost,profit,margin:revenue?100*profit/revenue:null,roi:cost?100*profit/cost:null,breakEvenCpl:input.leads?(revenue-fulfillment-input.overhead)/input.leads:null,cpa:delivered?ads/delivered:null};
  if (Object.values(result).some(value => value !== null && !Number.isFinite(value))) {
    throw new RangeError('Calculation exceeds the supported numeric range');
  }
  return result;
}
