import { ValidationResult } from '../types/identifier';
import { ContextMeter } from './ContextMeter';

interface BatchAnalyticsProps {
  results: ValidationResult[];
}

export function BatchAnalytics({ results }: BatchAnalyticsProps) {
  const total = results.length;
  if (total === 0) return null;

  let cleanValid = 0;
  let needsReview = 0;
  let invalid = 0;

  let cinCount = 0;
  let llpinCount = 0;
  let unknownCount = 0;

  for (const r of results) {
    if (r.isValid) {
      if (r.warnings.length > 0) {
        needsReview += 1;
      } else {
        cleanValid += 1;
      }
    } else {
      invalid += 1;
    }

    if (r.kind === 'CIN') cinCount += 1;
    else if (r.kind === 'LLPIN') llpinCount += 1;
    else unknownCount += 1;
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <ContextMeter
        title="Validation Analytics"
        unitLabel="entries"
        limit={total}
        segments={48}
        defaultOpen={true}
        showRemaining={false}
        surfaceColor="#ffffff"
        color="#0f172a"
        duration={360}
        radius={14}
        items={[
          { label: 'Valid format', tokens: cleanValid, color: '#15803d' },
          { label: 'Needs review', tokens: needsReview, color: '#d99b26' },
          { label: 'Invalid', tokens: invalid, color: '#dc2626' },
        ]}
      />

      <ContextMeter
        title="Identifier Distribution"
        unitLabel="entries"
        limit={total}
        segments={48}
        defaultOpen={true}
        showRemaining={false}
        surfaceColor="#ffffff"
        color="#0f172a"
        duration={360}
        radius={14}
        items={[
          { label: 'CIN', tokens: cinCount, color: '#0b1633' },
          { label: 'LLPIN', tokens: llpinCount, color: '#0f766e' },
          { label: 'Unknown', tokens: unknownCount, color: '#94a3b8' },
        ]}
      />
    </div>
  );
}
