import { CinSegments } from '../types/identifier';

export type SpecimenId = 'plc' | 'ptc' | 'llp';

interface Specimen {
  id: SpecimenId;
  label: string;
  title: string;
  cin?: CinSegments;
  llpin?: { prefix: string; sep: string; seq: string };
}

export const SPECIMENS: Specimen[] = [
  {
    id: 'plc',
    label: 'Listed PLC',
    title: 'Identifier Anatomy Inspector · 21-Char CIN (L17110MH1973PLC019786)',
    cin: {
      listingStatus: 'L',
      listingLabel: 'Listed',
      industryCode: '17110',
      stateCode: 'MH',
      stateLabel: 'Maharashtra',
      incorporationYear: '1973',
      companyType: 'PLC',
      companyTypeLabel: 'Public Ltd',
      registrationNumber: '019786',
    },
  },
  {
    id: 'ptc',
    label: 'Private PTC',
    title: 'Identifier Anatomy Inspector · 21-Char CIN (U74999DL2020PTC123456)',
    cin: {
      listingStatus: 'U',
      listingLabel: 'Unlisted',
      industryCode: '74999',
      stateCode: 'DL',
      stateLabel: 'Delhi',
      incorporationYear: '2020',
      companyType: 'PTC',
      companyTypeLabel: 'Private Ltd',
      registrationNumber: '123456',
    },
  },
  {
    id: 'llp',
    label: 'Domestic LLP',
    title: 'Identifier Anatomy Inspector · 8-Char LLPIN (AAA-1234)',
    llpin: {
      prefix: 'AAA',
      sep: '-',
      seq: '1234',
    },
  },
];

export function SpecimenTabs({
  selectedId,
  onSelect,
}: {
  selectedId: SpecimenId;
  onSelect: (id: SpecimenId) => void;
}) {
  return (
    <div
      className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] p-1"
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
            onClick={() => onSelect(item.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c96b] ${
              isActive
                ? 'bg-white/[0.18] text-white ring-1 ring-white/25'
                : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function MastheadSpecimen({ selectedId }: { selectedId: SpecimenId }) {
  const active = SPECIMENS.find((s) => s.id === selectedId) ?? SPECIMENS[0];

  return (
    <div className="rounded-xl border border-white/15 bg-[#0e1b3c]/80 p-4 shadow-[0_12px_32px_rgba(4,9,22,0.35)] backdrop-blur-sm sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-slate-300 sm:text-xs">{active.title}</p>
        <span className="shrink-0 rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
          Illustrative
        </span>
      </div>

      {active.cin ? (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
          {[
            {
              value: active.cin.listingStatus,
              label: 'Listing',
              sub: `(${active.cin.listingLabel})`,
              chip: 'border-teal-400/35 bg-teal-500/15 text-teal-100',
              dot: 'bg-teal-400',
            },
            {
              value: active.cin.industryCode,
              label: 'NIC Code',
              sub: 'Activity',
              chip: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-100',
              dot: 'bg-emerald-400',
            },
            {
              value: active.cin.stateCode,
              label: 'State',
              sub: `(${active.cin.stateLabel})`,
              chip: 'border-rose-400/35 bg-rose-500/15 text-rose-100',
              dot: 'bg-rose-400',
            },
            {
              value: active.cin.incorporationYear,
              label: 'Year',
              sub: 'Incorp.',
              chip: 'border-amber-400/40 bg-amber-500/15 text-amber-100',
              dot: 'bg-amber-400',
            },
            {
              value: active.cin.companyType,
              label: 'Class',
              sub: `(${active.cin.companyTypeLabel})`,
              chip: 'border-sky-400/35 bg-sky-500/15 text-sky-100',
              dot: 'bg-sky-400',
            },
            {
              value: active.cin.registrationNumber,
              label: 'RoC No.',
              sub: 'Serial no.',
              chip: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-100',
              dot: 'bg-indigo-400',
            },
          ].map((seg) => (
            <div key={seg.label} className="flex flex-col items-center text-center">
              <div
                className={`flex h-11 w-full items-center justify-center rounded-lg border font-mono text-[15px] font-medium tracking-[0.04em] tabular-nums sm:text-base ${seg.chip}`}
              >
                {seg.value}
              </div>
              <div className="my-1.5 flex flex-col items-center" aria-hidden="true">
                <span className={`h-1.5 w-1.5 rounded-full ${seg.dot}`} />
                <span className="h-3 border-l border-dashed border-white/25" />
              </div>
              <span className="text-[11px] font-medium leading-tight text-slate-200">
                {seg.label}
              </span>
              <span className="mt-0.5 text-[11px] leading-tight text-slate-400">{seg.sub}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                value: active.llpin?.prefix ?? 'AAA',
                label: 'Prefix',
                sub: 'Pos 1–3 · Letters',
                chip: 'border-amber-400/40 bg-amber-500/15 text-amber-100',
                dot: 'bg-amber-400',
              },
              {
                value: active.llpin?.sep ?? '-',
                label: 'Separator',
                sub: 'Pos 4 · Hyphen',
                chip: 'border-slate-400/35 bg-slate-500/15 text-slate-100',
                dot: 'bg-slate-400',
              },
              {
                value: active.llpin?.seq ?? '1234',
                label: 'Sequence',
                sub: 'Pos 5–8 · Digits',
                chip: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-100',
                dot: 'bg-emerald-400',
              },
            ].map((seg) => (
              <div key={seg.label} className="flex flex-col items-center text-center">
                <div
                  className={`flex h-11 w-full items-center justify-center rounded-lg border font-mono text-base font-medium tracking-[0.06em] tabular-nums ${seg.chip}`}
                >
                  {seg.value}
                </div>
                <div className="my-1.5 flex flex-col items-center" aria-hidden="true">
                  <span className={`h-1.5 w-1.5 rounded-full ${seg.dot}`} />
                  <span className="h-3 border-l border-dashed border-white/25" />
                </div>
                <span className="text-[11px] font-medium text-slate-200">{seg.label}</span>
                <span className="mt-0.5 text-[11px] text-slate-400">{seg.sub}</span>
              </div>
            ))}
          </div>
          <p className="text-xs leading-5 text-slate-300">
            LLPINs are purely sequential — state, incorporation year, listing status, and industry
            code are not encoded.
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
