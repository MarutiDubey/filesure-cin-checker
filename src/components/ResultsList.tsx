import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  XCircle,
} from 'lucide-react';
import { ValidationResult } from '../types/identifier';
import { getQuickFixSuggestion } from '../lib/fixBatch';
import { CinAnatomyStrip } from './CinAnatomyStrip';
import { HighlightText } from './HighlightText';

const PAGE_SIZE_OPTIONS = [25, 50, 100] as const;

type SortField = 'line' | 'identifier' | 'status' | 'state' | 'year';
type SortDirection = 'asc' | 'desc';

interface ResultsListProps {
  results: ValidationResult[];
  searchQuery: string;
  page: number;
  onPageChange: (nextPage: number) => void;
  onNotifyCopy?: (value: string) => void;
  onQuickFix?: (lineNumber: number, replacement: string) => void;
}

function compareResults(a: ValidationResult, b: ValidationResult, field: SortField): number {
  switch (field) {
    case 'line':
      return a.entry.lineNumber - b.entry.lineNumber;
    case 'identifier':
      return a.entry.normalized.localeCompare(b.entry.normalized);
    case 'status':
      return Number(b.isValid) - Number(a.isValid);
    case 'state':
      return (a.details?.state ?? 'zzz').localeCompare(b.details?.state ?? 'zzz');
    case 'year': {
      const ay = a.details && /^[0-9]{4}$/.test(a.details.incorporationYear)
        ? Number(a.details.incorporationYear)
        : 9999;
      const by = b.details && /^[0-9]{4}$/.test(b.details.incorporationYear)
        ? Number(b.details.incorporationYear)
        : 9999;
      return ay - by;
    }
  }
}

export function ResultsList({
  results,
  searchQuery,
  page,
  onPageChange,
  onNotifyCopy,
  onQuickFix,
}: ResultsListProps) {
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => new Set());
  const [sortField, setSortField] = useState<SortField>('line');
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const [pageSize, setPageSize] = useState<number>(50);

  const sortedResults =
    sortField === 'line' && sortDir === 'asc'
      ? results
      : [...results].sort((a, b) => {
          const base = compareResults(a, b, sortField);
          return sortDir === 'asc' ? base : -base;
        });

  const totalPages = Math.max(1, Math.ceil(sortedResults.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageItems = sortedResults.slice(startIndex, startIndex + pageSize);

  function toggleRow(key: string) {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  function handleExpandAllVisible() {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      for (const r of pageItems) {
        next.add(`${r.entry.lineNumber}-${r.entry.normalized}`);
      }
      return next;
    });
  }

  function handleCollapseAll() {
    setExpandedKeys(new Set());
  }

  const allVisibleExpanded =
    pageItems.length > 0 &&
    pageItems.every((r) => expandedKeys.has(`${r.entry.lineNumber}-${r.entry.normalized}`));

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    onPageChange(1);
  }

  return (
    <div className="print-reset-shadow rounded-xl border hairline bg-surface">
      <div className="no-print flex items-center justify-between border-b hairline bg-canvas/55 px-5 py-2 text-xs text-ink-muted">
        <span className="font-mono tabular-nums">
          {pageItems.length} shown
          {expandedKeys.size > 0 ? ` · ${expandedKeys.size} expanded` : ''}
        </span>
        <div className="flex items-center gap-3">
          {expandedKeys.size > 0 && (
            <button
              type="button"
              onClick={handleCollapseAll}
              className="font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded"
            >
              Collapse all
            </button>
          )}
          {!allVisibleExpanded && (
            <button
              type="button"
              onClick={handleExpandAllVisible}
              className="font-medium text-accent transition-colors duration-150 ease-smooth hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded"
            >
              Expand all
            </button>
          )}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b hairline bg-canvas/80 text-xs font-medium text-ink-muted">
              <SortableTh label="#" field="line" activeField={sortField} dir={sortDir} onSort={handleSort} className="w-14 pl-5 pr-2" />
              <SortableTh label="Identifier" field="identifier" activeField={sortField} dir={sortDir} onSort={handleSort} className="min-w-[230px] px-3" />
              <SortableTh label="Status" field="status" activeField={sortField} dir={sortDir} onSort={handleSort} className="px-3" />
              <th className="py-3 px-3 font-medium">Entity</th>
              <SortableTh label="State" field="state" activeField={sortField} dir={sortDir} onSort={handleSort} className="px-3" />
              <SortableTh label="Year" field="year" activeField={sortField} dir={sortDir} onSort={handleSort} className="px-3" />
              <th className="py-3 px-3 font-medium">Type</th>
              <th className="no-print py-3 pl-2 pr-5 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(15,23,42,0.06)]">
            {pageItems.map((result) => {
              const rowKey = `${result.entry.lineNumber}-${result.entry.normalized}`;
              const isExpanded = expandedKeys.has(rowKey);
              return (
                <DesktopRow
                  key={rowKey}
                  result={result}
                  searchQuery={searchQuery}
                  isExpanded={isExpanded}
                  onToggle={() => toggleRow(rowKey)}
                  onNotifyCopy={onNotifyCopy}
                  onQuickFix={onQuickFix}
                />
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <div className="divide-y divide-[rgba(15,23,42,0.08)] md:hidden">
        {pageItems.map((result) => {
          const rowKey = `${result.entry.lineNumber}-${result.entry.normalized}`;
          const isExpanded = expandedKeys.has(rowKey);
          return (
            <MobileCard
              key={rowKey}
              result={result}
              searchQuery={searchQuery}
              isExpanded={isExpanded}
              onToggle={() => toggleRow(rowKey)}
              onNotifyCopy={onNotifyCopy}
              onQuickFix={onQuickFix}
            />
          );
        })}
      </div>

      {/* Pagination + page size selector */}
      {(totalPages > 1 || results.length > 25) && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t hairline px-5 py-3 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono tabular-nums">
              Showing {startIndex + 1}–{Math.min(startIndex + pageSize, results.length)} of{' '}
              {results.length.toLocaleString()}
            </span>
            <label className="inline-flex items-center gap-1.5">
              <span>Per page</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  onPageChange(1);
                }}
                className="h-7 rounded-md border hairline bg-surface px-2 font-mono text-xs text-ink-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {totalPages > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => onPageChange(safePage - 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border hairline bg-surface text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="px-2 font-mono tabular-nums text-ink-secondary">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => onPageChange(safePage + 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border hairline bg-surface text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface SortableThProps {
  label: string;
  field: SortField;
  activeField: SortField;
  dir: SortDirection;
  onSort: (field: SortField) => void;
  className?: string;
}

function SortableTh({ label, field, activeField, dir, onSort, className = '' }: SortableThProps) {
  const isActive = activeField === field;
  return (
    <th
      className={`py-3 font-medium ${className}`}
      aria-sort={isActive ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'}
    >
      <button
        type="button"
        onClick={() => onSort(field)}
        className={`inline-flex items-center gap-1 transition-colors duration-150 ease-smooth hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded ${
          isActive ? 'text-ink-primary' : 'text-ink-muted'
        }`}
      >
        <span>{label}</span>
        {isActive ? (
          dir === 'asc' ? (
            <ArrowUp className="h-3 w-3 text-accent" strokeWidth={1.75} />
          ) : (
            <ArrowDown className="h-3 w-3 text-accent" strokeWidth={1.75} />
          )
        ) : (
          <ArrowUpDown className="h-3 w-3 opacity-45" strokeWidth={1.5} />
        )}
      </button>
    </th>
  );
}

interface RowProps {
  result: ValidationResult;
  searchQuery: string;
  isExpanded: boolean;
  onToggle: () => void;
  onNotifyCopy?: (value: string) => void;
  onQuickFix?: (lineNumber: number, replacement: string) => void;
}

function InlineCopyButton({
  value,
  onNotifyCopy,
}: {
  value: string;
  onNotifyCopy?: (value: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(event: React.MouseEvent) {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onNotifyCopy?.(value);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${value}` : `Copy ${value}`}
      title={copied ? 'Copied' : 'Copy identifier'}
      className="no-print inline-flex h-8 w-8 items-center justify-center rounded-lg border hairline bg-surface text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#138808]" strokeWidth={1.85} />
      ) : (
        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
      )}
    </button>
  );
}

function DesktopRow({
  result,
  searchQuery,
  isExpanded,
  onToggle,
  onNotifyCopy,
  onQuickFix,
}: RowProps) {
  const { entry, isValid, details, issues, warnings, statusLabel, cinSegments, kind } = result;
  const isNumericYear = details ? /^[0-9]{4}$/.test(details.incorporationYear) : false;
  const quickFix = getQuickFixSuggestion(result);
  const rowTone = !isValid && kind !== 'UNKNOWN' ? 'bg-red-50/55 hover:bg-red-50/85' : 'hover:bg-canvas/70';

  return (
    <>
      <tr
        onClick={onToggle}
        className={`cursor-pointer transition-colors duration-150 ease-smooth ${
          isExpanded ? 'bg-canvas/80' : rowTone
        }`}
      >
        <td className="py-3.5 pl-5 pr-2 font-mono text-[13px] text-ink-muted tabular-nums">
          {entry.lineNumber}
        </td>
        <td className="py-3.5 px-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[13px] font-semibold text-ink-primary tabular-nums">
              <HighlightText text={entry.normalized} query={searchQuery} />
            </span>
          </div>
          {!isValid && issues.length > 0 && (
            <p className="mt-1 text-xs leading-snug text-ink-secondary">
              <HighlightText text={issues[0].message} query={searchQuery} />
              {issues.length > 1 ? ` (+${issues.length - 1} more)` : ''}
            </p>
          )}
        </td>
        <td className="py-3.5 px-3 whitespace-nowrap">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusBadge
              isValid={isValid}
              label={statusLabel}
              hasWarnings={warnings.length > 0}
              isUnknown={kind === 'UNKNOWN'}
            />
            {entry.isDuplicate && (
              <span className="rounded-md bg-status-warnSoft px-1.5 py-0.5 text-[11px] font-medium text-status-warn">
                Dup #{entry.duplicateOfLine}
              </span>
            )}
          </div>
        </td>
        <td className="py-3.5 px-3 whitespace-nowrap text-ink-secondary">
          {details ? details.entityType : kind === 'UNKNOWN' ? '—' : kind === 'CIN' ? 'Company' : 'LLP'}
        </td>
        <td className="py-3.5 px-3 whitespace-nowrap text-ink-secondary">
          {details ? (
            <HighlightText
              text={
                cinSegments?.stateCode
                  ? `${cinSegments.stateLabel} (${cinSegments.stateCode})`
                  : details.state
              }
              query={searchQuery}
            />
          ) : (
            '—'
          )}
        </td>
        <td
          className={`py-3.5 px-3 whitespace-nowrap ${
            isNumericYear ? 'font-mono text-[13px] text-ink-secondary tabular-nums' : 'text-ink-muted'
          }`}
        >
          {details ? (
            isNumericYear ? (
              <HighlightText text={details.incorporationYear} query={searchQuery} />
            ) : (
              '—'
            )
          ) : (
            '—'
          )}
        </td>
        <td className="py-3.5 px-3">
          {details ? (
            cinSegments?.companyType ? (
              <div className="leading-tight">
                <span className="font-mono text-xs font-semibold text-ink-primary">
                  <HighlightText text={cinSegments.companyType} query={searchQuery} />
                </span>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  <HighlightText text={cinSegments.companyTypeLabel ?? ''} query={searchQuery} />
                </p>
              </div>
            ) : (
              <div className="leading-tight">
                <span className="font-mono text-xs font-semibold text-ink-primary">LLP</span>
                <p className="mt-0.5 text-[11px] text-ink-muted">Domestic</p>
              </div>
            )
          ) : (
            '—'
          )}
        </td>
        <td className="no-print py-3.5 pl-2 pr-5 text-right whitespace-nowrap">
          <div className="inline-flex items-center justify-end gap-1.5">
            {quickFix && onQuickFix ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickFix(entry.lineNumber, quickFix);
                }}
                className="rounded-lg border border-status-invalid/30 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-status-invalid transition-colors duration-150 ease-smooth hover:bg-[#138808] hover:border-[#138808] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138808]"
              >
                Fix → {quickFix}
              </button>
            ) : (
              <InlineCopyButton value={entry.normalized} onNotifyCopy={onNotifyCopy} />
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-expanded={isExpanded}
              aria-label={isExpanded ? 'Hide breakdown' : 'Show breakdown'}
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </td>
      </tr>

      {isExpanded && (
        <tr className="bg-canvas/55">
          <td colSpan={8} className="px-5 py-4">
            <ExpandedDetails result={result} onNotifyCopy={onNotifyCopy} />
          </td>
        </tr>
      )}
    </>
  );
}

function MobileCard({
  result,
  searchQuery,
  isExpanded,
  onToggle,
  onNotifyCopy,
  onQuickFix,
}: RowProps) {
  const { entry, isValid, details, issues, warnings, statusLabel } = result;
  const isNumericYear = details ? /^[0-9]{4}$/.test(details.incorporationYear) : false;
  const quickFix = getQuickFixSuggestion(result);

  return (
    <div className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              #{entry.lineNumber}
            </span>
            <span className="break-all font-mono text-sm font-medium text-ink-primary tabular-nums">
              <HighlightText text={entry.normalized} query={searchQuery} />
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge
              isValid={isValid}
              label={statusLabel}
              hasWarnings={warnings.length > 0}
              isUnknown={result.kind === 'UNKNOWN'}
            />
            {entry.isDuplicate && (
              <span className="rounded bg-status-warnSoft px-1.5 py-0.5 text-[11px] font-medium text-status-warn">
                Duplicate of #{entry.duplicateOfLine}
              </span>
            )}
            {quickFix && onQuickFix && (
              <button
                type="button"
                onClick={() => onQuickFix(entry.lineNumber, quickFix)}
                className="no-print rounded border border-[#138808]/40 bg-[#f0fdf4] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#138808] hover:bg-[#138808] hover:text-white"
              >
                Fix → {quickFix}
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border hairline bg-surface text-ink-muted"
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Hide breakdown' : 'Show breakdown'}
        >
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {details && (
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div>
            <dt className="text-ink-muted">Entity</dt>
            <dd className="text-ink-primary">{details.entityType}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Listed</dt>
            <dd className="text-ink-primary">{details.listingStatus}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">State</dt>
            <dd className="text-ink-primary">{details.state}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Year</dt>
            <dd
              className={
                isNumericYear ? 'font-mono text-ink-primary tabular-nums' : 'text-ink-muted'
              }
            >
              {details.incorporationYear}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink-muted">Type</dt>
            <dd className="text-ink-primary">{details.companyType}</dd>
          </div>
        </dl>
      )}

      {!isValid && !isExpanded && issues.length > 0 && (
        <p className="mt-2.5 text-xs leading-snug text-status-invalid">{issues[0].message}</p>
      )}

      {isExpanded && (
        <div className="mt-3 border-t hairline pt-3">
          <ExpandedDetails result={result} onNotifyCopy={onNotifyCopy} />
        </div>
      )}
    </div>
  );
}

function StatusBadge({
  isValid,
  label,
  hasWarnings,
  isUnknown = false,
}: {
  isValid: boolean;
  label: string;
  hasWarnings: boolean;
  isUnknown?: boolean;
}) {
  if (isUnknown) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-600 px-2.5 py-0.5 text-xs font-medium text-white">
        <span>{label}</span>
      </span>
    );
  }

  if (isValid) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-[#138808] ring-1 ring-inset ring-[#138808]/20">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
          <span>{label}</span>
        </span>
        {hasWarnings && (
          <span
            className="inline-flex items-center gap-1 rounded-full bg-[#eef0e6] px-2 py-0.5 text-[11px] font-medium text-[#3d4433]"
            title="Expand row to view note"
          >
            <span>Note</span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-status-invalid px-2.5 py-0.5 text-xs font-medium text-white">
      <XCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
      <span>{label}</span>
    </span>
  );
}

function ExpandedDetails({
  result,
  onNotifyCopy,
}: {
  result: ValidationResult;
  onNotifyCopy?: (value: string) => void;
}) {
  const { cinSegments, issues, warnings, entry, kind, isValid } = result;
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(entry.normalized);
      setCopied(true);
      onNotifyCopy?.(entry.normalized);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  }

  return (
    <div className="space-y-3">
      {cinSegments && <CinAnatomyStrip segments={cinSegments} issues={issues} />}

      {kind === 'LLPIN' && isValid && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-lg border hairline bg-canvas px-3 py-2.5">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Alphabetic prefix</span>
              <span className="font-mono text-[11px] tabular-nums">[1–3]</span>
            </div>
            <div className="mt-1.5 font-mono text-[15px] font-medium text-ink-primary">
              {entry.normalized.slice(0, 3)}
            </div>
            <div className="mt-1 text-xs text-ink-secondary">Chronological series</div>
          </div>
          <div className="rounded-lg border hairline bg-canvas px-3 py-2.5">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Separator</span>
              <span className="font-mono text-[11px] tabular-nums">[4]</span>
            </div>
            <div className="mt-1.5 font-mono text-[15px] font-medium text-ink-primary">-</div>
            <div className="mt-1 text-xs text-ink-secondary">Required hyphen</div>
          </div>
          <div className="rounded-lg border hairline bg-canvas px-3 py-2.5">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Sequence number</span>
              <span className="font-mono text-[11px] tabular-nums">[5–8]</span>
            </div>
            <div className="mt-1.5 font-mono text-[15px] font-medium tabular-nums text-ink-primary">
              {entry.normalized.slice(4, 8)}
            </div>
            <div className="mt-1 text-xs text-ink-secondary">Does not encode state or year</div>
          </div>
        </div>
      )}

      {issues.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-ink-primary">Issues found</p>
          <ul className="space-y-1 text-xs text-status-invalid">
            {issues.map((issue, idx) => (
              <li key={`${issue.segment}-${idx}`} className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span>
                  <span className="font-medium">{issue.segment}:</span> {issue.message}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-ink-primary">Notes</p>
          <ul className="space-y-1 text-xs text-status-warn">
            {warnings.map((warning, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span>{warning}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t hairline pt-3">
        <span className="text-xs text-ink-muted">
          Raw input: <span className="font-mono text-ink-secondary">{entry.raw}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border hairline bg-surface px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-status-valid" strokeWidth={1.5} />
              <span className="text-status-valid">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
              <span>Copy ID</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
