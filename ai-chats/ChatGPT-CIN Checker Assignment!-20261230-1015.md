# CIN Checker Assignment!

**User:** Anonymous  
**Created:** 12/30/2026 8:26:19  
**Updated:** 12/30/2026 10:13:00  
**Exported:** 12/30/2026 10:15:48  
**Link:** [https://chatgpt.com/c/6b3472d3-5c48-83ec-8445-58ddf068b004](https://chatgpt.com/c/6b3472d3-5c48-83ec-8445-58ddf068b004)  

## Prompt:
12/30/2026, 8:26:31 AM

# CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Friday, 1 January at 11:59 pm India time**.

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

## Response:
12/30/2026, 8:26:33 AM · gpt-6

I've gone through the complete FileSure CIN Checker assignment.

The main thing to understand is that **this is not just a coding assignment. It is an AI-assisted development assessment.** Your AI steering score alone carries 35/100 points.

### What you need to deliver

| Requirement | Details |
|--------|--------|
| Working project | CIN/LLPIN validation website |
| Live deployment | Public Vercel/Netlify link |
| GitHub | Public repository with complete code |
| AI conversations | Full, unedited AI chats in `ai-chats/` as `.md` files |
| Video | 5-minute demonstration, maximum 10 minutes |

### Features your application must support

1. Validate Indian CIN (21 characters).
2. Validate LLPIN (format such as `AAA-1234`\).
3. Identify Company or LLP.
4. Identify Listed or Unlisted.
5. Extract State.
6. Extract Incorporation Year.
7. Identify Company Type.
8. Explain exactly why an invalid identifier is invalid.
9. Handle multiple inputs, empty inputs and very long inputs.

### Evaluation criteria

| Category | Marks |
|--------|--------|
| AI Steering | 35 |
| System Architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |
| **Total** | **100** |

### Important instructions

- Don't blindly accept AI-generated code.
- Research and verify the CIN/LLPIN format.
- Test edge cases yourself.
- Keep actual AI conversations intact. Don't ask AI to recreate or summarize them.
- Build a professional interface suitable for CAs, lawyers and business owners.
- Be prepared to explain your architecture and demonstrate an actual AI mistake and its correction.

### How we'll approach the assignment

We'll work step by step, using ChatGPT and Antigravity.

I'll help you with\:

- Short, specific prompts rather than unnecessarily long prompts.
- Reviewing AI-generated output.
- Identifying technical mistakes.
- Understanding the implementation in simple Hinglish.
- Testing functionality and edge cases.
- Improving the final presentation.

**One important rule\:** We'll preserve the actual AI interaction history. Don't manufacture mistakes or conversations just to improve the AI steering score. Genuine reasoning, verification and corrections are what matter.

I'll wait for your next instruction before moving to the first implementation step.

## Prompt:
12/30/2026, 8:26:43 AM

I have a take-home assignment from FileSure. I'll share the complete requirements with you. First, go through everything carefully and give me a short summary of what I actually need to build and submit. Also explain what they expect from me, especially the AI steering part. Don't start coding yet. I just want to understand the assignment first.

## Response:
12/30/2026, 8:26:44 AM · gpt-6

## 1\. What do you actually need to build?

You need to build a **CIN Checker web application** for Indian companies and LLPs.

A user should be able to paste multiple CINs or LLPINs, one per line, and your application should validate them and explain their details.

For example\:

- Input: `L17110MH1973PLC019786`
- Output\:
  
  - Valid CIN
  - Company
  - Listed / Unlisted
  - Maharashtra
  - Incorporation year: 1973
  - Company type: Public Limited Company

For invalid inputs, show exactly what is wrong instead of simply displaying "Invalid".

## 2\. What do you need to submit?

There are **4 mandatory deliverables**\:

| Deliverable | What they expect |
|--------|--------|
| Live website | Publicly accessible deployed application |
| GitHub repository | Public repository containing your complete source code |
| AI chats | Full, unedited conversations saved as `.md` files inside `ai-chats/` |
| Demo video | Approximately 5 minutes, maximum 10 minutes |

Important: Without AI chats and the video, they won't review your project.

## 3\. What do they expect from you?

They evaluate your project on five criteria\:

| Category | Marks | What it means |
|--------|--------|--------|
| AI Steering | 35 | How effectively you guide and verify AI |
| System Architecture | 20 | How you structure the application |
| Functionality | 20 | Whether validation works correctly |
| Presentation | 15 | How clearly information is presented |
| Design | 10 | Professional UI/UX |

### Most important: AI Steering (35 marks)

This is the biggest part of the assignment.

They explicitly encourage using ChatGPT, Claude, Cursor, Antigravity, etc.

They want to see whether you can\:

1. **Give clear prompts\:** Explain exactly what you want AI to build.
2. **Provide context\:** Share requirements, constraints and expected behaviour.
3. **Verify AI output\:** Don't blindly trust generated code.
4. **Identify mistakes\:** Recognise when AI generates incorrect logic or assumptions.
5. **Correct AI\:** Give follow-up instructions to fix those mistakes.
6. **Understand the result\:** Know how the generated application works.

For example\:

AI generates incorrect CIN validation logic.

You identify that the logic incorrectly accepts an invalid CIN.

You research the official format, explain the problem to AI and ask it to correct the implementation.

You test it again.

**That complete interaction demonstrates AI steering.**

They want to evaluate your ability to work with AI as a developer, not just generate code using AI.

## 4\. What should you demonstrate in the video?

They want you to explain your project naturally, like an interview.

Cover these five things\:

- What you built: demonstrate the website.
- How it works: explain input → validation → results.
- Your decisions: explain why you chose your approach.
- How you guided AI: show examples of your prompts.
- AI mistakes and corrections: demonstrate at least one genuine example.

Don't read a prepared script. Simple English, pauses and small mistakes are acceptable.

## 5\. What is particularly important?

Three things\:

**1\. Accuracy\:** CIN and LLPIN validation must follow the actual identifier formats. Don't rely on superficial length checks.

**2\. Professional design\:** Imagine a CA or lawyer using this website. It should look like a real business product, not a basic college project.

**3\. Genuine AI usage\:** Preserve your complete conversations. Your prompts, follow-ups, verification and corrections are part of the assessment.

---

### Final understanding

You are not simply building a form that checks CIN numbers.

You are demonstrating that you can use AI to develop a working, reliable and professionally presented software product, identify AI-generated mistakes and take responsibility for the final result.

**No coding is needed at this stage.** We'll first understand the requirements, then move through implementation one step at a time.

## Prompt:
12/30/2026, 8:47:52 AM

Now I want to create proper project documentation in a Markdown (.md) file. First, help me plan its structure. It should cover project overview, CIN and LLPIN formats, validation rules, company classifications, state codes, edge cases, architecture and testing approach.

Keep the documentation professional but easy to understand. Also, batao which information needs proper official research before we document it.

Don't write the complete documentation yet. First let's finalize the structure and make sure we don't miss anything important.

## Response:
12/30/2026, 8:48:00 AM · gpt-6

> **Clarifying registration formats**
>
> I’m checking official Indian registration conventions before explaining CIN, LLPIN, and industry codes. Some fields and examples vary, so I’ll separate confirmed structure from items that need current-source verification.
>
> **Clarified registration formats**
>
> 
>
> **Searched 16 websites**
>
> 
>
> Worked for 16s

For this project, I recommend creating a **technical project documentation file named `PROJECT-DOCUMENTATION.md`** in the root of your GitHub repository.

It should serve two purposes\:

1. Explain the actual CIN/LLPIN business rules and how the application interprets them.
2. Explain how the software is designed, implemented, verified and tested.

One important distinction: **format validation is not the same as verifying a company's existence or legal status.** Our documentation must clearly explain that the application checks identifier structure and extracts encoded information; it does not automatically confirm live MCA records.

## 1\. Proposed documentation structure

I'd use the following structure, with 12 main sections.

## PROJECT-DOCUMENTATION.md

Proposed table of contents

1. Project Overview
2. CIN (Corporate Identification Number)
3. LLPIN (Limited Liability Partnership Identification Number)
4. CIN Validation Rules
5. LLPIN Validation Rules
6. Company Classifications and Ownership Codes
7. Indian State and Union Territory Codes
8. Input Handling and Edge Cases
9. Application Architecture
10. Validation and Error Handling Flow
11. Testing Strategy and Test Cases
12. Limitations and Future Improvements
13. References and Official Sources

### 1\. Project Overview

Include\:

- Project purpose and problem statement.
- Target users: CAs, lawyers, business owners.
- Main features.
- Supported identifiers: CIN and LLPIN.
- Expected input and output.
- Scope: structural validation and information extraction, not live company verification.

### 2\. CIN Format

Explain the 21-character CIN structure.

| Position | Length | Information |
|--------|--------|--------|
| 1 | 1 | Listing indicator |
| 2-6 | 5 | Industry code |
| 7-8 | 2 | State code |
| 9-12 | 4 | Incorporation year |
| 13-15 | 3 | Ownership/company code |
| 16-21 | 6 | ROC registration number |

Include\:

- One complete example.
- Character-by-character breakdown.
- Meaning of each segment.
- Valid character patterns.

### 3\. LLPIN Format

Include\:

- What LLPIN means.
- Difference between CIN and LLPIN.
- Official identifier structure.
- Character and length requirements.
- Example breakdown.
- What information can and cannot be extracted from LLPIN.

**Important\:** Don't assume that LLPIN contains the same information as CIN. We need to verify its actual structure before deciding which output fields apply to LLPs.

### 4\. CIN Validation Rules

Document validation in layers\:

- Length validation: exactly 21 characters.
- Listing indicator validation.
- Industry code validation.
- State code validation.
- Incorporation year validation.
- Ownership code validation.
- Registration number validation.
- Overall structural validation.

Also explain the difference between\:

- Invalid format.
- Unsupported or unknown code.
- Structurally valid identifier.

### 5\. LLPIN Validation Rules

Document\:

- Required length and pattern.
- Alphabetic/numeric positions.
- Separator handling, if applicable.
- Invalid characters.
- Empty input.
- Unsupported formats.

### 6\. Company Classifications and Ownership Codes

Include a classification table covering verified codes and their meanings.

Potential categories to research\:

- Public limited company.
- Private limited company.
- One Person Company (OPC).
- Government companies.
- Foreign companies incorporated in India.
- Section 8 companies.
- Other special company classifications.

Separate two concepts\:

1. **CIN ownership codes\:** Information encoded in the identifier.
2. **Legal company classifications\:** Categories defined under the Companies Act.

They are related but should not be treated as interchangeable.

### 7\. Indian State and Union Territory Codes

Include a complete lookup table\:

| Code | State / UT |
|--------|--------|
| MH | Maharashtra |
| MP | Madhya Pradesh |
| DL | Delhi |
| KA | Karnataka |
| \... | \... |

Explain\:

- How state codes are extracted.
- How unknown codes are handled.
- How states and Union Territories are distinguished.
- Whether the code represents registration jurisdiction or current registered-office location.

### 8\. Input Handling and Edge Cases

This section is particularly important because FileSure explicitly mentions tricky inputs.

Cover\:

| Scenario | Expected behaviour |
|--------|--------|
| Empty input | Show a helpful empty state |
| Single CIN | Validate normally |
| Multiple identifiers | Process each line independently |
| Blank lines | Ignore them |
| Leading/trailing spaces | Trim them |
| Lowercase characters | Apply documented normalization |
| Incorrect length | Show exact length error |
| Invalid state code | Identify invalid state code |
| Unknown ownership code | Report unsupported code |
| Duplicate identifiers | Handle consistently |
| Very long input | Avoid freezing the interface |
| Mixed CIN and LLPIN | Detect identifier type separately |
| Random special characters | Reject with a meaningful error |

Also cover paste handling, large batches and unexpected input.

### 9\. Application Architecture

Explain the technical structure.

Suggested subsections\:

- Technology stack.
- Frontend architecture.
- Input processing.
- Identifier detection.
- Validation logic.
- State and ownership lookup tables.
- Result generation.
- Component responsibilities.
- Data flow.

Include a simple architecture diagram showing\:

**User Input**

Multiple CINs / LLPINs

**Input Processor**

Trim, normalize, split lines

**Identifier Detection**

CIN or LLPIN

**CIN Validator**

Format and code checks

**LLPIN Validator**

Format checks

**Result Generator**

Extract details or generate errors

**Results UI**

Valid / Invalid + decoded information

### 10\. Validation and Error Handling Flow

Explain\:

- How each input moves through the application.
- How the application identifies its type.
- How validation rules are applied.
- How valid identifiers are decoded.
- How invalid identifiers generate specific errors.
- How multiple results are displayed.

### 11\. Testing Strategy and Test Cases

Divide testing into\:

- Valid CIN test cases.
- Invalid CIN test cases.
- Valid LLPIN test cases.
- Invalid LLPIN test cases.
- Boundary cases.
- Multiple-input tests.
- UI and responsive tests.
- Performance tests.

Include expected output alongside actual output when documenting test execution.

### 12\. Limitations and Future Improvements

Explain what the current version does not support.

Possible future improvements\:

- Live MCA master-data verification.
- Company name lookup.
- Current company status.
- Director information.
- Export results to CSV.
- API integration.

Clearly distinguish implemented features from proposed improvements.

### 13\. References and Official Sources

List\:

- Ministry of Corporate Affairs (MCA).
- Companies Act, 2013.
- Limited Liability Partnership Act, 2008.
- Relevant MCA forms and instruction kits.
- Official state-code references.

Include source links, relevant sections/pages and research date.

---

## 2\. Information requiring official research

This is the most important part before writing the actual documentation.

I found some useful government references during the initial research, but not every technical rule is conclusively established yet.

| Topic | Research required | Priority |
|--------|--------|--------|
| CIN structure | Confirm all 21 character positions | (Critical) |
| LLPIN structure | Confirm exact official format | (Critical) |
| Listing codes | Verify L/U interpretation | (Critical) |
| Ownership codes | Verify supported codes and meanings | (Critical) |
| State codes | Obtain complete, current state/UT list | (Critical) |
| Incorporation year | Confirm valid year constraints | (High) |
| Industry code | Verify NIC code interpretation and whether every five-digit value is acceptable | (High) |
| OPC classification | Verify its actual representation in CIN | (High) |
| Government companies | Verify central/state classification | (High) |
| Legal definitions | Cross-check Companies Act provisions | (High) |

### Initial official research sources

**Ministry of Corporate Affairs (MCA)**

Primary source for company and LLP registration information.

MCA Master Data Services

MCA Find LLPIN

MCA LLP Certificate of Incorporation

---

**India Code**

Companies Act, 2013

Use this to verify statutory company classifications and definitions.

---

**Government state-code reference**

MCA statistical report containing State and UT abbreviations

This is a useful starting reference, but we should cross-check its date and completeness before treating it as the application's definitive lookup table.

---

**CIN structure reference**

Annual Survey of Industries - CIN structure

This government-published manual describes the six CIN segments and several ownership codes. However, its reference to older NIC classifications means we should cross-check current rules.

## 3\. Important things we should not overlook

I'd add four small documentation elements to make the final file more professional.

**A. Terminology and Glossary**

Explain terms such as CIN, LLPIN, MCA, ROC, NIC, OPC and Section 8 Company.

**B. Validation vs Verification**

Explicitly explain these three outcomes\:

- Format valid: Identifier follows the expected structure.
- Format invalid: One or more structural rules fail.
- Officially verified: MCA records confirm the identifier and associated company details.

Our application should not claim the third outcome unless we actually integrate an authoritative data source.

**C. Business rules and assumptions**

Document every rule that is implemented, along with any assumptions or unsupported codes. This makes the application easier to audit.

**D. Documentation maintenance**

Include\:

- Documentation version.
- Last updated date.
- Applicable rule/source versions.
- Known limitations.

## 4\. My recommendation: finalize these decisions

Before writing the Markdown file, I suggest we follow these principles\:

1. Use official MCA and India Code sources wherever possible.
2. Keep CIN and LLPIN validation separate.
3. Keep validation logic separate from information extraction.
4. Maintain state and ownership codes in centralized lookup tables.
5. Document actual implementation, not planned features as completed features.
6. Include test cases with expected results.
7. Keep explanations simple enough that you can confidently explain them in your interview.

(Recommended structure) 13 sections + glossary and business rules.

**One important research issue\:** We still need authoritative confirmation of the exact LLPIN pattern and the complete current CIN ownership-code list. We should resolve these before documenting the validation rules or implementing them.

My suggestion is to finalize this structure first, then research the CIN format, LLPIN format, ownership classifications and state codes individually. Only after verification should we write `PROJECT-DOCUMENTATION.md`\.

This way, your documentation becomes the technical source of truth for the project rather than just a description of what AI generated.

## Prompt:
12/30/2026, 8:57:40 AM

ok i worked with&#x20;

Planned folders and files have been created:

- identifier.ts — strict interfaces & union types (`IdentifierKind = 'CIN' | 'LLPIN' | 'UNKNOWN'`, `EntityType`, `ListingStatus`, `ParsedEntry`, `ValidationIssue`, `CinSegments`, `ExtractedDetails`, `ValidationResult`, `BatchSummary`, `CheckBatchOutput`)
- mcaCodes.ts — single source of truth with `MIN_INCORPORATION_YEAR = 1850`, `LISTING_CODES`, `STATE_CODES` (with neutral notes for `TG`/`TS`, `OD`/`OR`, `UT`/`UR`/`UK`, `DD`/`DN`/`JK`, `ME`), and `COMPANY_TYPE_CODES` (with neutral notes for `FLC`, `FTC`, `GAP`, `GAT`)
- sampleIdentifiers.ts — 12 illustrative sample lines covering valid CINs, valid LLPINs, lowercase/whitespace, duplicates, missing hyphen, bad segments, and `NOT-VALID`
- Empty folders ready: `src/lib/`, `src/lib/__tests__/`, `src/components/`   now any suggestion that can you provide to better

## Response:
12/30/2026, 8:57:46 AM · gpt-6

Good progress. Your initial structure is sensible, especially keeping `mcaCodes.ts` as a centralized source of truth.

Before implementing validation logic, I'd suggest a few improvements. The goal is to make the architecture reliable, testable and easy to explain during your FileSure interview.

## 1\. Improvements to the existing files

| File | My suggestion |
|--------|--------|
| `identifier.ts` | Keep interfaces and union types. Avoid mixing validation logic here. |
| `mcaCodes.ts` | Add source references and verification status for each code group. |
| `sampleIdentifiers.ts` | Add expected outcomes for every test case. |
| `src/lib/` | Separate parsing, detection, validation and extraction. |
| `src/lib/__tests__/` | Create independent tests for CIN and LLPIN. |
| `src/components/` | Keep UI components separate from business logic. |

## 2\. Suggested additional files

I'd recommend this structure\:

```text
src/
├── lib/
│   ├── identifier.ts
│   ├── mcaCodes.ts
│   ├── sampleIdentifiers.ts
│   │
│   ├── parser.ts
│   ├── detector.ts
│   ├── cinValidator.ts
│   ├── llpinValidator.ts
│   ├── extractor.ts
│   ├── batchProcessor.ts
│   │
│   └── __tests__/
│       ├── cinValidator.test.ts
│       ├── llpinValidator.test.ts
│       ├── extractor.test.ts
│       └── batchProcessor.test.ts
│
├── components/
│   ├── InputPanel.tsx
│   ├── ResultsTable.tsx
│   ├── ResultCard.tsx
│   ├── StatusBadge.tsx
│   └── EmptyState.tsx
│
└── ...
```

You don't need to create every file immediately. First establish the business logic.

## 3\. Five important technical suggestions

**1\. Separate detection from validation**

Don't identify an input as CIN merely because it has 21 characters. Detection should use the expected identifier pattern, and validation should independently report specific errors.

**2\. Don't blindly trust historical codes**

Your notes for `TG/TS`, `OD/OR`, `UT/UR/UK` and other historical codes are useful, but don't automatically accept all aliases as current valid codes.

Keep distinctions between\:

- Current codes.
- Historical codes.
- Unsupported codes.
- Unknown codes.

**3\. Add error codes**

Instead of returning only error messages, use structured issues.

Example\:

```ts
interface ValidationIssue {
  code: string;
  field: string;
  message: string;
}
```

This makes testing and UI presentation easier.

**4\. Make batch processing independent**

One invalid identifier should never stop processing the remaining identifiers.

**5\. Keep extraction separate**

A CIN may pass structural validation, but extraction should be a separate operation. This prevents decoding invalid input.

## 4\. One important improvement to your sample data

Instead of keeping only strings, consider adding expected outcomes.

For example\:

```ts
interface SampleIdentifier {
  input: string;
  expectedKind: IdentifierKind;
  expectedValid: boolean;
  expectedIssueCodes?: string[];
}
```

This allows the same sample data to support automated testing and the website's sample-loading feature.

## 5\. One thing I want you to verify before proceeding

(Research required)

Your `MIN_INCORPORATION_YEAR = 1850` needs an authoritative justification.

Don't assume that a minimum year of 1850 is an official CIN validation rule. It might be a practical application constraint, but those are different things.

Similarly, distinguish\:

- Syntactically valid year.
- Historically plausible year.
- Verified incorporation date.

---

## My recommended next step

Before asking Antigravity to implement everything, ask it to review the existing structure and identify architectural or research-related problems.

You can use this prompt\:

**standard: **

Review the current CIN Checker project structure and the files already created.

Do not write or modify any code yet.

Check:
1. Whether the TypeScript interfaces and union types are sufficient.
2. Whether the MCA code constants contain assumptions that need official verification.
3. Whether the proposed separation between parsing, detection, validation, extraction and batch processing is appropriate.
4. Whether the sample identifiers cover important edge cases.
5. Whether anything important is missing from the architecture.

Give me a concise review with specific recommendations. Do not implement anything or invent official MCA rules.

**My advice\:** Keep the architecture simple. A clean, well-tested validation engine is more valuable here than unnecessary abstractions or a complicated backend.

## Prompt:
12/30/2026, 9:49:59 AM

ai-chats folder isme response bhi daalna hai ki sirf input ko hi daalna hai? Output par bhi dalenge, to isme kya-kya changes hue? Ye to bahut lambi ban jayegi. Kya dalna hai exactly, ye nahi pata.

## Response:
12/30/2026, 9:50:09 AM · gpt-6

Haan, **`ai-chats/` folder mein tumhe apne prompts (inputs) aur AI ke complete responses (outputs), dono save karne hain.**

FileSure ne specifically **full, unedited AI conversations** maangi hain. Sirf apne prompts save karna sufficient nahi hoga.

### Exactly kya save karna hai?

| Content | Save karna hai? |
|--------|--------|
| Tumhara original prompt | (Yes) |
| ChatGPT ka complete response | (Yes) |
| Tumhara follow-up prompt | (Yes) |
| AI ka follow-up response | (Yes) |
| Code blocks | (Yes) |
| AI ki mistakes aur corrections | (Yes) |
| Tool-generated results, if part of chat | (Yes) |
| Unrelated personal conversations | (No) |

### Folder structure example

```text
CIN-Checker/
│
├── ai-chats/
│   ├── 01-project-understanding.md
│   ├── 02-documentation-planning.md
│   ├── 03-architecture-review.md
│   ├── 04-cin-validation.md
│   ├── 05-implementation.md
│   ├── 06-testing-and-debugging.md
│   └── 07-ui-and-improvements.md
│
├── src/
├── public/
├── package.json
└── README.md
```

These are example filenames. Actual files should reflect the conversations you genuinely used.

### Kya itni lambi files acceptable hain?

**Yes. Bilkul.**

Agar ek conversation 100 pages ki Markdown file ban jaati hai, tab bhi problem nahi hai. They explicitly want full conversations, not short summaries.

### How to export correctly

1. Open the actual ChatGPT conversation.
2. Use a chat-export browser extension.
3. Select Markdown (`.md`\) format.
4. Export the complete conversation.
5. Open the exported file.
6. Check that both your messages and AI responses are present.
7. Save it inside `ai-chats/`\.

For Antigravity, export the actual editor chat history in the same folder.

### Three mistakes to avoid

- Don't manually rewrite conversations to make your prompting look better.
- Don't remove AI mistakes or unsuccessful attempts.
- Don't save only the final successful prompt and response.

**My recommendation\:** From now on, use separate conversations for separate major tasks. For example, documentation, architecture, validation and debugging. This will make your chat history easier for the FileSure team to review.

Also, remember to submit ChatGPT share links alongside the Markdown exports, as requested.

**Simple rule: Whatever AI conversation genuinely contributed to building this assignment, preserve its complete history.**



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)