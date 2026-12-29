# FileSure — CIN & LLPIN Checker

A client-side web application for checking and decoding Indian **Corporate Identity Numbers (CINs)** and domestic **Limited Liability Partnership Identification Numbers (LLPINs)** in bulk. Built with React, TypeScript, Vite, and Tailwind CSS for the FileSure take-home assignment.

> **Important:** This tool validates **syntactic format** and decodes segments locally in your browser. A `Format valid` result does **not** confirm that a company or LLP is officially registered or active on the Ministry of Corporate Affairs (MCA) portal.

## Features

- **Bulk checking:** Paste one or more CINs and LLPINs (one per line) and process every entry independently.
- **Separate CIN & LLPIN rules:**
  - **CIN (21 characters):** Checks listing status (`L`/`U`), 5-digit NIC industry code, state/RoC code, incorporation year (`1850`–current year), 3-letter company classification (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `NPL`, `ULL`, `ULT`, `FLC`, `FTC`, `GAP`, `GAT`), and 6-digit registration number. Reports **all** segment errors at once.
  - **LLPIN (`AAA-1234`):** Validates 3 uppercase ASCII letters, hyphen, and 4 ASCII digits (8 characters total). Flags missing hyphens clearly and displays `Not applicable` for fields not encoded in an LLPIN.
- **Interactive 6-part CIN anatomy:** Click any row to inspect each segment with position indices (`[1]`, `[2–6]`, `[7–8]`, `[9–12]`, `[13–15]`, `[16–21]`).
- **Practical batch tools:** Order preservation, duplicate flagging (`Dup #N`), filter tabs, search, 50-row pagination for large pastes, one-click sample loader (synthetic/illustrative examples), and CSV export.
- **Privacy-first:** Runs 100% in the browser — nothing is uploaded.

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (`IBM Plex Sans` + `IBM Plex Mono`)
- `lucide-react` icons
- Vitest for unit tests

## Local Development

```bash
npm install
npm run dev
```

## Scripts

```bash
npm test -- --run   # Run Vitest unit tests
npm run build       # Type-check with tsc and build production bundle
npm run preview     # Preview the production build locally
```

## Architecture

```text
src/
├── types/identifier.ts       # Shared TypeScript interfaces
├── data/mcaCodes.ts          # Single source of truth for MCA codes & notes
├── data/sampleIdentifiers.ts # Synthetic/illustrative sample list
├── lib/                      # Pure domain engine (zero React imports)
│   ├── parseInput.ts
│   ├── validateCin.ts
│   ├── validateLlpin.ts
│   ├── checkIdentifiers.ts
│   ├── exportResults.ts
│   └── __tests__/
└── components/               # Focused, responsive React UI components
```

## Known Limitations

- Does not query live MCA records (no backend/API).
- Domestic LLPIN (`AAA-1234`) only; Foreign LLPIN (`FLLPIN`) is out of scope.
- State/RoC nuances documented transparently: both `TG` and `TS` are accepted for Telangana, `OD` and legacy `OR` for Odisha, and `ME` is annotated as ambiguous across secondary references.

For detailed architecture decisions, test results, and phase history, see [implementation-notes.md](implementation-notes.md).
