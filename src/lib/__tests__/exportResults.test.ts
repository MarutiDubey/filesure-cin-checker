import { describe, expect, it } from 'vitest';
import { checkIdentifiers } from '../checkIdentifiers';
import { buildCsv, escapeCsvCell } from '../exportResults';

describe('exportResults', () => {
  it('neutralizes spreadsheet formula-injection prefixes', () => {
    expect(escapeCsvCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
    expect(escapeCsvCell('+cmd|calc')).toBe("'+cmd|calc");
    expect(escapeCsvCell('-1+2')).toBe("'-1+2");
    expect(escapeCsvCell('@HYPERLINK("http://x")')).toBe('"\'@HYPERLINK(""http://x"")"');
    expect(escapeCsvCell('\t=1+1')).toBe("'\t=1+1");
  });

  it('escapes commas, quotes, and newlines per RFC-4180', () => {
    expect(escapeCsvCell('Delhi, India')).toBe('"Delhi, India"');
    expect(escapeCsvCell('Say "hi"')).toBe('"Say ""hi"""');
    expect(escapeCsvCell('line1\nline2')).toBe('line1 line2');
  });

  it('builds a complete CSV with header and sanitized rows', () => {
    const { results } = checkIdentifiers('L17110MH1973PLC019786\n=HYPERLINK("bad")', 2026);
    const csv = buildCsv(results);
    const lines = csv.split('\r\n');

    expect(lines).toHaveLength(3);
    expect(lines[0]).toContain('Line,Input,Normalized,Type,Status');
    expect(lines[1]).toContain('L17110MH1973PLC019786');
    expect(lines[2]).toContain('"\'=HYPERLINK(""bad"")"');
  });
});
