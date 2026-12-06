# Design Quality Framework (Quality Engine)

Vibe Design evaluates every product across five dimensions. We **never** invent arbitrary numerical scores (such as "92/100"). Instead, every criterion is recorded using empirical evidence classification.

## Evidence Classification
- **`AUTOMATED`:** Verified by a deterministic tool or script (e.g., `tsc --noEmit`, `npm run build`, `npm audit`, `validate_repo.py`, Lighthouse Accessibility). *Note: Automated checks catch ~30–40% of accessibility issues and never prove full UX quality on their own.*
- **`MANUAL`:** Inspected directly by a human designer/engineer or an authorised agent in Chrome/Figma (e.g., keyboard tab order, visual hierarchy, copy clarity).
- **`NOT TESTED`:** No valid evidence exists yet.

---

## A. UX Quality

| ID | Evaluates | How to Evaluate | Evidence Required | Severity | Pass Condition | Failure Condition |
| --- | --- | --- | --- | --- | --- | --- |
| `UX-01` | Usability & task clarity | `MANUAL` 5-second & task walkthrough | Recorded task steps | `P1` | Primary purpose & action clear in <= 3s | User cannot tell what to do |
| `UX-02` | Information hierarchy | `MANUAL` visual scan at `375px` & `1440px` | Viewport inspection | `P1` | Heading -> content -> primary CTA order clear | Competing CTAs or flat hierarchy |
| `UX-03` | Navigation & IA | `MANUAL` link & menu count check | IA map / DOM check | `P2` | Top-level nav <= 7 items; <= 3 clicks to core task | Dead-end screens or hidden core routes |
| `UX-04` | User flows & error prevention | `MANUAL` invalid input & cancel test | Form/modal test log | `P1` | Inline recovery + confirmation on destructive actions | Silent failure or unrecoverable state |
| `UX-05` | Interaction & content clarity | `MANUAL` copy & feedback review | Observed UI states | `P2` | Specific verb labels; zero Lorem ipsum | Generic "Submit"/"Error" without guidance |

## B. Visual Quality

| ID | Evaluates | How to Evaluate | Evidence Required | Severity | Pass Condition | Failure Condition |
| --- | --- | --- | --- | --- | --- | --- |
| `VQ-01` | Typography & readability | `MANUAL` / `AUTOMATED` CSS check | Computed styles | `P2` | Body `>= 16px`, line-height `1.5`, prose `<= 75ch` | Tiny `< 14px` body or wall-to-wall lines |
| `VQ-02` | Colour & surface restraint | `MANUAL` token & screenshot review | Token file / screenshot | `P2` | Restrained palette; distinct surfaces; zero AI clichés | Random gradients, blobs, or cluttered shadows |
| `VQ-03` | Spacing & alignment | `MANUAL` grid & spacing inspection | CSS / screenshot | `P2` | Consistent `4px`/`8px` scale; clear Gestalt grouping | Arbitrary gaps or misaligned controls |
| `VQ-04` | Component consistency | `MANUAL` cross-screen comparison | Component inventory | `P2` | Shared buttons/inputs/cards reuse tokens | One-off conflicting button styles |
| `VQ-05` | Responsive & image proportions | `MANUAL` Chrome resize (`375`, `768`, `1440`) | Viewport screenshots | `P1` | Zero horizontal overflow; explicit `aspect-ratio` | Clipped buttons, sideways scroll, or stretched images |

## C. Accessibility (WCAG 2.2 AA)

| ID | Evaluates | How to Evaluate | Evidence Required | Severity | Pass Condition | Failure Condition |
| --- | --- | --- | --- | --- | --- | --- |
| `AC-01` | Semantic HTML & landmarks | `AUTOMATED` + `MANUAL` DOM tree | Accessibility snapshot | `P1` | `<header>`, `<nav>`, `<main>`, `<button>`, single `<h1>` | Clickable `<div>`s or skipped heading levels |
| `AC-02` | Keyboard navigation & focus trap | `MANUAL` `Tab`/`Shift+Tab`/`Esc` test | Keyboard test log | `P1` | All controls reachable; modals trap focus & restore on close | Keyboard trap broken or focus lost on close |
| `AC-03` | Focus visibility | `MANUAL` keyboard tab inspection | Visual focus check | `P1` | Distinct `:focus-visible` ring on every control | `outline: none` without replacement |
| `AC-04` | Colour contrast | `AUTOMATED` Lighthouse / WebAIM | Contrast ratio >= 4.5:1 | `P1` | Normal text `>= 4.5:1`; large/UI `>= 3:1` | Low-contrast grey text or invisible borders |
| `AC-05` | Accessible names & form errors | `AUTOMATED` + `MANUAL` tree check | Accessibility tree | `P1` | Every input has `<label>`; icon buttons have `aria-label`; errors use `aria-describedby` | Unnamed icon buttons (`QA-03`) or unlinked errors |
| `AC-06` | Screen reader & reduced motion | `MANUAL` `aria-live` & CSS check | `prefers-reduced-motion` | `P2` | Toasts use `aria-live="polite"`; motion disabled when requested | Unannounced async updates or forced motion |

## D. Engineering Quality

| ID | Evaluates | How to Evaluate | Evidence Required | Severity | Pass Condition | Failure Condition |
| --- | --- | --- | --- | --- | --- | --- |
| `EQ-01` | Code organisation & types | `AUTOMATED` `tsc --noEmit` | Compiler exit code 0 | `P1` | Zero TypeScript errors; modular components | Type errors or monolithic unmaintainable files |
| `EQ-02` | Production build | `AUTOMATED` `npm run build` | Build exit code 0 | `P1` | Clean bundle with zero warnings/errors blocking build | Failed build |
| `EQ-03` | Security & secrets | `AUTOMATED` `npm audit` + `validate_repo.py` | 0 vulns; 0 secrets | `P0` | 0 high/critical vulns; no secrets in frontend | Exposed keys, `.env`, or personal paths |
| `EQ-04` | Browser compatibility & console | `MANUAL` Chrome DevTools Console/Network | Console log | `P1` | 0 uncaught JS errors and 0 failed 404 requests | Red console errors or missing assets (`QA-04`) |

## E. Product Quality

| ID | Evaluates | How to Evaluate | Evidence Required | Severity | Pass Condition | Failure Condition |
| --- | --- | --- | --- | --- | --- | --- |
| `PQ-01` | Requirement & flow coverage | `MANUAL` check vs `PROJECT-BRIEF.md` | Brief vs app matrix | `P1` | All v1 top 3 tasks implemented end-to-end | Dead buttons or missing core flows |
| `PQ-02` | Loading, Empty, Error, Success states | `MANUAL` state trigger walkthrough | Observed state UI | `P1` | All 4 states implemented with clear next actions | Blank screen on empty data or silent error |

---

**Reusable Project Template:** Copy [`project-template/10-quality-assurance/QUALITY-EVALUATION.md`](../project-template/10-quality-assurance/QUALITY-EVALUATION.md) into your project's QA folder.
