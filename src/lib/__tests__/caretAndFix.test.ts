import { describe, expect, it } from 'vitest';
import { inspectCaret } from '../caretInspector';
import { checkIdentifiers } from '../checkIdentifiers';
import { cleanBatchText, getQuickFixSuggestion, needsBatchCleanup, replaceLine } from '../fixBatch';

describe('caretInspector', () => {
  it('identifies active CIN segment and decodes state and company type', () => {
    const cin = 'L17110MH1973PLC019786';
    const stateInfo = inspectCaret(cin, 7); // cursor on H (col 8 -> MH)
    expect(stateInfo?.kind).toBe('CIN');
    expect(stateInfo?.segmentLabel).toBe('State / RoC code');
    expect(stateInfo?.decodedHint).toContain('Maharashtra');
    expect(stateInfo?.isError).toBe(false);

    const typeInfo = inspectCaret(cin, 13); // cursor inside PLC
    expect(typeInfo?.segmentLabel).toBe('Company type');
    expect(typeInfo?.decodedHint).toContain('Public Limited');
    expect(typeInfo?.isError).toBe(false);
  });

  it('flags invalid characters at the active cursor segment', () => {
    const bad = 'X74999ZZ2099XYZ12345A';
    expect(inspectCaret(bad, 0)?.isError).toBe(true);
    expect(inspectCaret(bad, 7)?.isError).toBe(true);
    expect(inspectCaret(bad, 10)?.isError).toBe(true);
  });

  it('identifies LLPIN prefix, hyphen separator, and numeric sequence', () => {
    const llpin = 'AAA-1234';
    expect(inspectCaret(llpin, 1)?.segmentLabel).toBe('Prefix');
    expect(inspectCaret(llpin, 3)?.segmentLabel).toBe('Separator');
    expect(inspectCaret(llpin, 3)?.isError).toBe(false);
    expect(inspectCaret(llpin, 6)?.segmentLabel).toBe('Sequence number');
  });
});

describe('fixBatch', () => {
  it('suggests hyphen insertion for missing-hyphen LLPINs only', () => {
    const { results } = checkIdentifiers('AAA1234\nAAA-1234\nNOT-VALID', 2026);
    expect(getQuickFixSuggestion(results[0])).toBe('AAA-1234');
    expect(getQuickFixSuggestion(results[1])).toBeNull();
    expect(getQuickFixSuggestion(results[2])).toBeNull();
  });

  it('cleans whitespace, casing, blank lines, and optionally deduplicates in order', () => {
    const raw = '  l17110mh1973plc019786  \n\naaa-1234\nL17110MH1973PLC019786\n';
    expect(needsBatchCleanup(raw)).toBe(true);
    expect(cleanBatchText(raw, false)).toBe(
      'L17110MH1973PLC019786\nAAA-1234\nL17110MH1973PLC019786',
    );
    expect(cleanBatchText(raw, true)).toBe('L17110MH1973PLC019786\nAAA-1234');
  });

  it('replaces a single 1-indexed line safely', () => {
    expect(replaceLine('AAA1234\nBBB-5678', 1, 'AAA-1234')).toBe('AAA-1234\nBBB-5678');
    expect(replaceLine('AAA1234', 99, 'X')).toBe('AAA1234');
  });
});
