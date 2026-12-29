# Implementation Plan — FileSure CIN / LLPIN Checker

## Goal Description

Build a production-quality, client-side **CIN & LLPIN Checker** web application designed as if it were launching on `filesure.in` for Chartered Accountants, lawyers, and business owners.

Users paste one or more Corporate Identity Numbers (CINs, e.g., `L17110MH1973PLC019786`) and Limited Liability Partnership Identification Numbers (LLPINs, e.g., `AAA-1234`), one per line, and immediately get back:

- Whether each entry is **syntactically valid** or invalid (with a **precise, position-level explanation** of what is wrong)
- Entity type: **Company** or **LLP**
- For valid CINs: **Listing status**, **Industry/NIC code**, **State/RoC jurisdiction**, **Year of incorporation**, **Company classification** (PLC, PTC, OPC, GOI, SGC, NPL, ULL, ULT, FLC, FTC, GAP, GAT, etc.), and **Registration number**
- Clear distinction between **format validity** (what we check client-side) and **official MCA verification** (cannot be claimed without querying MCA)

### Assessment Rubric Alignment (75/100 Core Focus)

| Criterion | Points | How we solve it concretely |
| :--- | :---: | :--- |
| **AI Steering** | **35** | Use **AI Steering Mode** on every meaningful step (Step A Requirement → Step B Approach → Step C Implementation → Step D Verification → Step E Review). Verify MCA domain rules with real sources, catch & document real contradictions (`TG`/`TS`, `OD`/`OR`, `ME` collision, LLPIN 8-char length with hyphen), critically challenge every solution before accepting, and preserve unedited `ai-chats/*.md`. |
| **System Architecture** | **20** | Strict separation of concerns: pure validation/parsing engine (`src/lib/` + `src/data/` + `src/types/`, **zero React imports**) vs. thin, focused React UI (`src/components/`). Single responsibility per module, no duplicated logic, immutable state updates, zero unnecessary libraries (no Redux/backend/DB). |
| **Functionality** | **20** | Independent segment-by-segment validation (shows *every* error in a bad CIN, not just the first), separate CIN vs. LLPIN rules, smart classifier for typo'd IDs, order preservation, duplicate flagging, whitespace/lowercase normalization, semantic warnings (`L`+`PTC`/`OPC`), non-blocking batch processing for 5,000+ lines, CSV export. |
| **Presentation** | 15 | First-time usability with zero instructions, sample presets (clearly labeled synthetic/illustrative where applicable), honest 3-layer distinction (format validity vs. info extraction vs. official MCA verification), video talking points (no scripted narration). |
| **Design** | 10 | Follow installed `heydamir/unslop` skill: light neutral ramp, `IBM Plex Sans` + `IBM Plex Mono` (`tabular-nums`), 4px grid, sentence case, `lucide-react` 16px stroke 1.5 icons, zero emojis/glows/gradients, responsive mobile/tablet/desktop. |

---

## AI Steering Mode — Working Rules (Applied to Every Step)

Every meaningful feature or change follows a strict **5-step reviewable cycle**:

1. **Step A — Requirement:** Restate what needs to be achieved, identify affected files, assumptions, and edge cases.
2. **Step B — Approach:** Propose the simplest reliable solution and briefly note alternatives.
3. **Step C — Implementation:** Make only the scoped changes for the current task. Preserve working code.
4. **Step D — Verification:** Run tests/build or inspect output directly. Never claim a test passed without executing it.
5. **Step E — Review:** Report what worked, what failed, what remains uncertain, and any real corrections made.

**Critical self-review rules:**
- **No blind trust:** Challenge generated code for overly permissive/restrictive regexes, wrong classification, missing edge cases, or unsupported assumptions.
- **Verified facts vs. assumptions:** Cite direct source URLs for MCA rules and explicitly flag ambiguous/conflicting codes instead of guessing.
- **Genuine transparency:** Never manufacture fake mistakes; report real issues discovered during research, coding, or testing.
- **3-layer honesty:**
  - **A. Format validation** — does it match the prescribed structure? *(Implemented)*
  - **B. Information extraction** — decode segments *only* when the relevant validation passes. *(Implemented)*
  - **C. Official MCA verification** — live existence/status in MCA records. *(NOT implemented — never claim "Verified" or "Active".)*

---

## Phase 1 Findings — Project Audit & Domain Research

### Existing Project Status
- **Workspace:** `j:\Dont Delete This\FileSure` (greenfield — no `package.json`, no source code, no tests yet).
- **Existing files:** `assignment.txt`, `implementation_plan.md`.
- **Unslop skill:** Already installed locally at `C:\Users\Manthan\.gemini\config\skills\unslop\SKILL.md` (with `tokens.md` and `signs.md`) — no need to clone it into the submission repo.

### Verified Format Rules & Documented Ambiguities
- **CIN (21 chars):** `[L|U][5 digits][2 letters][4 digits][3 letters][6 digits]`
  - Pos 1: Listing status (`L` = Listed, `U` = Unlisted)
  - Pos 2–6: 5-digit NIC industry code
  - Pos 7–8: 2-letter State / RoC code
  - Pos 9–12: 4-digit Incorporation year (`1850`–current year)
  - Pos 13–15: 3-letter Company classification (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `NPL`, `ULL`, `ULT`, `FLC`, `FTC`, `GAP`, `GAT`)
  - Pos 16–21: 6-digit sequential Registration number
- **LLPIN (`AAA-1234`):** 7 alphanumeric characters (**8 characters total including the hyphen `-`**). Sequential ID — does **not** encode state, year, listing status, or company type (`Not applicable` in UI). Foreign LLPs use a separate **FLLPIN** format (out of scope, documented as a limitation).
- **Real contradictions caught during research (must be handled transparently, not guessed):**
  - **Telangana (`TG` vs `TS`):** Conflicting sources label each as primary vs. legacy. Accept both with a neutral note.
  - **Odisha (`OD` vs `OR`):** `OD` for newer registrations, `OR` for older/legacy CINs. Accept both.
  - **Uttarakhand (`UT` / `UR` / `UK`):** Verify `UK` before finalizing; accept `UT` and legacy `UR`.
  - **`ME` collision & sub-RoC codes (`PN`, `MR`, `DC`, `TZ`, `UW`, `WR`, `AD`):** One third-party table lists `ME` as both Nagpur (MH) and Meghalaya. Document transparently instead of silently showing a wrong state label.

---

## 8-Phase Incremental Execution Plan

1. **Phase 1 — Project audit & research** *(Complete)*
2. **Phase 2 — Architecture:** Finalize folder layout, TypeScript types, validation flow, and resolve open questions.
3. **Phase 3 — UI shell (`unslop`-crafted):** Scaffold Vite + React + TypeScript + Tailwind + Vitest; build responsive UI states.
4. **Phase 4 — Validation engine:** Implement `mcaCodes.ts`, `parseInput.ts`, `validateCin.ts`, `validateLlpin.ts`, `checkIdentifiers.ts`, `exportResults.ts` (zero React imports).
5. **Phase 5 — Integration:** Connect engine to UI, wire filters, search, pagination, expandable 6-part CIN anatomy strip, CSV export.
6. **Phase 6 — Testing:** Run Vitest suite (clearly label synthetic vs. illustrative fixtures), fix defects, run `npm run build` and check browser console/mobile responsiveness.
7. **Phase 7 — Final audit:** Run `unslop` checklist + FileSure rubric review (security honesty, a11y, edge cases, performance).
8. **Phase 8 — Submission readiness:** Write `README.md`, deployment config, `ai-chats/` export check, and interview talking points (no scripted video narration).

---

## User Review Required

> [!IMPORTANT]
> **Tech Stack Choice:** Vite + React + TypeScript + Tailwind CSS (deployed statically to Vercel, Netlify, or GitHub Pages — zero backend needed). Simple, fast, easy to explain and modify live in the 30-minute interview.

> [!NOTE]
> **Incomplete Prompt Notice:** [assignment.txt](file:///j:/Dont%20Delete%20This/FileSure/assignment.txt#L225) ends mid-sentence at line 225 (`Do not blindly trust your own generated`). If there are remaining instructions (section 7+), please share them so they can be factored in.

> [!WARNING]
> **State & Sub-RoC Code Accuracy:** Beyond the standard 2-letter state codes (`MH`, `DL`, `KA`, `TN`, etc.), MCA has historical/updated codes (`OR` vs `OD` for Odisha, `TS` vs `TG` for Telangana, `DN`, `DD`, `LA`) and newer/restructured RoC codes mentioned in some sources (`PN`, `MR`, `ME`, `DC`, `TZ`, `UW`, `WR`). Before finalizing `src/data/stateCodes.ts`, we should verify which codes are officially used by MCA and mark legacy/regional aliases clearly in the UI rather than silently rejecting real CINs.

---

## Open Questions

1. **LLPIN hyphen handling:** Should `AAA1234` (missing hyphen) be marked **invalid** with an exact hint ("Missing hyphen — expected `AAA-1234`"), or **auto-normalized** as valid with a warning? *(Recommended: mark invalid or "needs hyphen" with a clear hint, since the official MCA format includes the hyphen.)*
2. **Duplicate entries:** When the same ID is pasted twice, should we **preserve input order and show both rows** with a subtle "Duplicate of row #N" badge? *(Recommended: yes — preserves input order strictly while still flagging duplicates.)*
3. **Sample data & export:** Should we include a one-click **"Load sample list"** button (mixing valid CINs, valid LLPINs, and tricky invalid cases) and a **"Download CSV" / "Copy summary"** action? *(Recommended: yes, very helpful for first-time visitors and reviewers.)*
4. **Deployment host:** Do you prefer **Vercel**, **Netlify**, or **GitHub Pages**? *(Recommended: Vercel or Netlify for instant zero-config deploys from GitHub.)*

---

## Architecture Overview

```mermaid
flowchart LR
    Input["User Textarea Input\n(1 ID per line)"] --> Splitter["parseInput()\nTrim, uppercase, track line #,\ndetect duplicates & empties"]
    Splitter --> Classifier["classifyIdentifier()\nCIN vs LLPIN vs Unknown"]
    Classifier --> CIN["validateCin()\n21-char structural + segment checks"]
    Classifier --> LLPIN["validateLlpin()\nAAA-1234 format check"]
    CIN --> Result["ValidationResult[]\n(Order preserved)"]
    LLPIN --> Result
    Result --> Summary["Summary Stats Bar\nTotal / Valid / Invalid / Duplicates"]
    Result --> Table["Results View\nDesktop Table + Mobile Cards"]
    Table --> Detail["Expandable Segment Breakdown\n(Visual 6-part CIN anatomy)"]
    Result --> Export["CSV Download / Copy"]
```

### Core Design Principles

- **Pure domain layer (`src/lib/`):** Zero React imports. Easy to unit test and reason about.
- **Explicit data structures (`src/types/`):** Discriminated union for `CinResult`, `LlpinResult`, `InvalidResult`.
- **Single source of truth for rules (`src/data/`):** State codes, company type codes, listing codes, and NIC 2-digit section hints (optional, lightweight — only if verified).
- **Non-blocking batch processing:** One malformed entry never breaks others. Very large inputs (e.g., 5,000–10,000 lines) are handled cleanly with pagination or windowing and an accurate warning/summary rather than freezing the browser.
- **No fake verification:** Never say "Verified with MCA" or "Active Company". Use accurate phrasing: **"Format valid"** vs. **"Format invalid"**, plus a concise note explaining that checking live registration/active status requires official MCA lookup.

---

## Proposed Changes

### 1. Project Scaffolding (Dependencies First)

#### [NEW] Project configuration
- Initialize Vite + React + TypeScript + Tailwind CSS in `j:\Dont Delete This\FileSure` (keeping `assignment.txt` untouched and keeping `.gitignore` clean).
- Add **Vitest** for unit testing domain logic (minimal dependencies — no heavy UI or state libraries needed).
- Create empty `ai-chats/` folder reminder/README note for exporting unedited AI conversation `.md` files before final submission.

---

### 2. Domain Data & Types

#### [NEW] `src/types/identifier.ts`
Defines clear, self-documenting TypeScript types:
- `IdentifierKind`: `'CIN' | 'LLPIN' | 'UNKNOWN'`
- `ValidationIssue`: `{ segment: string; expected: string; actual: string; message: string; start?: number; end?: number }`
- `CinSegments`: `{ listingStatus, industryCode, stateCode, incorporationYear, companyType, registrationNumber }`
- `ParsedEntry`: `{ lineNumber, raw, normalized, isDuplicate, duplicateOfLine }`
- `ValidationResult`: `{ entry, kind, isValid, summary, segments?, issues[], warnings[] }`

#### [NEW] `src/data/mcaCodes.ts`
Documented reference tables with source comments:
- **Listing status codes:** `L` (Listed), `U` (Unlisted)
- **State / RoC codes:** All Indian states & UTs, including legacy/updated pairs (`OR`/`OD`, `TS`/`TG`, `DN`, `DD`, `LA`, `AN`, `PY`/`PC` — verified during implementation)
- **Company classification codes (3-letter):**
  - `PLC` — Public Limited Company
  - `PTC` — Private Limited Company
  - `OPC` — One Person Company
  - `GOI` — Central Government Company (Government of India)
  - `SGC` — State Government Company
  - `NPL` — Not-for-Profit / Section 8 Company
  - `ULL` — Unlimited Liability Company (Public)
  - `ULT` — Unlimited Liability Company (Private)
  - `FLC` — Financial Lease Company (Public) / Foreign-linked note
  - `FTC` — Subsidiary of a Foreign Company
  - `GAP` — General Association (Public)
  - `GAT` — General Association (Private)
- **Year bounds:** Earliest Indian company law era (`1850`) through `new Date().getFullYear()` (future years flagged as invalid).

---

### 3. Validation Engine (Pure Logic)

#### [NEW] `src/lib/parseInput.ts`
- Splits input on `\r?\n`
- Trims surrounding whitespace; skips completely blank lines while preserving original line numbers
- Uppercases for validation while keeping `raw` for display (flags lowercase input as a soft normalization note if useful, without falsely failing valid IDs)
- Tracks duplicates using a `Map<string, number>` (first seen line number)
- Enforces/reports a sensible soft cap notice for very large pastes (e.g., > 5,000 rows shows performance note + paginated display)

#### [NEW] `src/lib/validateCin.ts`
Checks all 6 segments **independently** (so a user sees *every* problem in a bad CIN at once, not just the first one):
1. **Length check:** Must be exactly 21 characters (reports exact count, e.g., "20 characters — 1 short" or "22 characters — 1 extra").
2. **Position 1 (Listing Status):** Must be `L` or `U`.
3. **Positions 2–6 (Industry / NIC Code):** Must be 5 ASCII digits (`0–9`).
4. **Positions 7–8 (State / RoC Code):** Must be 2 letters AND in the verified MCA state code map.
5. **Positions 9–12 (Year of Incorporation):** Must be 4 digits AND between `1850` and current year (with clear message for future years or impossible years like `0000` / `9999`).
6. **Positions 13–15 (Company Type):** Must be 3 letters AND in the verified company classification map.
7. **Positions 16–21 (Registration Number):** Must be 6 digits (`0–9`).
- Also handles subtle edge cases: hidden spaces, hyphens, or non-ASCII characters (Unicode lookalikes).
- Note for **semantic consistency warnings** (not hard failures): e.g., `L` + `PTC` or `L` + `OPC` (private/OPC companies are normally unlisted `U`), shown as a helpful amber warning for CAs/lawyers!

#### [NEW] `src/lib/validateLlpin.ts`
Checks MCA LLPIN format (`AAA-1234`):
- Exactly 7 characters if counting hyphen? **Wait — let's double check:** `A` `A` `A` `-` `1` `2` `3` `4` is **8 characters** total (3 letters + 1 hyphen + 4 digits). *(Good catch catching the common "7-character" phrasing mismatch in blog summaries — the alphanumeric ID has 7 characters, 8 with the hyphen!)*
- First 3 characters: uppercase ASCII letters (`A–Z`).
- 4th character: hyphen (`-`).
- Last 4 characters: ASCII digits (`0–9`).
- Produces precise position-level error messages for missing hyphen, wrong length, digits in the letter block, or letters in the numeric block.
- Clearly notes that LLPINs are sequential and do **not** encode state, year, listing status, or company type.

#### [NEW] `src/lib/checkIdentifiers.ts`
Orchestrator combining `parseInput`, `classifyIdentifier`, `validateCin`, and `validateLlpin`:
- Smart classification heuristic (length / hyphen / leading pattern) so a typo'd 20-char CIN is diagnosed as a **CIN** error and a typo'd `AA1-1234` is diagnosed as an **LLPIN** error — not a vague "Unknown format".
- Computes aggregate summary counts: `total`, `validCount`, `invalidCount`, `companyCount`, `llpCount`, `duplicateCount`.

#### [NEW] `src/lib/exportResults.ts`
- Generates RFC-4180 compliant CSV download (escaping commas/quotes cleanly).
- Formats a concise clipboard summary.

---

### 4. UI Components & Styling (Unslop Design Direction)

Following the installed `heydamir/unslop` skill (`C:\Users\Manthan\.gemini\config\skills\unslop`), the interface is designed from the product outward — quiet chrome, deliberate typography, 4px grid, no emojis, no gradients/glows, no uppercase tracked labels.

#### Direction (5 Lines)
- **Product:** A batch Corporate Identity Number (CIN) and LLPIN format checker and decoder for Indian CAs, lawyers, and business owners, built for `filesure.in`.
- **Character:** Exact, calm, trustworthy.
- **World:** Corporate registry ledgers, filing desks, and official archival paper — light neutral surfaces with crisp ink typography and disciplined tabular figures.
- **Moments:** The interactive **6-part CIN anatomy strip** (`L` | `17110` | `MH` | `1973` | `PLC` | `019786`) inside expanded rows and the empty-state preview, where each segment carries clear structural meaning and error segments highlight precisely.
- **Signature:** Hairline bracketed monospace segment tokens with position indices (`1`, `2–6`, `7–8`, `9–12`, `13–15`, `16–21`) used consistently anywhere a CIN or LLPIN is explained.

#### Visual Tokens (Light Ink/Graphite Ramp)
- **Surfaces:** Page `#f7f7f8` / `#fafafa`, Card `#ffffff`, Raised/input `#f4f4f5`, Hairline `rgba(17, 24, 39, 0.08)`.
- **Text roles (3 only):** Primary `#111827`, Secondary `#4b5565`, Muted `#6b7487` (4.5:1+ contrast).
- **Accent:** Single deep cobalt/slate-blue accent (used sparingly for primary action, active filter/selection, and focus ring).
- **Semantic colors (muted, meaning-only):** Valid `#16a34a`, Invalid `#dc2626`, Warning/duplicate `#b45309`.
- **Type:** `IBM Plex Sans` (or `Inter`) for UI + `IBM Plex Mono` for CIN/LLPIN IDs, line numbers, counts, and segment indices. Weights `400` and `500` (`600` rarely). `tabular-nums` everywhere. Sentence case everywhere (no `UPPERCASE TRACKED` labels).
- **Icons:** `lucide-react` at `16px`, stroke `1.5`, inheriting muted/secondary text color. Zero emojis in UI.
- **Spacing & Radii:** Strict `4px` grid. Nested radii (`panel 16`, `card 12`, `input/button 8`, `tag/keycap 4–6`).
- **Motion:** Single curve `cubic-bezier(0.22, 1, 0.36, 1)`, durations `120–180ms` for hover/press, no `transition-all`, no `animate-pulse`, no `hover:scale`.

#### [NEW] `src/components/Header.tsx`
- Clean product title (**CIN & LLPIN Checker**), subtle badge/subtitle ("Built for FileSure"), and a compact "Format Reference" toggle/drawer or info link.

#### [NEW] `src/components/InputPanel.tsx`
- Large, clear textarea with line count indicator.
- Actions: **Check identifiers**, **Load sample list**, **Clear**.
- Supports `Ctrl+Enter` / `Cmd+Enter` shortcut.
- Helpful micro-copy: *"Paste CINs or LLPINs, one per line. Runs locally in your browser — nothing is uploaded."*
- Handles empty input gracefully with a clear inline prompt (no jarring alerts).

#### [NEW] `src/components/SummaryBar.tsx`
- Filterable stat pills: **All**, **Valid**, **Invalid**, **Companies**, **LLPs**, **Duplicates**.
- Search box to filter results quickly when large lists are pasted.
- **Export CSV** button.

#### [NEW] `src/components/ResultsList.tsx`
- **Desktop:** Clean, scannable table showing `#`, `Identifier`, `Status`, `Entity`, `Listed`, `State`, `Year`, `Type`, and `Details / Issues`.
- **Mobile:** Stacked responsive cards (no cramped horizontal scrolling).
- **Expandable Row / Segment Breakdown:** Clicking a CIN opens a color-coded **6-part visual anatomy** (`L` | `17110` | `MH` | `1973` | `PLC` | `019786`) with exact labels and highlighted red segments for errors.
- **Pagination:** Shows e.g. 50 rows per page for large lists (> 50 rows) so even 5,000+ entries render smoothly with instant filtering.

#### [NEW] `src/components/EmptyAndErrorStates.tsx`
- Distinct states for: initial empty screen (with subtle visual guide to CIN/LLPIN anatomy), empty submit, filtered "no matches", and large-list performance notice.

#### [NEW] `src/components/FormatDisclaimer.tsx`
- Concise, non-intrusive footer note clearly explaining:
  - Syntactic validation vs. official MCA verification
  - Sources of domain rules
  - Privacy note (100% client-side)

#### [MODIFY] `src/App.tsx`
- Wires state cleanly with `useState` (minimal hooks — no unnecessary `useEffect`/`useMemo`/`useCallback`).
- Preserves input order, supports filter + pagination + expand state cleanly.

#### [NEW] `implementation-notes.md` (Living Architecture & QA Record)
Updated **only with verified facts** after each build/verification phase (never documenting planned items as already implemented). Required headings:
- Project Overview
- Technology Stack
- Architecture
- Folder Structure
- Component Responsibilities
- Data Flow (`User Input → Input Processing → Identifier Detection → Validation → Information Extraction → Structured Results → React Rendering`)
- Validation Logic
- Error Handling
- Test Strategy
- Test Results *(actual executed output only)*
- Edge Cases
- Design Decisions *(including alternatives considered & why rejected)*
- Known Limitations

Every capability inside `implementation-notes.md` is tagged using four honest states:
- **Implemented and verified**
- **Implemented but not yet verified**
- **Planned but not implemented**
- **Not supported**

### Architecture Maintainability Guardrails
- No circular dependencies between `data/`, `types/`, `lib/`, and `components/`.
- No duplicate validation logic or business rules scattered inside React JSX.
- Shared utilities separated from CIN-specific and LLPIN-specific validators.
- Zero unnecessary infrastructure (no backend, database, or Redux).
- Every result stays bound to its original `raw` input and `lineNumber` so order is strictly preserved.

---

### 5. Comprehensive Test Suite

Prioritize both failure modes:
- **False positives** *(highest risk)*: invalid identifiers mistakenly accepted as valid (wrong length, bad state/type code, future year, missing hyphen, Unicode lookalikes, non-numeric serial/NIC segments).
- **False negatives**: valid identifiers mistakenly rejected (legacy/updated state codes like `OD`/`OR`, `TG`/`TS`, lowercase input, leading/trailing spaces).

For each test record, document: **Input**, **Expected result**, **Actual result**, and **Pass/Fail status** (from real executed runs only).

#### [NEW] `src/lib/__tests__/validateCin.test.ts`
- Real/well-known style valid CINs across `L`/`U`, multiple states (`MH`, `DL`, `KA`, `TN`, `GJ`, `TG`, `TS`, `OD`, `OR`, `DN`, `DD`, `LA`), and company types (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `NPL`, `ULL`, `ULT`, `FLC`, `FTC`, `GAP`, `GAT`).
- Length edge cases (empty, 1 char, 20 chars, 22 chars).
- Segment-specific errors: invalid listing code (`X`), non-numeric NIC code, invalid state code (`ZZ`), future year (`2099`), too-old year (`1700`), invalid company type (`XYZ`), non-numeric registration number.
- Multiple simultaneous errors in one CIN (verifies all are reported).
- Semantic warning checks (`L` + `PTC`, `L` + `OPC`).
- Whitespace, lowercase normalization, internal spaces/hyphens, Unicode lookalikes.

#### [NEW] `src/lib/__tests__/validateLlpin.test.ts`
- Valid LLPINs (`AAA-1234`, `AAE-0001`, `ZZZ-9999`).
- Missing hyphen (`AAA1234`), extra hyphen, wrong length (`AA-1234`, `AAA-12345`), digits in prefix, letters in suffix, lowercase input.
- Confirms LLP results return `Not applicable` for state, listing status, year, and company type (no fabricated metadata).

#### [NEW] `src/lib/__tests__/checkIdentifiers.test.ts`
- Mixed CIN + LLPIN + garbage + blank lines.
- Exact order preservation.
- Duplicate detection with correct `duplicateOfLine`.
- Large list test (5,000 entries) completes quickly with accurate counts.
- One malformed entry never disrupts others.
- Ensures invalid identifiers never show misleading extracted details.

---

## Verification Plan

### Automated Tests
1. Unit tests via Vitest:
   ```powershell
   npm test -- --run
   ```
2. Type-check & production build:
   ```powershell
   npm run build
   ```
3. Lint check (if ESLint is configured):
   ```powershell
   npm run lint
   ```

### Manual Verification
- Test empty submit, single valid CIN, single valid LLPIN, mixed tricky list (including `TG`/`TS`, `OD`/`OR`, `L`+`PTC`, `AAA1234`, 20-char and 22-char CINs, duplicates, blank lines, lowercase IDs).
- Paste a very large list (2,000+ lines) and verify responsiveness, summary counts, filtering, and pagination.
- Verify **mobile (375px)**, **tablet (768px)**, and **desktop (1280px+)** layouts with zero horizontal overflow.
- Check browser console for zero errors and zero React warnings.
- Test CSV export opens cleanly with proper columns and order.
- Verify live deployed URL opens publicly without sign-in.

---

## Submission Checklist (Post-Build)

1. **Live page:** Public URL (no login required).
2. **GitHub repository:** Public repo with all source code pushed.
3. **AI chats:** Export every unedited AI conversation as Markdown into `ai-chats/*.md`, open each file to confirm your own messages appear in full.
4. **Video (5–10 min):** Unscripted screen share + camera walkthrough covering: what you built, tracing one example end-to-end, key decisions/trade-offs, how you steered the AI, a real example of something the AI got wrong, and how you noticed and fixed it.
