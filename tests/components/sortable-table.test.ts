import { describe, expect, it } from 'vitest';
import {
  formatCell,
  isTableState,
  nextDirection,
  parseCellValue,
  sortMessage,
  sortOrder,
  stateMessage,
} from '../../src/lib/sortable-table';

describe('parseCellValue', () => {
  it('reads numbers from data-value or display text', () => {
    expect(parseCellValue('640', 'currency')).toBe(640);
    expect(parseCellValue('$1,980', 'currency')).toBe(1980);
    expect(parseCellValue(' 12 ', 'number')).toBe(12);
  });

  it('treats empty or non-numeric values as missing', () => {
    expect(parseCellValue('', 'currency')).toBeNull();
    expect(parseCellValue(null, 'number')).toBeNull();
    expect(parseCellValue('Not listed', 'currency')).toBeNull();
  });

  it('keeps text as trimmed text', () => {
    expect(parseCellValue('  Knee arthroscopy ', 'text')).toBe('Knee arthroscopy');
  });
});

describe('sortOrder', () => {
  it('sorts numbers numerically, not as strings', () => {
    expect(sortOrder([1240, 85, 640], 'ascending')).toEqual([1, 2, 0]);
    expect(sortOrder([1240, 85, 640], 'descending')).toEqual([0, 2, 1]);
  });

  it('sorts text case-insensitively with numeric awareness', () => {
    expect(sortOrder(['b', 'A', 'Item 10', 'Item 2'], 'ascending')).toEqual([1, 0, 3, 2]);
  });

  it('puts missing values last in both directions', () => {
    expect(sortOrder([null, 20, 10], 'ascending')).toEqual([2, 1, 0]);
    expect(sortOrder([null, 20, 10], 'descending')).toEqual([1, 2, 0]);
  });

  it('is stable for equal values', () => {
    expect(sortOrder([5, 5, 1, 5], 'ascending')).toEqual([2, 0, 1, 3]);
    expect(sortOrder([5, 5, 1, 5], 'descending')).toEqual([0, 1, 3, 2]);
    expect(sortOrder([null, null], 'descending')).toEqual([0, 1]);
  });
});

describe('nextDirection', () => {
  it('starts ascending and then flips', () => {
    expect(nextDirection(null)).toBe('ascending');
    expect(nextDirection('ascending')).toBe('descending');
    expect(nextDirection('descending')).toBe('ascending');
  });
});

describe('formatCell', () => {
  it('formats currency and numbers', () => {
    expect(formatCell(4350, 'currency')).toBe('$4,350');
    expect(formatCell(12000, 'number')).toBe('12,000');
  });

  it('uses the null label for missing values', () => {
    expect(formatCell(null, 'currency', 'Not listed')).toBe('Not listed');
    expect(formatCell(undefined, 'text')).toBe('None');
  });
});

describe('messages', () => {
  it('describes a sort in words', () => {
    expect(sortMessage('Price', 'ascending', 'currency')).toBe('Sorted by Price, ascending, lowest first.');
    expect(sortMessage('Procedure', 'descending', 'text')).toBe('Sorted by Procedure, descending, Z to A.');
  });

  it('describes states', () => {
    expect(stateMessage('ready', 1)).toBe('Showing 1 row.');
    expect(stateMessage('ready', 8)).toBe('Showing 8 rows.');
    expect(stateMessage('error', 0, '  Prices didn’t load.\n  Try again. ')).toBe('Prices didn’t load. Try again.');
  });

  it('recognises valid states only', () => {
    expect(isTableState('loading')).toBe(true);
    expect(isTableState('busy')).toBe(false);
  });
});
