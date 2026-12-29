import { describe, expect, it } from 'vitest';
import { parseInput } from '../parseInput';
import { validateLlpin } from '../validateLlpin';

function check(raw: string) {
  const [entry] = parseInput(raw);
  return validateLlpin(entry);
}

describe('validateLlpin', () => {
  it('accepts valid domestic LLPINs and marks non-encoded fields as Not applicable', () => {
    const res = check('AAA-1234');
    expect(res.isValid).toBe(true);
    expect(res.statusLabel).toBe('Format valid');
    expect(res.details).toEqual({
      entityType: 'LLP',
      listingStatus: 'Not applicable',
      state: 'Not applicable',
      incorporationYear: 'Not applicable',
      companyType: 'Limited Liability Partnership (LLP)',
      industryCode: 'Not applicable',
      registrationNumber: 'AAA-1234',
    });
  });

  it('normalizes lowercase and surrounding whitespace', () => {
    const res = check('  aae-0001  ');
    expect(res.isValid).toBe(true);
    expect(res.entry.normalized).toBe('AAE-0001');
    expect(res.warnings.length).toBe(2);
  });

  it('rejects missing hyphen with exact suggested format', () => {
    const res = check('AAA1234');
    expect(res.isValid).toBe(false);
    expect(res.details).toBeNull();
    expect(res.issues[0].message).toContain('Missing hyphen');
    expect(res.issues[0].message).toContain('AAA-1234');
  });

  it('rejects wrong lengths and misplaced characters', () => {
    expect(check('AA-1234').isValid).toBe(false);
    expect(check('AAA-12345').isValid).toBe(false);
    expect(check('AA1-1234').isValid).toBe(false);
    expect(check('AAA-12A4').isValid).toBe(false);
    expect(check('AAA--123').isValid).toBe(false);
  });
});
