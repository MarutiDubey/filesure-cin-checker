import { BookOpen, X } from 'lucide-react';

interface HeaderProps {
  showReference: boolean;
  onToggleReference: () => void;
}

export function Header({ showReference, onToggleReference }: HeaderProps) {
  return (
    <header className="no-print border-b border-white/10 bg-[#0b1633] text-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#d99b26]/15 ring-1 ring-[#d99b26]/40"
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 3.75h7.5L19 8.25V19a1.25 1.25 0 0 1-1.25 1.25H7A1.25 1.25 0 0 1 5.75 19V5A1.25 1.25 0 0 1 7 3.75Z"
                stroke="#f5c96b"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="m9.25 13.5 2 2 3.75-4.25"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-[17px] font-semibold tracking-[-0.01em] text-white">
              FileSure
            </span>
            <span className="hidden h-3.5 w-px bg-white/20 sm:inline-block" aria-hidden="true" />
            <span className="hidden text-sm text-slate-300 sm:inline">
              CIN &amp; LLPIN Checker
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleReference}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 text-sm font-medium text-slate-100 transition-colors duration-150 ease-smooth hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c96b]"
          aria-expanded={showReference}
        >
          {showReference ? (
            <X className="h-4 w-4 text-slate-300" strokeWidth={1.5} />
          ) : (
            <BookOpen className="h-4 w-4 text-[#f5c96b]" strokeWidth={1.5} />
          )}
          <span>Format reference</span>
        </button>
      </div>
    </header>
  );
}
