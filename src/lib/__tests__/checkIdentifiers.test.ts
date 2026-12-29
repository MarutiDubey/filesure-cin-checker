import { describe, expect, it } from 'vitest';
import { checkIdentifiers } from '../checkIdentifiers';

describe('checkIdentifiers', () => {
  it('handles empty and whitespace-only input cleanly', () => {
    expect(checkIdentifiers('').results).toEqual([]);
    expect(checkIdentifiers('   \n  \r\n\t ').results).toEqual([]);
  });

  it('preserves input order, skips blank lines, flags duplicates, and isolates errors', () => {
    const input = [
      'L17110MH1973PLC019786',
      '',
      'AAA-1234',
      'NOT-VALID',
      '  l17110mh1973plc019786  ',
      'U74999ZZ2020PTC123456',
    ].join('\n');

    const { results, summary } = checkIdentifiers(input, 2026);

    expect(results.map((r) => r.entry.lineNumber)).toEqual([1, 3, 4, 5, 6]);
    expect(results[0].isValid).toBe(true);
    expect(results[1].isValid).toBe(true);
    expect(results[2].isValid).toBe(false);
    expect(results[2].kind).toBe('UNKNOWN');
    expect(results[3].entry.isDuplicate).toBe(true);
    expect(results[3].entry.duplicateOfLine).toBe(1);
    expect(results[4].isValid).toBe(false);
    expect(results[4].details).toBeNull();

    expect(summary).toEqual({
      total: 5,
      validCount: 3,
      invalidCount: 2,
      companyCount: 2,
      llpCount: 1,
      unknownCount: 1,
      duplicateCount: 1,
    });
  });

  it('processes a large batch of 5,000 entries quickly with accurate counts', () => {
    const lines = Array.from({ length: 5000 }, (_, i) =>
      i % 2 === 0
        ? `U74999MH2020PTC${String(i).padStart(6, '0')}`
        : `AAA-${String(i % 10000).padStart(4, '0')}`,
    );

    const start = Date.now();
    const { results, summary } = checkIdentifiers(lines.join('\n'), 2026);
    const elapsedMs = Date.now() - start;

    expect(results).toHaveLength(5000);
    expect(summary.total).toBe(5000);
    expect(summary.validCount).toBe(5000);
    expect(summary.invalidCount).toBe(0);
    expect(elapsedMs).toBeLessThan(2000);
  });
});
