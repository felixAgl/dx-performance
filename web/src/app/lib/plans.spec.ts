import { describe, expect, it } from 'vitest';
import { activePlans } from './plans';

describe('activePlans', () => {
  const plans = [{ name: 'a' }, { name: 'reto', availableUntil: '2026-12-18T00:00:00-05:00' }];

  it('keeps a dated plan before its cutoff', () => {
    expect(activePlans(plans, new Date('2026-12-17T23:59:00-05:00')).map((p) => p.name)).toEqual(['a', 'reto']);
  });

  it('drops a dated plan from its cutoff on', () => {
    expect(activePlans(plans, new Date('2026-12-18T00:00:00-05:00')).map((p) => p.name)).toEqual(['a']);
  });
});
