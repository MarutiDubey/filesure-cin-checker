import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import { MAX_RECOMMENDED_BATCH_SIZE } from '../data/mcaCodes';
import { CaretInfo, inspectCaret } from '../lib/caretInspector';
import { needsBatchCleanup } from '../lib/fixBatch';
import { ValidationResult } from '../types/identifier';

interface InputPanelProps {
  value: string;
  lineCount: number;
  emptySubmitError: boolean;
  results?: ValidationResult[];
  onChange: (next: string) => void;
  onSubmit: () => void;
  onLoadSample: () => void;
  onCleanBatch: () => void;
  onClear: () => void;
}

export function InputPanel({
  value,
  lineCount,
  emptySubmitError,
  results = [],
  onChange,
  onSubmit,
  onLoadSample,
  onCleanBatch,
  onClear,
}: InputPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [caretInfo, setCaretInfo] = useState<CaretInfo | null>(null);

  const totalLines = Math.max(6, value.split(/\r?\n/).length);
  const showGutter = totalLines <= 1000;
  const canClean = needsBatchCleanup(value);

  const statusByLine = new Map<number, 'valid' | 'warn' | 'invalid'>();
  for (const r of results) {
    if (!r.isValid) statusByLine.set(r.entry.lineNumber, 'invalid');
    else if (r.warnings.length > 0) statusByLine.set(r.entry.lineNumber, 'warn');
    else statusByLine.set(r.entry.lineNumber, 'valid');
  }

  function updateCaret(target: HTMLTextAreaElement) {
    setCaretInfo(inspectCaret(target.value, target.selectionStart ?? 0));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      onSubmit();
    }
  }

  function handleScroll(event: React.UIEvent<HTMLTextAreaElement>) {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = event.currentTarget.scrollTop;
    }
  }

  async function readFile(file: File | undefined) {
    if (!file) return;
    const text = await file.text();
    onChange(text);
  }

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    try {
      await readFile(event.target.files?.[0]);
    } finally {
      event.target.value = '';
    }
  }

  function handleDragOver(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
  }

  async function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file && /\.(txt|csv)$/i.test(file.name)) {
      await readFile(file);
    }
  }

  return (
    <section
      aria-labelledby="input-heading"
      className="no-print rounded-2xl border hairline bg-surface p-5 shadow-[0_8px_24px_-6px_rgba(11,22,51,0.16)] sm:p-6"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h2 id="input-heading" className="text-[15px] font-semibold text-ink-primary">
            Paste CINs or LLPINs
          </h2>
          <span className="text-xs text-ink-muted">
            (one per line, <span className="font-mono">.txt</span> /{' '}
            <span className="font-mono">.csv</span> drop supported)
          </span>
        </div>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          {lineCount === 0
            ? '0 entries'
            : `${lineCount} ${lineCount === 1 ? 'entry' : 'entries'}`}
        </span>
      </div>

      {/* Live Caret Segment Ruler */}
      {caretInfo && caretInfo.kind !== 'EMPTY' && (
        <div
          aria-live="polite"
          className={`mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-xs ${
            caretInfo.isError
              ? 'border-status-invalid/30 bg-status-invalidSoft text-status-invalid'
              : 'hairline bg-[#eef0e6]/80 text-[#3d4433]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#0b1633] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#f5c96b] tabular-nums">
              {caretInfo.kind}
            </span>
            <span className="font-mono text-[11px] tabular-nums opacity-80">
              Ln {caretInfo.lineNumber} · Col {caretInfo.column}/{caretInfo.lineLength}
            </span>
            <span className="font-medium">
              [{caretInfo.positionRange}] {caretInfo.segmentLabel}
            </span>
          </div>
          <span className="truncate font-mono text-[11px]">{caretInfo.decodedHint}</span>
        </div>
      )}

      <label htmlFor="identifier-input" className="sr-only">
        List of CINs and LLPINs, one per line
      </label>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative mt-3 flex overflow-hidden rounded-xl border bg-surface transition-colors duration-150 ease-smooth focus-within:ring-2 focus-within:ring-accent/20 ${
          isDragging
            ? 'border-accent bg-accent-soft/60 ring-2 ring-accent/25'
            : emptySubmitError
              ? 'border-status-invalid/60 focus-within:border-status-invalid'
              : 'hairline focus-within:border-accent'
        }`}
      >
        {showGutter && (
          <div
            ref={gutterRef}
            aria-hidden="true"
            className="hidden max-h-[380px] select-none overflow-hidden border-r hairline bg-canvas py-3.5 text-right font-mono text-[13px] leading-7 text-ink-muted/75 tabular-nums sm:block"
          >
            {Array.from({ length: totalLines }, (_, idx) => {
              const ln = idx + 1;
              const st = statusByLine.get(ln);
              return (
                <div
                  key={ln}
                  className={`border-l-2 pl-2.5 pr-2.5 ${
                    st === 'invalid'
                      ? 'border-l-status-invalid bg-red-50/90 font-medium text-status-invalid'
                      : st === 'warn'
                        ? 'border-l-[#d99b26] bg-amber-50/60 text-status-warn'
                        : st === 'valid'
                          ? 'border-l-[#138808]/60 text-ink-muted'
                          : 'border-l-transparent'
                  }`}
                >
                  {ln}
                </div>
              );
            })}
          </div>
        )}

        <textarea
          id="identifier-input"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            updateCaret(e.target);
          }}
          onClick={(e) => updateCaret(e.currentTarget)}
          onKeyUp={(e) => updateCaret(e.currentTarget)}
          onFocus={(e) => updateCaret(e.currentTarget)}
          onBlur={() => setCaretInfo(null)}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          rows={6}
          spellCheck={false}
          autoCapitalize="characters"
          placeholder={'L17110MH1973PLC019786\nU74999DL2020PTC123456\nAAA-1234'}
          className="max-h-[380px] min-h-[168px] w-full resize-y bg-transparent px-4 py-3.5 font-mono text-[14px] leading-7 text-ink-primary placeholder:text-ink-muted/65 focus:outline-none sm:text-[15px]"
        />

        {isDragging && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-accent-soft/90 text-sm font-medium text-accent">
            Drop .txt or .csv file to load identifiers
          </div>
        )}
      </div>

      {emptySubmitError && (
        <p role="alert" className="mt-2.5 flex items-center gap-1.5 text-sm text-status-invalid">
          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>Enter at least one CIN or LLPIN before checking.</span>
        </p>
      )}

      {lineCount > MAX_RECOMMENDED_BATCH_SIZE && (
        <p className="mt-2.5 flex items-center gap-1.5 text-sm text-status-warn">
          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>
            Large list ({lineCount.toLocaleString()} entries). Results are paginated to keep
            scrolling smooth.
          </span>
        </p>
      )}

      {/* Clean action bar: secondary tools left, primary India-green CTA right */}
      <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ListChecks className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.6} />
            <span>Load Sample List</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.csv"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Import identifiers from a text or CSV file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Upload className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.6} />
            <span>Import File (.txt/.csv)</span>
          </button>

          {canClean && (
            <button
              type="button"
              onClick={onCleanBatch}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#cfd5c3] bg-[#eef0e6] px-3 text-xs font-medium text-[#3d4433] transition-colors duration-150 ease-smooth hover:bg-[#e3e7d7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Wand2 className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Clean Batch</span>
            </button>
          )}

          {value.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border hairline bg-surface px-3 text-xs font-medium text-ink-muted transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {results.length > 0 ? (
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              <span>Clear</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#138808] px-4 text-sm font-medium text-white shadow-[0_2px_6px_rgba(19,136,8,0.28)] transition-colors duration-150 ease-smooth hover:bg-[#0f6e06] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138808] focus-visible:ring-offset-2 sm:w-auto"
        >
          <CheckCircle2 className="h-4 w-4" strokeWidth={1.7} />
          <span>Check Identifiers</span>
          <kbd className="hidden rounded bg-white/15 px-1.5 py-0.5 font-mono text-[11px] font-normal text-white/95 sm:inline">
            Ctrl + Enter
          </kbd>
        </button>
      </div>
    </section>
  );
}
