import { describe, expect, it } from 'vitest';
import { formatRoughCurrency, formatRoughHours, roughly } from '~/lib/roi';

describe('roughly', () => {
  it('rounds to two significant figures', () => {
    expect(roughly(1472)).toBe(1500);
    expect(roughly(139840)).toBe(140000);
    expect(roughly(95)).toBe(95);
    expect(roughly(7)).toBe(7);
    expect(roughly(0)).toBe(0);
  });

  it('formats rough hours and dollars', () => {
    expect(formatRoughHours(1472)).toBe('1,500');
    expect(formatRoughCurrency(139840)).toBe('$140,000');
  });
});
