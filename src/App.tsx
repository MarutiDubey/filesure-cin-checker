import { useState } from 'react';
import { SAMPLE_IDENTIFIERS_TEXT } from './data/sampleIdentifiers';
import { checkIdentifiers, CheckBatchOutput } from './lib/checkIdentifiers';
import { downloadCsv } from './lib/exportResults';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { ResultFilter, SummaryBar } from './components/SummaryBar';
import { ResultsList } from './components/ResultsList';
import { MastheadSpecimen, NoFilterMatches } from './components/EmptyAndErrorStates';
import { FormatDisclaimer, FormatReferenceModal } from './components/FormatDisclaimer';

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
  const [showReference, setShowReference] = useState(false);

  const lineCount = countNonEmptyLines(input);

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
    <div className="flex min-h-screen flex-col bg-[#f4f6fa] text-ink-primary">
      <Header
        showReference={showReference}
        onToggleReference={() => setShowReference((prev) => !prev)}
      />

      {/* Official deep-navy registry masthead */}
      <section className="no-print bg-[#0b1633] text-white">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12 lg:px-10">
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
            </div>

            <div className="lg:col-span-6">
              <MastheadSpecimen />
            </div>
          </div>
        </div>
      </section>

      {/* Main workbench overlapping the navy-to-paper horizon — single declared elevation */}
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-5 pb-12 sm:px-8 lg:px-10">
        <div className="-mt-10 rounded-2xl shadow-[0_14px_34px_-8px_rgba(11,22,51,0.12),0_2px_6px_rgba(11,22,51,0.05)]">
          <InputPanel
            value={input}
            lineCount={lineCount}
            emptySubmitError={emptySubmitError}
            onChange={handleInputChange}
            onSubmit={() => runValidation(input)}
            onLoadSample={handleLoadSample}
            onClear={handleClear}
          />
        </div>

        {showReference && (
          <FormatReferenceModal onClose={() => setShowReference(false)} />
        )}

        {batch && (
          <section aria-label="Validation results" className="fade-rise space-y-5 pt-2">
            <SummaryBar
              summary={batch.summary}
              activeFilter={activeFilter}
              searchQuery={searchQuery}
              onFilterChange={handleFilterChange}
              onSearchChange={handleSearchChange}
              onExportCsv={() => downloadCsv(filteredResults)}
            />

            {filteredResults.length > 0 ? (
              <ResultsList results={filteredResults} page={page} onPageChange={setPage} />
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
  );
}
