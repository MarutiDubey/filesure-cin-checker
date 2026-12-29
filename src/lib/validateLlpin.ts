import { ParsedEntry, ValidationIssue, ValidationResult } from '../types/identifier';

const ASCII_LETTERS = /^[A-Z]+$/;
const ASCII_DIGITS = /^[0-9]+$/;

/**
 * Validates a domestic Indian LLPIN (Limited Liability Partnership Identification Number).
 * Format: AAA-1234 (3 uppercase ASCII letters, hyphen, 4 ASCII digits = 8 chars total).
 *
 * LLPIN is purely sequential and does NOT encode state, year, listing status, or company type.
 * Foreign LLPINs (FLLPIN) use a different format and are out of scope.
 */
export function validateLlpin(entry: ParsedEntry): ValidationResult {
  const value = entry.normalized;
  const issues: ValidationIssue[] = [];
  const warnings: string[] = [];

  if (entry.wasLowercase) {
    warnings.push('Input contained lowercase letters; normalized to uppercase for format checking.');
  }
  if (entry.hadSurroundingWhitespace) {
    warnings.push('Leading or trailing whitespace was trimmed before validation.');
  }

  // Catch missing hyphen explicitly (e.g., AAA1234)
  if (!value.includes('-') && /^[A-Z]{3}[0-9]{4}$/.test(value)) {
    issues.push({
      segment: 'Separator',
      position: '4',
      expected: 'Hyphen "-" (AAA-1234)',
      actual: 'Missing hyphen',
      message: `Missing hyphen separator. Domestic LLPIN format is "${value.slice(0, 3)}-${value.slice(3)}".`,
    });

    return {
      entry,
      kind: 'LLPIN',
      isValid: false,
      statusLabel: 'Format invalid',
      details: null,
      issues,
      warnings,
    };
  }

  if (value.length !== 8) {
    issues.push({
      segment: 'Length',
      position: '1–8',
      expected: '8 characters including hyphen (AAA-1234)',
      actual: `${value.length} characters`,
      message: `Expected 8 characters including hyphen (e.g., AAA-1234), received ${value.length}.`,
    });
  }

  const hyphenCount = (value.match(/-/g) ?? []).length;
  if (hyphenCount !== 1 || value[3] !== '-') {
    issues.push({
      segment: 'Separator',
      position: '4',
      expected: 'Single hyphen "-" at position 4',
      actual: hyphenCount === 0 ? 'No hyphen' : value,
      message: 'LLPIN must contain a single hyphen "-" separating the 3-letter prefix and 4-digit number (AAA-1234).',
    });
  }

  if (value.length >= 3) {
    const prefix = value.slice(0, 3);
    if (!ASCII_LETTERS.test(prefix)) {
      issues.push({
        segment: 'Alphabetic prefix',
        position: '1–3',
        expected: '3 uppercase ASCII letters (A–Z)',
        actual: prefix,
        message: `Positions 1–3 must be 3 letters (A–Z), found "${prefix}".`,
      });
    }
  }

  if (value.length === 8 && value[3] === '-') {
    const suffix = value.slice(4, 8);
    if (!ASCII_DIGITS.test(suffix)) {
      issues.push({
        segment: 'Numeric sequence',
        position: '5–8',
        expected: '4 ASCII digits (0–9)',
        actual: suffix,
        message: `Positions 5–8 must be 4 digits (0–9), found "${suffix}".`,
      });
    }
  }

  const isValid = issues.length === 0;

  return {
    entry,
    kind: 'LLPIN',
    isValid,
    statusLabel: isValid ? 'Format valid' : 'Format invalid',
    details: isValid
      ? {
          entityType: 'LLP',
          listingStatus: 'Not applicable',
          state: 'Not applicable',
          incorporationYear: 'Not applicable',
          companyType: 'Limited Liability Partnership (LLP)',
          industryCode: 'Not applicable',
          registrationNumber: value,
        }
      : null,
    issues,
    warnings,
  };
}
