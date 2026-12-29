import { useState } from 'react';
import { ValidationResult } from '../types/identifier';

interface Segment {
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
      if (r.warnings.length > 0) needsReview += 1;
      else cleanValid += 1;
    } else {
      invalid += 1;
    }

    if (r.kind === 'CIN') cinCount += 1;
    else if (r.kind === 'LLPIN') llpinCount += 1;
    else unknownCount += 1;
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <AnalyticsCard
        title="Validation Analytics"
        subtitle="Current batch"
        total={total}
        segments={[
          { label: 'Valid format', count: cleanValid, color: '#138808' },
          { label: 'Needs review', count: needsReview, color: '#d99b26' },
          { label: 'Invalid format', count: invalid, color: '#dc2626' },
        ]}
        defaultCenterLabel="Valid"
      />

      <AnalyticsCard
        title="Identifier Distribution"
        subtitle="CIN vs LLPIN"
        total={total}
        segments={[
          { label: 'Company CIN', count: cinCount, color: '#0b1633' },
          { label: 'Domestic LLPIN', count: llpinCount, color: '#0f766e' },
          { label: 'Unknown', count: unknownCount, color: '#94a3b8' },
        ]}
        defaultCenterLabel="CIN"
      />
    </div>
  );
}

interface AnalyticsCardProps {
  title: string;
  subtitle: string;
  total: number;
  segments: Segment[];
  defaultCenterLabel: string;
}

function AnalyticsCard({
  title,
  subtitle,
  total,
  segments,
  defaultCenterLabel,
}: AnalyticsCardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const size = 132;
  const stroke = 16;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const activeSeg = hoveredIndex !== null ? segments[hoveredIndex] : segments[0];
  const centerPct = `${pct(activeSeg.count, total)}%`;
  const centerLabel = hoveredIndex !== null ? activeSeg.label : defaultCenterLabel;

  let offset = 0;

  return (
    <section
      aria-label={title}
      className="print-reset-shadow rounded-xl border hairline bg-surface p-5 shadow-[0_2px_8px_rgba(11,22,51,0.05)]"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-[15px] font-semibold text-ink-primary">{title}</h2>
        <span className="text-xs text-ink-muted">{subtitle}</span>
      </div>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative h-[132px] w-[132px] shrink-0">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            role="img"
            aria-label={`${title}: ${centerPct} ${centerLabel}`}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#eef2f6"
              strokeWidth={stroke}
            />
            {segments.map((seg, idx) => {
              if (seg.count === 0) return null;
              const segLen = (seg.count / total) * circumference;
              const gap = segLen > 6 ? 2.5 : 0;
              const dashArray = `${Math.max(0, segLen - gap)} ${circumference - Math.max(0, segLen - gap)}`;
              const dashOffset = -offset;
              offset += segLen;
              const dimmed = hoveredIndex !== null && hoveredIndex !== idx;
              return (
                <circle
                  key={seg.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={hoveredIndex === idx ? stroke + 2 : stroke}
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                  style={{ opacity: dimmed ? 0.25 : 1 }}
                  className="cursor-pointer transition-[opacity,stroke-width,stroke-dasharray] duration-200 ease-smooth"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
            <span className="font-mono text-2xl font-semibold leading-none text-ink-primary tabular-nums">
              {centerPct}
            </span>
            <span className="mt-1.5 text-[11px] font-medium leading-tight text-ink-muted">
              {centerLabel}
            </span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-3" onMouseLeave={() => setHoveredIndex(null)}>
          {segments.map((seg, idx) => {
            const share = pct(seg.count, total);
            const isActive = hoveredIndex === idx;
            return (
              <button
                key={seg.label}
                type="button"
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                className={`block w-full rounded-lg px-2 py-1.5 text-left transition-colors duration-150 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive ? 'bg-canvas' : 'hover:bg-canvas/70'
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="flex items-center gap-2 font-medium text-ink-secondary">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span>{seg.label}</span>
                  </span>
                  <span className="font-mono tabular-nums">
                    <strong className="font-semibold text-ink-primary">
                      {seg.count.toLocaleString()}
                    </strong>{' '}
                    <span className="text-ink-muted">{share}%</span>
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#eef2f6]">
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-smooth"
                    style={{
                      width: `${(seg.count / total) * 100}%`,
                      backgroundColor: seg.color,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
