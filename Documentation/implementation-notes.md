# Implementation Notes — FileSure CIN / LLPIN Checker

> Living technical and QA record synchronized strictly with the actual repository state (`main` at commit `b9f523c` + documentation guide).
>
> **Last updated:** 30 December 2026

---

## Status Snapshot

### Implemented and verified
- **Vite + React 18 + TypeScript 5.7 + Tailwind CSS 3.4 + Vitest 2.1** project scaffold.
- **Types & reference data:** `src/types/identifier.ts`, `src/data/mcaCodes.ts` (including conflict/legacy notes for `TG`/`TS`, `OD`/`OR`, `UT`/`UR`/`UK`, `DD`/`DN`/`JK`, `ME`, `FLC`, `FTC`, `GAP`, `GAT`), `src/data/sampleIdentifiers.ts`.
- **Pure domain engine (zero React imports):** `parseInput.ts`, `validateCin.ts`, `validateLlpin.ts`, `checkIdentifiers.ts`, `caretInspector.ts`, `fixBatch.ts`, `exportResults.ts` (RFC-4180 + spreadsheet formula-injection guard).
- **Interactive UI & analytics:**
  - Deep-navy FileSure masthead with custom SVG document-check mark, 24-spoke geometric seal watermark, `Instrument Serif` italic accent, and interactive `MastheadSpecimen` switcher (`Listed PLC` / `Private PTC` / `Domestic LLP`).
  - Monochrome black-gray WebGL2 `<Dither />` background (`waveColor="#bcbcbc"`, `backgroundColor="#120f17"`, `bayer` mode, `.no-print`).
  - `InputPanel` with synced line-number gutter (up to 1,000 lines), Live Caret Segment Ruler, `.txt`/`.csv` drag-and-drop & `Import file`, `Clean batch`, India-green (`#138808`) `Check identifiers` CTA, `Load sample list`, `Clear`, and `Ctrl/Cmd+Enter`.
  - `BatchAnalytics` powered by two React Bits `<ContextMeter />` segmented radial dials (`motion` spring physics, reusing `lucide-react` `ChevronDown` instead of adding `@hugeicons`).
  - `SummaryBar` with 4 clickable `CountUp` ledger stats, stacked validity proportion bar, sticky brass active filter tabs, `Ctrl+K` search, `Remove duplicates`, `Export CSV`, and `Print` report trigger.
  - `ResultsList` with sortable headers (`#`, `Identifier`, `Status`, `State`, `Year`), inline hover copy + bottom-right dark-navy toast, inline `<mark>` search highlighting (`HighlightText`), multi-expand comparison (`Expand all` / `Collapse all`), per-row `Fix → AAA-1234` button, `CinAnatomyStrip` with compiler-style `^` error pointers, mobile stacked cards, and `25 / 50 / 100` rows-per-page pagination.
  - `FormatReferenceModal` popup (dark-navy header, brass tabs: CIN & LLPIN structure table, 12 company types with manual-difference notes, searchable state/RoC directory with legacy notes, Esc/backdrop close) + footer disclaimer with gray-olive MCA highlights.
- **CI & deployment config:** `.github/workflows/tests.yml` (runs `npm ci`, `npm test -- --run`, `npm run build` on push/PR to `main`) and `vercel.json` (SPA fallback, security headers, immutable asset caching).
- **Automated unit tests:** 5 test files, **26 / 26 tests passed** via `npm test -- --run`.
- **Type-check & production build:** `tsc -b && vite build` passed cleanly.
- **Real bugs caught & fixed:**
  1. `classifyIdentifier()` originally classified `NOT-VALID` as `LLPIN` (caught by Vitest `15/16`). Fixed by requiring at least one digit after the hyphen (`<= 10` chars).
  2. Hero `<section>` `relative overflow-hidden` created a stacking context that overlapped `-mt-10` on `InputPanel`, hiding *"Paste CINs or LLPINs"* (caught via browser inspection). Fixed by removing `-mt-10` and adding normal flow padding (`pt-8 sm:pt-10`; measured `40px` desktop gap).
- **Study documentation:** Detailed beginner-friendly Hinglish guide saved at `Documentation/project-guide-hinglish.txt`.

### Implemented but not yet verified
- **Live Vercel deployment URL:** Not yet deployed / linked in `README.md`.
- **Mobile (`375×812`) JS bounding-box measurement:** `evaluate_script` was denied by permission prompt during the layout check; manual visual check on mobile recommended.
- **Final browser visual pass on latest `Dither` + `ContextMeter` build.**

### Planned but not implemented
- Export unedited AI conversation Markdown files into `ai-chats/` folder (user action before final submission).
- 5–10 minute unscripted walkthrough video (user action before final submission).

### Not supported
- **Official MCA record verification / live lookup:** No backend or official MCA API integration. UI explicitly states **Format valid** / **Format invalid** and never claims an entity is registered or active on MCA.
- **Foreign LLPIN (`FLLPIN`):** Separate MCA format; out of scope.
- **Backend, database, authentication, or Redux:** Intentionally excluded.

---

## Project Overview

A client-side **CIN & LLPIN Checker** web application designed for `filesure.in` users (Chartered Accountants, lawyers, and business owners) to validate Indian company CINs and domestic LLPINs in bulk, decode valid segments, inspect exact character-level errors, clean/fix batches, and export formula-safe CSV or print-ready PDF reports.

---

## Technology Stack

- **Runtime & UI:** React 18.3.1, TypeScript 5.7.2, Vite 6.0.7
- **Styling:** Tailwind CSS 3.4.17 (`Instrument Sans`, `Newsreader`, `Instrument Serif`, `IBM Plex Mono`)
- **Icons:** `lucide-react` 0.469.0 (16px, stroke 1.5)
- **Motion:** `motion` (used by `ContextMeter` segmented radial dials)
- **WebGL2:** Raw shader component `Dither.tsx` (zero external 3D libraries)
- **Testing & CI:** Vitest 2.1.8 (Node environment), GitHub Actions (`.github/workflows/tests.yml`)

---

## Architecture

- **Pure domain layer (`src/types/`, `src/data/`, `src/lib/`):** Zero React imports; deterministic and independently unit-testable.
- **Presentation layer (`src/components/`, `src/App.tsx`):** Focused, reusable React components using local `useState` and minimal `useRef`/`useEffect`.
- **Single source of truth:** All codes, conflict notes, legacy annotations, and year limits live in `src/data/mcaCodes.ts`.

---

## Folder Structure

```text
FileSure/
├── .github/workflows/tests.yml
├── .gitignore
├── Documentation/
│   ├── assignment.txt
│   ├── implementation-notes.md
│   ├── implementation_plan.md
│   └── project-guide-hinglish.txt
├── index.html
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types/identifier.ts
    ├── data/
    │   ├── mcaCodes.ts
    │   └── sampleIdentifiers.ts
    ├── lib/
    │   ├── caretInspector.ts
    │   ├── checkIdentifiers.ts
    │   ├── exportResults.ts
    │   ├── fixBatch.ts
    │   ├── parseInput.ts
    │   ├── validateCin.ts
    │   ├── validateLlpin.ts
    │   └── __tests__/
    │       ├── caretAndFix.test.ts
    │       ├── checkIdentifiers.test.ts
    │       ├── exportResults.test.ts
    │       ├── validateCin.test.ts
    │       └── validateLlpin.test.ts
    └── components/
        ├── BatchAnalytics.tsx
        ├── CinAnatomyStrip.tsx
        ├── ContextMeter.css
        ├── ContextMeter.tsx
        ├── CountUp.tsx
        ├── Dither.css
        ├── Dither.tsx
        ├── EmptyAndErrorStates.tsx
        ├── FormatDisclaimer.tsx
        ├── Header.tsx
        ├── HighlightText.tsx
        ├── InputPanel.tsx
        ├── ResultsList.tsx
        └── SummaryBar.tsx
```

---

## Test Results

Last executed command: `npm test -- --run` (on commit `b9f523c`):

| Test File | Tests Passed | Notes |
| :--- | :---: | :--- |
| `validateLlpin.test.ts` | `4 / 4` | Valid LLPIN, `Not applicable` fields, missing hyphen, bad lengths/chars |
| `validateCin.test.ts` | `10 / 10` | Valid CINs, 11+ types, state/classification notes, 6 simultaneous errors, years, `L`+`PTC`, non-ASCII |
| `checkIdentifiers.test.ts` | `3 / 3` | Empty input, order/duplicates/`NOT-VALID` bug regression, 5,000-entry batch |
| `caretAndFix.test.ts` | `6 / 6` | Live caret segment inspection, error flagging, `Fix → AAA-1234`, `cleanBatchText`, `replaceLine` |
| `exportResults.test.ts` | `3 / 3` | Spreadsheet formula-injection guard + RFC-4180 CSV escaping |
| **Total** | **`26 / 26`** | **5 test files passed in `1.01s`** |

Production build (`tsc -b && vite build`): **Passed** (`dist/assets/index-Clj5kndU.js` `354.83 kB` / gzip `115.27 kB`).

---

## Design Decisions

| Decision | Reason | Alternatives Rejected |
| :--- | :--- | :--- |
| Lightweight TypeScript | Compile-time safety for result/segment shapes while staying easy to explain live. | Heavy generic abstractions or Redux. |
| Pure `src/lib/` engine separate from React | Clean separation of concerns and fast Node-based unit tests. | Mixing validation rules inside JSX components. |
| Reuse `lucide-react` inside `ContextMeter` | Avoids duplicate icon-library bloat. | Installing `@hugeicons/react` + `@hugeicons/core-free-icons`. |
| Skip `<WarpText />` and FastAPI backend | Preserves crisp character readability and keeps pasted data 100% private in-browser with 5,000+ batch capacity. | WebGL text distortion (`ogl`) or unnecessary server layer. |
| Neutral conflict notes (`TG`/`TS`, `FLC`/`FTC`/`GAP`/`GAT`, `DD`/`DN`/`JK`, `ME`) | Honest domain accuracy when government/secondary references disagree. | Guessing a single label or silently rejecting valid CINs. |
| RFC-4180 CSV + formula-injection neutralization | Protects CAs/lawyers opening exported CSVs in Excel/Google Sheets. | Unescaped string join. |

---

## Known Limitations

1. **No official MCA verification:** Format validity does not prove an entity is registered, compliant, or active on MCA records.
2. **State & classification ambiguities:** Disclosed transparently via non-fatal warning notes rather than guessed.
3. **Foreign LLPs (`FLLPIN`):** Out of scope for core domestic LLPIN validation.
4. **Live deploy & submission artifacts pending:** Vercel URL, unedited `ai-chats/*.md`, and 5–10 min walkthrough video still to be added before submitting.
5. **Mobile JS bounding-box verification:** Not completed via `evaluate_script` due to browser permission denial; recommend quick visual check on a 375px screen.
