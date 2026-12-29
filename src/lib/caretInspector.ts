import {
  COMPANY_TYPE_CODES,
  LISTING_STATUS_CODES,
  STATE_CODES,
} from '../data/mcaCodes';

export interface CaretInfo {
  lineNumber: number;
  column: number; // 1-indexed inside the trimmed value
  lineLength: number;
  kind: 'CIN' | 'LLPIN' | 'EMPTY';
  segmentLabel: string;
  positionRange: string;
  decodedHint: string;
  isError: boolean;
}

/**
 * Inspects the user's textarea cursor position and identifies which CIN or LLPIN
 * segment they are currently editing — with live decoded meaning or error hints.
 */
export function inspectCaret(text: string, selectionStart: number): CaretInfo | null {
  const safeOffset = Math.max(0, Math.min(selectionStart, text.length));
  const before = text.slice(0, safeOffset);
  const linesBefore = before.split(/\r?\n/);
  const lineNumber = linesBefore.length;
  const allLines = text.split(/\r?\n/);
  const rawLine = allLines[lineNumber - 1] ?? '';

  const leadingSpaces = rawLine.length - rawLine.trimStart().length;
  const trimmed = rawLine.trim();
  const normalized = trimmed.toUpperCase();

  if (!trimmed) {
    return {
      lineNumber,
      column: 1,
      lineLength: 0,
      kind: 'EMPTY',
      segmentLabel: 'Blank line',
      positionRange: '—',
      decodedHint: 'Type a 21-char CIN or LLPIN (AAA-1234)',
      isError: false,
    };
  }

  const rawCol = linesBefore[linesBefore.length - 1].length;
  const col = Math.max(1, Math.min(rawCol - leadingSpaces + 1, trimmed.length));

  // Treat short hyphenated IDs (or exact 7-char AAAnnnn) as LLPIN while typing
  const looksLikeLlpin =
    normalized.includes('-') || /^[A-Z]{3}[0-9]{0,4}$/.test(normalized);

  if (looksLikeLlpin && normalized.length <= 10) {
    if (col <= 3) {
      const prefix = normalized.slice(0, 3);
      const valid = /^[A-Z]{1,3}$/.test(prefix);
      return {
        lineNumber,
        column: col,
        lineLength: normalized.length,
        kind: 'LLPIN',
        segmentLabel: 'Prefix',
        positionRange: '1–3',
        decodedHint: valid ? '3 uppercase letters (chronological series)' : 'Letters A–Z only',
        isError: !valid,
      };
    }
    if (col === 4) {
      const isHyphen = normalized[3] === '-';
      return {
        lineNumber,
        column: col,
        lineLength: normalized.length,
        kind: 'LLPIN',
        segmentLabel: 'Separator',
        positionRange: '4',
        decodedHint: isHyphen ? 'Required hyphen separator' : 'Expected hyphen "-" here',
        isError: !isHyphen,
      };
    }
    const suffix = normalized.slice(4, 8);
    const valid = /^[0-9]{1,4}$/.test(suffix);
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'LLPIN',
      segmentLabel: 'Sequence number',
      positionRange: '5–8',
      decodedHint: valid
        ? '4 digits (does not encode state or year)'
        : 'Digits 0–9 only',
      isError: !valid,
    };
  }

  // Otherwise inspect as a 21-character CIN
  if (col === 1) {
    const ch = normalized[0];
    const entry = LISTING_STATUS_CODES[ch];
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'CIN',
      segmentLabel: 'Listing status',
      positionRange: '1',
      decodedHint: entry ? `${ch} = ${entry.label}` : 'Expected L (Listed) or U (Unlisted)',
      isError: !entry,
    };
  }

  if (col <= 6) {
    const nic = normalized.slice(1, 6);
    const valid = /^[0-9]+$/.test(nic);
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'CIN',
      segmentLabel: 'NIC industry code',
      positionRange: '2–6',
      decodedHint: valid ? '5-digit activity classification' : 'Digits 0–9 only',
      isError: !valid,
    };
  }

  if (col <= 8) {
    const state = normalized.slice(6, 8);
    const entry = state.length === 2 ? STATE_CODES[state] : undefined;
    const isAlpha = /^[A-Z]{1,2}$/.test(state);
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'CIN',
      segmentLabel: 'State / RoC code',
      positionRange: '7–8',
      decodedHint: entry
        ? `${state} = ${entry.label}`
        : state.length < 2 && isAlpha
          ? 'Enter 2-letter state code'
          : `Unrecognized state code "${state}"`,
      isError: state.length === 2 ? !entry : !isAlpha,
    };
  }

  if (col <= 12) {
    const yr = normalized.slice(8, 12);
    const currentYear = new Date().getFullYear();
    const isDigits = /^[0-9]+$/.test(yr);
    const complete = yr.length === 4;
    const yrNum = Number(yr);
    const valid = isDigits && (!complete || (yrNum >= 1850 && yrNum <= currentYear));
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'CIN',
      segmentLabel: 'Incorporation year',
      positionRange: '9–12',
      decodedHint: !isDigits
        ? '4 digits required (1850–present)'
        : complete && !valid
          ? `Year ${yr} out of valid range (1850–${currentYear})`
          : '4-digit year of incorporation',
      isError: !valid,
    };
  }

  if (col <= 15) {
    const type = normalized.slice(12, 15);
    const entry = type.length === 3 ? COMPANY_TYPE_CODES[type] : undefined;
    const isAlpha = /^[A-Z]{1,3}$/.test(type);
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'CIN',
      segmentLabel: 'Company type',
      positionRange: '13–15',
      decodedHint: entry
        ? `${type} = ${entry.label}`
        : type.length < 3 && isAlpha
          ? 'Enter 3-letter type (PLC, PTC, OPC…)'
          : `Unrecognized type "${type}"`,
      isError: type.length === 3 ? !entry : !isAlpha,
    };
  }

  if (col <= 21) {
    const serial = normalized.slice(15, 21);
    const valid = /^[0-9]+$/.test(serial);
    return {
      lineNumber,
      column: col,
      lineLength: normalized.length,
      kind: 'CIN',
      segmentLabel: 'Registration number',
      positionRange: '16–21',
      decodedHint: valid ? '6-digit RoC serial number' : 'Digits 0–9 only',
      isError: !valid,
    };
  }

  return {
    lineNumber,
    column: col,
    lineLength: normalized.length,
    kind: 'CIN',
    segmentLabel: 'Too long',
    positionRange: `${col} > 21`,
    decodedHint: `CIN must be exactly 21 characters (${normalized.length - 21} extra)`,
    isError: true,
  };
}
