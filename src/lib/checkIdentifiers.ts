import {
  BatchSummary,
  IdentifierKind,
  ValidationResult,
} from '../types/identifier';
import { parseInput } from './parseInput';
import { validateCin } from './validateCin';
import { validateLlpin } from './validateLlpin';

/**
 * Classifies a normalized identifier so malformed CINs and LLPINs get
 * targeted segment diagnostics instead of a vague "Unknown format" error.
 */
export function classifyIdentifier(normalized: string): IdentifierKind {
  // Domestic LLPIN shape or close typo (must contain at least one digit after the hyphen,
  // so plain hyphenated words like "NOT-VALID" are classified as UNKNOWN instead of LLPIN).
  if (/^[A-Z0-9]{2,4}-[A-Z0-9]*[0-9][A-Z0-9]*$/.test(normalized) && normalized.length <= 10) {
    return 'LLPIN';
  }
  if (/^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
    return 'LLPIN';
  }

  // CIN shape or close typo (12+ chars or starts with L/U followed by digits)
  if (normalized.length >= 12) {
    return 'CIN';
  }
  if (/^[LU][0-9]{3,}/.test(normalized)) {
    return 'CIN';
  }

  return 'UNKNOWN';
}

export interface CheckBatchOutput {
  results: ValidationResult[];
  summary: BatchSummary;
}

/**
 * Main pure entrypoint: parses multiline text, classifies each line independently,
 * preserves input order, and computes aggregate summary counts.
 */
export function checkIdentifiers(rawInput: string, currentYear = new Date().getFullYear()): CheckBatchOutput {
  const entries = parseInput(rawInput);
  const results: ValidationResult[] = [];

  const summary: BatchSummary = {
    total: 0,
    validCount: 0,
    invalidCount: 0,
    companyCount: 0,
    llpCount: 0,
    unknownCount: 0,
    duplicateCount: 0,
  };

  for (const entry of entries) {
    const kind = classifyIdentifier(entry.normalized);
    let result: ValidationResult;

    if (kind === 'CIN') {
      result = validateCin(entry, currentYear);
    } else if (kind === 'LLPIN') {
      result = validateLlpin(entry);
    } else {
      result = {
        entry,
        kind: 'UNKNOWN',
        isValid: false,
        statusLabel: 'Unsupported format',
        details: null,
        issues: [
          {
            segment: 'Format',
            expected: '21-character CIN or LLPIN (AAA-1234)',
            actual: entry.normalized,
            message:
              'Does not match either the 21-character CIN format (e.g., L17110MH1973PLC019786) or the domestic LLPIN format (e.g., AAA-1234).',
          },
        ],
        warnings: [],
      };
    }

    results.push(result);
    summary.total += 1;
    if (result.isValid) {
      summary.validCount += 1;
      if (result.kind === 'CIN') summary.companyCount += 1;
      if (result.kind === 'LLPIN') summary.llpCount += 1;
    } else {
      summary.invalidCount += 1;
      if (result.kind === 'UNKNOWN') summary.unknownCount += 1;
    }
    if (entry.isDuplicate) summary.duplicateCount += 1;
  }

  return { results, summary };
}
