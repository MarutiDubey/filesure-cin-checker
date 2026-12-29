import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Sparkles, Upload, Wand2 } from 'lucide-react';
import { MAX_RECOMMENDED_BATCH_SIZE } from '../data/mcaCodes';
import { CaretInfo, inspectCaret } from '../lib/caretInspector';
import { needsBatchCleanup } from '../lib/fixBatch';

interface InputPanelProps {
  value: string;
  lineCount: number;
  emptySubmitError: boolean;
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
      className="no-print rounded-2xl bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 id="input-heading" className="text-lg font-medium text-ink-primary">
            Paste CINs or LLPINs
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            One identifier per line, or drop a <span className="font-mono text-xs">.txt</span> /{' '}
            <span className="font-mono text-xs">.csv</span> file. Runs locally in your browser.
          </p>
        </div>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          {lineCount === 0
            ? '0 entries'
            : `${lineCount} ${lineCount === 1 ? 'entry' : 'entries'}`}
        </span>
      </div>

      <label htmlFor="identifier-input" className="sr-only">
        List of CINs and LLPINs, one per line
      </label>

      {/* Live Caret Segment Ruler — shows which CIN/LLPIN segment your cursor is editing */}
      {caretInfo && caretInfo.kind !== 'EMPTY' && (
        <div
          aria-live="polite"
          className={`mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-xs ${
            caretInfo.isError
              ? 'border-status-invalid/30 bg-status-invalidSoft text-status-invalid'
              : 'hairline bg-[#eef0e6]/75 text-[#3d4433]'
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

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative mt-2.5 flex overflow-hidden rounded-lg border bg-canvas transition-colors duration-150 ease-smooth focus-within:bg-surface focus-within:ring-2 focus-within:ring-accent/25 ${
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
            className="hidden max-h-[420px] select-none overflow-hidden border-r hairline bg-raised/45 px-2.5 py-3.5 text-right font-mono text-[13px] leading-7 text-ink-muted/70 tabular-nums sm:block"
          >
            {Array.from({ length: totalLines }, (_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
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
          className="max-h-[420px] min-h-[168px] w-full resize-y bg-transparent px-4 py-3.5 font-mono text-[15px] leading-7 text-ink-primary placeholder:text-ink-muted/70 focus:outline-none"
        />

        {isDragging && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-accent-soft/85 text-sm font-medium text-accent">
            Drop .txt or .csv file to load identifiers
          </div>
        )}
      </div>

      {emptySubmitError && (
        <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-status-invalid">
          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>Enter at least one CIN or LLPIN before checking.</span>
        </p>
      )}

      {lineCount > MAX_RECOMMENDED_BATCH_SIZE && (
        <p className="mt-2 flex items-center gap-1.5 text-sm text-status-warn">
          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>
            Large list ({lineCount.toLocaleString()} entries). Results are paginated at 50 rows per
            page to keep scrolling smooth.
          </span>
        </p>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={onSubmit}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#138808] px-5 text-sm font-medium text-white transition-colors duration-150 ease-smooth hover:bg-[#0f6e06] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#138808] focus-visible:ring-offset-2 sm:w-auto"
          >
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
            <span>Check identifiers</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onLoadSample}
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border hairline bg-surface px-3.5 text-sm font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 sm:flex-none"
            >
              <Sparkles className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <span>Load sample list</span>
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
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border hairline bg-surface px-3.5 text-sm font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
            >
              <Upload className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <span>Import file</span>
            </button>

            {canClean && (
              <button
                type="button"
                onClick={onCleanBatch}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#cfd5c3] bg-[#eef0e6] px-3.5 text-sm font-medium text-[#3d4433] transition-colors duration-150 ease-smooth hover:bg-[#e3e7d7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
              >
                <Wand2 className="h-4 w-4" strokeWidth={1.5} />
                <span>Clean batch</span>
              </button>
            )}

            {value.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-ink-muted transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <p className="hidden text-xs text-ink-muted sm:flex sm:items-center sm:gap-1.5">
          <span>Shortcut:</span>
          <kbd className="rounded border hairline bg-raised px-1.5 py-0.5 font-mono text-[11px] text-ink-secondary">
            Ctrl
          </kbd>
          <span>+</span>
          <kbd className="rounded border hairline bg-raised px-1.5 py-0.5 font-mono text-[11px] text-ink-secondary">
            Enter
          </kbd>
        </p>
      </div>
    </section>
  );
}
