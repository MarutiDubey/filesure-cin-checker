import { ParsedEntry } from '../types/identifier';

/**
 * Splits multiline input into normalized entries while skipping blank lines
 * and preserving the original 1-indexed line number and duplicate origin.
 */
export function parseInput(rawInput: string): ParsedEntry[] {
  if (!rawInput) return [];

  const lines = rawInput.split(/\r?\n/);
  const seen = new Map<string, number>();
  const entries: ParsedEntry[] = [];

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    const lineNumber = i + 1;
    const normalized = trimmed.toUpperCase();
    const hadSurroundingWhitespace = trimmed.length !== rawLine.length;
    const wasLowercase = trimmed !== normalized;

    const firstSeenLine = seen.get(normalized);
    const isDuplicate = firstSeenLine !== undefined;
    if (!isDuplicate) {
      seen.set(normalized, lineNumber);
    }

    entries.push({
      lineNumber,
      raw: rawLine,
      normalized,
      wasLowercase,
      hadSurroundingWhitespace,
      isDuplicate,
      duplicateOfLine: isDuplicate ? firstSeenLine : null,
    });
  }

  return entries;
}
