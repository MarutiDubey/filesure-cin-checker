import { BookOpen } from 'lucide-react';
import { type ReferenceTab } from './FormatDisclaimer';

interface HeaderProps {
  onOpenReference: (tab: ReferenceTab) => void;
}

export function Header({ onOpenReference }: HeaderProps) {
  return (
    <header className="no-print border-b border-white/10 bg-[#0b1633] text-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          {/* Shield-check FileSure brand mark */}
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#138808]/15 ring-1 ring-[#4ade80]/35"
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.75 4.75 5.6v5.5c0 4.65 3.05 8.85 7.25 10.15 4.2-1.3 7.25-5.5 7.25-10.15V5.6L12 2.75Z"
                stroke="#86efac"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="m8.75 12.1 2.2 2.2 4.3-4.6"
                stroke="#ffffff"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[17px] font-semibold tracking-[-0.01em] text-white">
              FileSure
            </span>
            <span className="hidden rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.04em] text-slate-300 sm:inline">
              CIN &amp; LLPIN CHECKER
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Format documentation">
          <button
            type="button"
            onClick={() => onOpenReference('overview')}
            className="hidden h-9 items-center rounded-lg px-3 text-sm text-slate-300 transition-colors duration-150 ease-smooth hover:bg-white/[0.08] hover:text-white md:inline-flex"
          >
            MCA Guidelines
          </button>
          <button
            type="button"
            onClick={() => onOpenReference('types')}
            className="hidden h-9 items-center rounded-lg px-3 text-sm text-slate-300 transition-colors duration-150 ease-smooth hover:bg-white/[0.08] hover:text-white md:inline-flex"
          >
            Company Types
          </button>
          <button
            type="button"
            onClick={() => onOpenReference('states')}
            className="hidden h-9 items-center rounded-lg px-3 text-sm text-slate-300 transition-colors duration-150 ease-smooth hover:bg-white/[0.08] hover:text-white lg:inline-flex"
          >
            State Codes
          </button>
          <button
            type="button"
            onClick={() => onOpenReference('overview')}
            className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#d99b26]/70 bg-[#d4b05f] px-3.5 text-sm font-medium text-[#0b1633] transition-colors duration-150 ease-smooth hover:bg-[#e5c374] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c96b]"
          >
            <BookOpen className="h-4 w-4" strokeWidth={1.6} />
            <span>Format Reference</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
