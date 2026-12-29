import { ValidationResult } from '../types/identifier';

function escapeCsvCell(value: string): string {
  const safe = value.replace(/\r?\n/g, ' ');
  if (/[",]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function buildCsv(results: ValidationResult[]): string {
  const headers = [
    'Line',
    'Input',
    'Normalized',
    'Type',
    'Status',
    'DuplicateOfLine',
    'EntityType',
    'ListingStatus',
    'State',
    'IncorporationYear',
    'CompanyType',
    'IndustryCode',
    'RegistrationNumber',
    'Issues',
    'Warnings',
  ];

  const rows = results.map((r) => [
    String(r.entry.lineNumber),
    r.entry.raw.trim(),
    r.entry.normalized,
    r.kind,
    r.statusLabel,
    r.entry.duplicateOfLine ? String(r.entry.duplicateOfLine) : '',
    r.details?.entityType ?? '',
    r.details?.listingStatus ?? '',
    r.details?.state ?? '',
    r.details?.incorporationYear ?? '',
    r.details?.companyType ?? '',
    r.details?.industryCode ?? '',
    r.details?.registrationNumber ?? '',
    r.issues.map((i) => i.message).join(' | '),
    r.warnings.join(' | '),
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');
}

export function downloadCsv(results: ValidationResult[], filename = 'filesure-cin-llpin-results.csv'): void {
  const csv = buildCsv(results);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
