import { calculate } from './calculator.mjs';

/** Compare creatives in one currency. Each input includes its own allocated overhead.
 * Undefined ratios sort last; ties retain input order. CPA sorts ascending.
 * Rankings are descriptive estimates, not recommendations to scale ads.
 */
export function compareCreatives(creatives, metric = 'profit') {
  if (!['profit', 'roi', 'margin', 'cpa'].includes(metric)) throw new RangeError('Invalid metric');
  if (!Array.isArray(creatives)) throw new TypeError('Expected an array of creatives');
  const seen = new Set();
  const rows = creatives.map(({ id, input }) => {
    if (typeof id !== 'string' || !id.trim() || seen.has(id)) throw new RangeError('Invalid or duplicate creative ID');
    seen.add(id);
    const result = calculate(input);
    if (Object.values(result).some(value => value !== null && !Number.isFinite(value))) throw new RangeError('Non-finite result');
    return { id, ...result };
  });
  return rows.sort((a, b) => {
    const x = a[metric], y = b[metric];
    if (x === y) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    return metric === 'cpa' ? x - y : y - x;
  });
}
