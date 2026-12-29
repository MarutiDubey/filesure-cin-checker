import { BookOpen } from 'lucide-react';
import { type ReferenceTab } from './FormatDisclaimer';

interface HeaderProps {
  onOpenReference: (tab: ReferenceTab) => void;
}

function FileSureLogoMark() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 64 64"
      fill="none"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fs-hdr-stem" x1="14" y1="12" x2="14" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="fs-hdr-top" x1="12" y1="18" x2="48" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id="fs-hdr-mid" x1="12" y1="38" x2="40" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="fs-hdr-chk-l" x1="25" y1="42" x2="36" y2="53" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="fs-hdr-chk-r" x1="33" y1="53" x2="54" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
      <path
        d="M10 22C10 14 15 10 23 10H24C21.5 13.5 21 17.5 21 23V41C21 50.5 16.5 55 10 55Z"
        fill="url(#fs-hdr-stem)"
      />
      <path
        d="M10 25C10 14.5 16.5 10 27 10H49C49 16.5 43.5 20 35.5 20H21C15 20 11 23 10 29Z"
        fill="url(#fs-hdr-top)"
      />
      <path
        d="M10 41.5C10 31.8 15.2 26.8 23.2 26.8H40.5C40.5 32.8 36 36.8 29 36.8H19.5C14.5 36.8 11.4 39.2 10 44.2Z"
        fill="url(#fs-hdr-mid)"
      />
      <path
        d="M25.5 45.5C26.5 43.4 29.6 40.6 31.5 40L39.4 47.9L34.7 54.4C33.7 55.4 32 55.3 31.1 54.4L25.8 49C24.8 48 24.8 46.6 25.5 45.5Z"
        fill="url(#fs-hdr-chk-l)"
      />
      <path
        d="M32.2 48.6L51.4 29.4C52.7 28.1 54.5 29.8 55.1 32.2C55.7 34.4 55.2 36.8 53.3 38.7L37.9 54.1C36.4 55.6 33.7 55.6 32.2 54.1V48.6Z"
        fill="url(#fs-hdr-chk-r)"
      />
    </svg>
  );
}

export function Header({ onOpenReference }: HeaderProps) {
  return (
    <header className="no-print border-b border-white/10 text-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-2.5">
          <FileSureLogoMark />
          <div className="flex flex-col leading-none">
            <span className="text-[19px] font-semibold tracking-[-0.025em] text-white">
              FileSure
            </span>
            <span className="mt-0.5 font-mono text-[9.5px] font-medium tracking-[0.14em] text-slate-300">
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
