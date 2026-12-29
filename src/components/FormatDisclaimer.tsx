import { useEffect, useState } from 'react';
import { AlertTriangle, BookOpen, Search, X } from 'lucide-react';
import { COMPANY_TYPE_CODES, STATE_CODES } from '../data/mcaCodes';

export type ReferenceTab = 'overview' | 'types' | 'states';

interface FormatReferenceModalProps {
  initialTab?: ReferenceTab;
  onClose: () => void;
}

export function FormatReferenceModal({ initialTab = 'overview', onClose }: FormatReferenceModalProps) {
  const [activeTab, setActiveTab] = useState<ReferenceTab>(initialTab);
  const [stateSearch, setStateSearch] = useState('');

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const companyTypes = Object.entries(COMPANY_TYPE_CODES);
  const stateEntries = Object.entries(STATE_CODES).filter(([code, entry]) => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      code.toLowerCase().includes(q) ||
      entry.label.toLowerCase().includes(q) ||
      (entry.note ?? '').toLowerCase().includes(q)
    );
  });

  const tabs: { id: ReferenceTab; label: string; count?: number }[] = [
    { id: 'overview', label: 'CIN & LLPIN structure' },
    { id: 'types', label: 'Company types', count: companyTypes.length },
    { id: 'states', label: 'State / RoC codes', count: Object.keys(STATE_CODES).length },
  ];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0b1633]/65 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ref-modal-title"
      onClick={onClose}
    >
      <div
        className="fade-rise flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border hairline bg-surface shadow-[0_24px_64px_rgba(11,22,51,0.32)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dark navy modal header matching the FileSure masthead */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0b1633] px-5 py-4 text-white sm:px-6">
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d99b26]/15 ring-1 ring-[#d99b26]/40"
              aria-hidden="true"
            >
              <BookOpen className="h-4 w-4 text-[#f5c96b]" strokeWidth={1.6} />
            </div>
            <div>
              <h2 id="ref-modal-title" className="text-base font-medium sm:text-lg">
                MCA Format Reference Guide
              </h2>
              <p className="mt-0.5 text-xs text-slate-300 sm:text-[13px]">
                Segment rules, classification codes, and documented nuances used by this checker.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close format reference"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 transition-colors duration-150 ease-smooth hover:bg-white/[0.14] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c96b]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Tab strip with FileSure brass active indicator */}
        <div
          className="flex flex-nowrap items-center gap-1.5 overflow-x-auto border-b hairline bg-canvas px-5 py-2.5 sm:px-6"
          role="tablist"
          aria-label="Format reference sections"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d99b26] ${
                  isActive
                    ? 'border-[#d99b26] bg-[#f5c96b] text-[#0b1633]'
                    : 'hairline bg-surface text-ink-secondary hover:bg-raised hover:text-ink-primary'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'font-semibold text-[#0b1633]/80' : 'text-ink-muted'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Scrollable modal content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-ink-primary">
                  Corporate Identity Number (CIN) — 21 characters
                </h3>
                <p className="mt-1 text-xs leading-5 text-ink-secondary">
                  Issued by the Registrar of Companies (RoC) under the{' '}
                  <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-medium text-[#3d4433]">
                    Ministry of Corporate Affairs (MCA)
                  </span>
                  . Every segment is validated independently.
                </p>

                <div className="mt-3 overflow-x-auto rounded-xl border hairline">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b hairline bg-canvas text-ink-muted">
                        <th className="py-2.5 pl-3.5 pr-2 font-medium">Pos</th>
                        <th className="py-2.5 px-2 font-medium">Segment</th>
                        <th className="py-2.5 px-2 font-medium">Format</th>
                        <th className="py-2.5 pl-2 pr-3.5 font-medium">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(15,23,42,0.06)]">
                      {[
                        ['1', 'Listing status', 'L (Listed) or U (Unlisted)', 'L'],
                        ['2–6', 'Industry (NIC) code', '5 ASCII digits (0–9)', '17110'],
                        ['7–8', 'State / RoC code', '2 uppercase letters in MCA map', 'MH'],
                        ['9–12', 'Incorporation year', '4 digits (1850–current year)', '1973'],
                        ['13–15', 'Company type', '3 uppercase letters in MCA map', 'PLC'],
                        ['16–21', 'Registration number', '6 ASCII digits (RoC serial)', '019786'],
                      ].map(([pos, seg, fmt, ex]) => (
                        <tr key={pos}>
                          <td className="py-2.5 pl-3.5 pr-2 font-mono text-ink-muted tabular-nums">
                            {pos}
                          </td>
                          <td className="py-2.5 px-2 font-medium text-ink-primary">{seg}</td>
                          <td className="py-2.5 px-2 text-ink-secondary">{fmt}</td>
                          <td className="py-2.5 pl-2 pr-3.5 font-mono text-ink-primary tabular-nums">
                            {ex}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="border-t hairline pt-5">
                <h3 className="text-sm font-medium text-ink-primary">
                  Domestic LLPIN — 8 characters (including hyphen)
                </h3>
                <p className="mt-1 text-xs leading-5 text-ink-secondary">
                  Follows{' '}
                  <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-mono font-medium text-[#3d4433]">
                    AAA-1234
                  </span>{' '}
                  (3 uppercase ASCII letters, hyphen at position 4, 4 ASCII digits). LLPINs are
                  sequential and do <strong>not</strong> encode state, incorporation year, listing
                  status, or industry code. Foreign LLPs (
                  <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-mono font-medium text-[#3d4433]">
                    FLLPIN
                  </span>
                  ) are out of scope.
                </p>
              </div>

              <div className="rounded-xl border border-status-warn/25 bg-status-warnSoft px-4 py-3 text-xs leading-5 text-status-warn">
                <p className="flex items-center gap-1.5 font-medium">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                  <span>Format validation is not official MCA verification</span>
                </p>
                <p className="mt-1">
                  Passing these rules confirms syntactic format only — it does not prove that a
                  company or LLP is officially registered, compliant, or currently active.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'types' && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {companyTypes.map(([code, entry]) => (
                <div
                  key={code}
                  className="rounded-xl border hairline bg-canvas/70 px-3.5 py-3 text-xs"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="rounded bg-[#0b1633] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#f5c96b]">
                      {code}
                    </span>
                    <span className="font-medium text-ink-primary">{entry.label}</span>
                  </div>
                  {entry.note && (
                    <p className="mt-2 flex items-start gap-1.5 leading-snug text-status-warn">
                      <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={1.6} />
                      <span>{entry.note}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'states' && (
            <div className="space-y-4">
              <div className="relative max-w-xs">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  strokeWidth={1.5}
                />
                <input
                  type="search"
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  placeholder="Search state or code"
                  aria-label="Search state or RoC code"
                  className="h-9 w-full rounded-lg border hairline bg-canvas pl-8 pr-3 text-xs text-ink-primary placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {stateEntries.map(([code, entry]) => (
                  <div
                    key={code}
                    className="rounded-lg border hairline bg-canvas/60 px-3 py-2.5 text-xs"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono font-medium text-ink-primary">{code}</span>
                      <span className="text-ink-secondary">{entry.label}</span>
                    </div>
                    {entry.note && (
                      <p className="mt-1.5 text-[11px] leading-snug text-status-warn">
                        {entry.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              {stateEntries.length === 0 && (
                <p className="py-6 text-center text-xs text-ink-muted">
                  No state or RoC code matches &ldquo;{stateSearch}&rdquo;.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Modal footer */}
        <div className="flex items-center justify-between border-t hairline bg-canvas px-5 py-3 text-xs text-ink-muted sm:px-6">
          <span>Press Esc to close</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 items-center rounded-lg border hairline bg-surface px-3.5 text-xs font-medium text-ink-primary transition-colors duration-150 ease-smooth hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export function FormatDisclaimer() {
  return (
    <footer className="border-t hairline bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 py-6 text-[13px] leading-6 text-ink-muted sm:px-8 lg:px-10">
        <p className="font-medium text-ink-secondary">
          Format validation is not official MCA verification
        </p>
        <p className="mt-1 max-w-3xl">
          This tool checks syntactic format and decodes segments locally in your browser. A result
          marked <span className="font-medium text-status-valid">Format valid</span> does not
          confirm that a company or LLP is currently registered or active with the{' '}
          <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-medium text-[#3d4433]">
            Ministry of Corporate Affairs (MCA)
          </span>
          . Verify live entity status directly on the official{' '}
          <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-medium text-[#3d4433]">
            MCA portal
          </span>
          .
        </p>
      </div>
    </footer>
  );
}
