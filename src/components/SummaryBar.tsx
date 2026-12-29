import { Download, Printer, Search } from 'lucide-react';
import { BatchSummary } from '../types/identifier';
import { CountUp } from './CountUp';

export type ResultFilter = 'all' | 'valid' | 'invalid' | 'cin' | 'llpin' | 'duplicates';

interface SummaryBarProps {
  summary: BatchSummary;
  activeFilter: ResultFilter;
  searchQuery: string;
  onFilterChange: (filter: ResultFilter) => void;
  onSearchChange: (query: string) => void;
  onExportCsv: () => void;
  onRemoveDuplicates?: () => void;
}

export function SummaryBar({
  summary,
  activeFilter,
  searchQuery,
  onFilterChange,
  onSearchChange,
  onExportCsv,
  onRemoveDuplicates,
}: SummaryBarProps) {
  const filters: { id: ResultFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: summary.total },
    { id: 'valid', label: 'Valid', count: summary.validCount },
    { id: 'invalid', label: 'Invalid', count: summary.invalidCount },
    { id: 'cin', label: 'Companies', count: summary.companyCount },
    { id: 'llpin', label: 'LLPs', count: summary.llpCount },
    { id: 'duplicates', label: 'Duplicates', count: summary.duplicateCount },
  ];

  const validPct = summary.total > 0 ? Math.round((summary.validCount / summary.total) * 100) : 0;
  const invalidPct = summary.total > 0 ? Math.round((summary.invalidCount / summary.total) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Unified ledger summary strip instead of 4 identical SaaS boxes */}
      <div className="overflow-hidden rounded-xl border hairline bg-surface">
        <div className="grid grid-cols-2 divide-y divide-[rgba(15,23,42,0.08)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <LedgerStat
            label="Checked"
            value={summary.total}
            sublabel={`${summary.companyCount} companies, ${summary.llpCount} LLPs`}
            active={activeFilter === 'all'}
            onClick={() => onFilterChange('all')}
          />
          <LedgerStat
            label="Format valid"
            value={summary.validCount}
            sublabel={`${validPct}% of batch`}
            tone="valid"
            active={activeFilter === 'valid'}
            onClick={() => onFilterChange('valid')}
          />
          <LedgerStat
            label="Format invalid"
            value={summary.invalidCount}
            sublabel={`${invalidPct}% of batch`}
            tone="invalid"
            active={activeFilter === 'invalid'}
            onClick={() => onFilterChange('invalid')}
          />
          <LedgerStat
            label="Duplicates"
            value={summary.duplicateCount}
            sublabel={summary.duplicateCount > 0 ? 'Repeated lines' : 'None found'}
            tone={summary.duplicateCount > 0 ? 'warn' : 'neutral'}
            active={activeFilter === 'duplicates'}
            onClick={() => onFilterChange('duplicates')}
          />
        </div>

        {/* Hairline proportion bar pinned cleanly to bottom edge */}
        {summary.total > 0 && (
          <div
            className="flex h-1 w-full bg-raised"
            role="img"
            aria-label={`${validPct}% format valid, ${invalidPct}% format invalid`}
          >
            <div
              className="h-full bg-status-valid transition-[width] duration-300 ease-smooth"
              style={{ width: `${(summary.validCount / summary.total) * 100}%` }}
            />
            <div
              className="h-full bg-status-invalid transition-[width] duration-300 ease-smooth"
              style={{ width: `${(summary.invalidCount / summary.total) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Sticky filter tabs (FileSure brass active pill) + search + export + print */}
      <div className="no-print sticky top-0 z-20 flex flex-col gap-3 rounded-xl border hairline bg-surface/95 px-4 py-2.5 shadow-[0_6px_18px_rgba(11,22,51,0.12)] backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-nowrap items-center gap-1.5 overflow-x-auto"
          role="tablist"
          aria-label="Filter results"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter.id)}
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 ease-smooth active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b26] focus-visible:ring-offset-1 ${
                  isActive
                    ? 'border-[#d99b26] bg-[#f5c96b] text-[#0b1633] shadow-[0_1px_2px_rgba(11,22,51,0.12)]'
                    : 'hairline bg-surface text-ink-secondary hover:border-[#d99b26]/50 hover:bg-[#fef9ec] hover:text-[#0b1633]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'font-semibold text-[#0b1633]/80' : 'text-ink-muted'
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 pb-1 lg:pb-0">
          <div className="relative flex-1 sm:w-56 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.5}
            />
            <input
              id="results-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter results (Ctrl+K)"
              aria-label="Filter results"
              className="h-8 w-full rounded-md border hairline bg-surface pl-8 pr-3 text-sm text-ink-primary placeholder:text-ink-muted transition-colors duration-150 ease-smooth focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>

          {summary.duplicateCount > 0 && onRemoveDuplicates && (
            <button
              type="button"
              onClick={onRemoveDuplicates}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#d99b26]/50 bg-[#fef9ec] px-3 text-xs font-medium text-[#0b1633] transition-colors duration-150 ease-smooth hover:bg-[#f5c96b]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b26]"
            >
              <span>Remove duplicates</span>
            </button>
          )}

          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
          >
            <Download className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden h-8 shrink-0 items-center gap-1.5 rounded-md border hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 sm:inline-flex"
            aria-label="Print report"
          >
            <Printer className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            <span>Print</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface LedgerStatProps {
  label: string;
  value: number;
  sublabel: string;
  tone?: 'neutral' | 'valid' | 'invalid' | 'warn';
  active?: boolean;
  onClick: () => void;
}

function LedgerStat({
  label,
  value,
  sublabel,
  tone = 'neutral',
  active = false,
  onClick,
}: LedgerStatProps) {
  const valueColor =
    tone === 'valid'
      ? 'text-status-valid'
      : tone === 'invalid'
        ? 'text-status-invalid'
        : tone === 'warn'
          ? 'text-status-warn'
          : 'text-ink-primary';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-5 py-4 text-left transition-colors duration-150 ease-smooth hover:bg-canvas/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
        active ? 'bg-canvas' : 'bg-surface'
      }`}
    >
      <p className="text-xs font-medium text-ink-secondary">{label}</p>
      <p className={`mt-1.5 font-mono text-[30px] font-medium leading-none tabular-nums ${valueColor}`}>
        <CountUp value={value} />
      </p>
      <p className="mt-1.5 text-xs text-ink-muted">{sublabel}</p>
    </button>
  );
}
