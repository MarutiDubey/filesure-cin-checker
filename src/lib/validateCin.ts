import {
  COMPANY_TYPE_CODES,
  LISTING_STATUS_CODES,
  MIN_INCORPORATION_YEAR,
  STATE_CODES,
} from '../data/mcaCodes';
import {
  CinSegments,
  ParsedEntry,
  ValidationIssue,
  ValidationResult,
} from '../types/identifier';

const ASCII_DIGITS = /^[0-9]+$/;
const ASCII_LETTERS = /^[A-Z]+$/;
const ASCII_ALPHANUMERIC = /^[A-Z0-9]+$/;

/**
 * Validates an Indian Corporate Identity Number (CIN) strictly as a 21-character format.
 * Checks all 6 segments independently so users see every issue at once.
 * Never claims official MCA registration/active status.
 */
export function validateCin(entry: ParsedEntry, currentYear = new Date().getFullYear()): ValidationResult {
  const value = entry.normalized;
  const issues: ValidationIssue[] = [];
  const warnings: string[] = [];

  if (entry.wasLowercase) {
    warnings.push('Input contained lowercase letters; normalized to uppercase for format checking.');
  }
  if (entry.hadSurroundingWhitespace) {
    warnings.push('Leading or trailing whitespace was trimmed before validation.');
  }

  if (!ASCII_ALPHANUMERIC.test(value)) {
    const invalidChars = Array.from(new Set(value.replace(/[A-Z0-9]/g, '').split('')));
    const display = invalidChars.map((ch) => (ch === ' ' ? 'space' : `"${ch}"`)).join(', ');
    issues.push({
      segment: 'Characters',
      expected: 'Uppercase ASCII letters (A–Z) and digits (0–9) only',
      actual: display || 'non-ASCII character',
      message: `Contains disallowed character(s): ${display}. Remove spaces, hyphens, or special/non-ASCII symbols.`,
    });
  }

  if (value.length !== 21) {
    const diff = value.length - 21;
    const detail = diff < 0 ? `${Math.abs(diff)} character(s) too short` : `${diff} extra character(s)`;
    issues.push({
      segment: 'Length',
      position: '1–21',
      expected: '21 characters',
      actual: `${value.length} characters`,
      message: `Expected exactly 21 characters, received ${value.length} (${detail}).`,
    });

    return {
      entry,
      kind: 'CIN',
      isValid: false,
      statusLabel: 'Format invalid',
      details: null,
      issues,
      warnings,
    };
  }

  const listingStatus = value.slice(0, 1);
  const industryCode = value.slice(1, 6);
  const stateCode = value.slice(6, 8);
  const incorporationYear = value.slice(8, 12);
  const companyType = value.slice(12, 15);
  const registrationNumber = value.slice(15, 21);

  const listingEntry = LISTING_STATUS_CODES[listingStatus];
  if (!listingEntry) {
    issues.push({
      segment: 'Listing status',
      position: '1',
      expected: 'L (Listed) or U (Unlisted)',
      actual: listingStatus,
      message: `Position 1 must be "L" (Listed) or "U" (Unlisted), found "${listingStatus}".`,
    });
  }

  if (!ASCII_DIGITS.test(industryCode)) {
    issues.push({
      segment: 'Industry (NIC) code',
      position: '2–6',
      expected: '5 ASCII digits (0–9)',
      actual: industryCode,
      message: `Positions 2–6 must be 5 digits representing the NIC industry code, found "${industryCode}".`,
    });
  }

  const stateEntry = STATE_CODES[stateCode];
  if (!ASCII_LETTERS.test(stateCode)) {
    issues.push({
      segment: 'State / RoC code',
      position: '7–8',
      expected: '2 uppercase ASCII letters (A–Z)',
      actual: stateCode,
      message: `Positions 7–8 must be a 2-letter state/RoC code, found "${stateCode}".`,
    });
  } else if (!stateEntry) {
    issues.push({
      segment: 'State / RoC code',
      position: '7–8',
      expected: 'Recognized MCA state/RoC code (e.g., MH, DL, KA, TN)',
      actual: stateCode,
      message: `Positions 7–8 state/RoC code "${stateCode}" is not recognized in our MCA reference list.`,
    });
  } else if (stateEntry.note) {
    warnings.push(`${stateCode}: ${stateEntry.note}`);
  }

  if (!ASCII_DIGITS.test(incorporationYear)) {
    issues.push({
      segment: 'Incorporation year',
      position: '9–12',
      expected: `4 digits (${MIN_INCORPORATION_YEAR}–${currentYear})`,
      actual: incorporationYear,
      message: `Positions 9–12 must be a 4-digit year, found "${incorporationYear}".`,
    });
  } else {
    const yearNum = Number(incorporationYear);
    if (yearNum > currentYear) {
      issues.push({
        segment: 'Incorporation year',
        position: '9–12',
        expected: `Year up to ${currentYear}`,
        actual: incorporationYear,
        message: `Incorporation year ${incorporationYear} is in the future (current year: ${currentYear}).`,
      });
    } else if (yearNum < MIN_INCORPORATION_YEAR) {
      issues.push({
        segment: 'Incorporation year',
        position: '9–12',
        expected: `${MIN_INCORPORATION_YEAR}–${currentYear}`,
        actual: incorporationYear,
        message: `Incorporation year ${incorporationYear} is earlier than Indian statutory company registration (${MIN_INCORPORATION_YEAR}).`,
      });
    }
  }

  const companyTypeEntry = COMPANY_TYPE_CODES[companyType];
  if (!ASCII_LETTERS.test(companyType)) {
    issues.push({
      segment: 'Company type',
      position: '13–15',
      expected: '3 uppercase ASCII letters (e.g., PLC, PTC, OPC)',
      actual: companyType,
      message: `Positions 13–15 must be a 3-letter company classification code, found "${companyType}".`,
    });
  } else if (!companyTypeEntry) {
    issues.push({
      segment: 'Company type',
      position: '13–15',
      expected: 'Recognized MCA code (PLC, PTC, OPC, GOI, SGC, NPL, etc.)',
      actual: companyType,
      message: `Positions 13–15 company classification code "${companyType}" is not recognized.`,
    });
  } else if (companyTypeEntry.note) {
    warnings.push(`${companyType}: ${companyTypeEntry.note}`);
  }

  if (!ASCII_DIGITS.test(registrationNumber)) {
    issues.push({
      segment: 'Registration number',
      position: '16–21',
      expected: '6 ASCII digits (0–9)',
      actual: registrationNumber,
      message: `Positions 16–21 must be a 6-digit registration serial number, found "${registrationNumber}".`,
    });
  }

  // Soft semantic consistency warning (does not fail syntactic validation)
  if (listingStatus === 'L' && (companyType === 'PTC' || companyType === 'OPC')) {
    warnings.push(
      `Unusual combination: Listed ("L") with ${companyType} (${companyTypeEntry?.label ?? companyType}). Private and One Person Companies are normally Unlisted ("U").`,
    );
  }

  const isValid = issues.length === 0;

  const cinSegments: CinSegments = {
    listingStatus,
    listingLabel: listingEntry?.label ?? null,
    industryCode,
    stateCode,
    stateLabel: stateEntry?.label ?? null,
    stateNote: stateEntry?.note,
    incorporationYear,
    companyType,
    companyTypeLabel: companyTypeEntry?.label ?? null,
    registrationNumber,
  };

  return {
    entry,
    kind: 'CIN',
    isValid,
    statusLabel: isValid ? 'Format valid' : 'Format invalid',
    // Only surface decoded metadata when every validation check passed
    details: isValid
      ? {
          entityType: 'Company',
          listingStatus: listingEntry.label,
          state: `${stateEntry.label} (${stateCode})`,
          incorporationYear,
          companyType: `${companyTypeEntry.label} (${companyType})`,
          industryCode,
          registrationNumber,
        }
      : null,
    cinSegments,
    issues,
    warnings,
  };
}
