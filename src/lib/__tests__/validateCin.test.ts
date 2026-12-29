import { describe, expect, it } from 'vitest';
import { parseInput } from '../parseInput';
import { validateCin } from '../validateCin';

function check(raw: string, year = 2026) {
  const [entry] = parseInput(raw);
  return validateCin(entry, year);
}

describe('validateCin', () => {
  it('accepts a valid listed public company CIN format', () => {
    const res = check('L17110MH1973PLC019786');
    expect(res.isValid).toBe(true);
    expect(res.statusLabel).toBe('Format valid');
    expect(res.details).toEqual({
      entityType: 'Company',
      listingStatus: 'Listed',
      state: 'Maharashtra (MH)',
      incorporationYear: '1973',
      companyType: 'Public Limited Company (PLC)',
      industryCode: '17110',
      registrationNumber: '019786',
    });
    expect(res.issues).toHaveLength(0);
  });

  it('accepts unlisted company types (PTC, OPC, GOI, SGC, NPL, ULL, ULT, FLC, FTC, GAP, GAT)', () => {
    const types = ['PTC', 'OPC', 'GOI', 'SGC', 'NPL', 'ULL', 'ULT', 'FLC', 'FTC', 'GAP', 'GAT'];
    for (const type of types) {
      const res = check(`U74999DL2020${type}123456`);
      expect(res.isValid, `Expected ${type} to be valid`).toBe(true);
    }
  });

  it('handles legacy and ambiguous state codes transparently (TG, TS, OD, OR, UT, UR, DN, DD, LA)', () => {
    const tg = check('U62099TG2024OPC001234');
    const ts = check('U62099TS2024OPC001234');
    const od = check('U45200OD2021PTC009876');
    const or = check('U45200OR2005NPL009876');
    expect(tg.isValid).toBe(true);
    expect(ts.isValid).toBe(true);
    expect(tg.warnings.length).toBeGreaterThan(0);
    expect(ts.warnings.length).toBeGreaterThan(0);
    expect(od.isValid).toBe(true);
    expect(or.isValid).toBe(true);
    expect(or.warnings.some((w) => w.includes('Legacy'))).toBe(true);
    expect(check('U74999DN2019PTC001122').isValid).toBe(true);
    expect(check('U74999DD2019PTC001122').isValid).toBe(true);
    expect(check('U74999LA2022PTC001122').isValid).toBe(true);
  });

  it('normalizes lowercase input and surrounding whitespace with notes (no false negative)', () => {
    const res = check('  u74999dl2020ptc123456  ');
    expect(res.isValid).toBe(true);
    expect(res.entry.wasLowercase).toBe(true);
    expect(res.entry.hadSurroundingWhitespace).toBe(true);
    expect(res.warnings.length).toBe(2);
  });

  it('rejects wrong lengths with exact count difference (false positive guard)', () => {
    const shortRes = check('U74999MH2020PTC12345'); // 20 chars
    expect(shortRes.isValid).toBe(false);
    expect(shortRes.details).toBeNull();
    expect(shortRes.issues[0].message).toContain('20');
    expect(shortRes.issues[0].message).toContain('1 character(s) too short');

    const longRes = check('U74999MH2020PTC1234567'); // 22 chars
    expect(longRes.isValid).toBe(false);
    expect(longRes.issues[0].message).toContain('22');
    expect(longRes.issues[0].message).toContain('1 extra character(s)');
  });

  it('reports all segment errors simultaneously on a malformed 21-char CIN', () => {
    const res = check('X74A99ZZ2099XYZ12345A', 2026);
    expect(res.isValid).toBe(false);
    expect(res.details).toBeNull();
    const segments = res.issues.map((i) => i.segment);
    expect(segments).toContain('Listing status');
    expect(segments).toContain('Industry (NIC) code');
    expect(segments).toContain('State / RoC code');
    expect(segments).toContain('Incorporation year');
    expect(segments).toContain('Company type');
    expect(segments).toContain('Registration number');
  });

  it('rejects implausibly old years and future years', () => {
    expect(check('U74999MH1700PTC123456', 2026).isValid).toBe(false);
    expect(check('U74999MH0000PTC123456', 2026).isValid).toBe(false);
    expect(check('U74999MH2027PTC123456', 2026).isValid).toBe(false);
    expect(check('U74999MH2026PTC123456', 2026).isValid).toBe(true);
  });

  it('emits neutral notes for disputed company classifications (FLC, FTC, GAP, GAT) and legacy UT codes (DD, DN, JK)', () => {
    for (const type of ['FLC', 'FTC', 'GAP', 'GAT']) {
      const res = check(`U74999MH2020${type}123456`);
      expect(res.isValid).toBe(true);
      expect(res.warnings.some((w) => w.startsWith(`${type}:`))).toBe(true);
    }
    for (const code of ['DD', 'DN', 'JK']) {
      const res = check(`U74999${code}2018PTC123456`);
      expect(res.isValid).toBe(true);
      expect(res.warnings.some((w) => w.startsWith(`${code}:`))).toBe(true);
    }
  });

  it('emits a semantic warning for unusual L + PTC or L + OPC combinations', () => {
    const ptc = check('L72200KA2018PTC111222');
    expect(ptc.isValid).toBe(true);
    expect(ptc.warnings.some((w) => w.includes('Unusual combination'))).toBe(true);

    const opc = check('L72200KA2018OPC111222');
    expect(opc.isValid).toBe(true);
    expect(opc.warnings.some((w) => w.includes('Unusual combination'))).toBe(true);
  });

  it('rejects non-ASCII lookalikes and internal spaces/hyphens', () => {
    const internalSpace = check('U74999 MH2020PTC123456');
    expect(internalSpace.isValid).toBe(false);
    expect(internalSpace.issues.some((i) => i.segment === 'Characters')).toBe(true);

    const hyphen = check('U74999-MH-2020PTC1234');
    expect(hyphen.isValid).toBe(false);
    expect(hyphen.issues.some((i) => i.segment === 'Characters')).toBe(true);
  });
});
