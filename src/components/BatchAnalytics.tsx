import { ValidationResult } from '../types/identifier';

interface DonutSegment {
  label: string;
  count: number;
  color: string;
}

interface BatchAnalyticsProps {
  results: ValidationResult[];
}

function pct(count: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((count / total) * 100);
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

  const validationSegments: DonutSegment[] = [
    { label: 'Valid format', count: cleanValid, color: '#15803d' },
    { label: 'Needs review', count: needsReview, color: '#d99b26' },
    { label: 'Invalid', count: invalid, color: '#dc2626' },
  ];

  const distributionSegments: DonutSegment[] = [
    { label: 'CIN', count: cinCount, color: '#0b1633' },
    { label: 'LLPIN', count: llpinCount, color: '#0f766e' },
    { label: 'Unknown', count: unknownCount, color: '#94a3b8' },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <AnalyticsCard
        title="Validation Analytics"
        subtitle="Current batch"
        total={total}
        centerValue={`${pct(cleanValid, total)}%`}
        centerLabel="Valid"
        segments={validationSegments}
      />

      <AnalyticsCard
        title="Identifier Distribution"
        subtitle="CIN vs LLPIN"
        total={total}
        centerValue={`${pct(cinCount, total)}%`}
        centerLabel="CIN"
        segments={distributionSegments}
      />
    </div>
  );
}

interface AnalyticsCardProps {
  title: string;
  subtitle: string;
  total: number;
  centerValue: string;
  centerLabel: string;
  segments: DonutSegment[];
}

function AnalyticsCard({
  title,
  subtitle,
  total,
  centerValue,
  centerLabel,
  segments,
}: AnalyticsCardProps) {
  const size = 112;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <section
      aria-label={title}
      className="print-reset-shadow rounded-xl border hairline bg-surface p-5"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-medium text-ink-primary">{title}</h2>
        <span className="text-xs text-ink-muted">{subtitle}</span>
      </div>

      <div className="mt-4 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
        {/* Crisp SVG donut chart (zero chart library overhead) */}
        <div className="relative h-[112px] w-[112px] shrink-0">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            role="img"
            aria-label={`${title}: ${centerValue} ${centerLabel}`}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#e9eef5"
              strokeWidth={stroke}
            />
            {segments.map((seg) => {
              if (seg.count === 0) return null;
              const segLen = (seg.count / total) * circumference;
              const dashArray = `${segLen} ${circumference - segLen}`;
              const dashOffset = -offset;
              offset += segLen;
              return (
                <circle
                  key={seg.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={stroke}
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                  className="transition-[stroke-dasharray,stroke-dashoffset] duration-300 ease-smooth"
                />
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-lg font-medium leading-none text-ink-primary tabular-nums">
              {centerValue}
            </span>
            <span className="mt-1 text-[11px] font-medium text-ink-muted">{centerLabel}</span>
          </div>
        </div>

        {/* Breakdown legend rows */}
        <dl className="w-full flex-1 space-y-2.5">
          {segments.map((seg) => {
            const share = pct(seg.count, total);
            return (
              <div key={seg.label} className="space-y-1">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <dt className="flex items-center gap-2 text-ink-secondary">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span>{seg.label}</span>
                  </dt>
                  <dd className="font-mono font-medium text-ink-primary tabular-nums">
                    {seg.count.toLocaleString()}{' '}
                    <span className="font-normal text-ink-muted">({share}%)</span>
                  </dd>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-smooth"
                    style={{
                      width: `${(seg.count / total) * 100}%`,
                      backgroundColor: seg.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
