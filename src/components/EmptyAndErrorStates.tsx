import { useState } from 'react';
import { CinSegments } from '../types/identifier';

interface Specimen {
  id: 'plc' | 'ptc' | 'llp';
  label: string;
  tag: string;
  cin?: CinSegments;
  llpin?: { prefix: string; sep: string; seq: string };
}

const SPECIMENS: Specimen[] = [
  {
    id: 'plc',
    label: 'Listed PLC',
    tag: '21-char CIN',
    cin: {
      listingStatus: 'L',
      listingLabel: 'Listed',
      industryCode: '17110',
      stateCode: 'MH',
      stateLabel: 'Maharashtra',
      incorporationYear: '1973',
      companyType: 'PLC',
      companyTypeLabel: 'Public Limited',
      registrationNumber: '019786',
    },
  },
  {
    id: 'ptc',
    label: 'Private PTC',
    tag: '21-char CIN',
    cin: {
      listingStatus: 'U',
      listingLabel: 'Unlisted',
      industryCode: '74999',
      stateCode: 'DL',
      stateLabel: 'Delhi',
      incorporationYear: '2020',
      companyType: 'PTC',
      companyTypeLabel: 'Private Limited',
      registrationNumber: '123456',
    },
  },
  {
    id: 'llp',
    label: 'Domestic LLP',
    tag: '8-char LLPIN',
    llpin: {
      prefix: 'AAA',
      sep: '-',
      seq: '1234',
    },
  },
];

export function MastheadSpecimen() {
  const [selectedId, setSelectedId] = useState<'plc' | 'ptc' | 'llp'>('plc');
  const active = SPECIMENS.find((s) => s.id === selectedId) ?? SPECIMENS[0];

  return (
    <div className="rounded-xl border border-white/12 bg-white/[0.045] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex items-center gap-1 rounded-lg bg-[#071026]/70 p-1"
          role="tablist"
          aria-label="Sample identifier anatomy"
        >
          {SPECIMENS.map((item) => {
            const isActive = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c96b] ${
                  isActive
                    ? 'bg-white text-[#0b1633]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-slate-400">
          {active.tag} · illustrative
        </span>
      </div>

      {active.cin ? (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-end gap-x-1 gap-y-2 rounded-lg bg-[#071026]/65 px-3.5 py-3">
            {[
              { pos: '1', val: active.cin.listingStatus, line: 'border-[#f5c96b]' },
              { pos: '2–6', val: active.cin.industryCode, line: 'border-slate-400' },
              { pos: '7–8', val: active.cin.stateCode, line: 'border-emerald-400' },
              { pos: '9–12', val: active.cin.incorporationYear, line: 'border-sky-300' },
              { pos: '13–15', val: active.cin.companyType, line: 'border-amber-300' },
              { pos: '16–21', val: active.cin.registrationNumber, line: 'border-slate-500' },
            ].map((slice) => (
              <div key={slice.pos} className="flex flex-col items-center">
                <span
                  className={`border-b-2 px-1.5 pb-1 font-mono text-[15px] font-medium tracking-[0.06em] text-white tabular-nums sm:text-[17px] ${slice.line}`}
                >
                  {slice.val}
                </span>
                <span className="mt-1 font-mono text-[11px] tracking-[0.01em] text-slate-300 whitespace-nowrap">
                  {slice.pos}
                </span>
              </div>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:grid-cols-3">
            <div>
              <dt className="text-slate-400">Listing</dt>
              <dd className="mt-0.5 font-medium text-white">{active.cin.listingLabel}</dd>
            </div>
            <div>
              <dt className="text-slate-400">State / RoC</dt>
              <dd className="mt-0.5 font-medium text-white">{active.cin.stateLabel}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Year</dt>
              <dd className="mt-0.5 font-mono font-medium text-white tabular-nums">
                {active.cin.incorporationYear}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Entity type</dt>
              <dd className="mt-0.5 font-medium text-white">{active.cin.companyTypeLabel}</dd>
            </div>
            <div>
              <dt className="text-slate-400">NIC code</dt>
              <dd className="mt-0.5 font-mono font-medium text-white tabular-nums">
                {active.cin.industryCode}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Serial no.</dt>
              <dd className="mt-0.5 font-mono font-medium text-white tabular-nums">
                {active.cin.registrationNumber}
              </dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-end gap-x-1.5 gap-y-2 rounded-lg bg-[#071026]/65 px-3.5 py-3">
            <div className="flex flex-col items-center">
              <span className="border-b-2 border-[#f5c96b] px-2 pb-1 font-mono text-lg font-medium tracking-[0.08em] text-white">
                {active.llpin?.prefix}
              </span>
              <span className="mt-1 font-mono text-[11px] tracking-[0.01em] text-slate-300">1–3</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="border-b-2 border-slate-500 px-2 pb-1 font-mono text-lg font-medium text-slate-300">
                {active.llpin?.sep}
              </span>
              <span className="mt-1 font-mono text-[11px] tracking-[0.01em] text-slate-300">4</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="border-b-2 border-emerald-400 px-2 pb-1 font-mono text-lg font-medium tracking-[0.08em] text-white tabular-nums">
                {active.llpin?.seq}
              </span>
              <span className="mt-1 font-mono text-[11px] tracking-[0.01em] text-slate-300">5–8</span>
            </div>
          </div>

          <p className="text-xs leading-5 text-slate-300">
            Domestic LLPINs are purely sequential identifiers. Unlike a CIN, they do not encode
            state, year of incorporation, listing status, or industry code.
          </p>
        </div>
      )}
    </div>
  );
}

export function NoFilterMatches({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-xl border hairline bg-surface px-6 py-12 text-center">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        className="mx-auto mb-3 text-ink-muted/50"
        aria-hidden="true"
      >
        <rect x="6" y="10" width="36" height="28" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 18h36" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="28" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="m27.5 31.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <p className="text-sm font-medium text-ink-primary">No matching entries</p>
      <p className="mt-1 text-sm text-ink-secondary">
        Try clearing your search term or switching back to all results.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex h-9 items-center rounded-md border hairline bg-surface px-3.5 text-sm font-medium text-ink-secondary transition-colors duration-150 ease-smooth hover:bg-raised hover:text-ink-primary"
      >
        Reset filters
      </button>
    </div>
  );
}
