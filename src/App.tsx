import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { SAMPLE_IDENTIFIERS_TEXT } from './data/sampleIdentifiers';
import { checkIdentifiers, CheckBatchOutput } from './lib/checkIdentifiers';
import { cleanBatchText, replaceLine } from './lib/fixBatch';
import { downloadCsv } from './lib/exportResults';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { ResultFilter, SummaryBar } from './components/SummaryBar';
import { BatchAnalytics } from './components/BatchAnalytics';
import { Grainient } from './components/Grainient';
import { ResultsList } from './components/ResultsList';
import { MastheadSpecimen, NoFilterMatches, SpecimenId, SpecimenTabs } from './components/EmptyAndErrorStates';
import { FormatDisclaimer, FormatReferenceModal, ReferenceTab } from './components/FormatDisclaimer';

function countNonEmptyLines(text: string): number {
  if (!text.trim()) return 0;
  return text.split(/\r?\n/).filter((line) => line.trim().length > 0).length;
}

export default function App() {
  const [input, setInput] = useState('');
  const [batch, setBatch] = useState<CheckBatchOutput | null>(null);
  const [emptySubmitError, setEmptySubmitError] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ResultFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [referenceTab, setReferenceTab] = useState<ReferenceTab | null>(null);
  const [specimenId, setSpecimenId] = useState<SpecimenId>('plc');
  const [copiedToast, setCopiedToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const lineCount = countNonEmptyLines(input);

  function showCopyToast(value: string) {
    setCopiedToast(value);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedToast(null);
      toastTimerRef.current = null;
    }, 2200);
  }

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        const searchEl = document.getElementById('results-search-input');
        const targetEl = searchEl ?? document.getElementById('identifier-input');
        targetEl?.focus();
      }
    }
    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  function runValidation(text: string) {
    if (!text.trim()) {
      setEmptySubmitError(true);
      setBatch(null);
      return;
    }

    setEmptySubmitError(false);
    setBatch(checkIdentifiers(text));
    setActiveFilter('all');
    setSearchQuery('');
    setPage(1);
  }

  function handleInputChange(next: string) {
    setInput(next);
    if (emptySubmitError && next.trim()) {
      setEmptySubmitError(false);
    }
  }

  function handleLoadSample() {
    setInput(SAMPLE_IDENTIFIERS_TEXT);
    runValidation(SAMPLE_IDENTIFIERS_TEXT);
  }

  function handleCleanBatch() {
    const cleaned = cleanBatchText(input, false);
    setInput(cleaned);
    if (cleaned) {
      runValidation(cleaned);
    }
  }

  function handleRemoveDuplicates() {
    const deduped = cleanBatchText(input, true);
    setInput(deduped);
    if (deduped) {
      runValidation(deduped);
    }
  }

  function handleQuickFix(lineNumber: number, replacement: string) {
    const updated = replaceLine(input, lineNumber, replacement);
    setInput(updated);
    runValidation(updated);
  }

  function handleClear() {
    setInput('');
    setBatch(null);
    setEmptySubmitError(false);
    setActiveFilter('all');
    setSearchQuery('');
    setPage(1);
  }

  function handleFilterChange(nextFilter: ResultFilter) {
    setActiveFilter(nextFilter);
    setPage(1);
  }

  function handleSearchChange(nextQuery: string) {
    setSearchQuery(nextQuery);
    setPage(1);
  }

  const filteredResults = batch
    ? batch.results.filter((result) => {
        if (activeFilter === 'valid' && !result.isValid) return false;
        if (activeFilter === 'invalid' && result.isValid) return false;
        if (activeFilter === 'cin' && !(result.isValid && result.kind === 'CIN')) return false;
        if (activeFilter === 'llpin' && !(result.isValid && result.kind === 'LLPIN')) return false;
        if (activeFilter === 'duplicates' && !result.entry.isDuplicate) return false;

        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;

        const haystack = [
          result.entry.normalized,
          result.statusLabel,
          result.details?.state ?? '',
          result.details?.companyType ?? '',
          result.details?.incorporationYear ?? '',
          result.issues.map((i) => i.message).join(' '),
        ]
          .join(' ')
          .toLowerCase();

        return haystack.includes(q);
      })
    : [];

  return (
    <div className="relative flex min-h-screen flex-col bg-[#120f17] text-ink-primary">
      {/* Full-page Grainient WebGL2 background */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0"
      >
        <Grainient
          colors={['#120f17', '#2a0f0a', '#9a3412', '#f97316', '#fed7aa']}
          angle={55}
          flow={0.8}
          silk={0.35}
          grainAmount={0.08}
          dpr={1.5}
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
      {/* Transparent header + hero over the full-page Grainient background */}
      <div className="no-print relative overflow-hidden border-b border-white/10 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#120f17]/70 via-[#120f17]/35 to-transparent"
        />

        <div className="relative z-10">
          <Header onOpenReference={(tab) => setReferenceTab(tab)} />
        </div>

        {/* Registry masthead with subtle geometric seal watermark */}
        <section className="relative z-10 text-white">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -right-24 -top-24 z-0 h-[420px] w-[420px] text-[#f5c96b]/[0.21]"
          fill="none"
        >
          <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="144" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="24" stroke="currentColor" strokeWidth="1.2" />
          {Array.from({ length: 24 }, (_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x1 = 200 + Math.cos(angle) * 24;
            const y1 = 200 + Math.sin(angle) * 24;
            const x2 = 200 + Math.cos(angle) * 108;
            const y2 = 200 + Math.sin(angle) * 108;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.9" />;
          })}
        </svg>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <h1 className="max-w-[16ch] font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-[54px]">
                Decode{' '}
                <span
                  className="font-instrument-serif text-[1.22em] font-normal italic tracking-[-0.01em] text-[#ffb647]"
                >
                  Indian
                </span>{' '}
                company &amp; LLP numbers
              </h1>
              <p className="mt-4 max-w-[54ch] text-base leading-[1.65] tracking-[0.005em] text-slate-200 sm:text-[17px]">
                Paste CINs or LLPINs, one per line, to validate structure, read every segment, and
                catch exact formatting errors — all locally in your browser.
              </p>
              <div className="mt-6 h-[2px] w-14 bg-[#d99b26]" aria-hidden="true" />
              <div className="mt-6">
                <SpecimenTabs selectedId={specimenId} onSelect={setSpecimenId} />
              </div>
            </div>

            <div className="lg:col-span-6">
              <MastheadSpecimen selectedId={specimenId} />
            </div>
          </div>
        </div>
        </section>
      </div>

      {/* Main workbench cleanly below the navy hero section */}
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-10">
        <div className="rounded-2xl shadow-[0_8px_24px_-6px_rgba(11,22,51,0.08),0_1px_3px_rgba(11,22,51,0.04)]">
          <InputPanel
            value={input}
            lineCount={lineCount}
            emptySubmitError={emptySubmitError}
            results={batch?.results}
            onChange={handleInputChange}
            onSubmit={() => runValidation(input)}
            onLoadSample={handleLoadSample}
            onCleanBatch={handleCleanBatch}
            onClear={handleClear}
          />
        </div>

        {referenceTab && (
          <FormatReferenceModal
            key={referenceTab}
            initialTab={referenceTab}
            onClose={() => setReferenceTab(null)}
          />
        )}

        {batch && (
          <section aria-label="Validation results" className="fade-rise space-y-5 pt-2">
            <BatchAnalytics results={batch.results} />

            <SummaryBar
              summary={batch.summary}
              activeFilter={activeFilter}
              searchQuery={searchQuery}
              onFilterChange={handleFilterChange}
              onSearchChange={handleSearchChange}
              onExportCsv={() => downloadCsv(filteredResults)}
              onRemoveDuplicates={handleRemoveDuplicates}
            />

            {filteredResults.length > 0 ? (
              <ResultsList
                results={filteredResults}
                searchQuery={searchQuery}
                page={page}
                onPageChange={setPage}
                onNotifyCopy={showCopyToast}
                onQuickFix={handleQuickFix}
              />
            ) : (
              <NoFilterMatches
                onReset={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                  setPage(1);
                }}
              />
            )}
          </section>
        )}
      </main>

      <FormatDisclaimer />
      </div>

      {copiedToast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fade-rise fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-white/15 bg-[#0b1633] px-3.5 py-2.5 text-xs font-medium text-white shadow-[0_12px_28px_rgba(11,22,51,0.28)]"
        >
          <Check className="h-3.5 w-3.5 shrink-0 text-[#f5c96b]" strokeWidth={2} />
          <span>
            Copied <span className="font-mono text-[#f5c96b]">{copiedToast}</span>
          </span>
        </div>
      )}
    </div>
  );
}
