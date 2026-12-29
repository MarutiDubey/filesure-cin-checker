import { ValidationResult } from '../types/identifier';

/**
 * Returns a one-click safe repair suggestion when a malformed identifier has an
 * unambiguous formatting fix (currently: missing hyphen in domestic LLPIN).
 */
export function getQuickFixSuggestion(result: ValidationResult): string | null {
  if (result.isValid) return null;
  const val = result.entry.normalized;

  if (result.kind === 'LLPIN' && /^[A-Z]{3}[0-9]{4}$/.test(val)) {
    return `${val.slice(0, 3)}-${val.slice(3)}`;
  }

  return null;
}

/**
 * Cleans multiline input: trims surrounding whitespace, converts to uppercase,
 * drops empty lines, and optionally removes duplicates while preserving order.
 */
export function cleanBatchText(rawInput: string, removeDuplicates = false): string {
  if (!rawInput.trim()) return '';
  const lines = rawInput.split(/\r?\n/);
  const seen = new Set<string>();
  const cleaned: string[] = [];

  for (const line of lines) {
    const norm = line.trim().toUpperCase();
    if (!norm) continue;
    if (removeDuplicates) {
      if (seen.has(norm)) continue;
      seen.add(norm);
    }
    cleaned.push(norm);
  }

  return cleaned.join('\n');
}

/**
 * Checks whether the raw input benefits from one-click cleaning
 * (leading/trailing spaces, lowercase letters, or blank lines).
 */
export function needsBatchCleanup(rawInput: string): boolean {
  if (!rawInput.trim()) return false;
  const lines = rawInput.split(/\r?\n/);
  return lines.some((line) => {
    if (!line.trim()) return true;
    return line !== line.trim().toUpperCase();
  });
}

/**
 * Replaces a specific 1-indexed line in the raw multiline input.
 */
export function replaceLine(rawInput: string, lineNumber: number, replacement: string): string {
  const lines = rawInput.split(/\r?\n/);
  const idx = lineNumber - 1;
  if (idx < 0 || idx >= lines.length) return rawInput;
  lines[idx] = replacement;
  return lines.join('\n');
}
