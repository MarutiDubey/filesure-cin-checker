import { COMPANY_TYPE_CODES } from '../data/mcaCodes';

export function FormatReferencePanel() {
  const companyTypes = Object.entries(COMPANY_TYPE_CODES);

  return (
    <section
      aria-labelledby="ref-heading"
      className="fade-rise rounded-2xl border hairline bg-surface p-5 sm:p-6"
    >
      <h2 id="ref-heading" className="text-sm font-medium text-ink-primary">
        MCA format reference
      </h2>
      <p className="mt-1 text-sm text-ink-secondary">
        CIN validates 6 independent segments (21 characters). Domestic LLPIN validates{' '}
        <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-mono text-xs font-medium text-[#3d4433]">
          AAA-1234
        </span>{' '}
        (8 characters including hyphen). Foreign LLPIN (
        <span className="rounded bg-[#eef0e6] px-1.5 py-0.5 font-mono text-xs font-medium text-[#3d4433]">
          FLLPIN
        </span>
        ) is not covered.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {companyTypes.map(([code, entry]) => (
          <div
            key={code}
            className="flex items-baseline gap-2.5 rounded-lg border hairline bg-canvas px-3 py-2 text-xs"
          >
            <span className="font-mono font-medium text-ink-primary">{code}</span>
            <span className="text-ink-secondary">{entry.label}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-5 text-ink-muted">
        Note on state/RoC ambiguities: both <span className="font-mono text-ink-secondary">TG</span>{' '}
        and <span className="font-mono text-ink-secondary">TS</span> are accepted for Telangana,
        and both <span className="font-mono text-ink-secondary">OD</span> and legacy{' '}
        <span className="font-mono text-ink-secondary">OR</span> are accepted for Odisha. Sub-RoC
        codes are annotated when reported in secondary references.
      </p>
    </section>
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
