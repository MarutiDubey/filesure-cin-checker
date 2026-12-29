export type IdentifierKind = 'CIN' | 'LLPIN' | 'UNKNOWN';

export type EntityType = 'Company' | 'LLP' | 'Unknown';

export interface ParsedEntry {
  lineNumber: number;
  raw: string;
  normalized: string;
  wasLowercase: boolean;
  hadSurroundingWhitespace: boolean;
  isDuplicate: boolean;
  duplicateOfLine: number | null;
}

export interface ValidationIssue {
  segment: string;
  position?: string;
  expected: string;
  actual: string;
  message: string;
}

export interface CinSegments {
  listingStatus: string;
  listingLabel: string | null;
  industryCode: string;
  stateCode: string;
  stateLabel: string | null;
  stateNote?: string;
  incorporationYear: string;
  companyType: string;
  companyTypeLabel: string | null;
  registrationNumber: string;
}

export interface ExtractedDetails {
  entityType: EntityType;
  listingStatus: string;
  state: string;
  incorporationYear: string;
  companyType: string;
  industryCode: string;
  registrationNumber: string;
}

export interface ValidationResult {
  entry: ParsedEntry;
  kind: IdentifierKind;
  isValid: boolean;
  /** Short human-readable summary for the row/card. */
  statusLabel: string;
  /** Extracted metadata — only populated when valid (or 'Not applicable' for LLP). */
  details: ExtractedDetails | null;
  /** Raw 6-part CIN segments for the interactive anatomy strip. */
  cinSegments?: CinSegments;
  /** Every structural or reference error discovered for this entry. */
  issues: ValidationIssue[];
  /** Non-fatal semantic or normalization notes (e.g., L + PTC, legacy code, lowercase). */
  warnings: string[];
}

export interface BatchSummary {
  total: number;
  validCount: number;
  invalidCount: number;
  companyCount: number;
  llpCount: number;
  unknownCount: number;
  duplicateCount: number;
}
