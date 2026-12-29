# Implementation Notes — FileSure CIN / LLPIN Checker

> Living technical and QA record synchronized strictly with the actual repository state.
>
> **Last updated:** Phase 6 — Automated Testing & Build Verified (29 December 2026)

---

## Status Snapshot

### Implemented and verified
- **Vite + React + TypeScript + Tailwind CSS + Vitest** project scaffold (`package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `index.html`).
- **Types & reference data:** `src/types/identifier.ts`, `src/data/mcaCodes.ts`, `src/data/sampleIdentifiers.ts`.
- **Pure validation & export engine (zero React imports):** `parseInput.ts`, `validateCin.ts`, `validateLlpin.ts`, `checkIdentifiers.ts`, `exportResults.ts` (RFC-4180 + formula-injection guard), `caretInspector.ts`, `fixBatch.ts`.
- **Automated unit tests:** 5 test files, **26 / 26 tests passed** via `npm test -- --run`.
- **Type-check & production build:** `tsc -b && vite build` passed cleanly (`dist/index.html`, `dist/assets/index-yIKm4EAn.css`, `dist/assets/index-DH_cA0YN.js`).
- **Bug caught & fixed during testing:** `classifyIdentifier()` originally classified `NOT-VALID` as `LLPIN` because its regex allowed letters-only suffixes. Fixed to require at least one digit after the hyphen (or `^[A-Z]{3}[0-9]{4}$` for missing-hyphen LLPINs).

### Implemented but not yet verified
- **Visual / manual browser QA:** Desktop (1280px+), tablet (768px), mobile (375px) layout checks, browser console warning inspection, keyboard tab order, and real CSV download check in a live browser.
- **Public deployment:** Live URL on Vercel / Netlify / GitHub Pages (not yet deployed).

### Planned but not implemented
- Export unedited AI conversation Markdown files into `ai-chats/` folder (user action before final submission).
- 5–10 minute unscripted walkthrough video (user action before final submission).

### Not supported
- **Official MCA record verification / live lookup:** No backend or official MCA API integration. UI explicitly states **Format valid** / **Format invalid** and never claims an entity is registered or active on MCA.
- **Foreign LLPIN (`FLLPIN`):** Separate MCA format; documented as out of scope.
- **Backend, database, authentication, or Redux:** Intentionally excluded.

---

## Project Overview

A client-side **CIN & LLPIN Checker** web application designed for `filesure.in` users (Chartered Accountants, lawyers, and business owners). Users paste one or more CINs or domestic LLPINs (one per line) and receive syntactic format status, entity type (`Company` or `LLP`), precise position-level error explanations, decoded metadata where valid, and `Not applicable` for non-encoded LLP fields.

---

## Technology Stack

- **Runtime & UI:** React 18.3.1, TypeScript 5.7.2, Vite 6.0.7 (`vite v6.4.6` resolved)
- **Styling:** Tailwind CSS 3.4.17 with `heydamir/unslop` structure + `ui-ux-pro-max` Authority Navy (`#1e3a8a`) / Slate (`#0f172a` / `#475569`) light palette
- **Fonts:** `Newsreader` (hero heading only) + `Instrument Sans` (UI) + `IBM Plex Mono` (`tabular-nums`)
- **Icons:** `lucide-react` 0.469.0 (16px, stroke 1.5)
- **Testing:** Vitest 2.1.8 (`v2.1.9` resolved, Node environment)

---

## Architecture

- **Pure domain layer (`src/types/`, `src/data/`, `src/lib/`):** Zero React imports; independently testable and deterministic.
- **UI layer (`src/components/`, `src/App.tsx`):** Thin, focused components managing local `useState` for input, batch output, filter, search, pagination, and format reference toggle.
- **Single source of truth:** Listing codes, state/RoC codes, company classification codes, and year bounds live exclusively in `src/data/mcaCodes.ts`.

---

## Folder Structure

```text
FileSure/
├── .gitignore
├── assignment.txt
├── implementation-notes.md
├── implementation_plan.md
├── index.html
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── CinAnatomyStrip.tsx
    │   ├── CountUp.tsx
    │   ├── EmptyAndErrorStates.tsx
    │   ├── FormatDisclaimer.tsx
    │   ├── Header.tsx
    │   ├── InputPanel.tsx
    │   ├── ResultsList.tsx
    │   └── SummaryBar.tsx
    ├── data/
    │   ├── mcaCodes.ts
    │   └── sampleIdentifiers.ts
    ├── lib/
    │   ├── checkIdentifiers.ts
    │   ├── exportResults.ts
    │   ├── parseInput.ts
    │   ├── validateCin.ts
    │   ├── validateLlpin.ts
    │   └── __tests__/
    │       ├── checkIdentifiers.test.ts
    │       ├── validateCin.test.ts
    │       └── validateLlpin.test.ts
    └── types/
        └── identifier.ts
```

---

## Component Responsibilities

- `CountUp.tsx` — Zero-dependency animated numeric counter inspired by React Bits' `CountUp` pattern (`prefers-reduced-motion` aware, tabular figures, rAF cleanup). Avoids installing `framer-motion`/`motion` for 4 counters.
- `Header.tsx` — Brand mark (`FS`), product title, and format reference drawer toggle.
- `InputPanel.tsx` — Multiline textarea with synced line-number gutter (up to 1,000 lines), `.txt`/`.csv` drag-and-drop & `Import file`, live entry counter, `Check identifiers`, `Load sample list`, `Clear`, `Ctrl/Cmd+Enter` shortcut, empty submit alert, and large-list (> 5,000) notice.
- `BatchAnalytics.tsx` — Two side-by-side SVG donut analytics cards (`Validation Analytics`: Valid format / Needs review / Invalid; `Identifier Distribution`: CIN / LLPIN / Unknown) with zero chart library overhead and synchronized progress bars.
- `SummaryBar.tsx` — Unified ledger summary strip (`Checked`, `Format valid`, `Format invalid`, `Duplicates`) acting as quick filters with stacked proportion bar, sticky underline filter tabs, search input, `Export CSV`, and `Print` report trigger.
- `ResultsList.tsx` — Desktop table with sortable columns (`#`, `Identifier`, `Status`, `State`, `Year`), hover inline `Copy ID`, multi-expand comparison (`Collapse all` when 2+ expanded), mobile stacked cards, duplicate badges, and 50-row pagination.
- `CinAnatomyStrip.tsx` — Hairline bracketed 6-part visual segment breakdown (`[1]`, `[2–6]`, `[7–8]`, `[9–12]`, `[13–15]`, `[16–21]`) highlighting error segments in red.
- `EmptyAndErrorStates.tsx` — Initial CIN anatomy guide and empty-filter state with reset button.
- `FormatDisclaimer.tsx` — Accessible `FormatReferenceModal` popup (CIN & LLPIN structure table, 12 company types with manual-difference notes, searchable state/RoC directory with legacy notes, Esc/backdrop close) and footer disclaimer distinguishing format validation from official MCA verification.

---

## Data Flow

```text
User Input (textarea, 1 ID per line)
  → parseInput()                       (split lines, trim, uppercase, line #, duplicate Map)
  → classifyIdentifier()               (route to CIN, LLPIN, or UNKNOWN)
  → validateCin() / validateLlpin()    (independent rules; zero cross-mixing)
  → Information Extraction             (valid CIN = decoded fields; valid LLP = Not applicable; invalid = null)
  → Structured ValidationResult[]      (original raw text & input order preserved)
  → App.tsx                            (filter + search + batch summary)
  → ResultsList / CinAnatomyStrip      (desktop table, mobile cards, pagination, CSV export)
```

---

## Validation Logic

1. **`validateCin.ts`** — Requires 21 uppercase ASCII alphanumeric characters. Validates all 6 segments independently so every issue is reported at once:
   - Pos `1`: `L` (Listed) or `U` (Unlisted)
   - Pos `2–6`: 5 ASCII digits (NIC code)
   - Pos `7–8`: 2 ASCII letters present in `STATE_CODES`
   - Pos `9–12`: 4 ASCII digits between `1850` and `currentYear`
   - Pos `13–15`: 3 ASCII letters present in `COMPANY_TYPE_CODES` (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `NPL`, `ULL`, `ULT`, `FLC`, `FTC`, `GAP`, `GAT`)
   - Pos `16–21`: 6 ASCII digits (registration serial number)
   - Emits non-fatal warnings for lowercase/whitespace normalization, legacy/ambiguous state codes, and unusual `L` + `PTC` / `L` + `OPC` combinations.
2. **`validateLlpin.ts`** — Requires exact `AAA-1234` format (3 uppercase ASCII letters + hyphen + 4 ASCII digits = 8 chars including hyphen). Explicitly detects missing hyphen (`AAA1234`). Sets listing status, state, incorporation year, and industry code to `Not applicable`.
3. **`classifyIdentifier.ts`** — Routes typo'd CINs and LLPINs to targeted validators while keeping plain hyphenated words (e.g., `NOT-VALID`) as `UNKNOWN`.

---

## Error Handling

- Empty / whitespace-only submit shows an inline alert without crashing or clearing the page.
- Invalid entries return `details: null` (never misleading partial metadata).
- Multiple segment errors in one 21-char CIN are all returned in `issues[]`.
- One malformed entry never interrupts processing of other entries.

---

## Test Strategy

- Vitest unit tests run purely against `src/lib/` (no DOM overhead needed).
- Covers positive cases, **false positives** (wrong length, bad state/type, future/too-old year, missing hyphen, non-ASCII/internal spaces/hyphens, `NOT-VALID` misclassified as LLPIN), **false negatives** (lowercase, whitespace, `TG`/`TS`, `OD`/`OR`, `DN`/`DD`/`LA`), duplicate tracking, order preservation, and a 5,000-entry batch test.

---

## Test Results

Actual command run: `npm test -- --run; npm run build`

| Check | Result | Details |
| :--- | :---: | :--- |
| **Run 1 (`vitest --run`)** | **15 passed, 1 failed** | `checkIdentifiers.test.ts` caught real bug: `NOT-VALID` was classified as `LLPIN` instead of `UNKNOWN`. |
| **Fix applied** | Updated `src/lib/checkIdentifiers.ts` | Required at least one digit after hyphen in LLPIN heuristic (`<= 10` chars). |
| **Run 2 (`vitest --run`)** | **16 passed, 0 failed** | 3 test files passed in `703ms` (`validateLlpin`: 4, `validateCin`: 9, `checkIdentifiers`: 3). |
| **Build (`tsc -b && vite build`)** | **Passed** | Built cleanly in `2.22s` (`dist/assets/index-DH_cA0YN.js` 187.54 kB / gzip 57.62 kB). |

---

## Edge Cases

Tested in Vitest: empty input, whitespace-only input, leading/trailing spaces, lowercase input, blank lines skipped with original line numbers preserved, duplicate flagging (`duplicateOfLine`), 20-char and 22-char CINs, 6 simultaneous segment errors, future/pre-1850 years, `L`+`PTC` and `L`+`OPC` warnings, internal spaces/hyphens, `AAA1234` missing hyphen, `AA-1234`, `AAA-12345`, `AA1-1234`, `AAA-12A4`, `AAA--123`, `NOT-VALID`, and a 5,000-entry batch.

---

## Design Decisions

| Decision | Reason | Alternatives Rejected |
| :--- | :--- | :--- |
| Lightweight TypeScript | Catches segment/result shape bugs at compile time while staying simple to read and edit live. | Heavy generic abstractions or Redux (unnecessary complexity). |
| Separate `validateCin` & `validateLlpin` | Completely different formats and encoded metadata. | Single combined regex (weak diagnostics, mixes rules). |
| `heydamir/unslop` light Ink/Graphite tokens | Clean corporate-registry tone, crisp contrast, `IBM Plex Mono` tabular IDs, zero decorative bloat. | Purple gradients, glows, emojis, uppercase tracked labels. |
| 50-row pagination | Keeps large pastes (2,000–5,000+ rows) fast and scannable in the DOM. | Rendering 5,000 DOM rows at once. |

---

## Known Limitations

1. **No official MCA verification:** Format validity does not prove an entity is registered or active with MCA.
2. **State & sub-RoC ambiguities:** Both `TG` and `TS` are accepted for Telangana with a neutral note; `OD` and legacy `OR` for Odisha; `ME` is annotated as ambiguous across secondary references (Nagpur sub-RoC vs legacy Meghalaya).
3. **Foreign LLPs (`FLLPIN`):** Out of scope for core domestic LLPIN validation.
4. **Manual browser verification pending:** Visual/responsive checks across devices and live deployment have not been executed yet.
5. **Truncated source brief:** `assignment.txt` ends mid-sentence at line 225.
