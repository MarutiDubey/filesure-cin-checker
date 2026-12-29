import { CinSegments, ValidationIssue } from '../types/identifier';

interface CinAnatomyStripProps {
  segments: CinSegments;
  issues?: ValidationIssue[];
}

interface SegmentSpec {
  key: string;
  position: string;
  label: string;
  value: string;
  meaning: string;
  matchSegment: string;
  sliceTone: string;
}

export function CinAnatomyStrip({ segments, issues = [] }: CinAnatomyStripProps) {
  const invalidSegments = new Set(issues.map((i) => i.segment));

  const items: SegmentSpec[] = [
    {
      key: 'listing',
      position: '1',
      label: 'Listing',
      value: segments.listingStatus,
      meaning: segments.listingLabel ?? 'Invalid code',
      matchSegment: 'Listing status',
      sliceTone: 'border-b-2 border-[#1e3a8a]',
    },
    {
      key: 'industry',
      position: '2–6',
      label: 'NIC code',
      value: segments.industryCode,
      meaning: invalidSegments.has('Industry (NIC) code') ? '5 digits required' : 'Industry activity',
      matchSegment: 'Industry (NIC) code',
      sliceTone: 'border-b-2 border-[#334155]',
    },
    {
      key: 'state',
      position: '7–8',
      label: 'State / RoC',
      value: segments.stateCode,
      meaning: segments.stateLabel ?? 'Unrecognized code',
      matchSegment: 'State / RoC code',
      sliceTone: 'border-b-2 border-[#0f766e]',
    },
    {
      key: 'year',
      position: '9–12',
      label: 'Year',
      value: segments.incorporationYear,
      meaning: invalidSegments.has('Incorporation year') ? 'Invalid year' : 'Incorporation',
      matchSegment: 'Incorporation year',
      sliceTone: 'border-b-2 border-[#475569]',
    },
    {
      key: 'type',
      position: '13–15',
      label: 'Company type',
      value: segments.companyType,
      meaning: segments.companyTypeLabel ?? 'Unrecognized code',
      matchSegment: 'Company type',
      sliceTone: 'border-b-2 border-[#b45309]',
    },
    {
      key: 'reg',
      position: '16–21',
      label: 'Reg. number',
      value: segments.registrationNumber,
      meaning: invalidSegments.has('Registration number') ? '6 digits required' : 'RoC serial no.',
      matchSegment: 'Registration number',
      sliceTone: 'border-b-2 border-[#64748b]',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Live sliced CIN ribbon — directly links characters to their segment meanings */}
      <div
        className="flex flex-wrap items-end gap-x-1 gap-y-2 rounded-lg bg-canvas px-4 py-3.5"
        aria-label="CIN character breakdown"
      >
        {items.map((item) => {
          const hasError = invalidSegments.has(item.matchSegment);
          return (
            <div key={item.key} className="flex flex-col items-center">
              <span
                className={`px-1.5 pb-1 font-mono text-base font-medium tracking-[0.06em] tabular-nums sm:text-lg ${
                  hasError
                    ? 'border-b-2 border-status-invalid text-status-invalid'
                    : `${item.sliceTone} text-ink-primary`
                }`}
              >
                {item.value}
              </span>
              {hasError ? (
                <span
                  aria-label={`Error at positions ${item.position}`}
                  className="mt-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-status-invalid whitespace-nowrap"
                >
                  {'^'.repeat(item.value.length)}
                </span>
              ) : (
                <span className="mt-1 text-[11px] font-medium text-ink-muted whitespace-nowrap">
                  {item.position}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Clean ledger breakdown grid (no nested rounded box clutter) */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-3 border-t hairline pt-3 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item) => {
          const hasError = invalidSegments.has(item.matchSegment);
          return (
            <div key={item.key} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 text-xs text-ink-muted">
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[11px] tabular-nums">
                  {item.position}
                </span>
              </div>
              <div
                className={`mt-0.5 font-mono text-[15px] font-medium tabular-nums ${
                  hasError ? 'text-status-invalid' : 'text-ink-primary'
                }`}
              >
                {item.value}
              </div>
              <div
                className={`mt-0.5 text-xs leading-snug ${
                  hasError ? 'text-status-invalid' : 'text-ink-secondary'
                }`}
              >
                {item.meaning}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
