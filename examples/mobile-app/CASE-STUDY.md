# Case Study: Roamly (Mobile-First Trip & Expense Companion)

## 1. Product Overview
**Roamly** (`examples/mobile-app/`) is a mobile-first (`375×812`) trip and expense tracker used as Vibe Design's primary **end-to-end Phase 3 validation subject** (from Product Discovery through live Chrome QA and live Figma import).

## 2. Original Problem
Mobile web prototypes often feel like shrunken desktop sites, with tiny tap targets (`< 44px`), missing offline feedback, and unlinked form validation errors.

## 3. Target Users
- **Assumed User Segment (Not Field-Interviewed):** Travellers logging quick expenses and checking packing items one-handed on a phone (`375×812`) in low-connectivity environments.

## 4. Product Decisions
- Scoped v1 strictly to 3 tabs (`Trips`, `Expenses`, `Checklist`) plus an `Add Expense` modal and `Test Offline` banner, explicitly excluding currency conversion and bank sync.
- Constrained layout to `max-w-md` (`448px`) centred on desktop so it feels native on mobile and clean on larger screens.

## 5. Research & UX Process
- Applied [`workflows/mobile-app.md`](../../workflows/mobile-app.md) and Apple HIG / WCAG 2.2 touch-target guidelines (`>= 44×44px` controls, `56px` bottom tab bar).

## 6. Information Architecture
- Top header (`Roamly` + `Test Offline`) -> Scrollable `<main>` (`pb-24` clearance) -> Fixed bottom navigation bar (`Trips`, `Expenses`, `Checklist`) -> `Add Expense` modal.

## 7. Design Direction
- High-contrast `teal-800` (`#115E59`) summary card on `#FFFFFF` surface, `16px` base font, and `prefers-reduced-motion` support.

## 8. Design System Decisions
- Defined `--app-canvas`, `--app-surface`, and `--app-accent` in `src/index.css` (`VIS-01`) and `min-h-[44px]`/`min-h-[56px]` tap targets throughout.

## 9. Component Architecture
- Controlled modal state with `labelInputRef` auto-focus on open (`A11Y-04`), `Tab`/`Shift+Tab` focus trap (`A11Y-03`), `aria-invalid` + `aria-describedby="exp-form-error"` (`A11Y-02`), and `aria-live="polite"` toast positioned at `bottom-20` above the tab bar.

## 10. Implementation Decisions
- Preserved `<nav className="fixed bottom-0 ...">` for authentic mobile browser behaviour even after discovering Chrome-to-Figma import limitations (`FIG-02`).

## 11. QA Findings (`[VERIFIED]` in Live Chrome)
- Tested at `375×812`, `768×1024`, and `1440×900`: bottom tabs, Add-Expense invalid/valid submit (`$53` -> `$61`), Offline alert, modal focus trap, `Escape` focus return, and `100/100` Lighthouse Desktop Accessibility with zero console errors.

## 12. Figma Workflow (`[PARTIAL]`: Live Tested in Phase 3.2/3.3)
- **Verified:** Imported into Figma (`Vibe Design – Figma`, `Page 1`) with Auto Layout (`Container` `448 × 876`), editable `SF Pro` text layers, editable Lucide SVG `Vector` strokes, and exact `#115E59` colour fidelity.
- **Limitation (`FIG-02`):** The `position: fixed` bottom navigation bar was omitted during import and requires manual reconstruction in Figma ([`docs/phase-4/design-to-figma-workflow.md`](../../docs/phase-4/design-to-figma-workflow.md)).

## 13. Known Limitations
- Data is stored in React component state (resets on page reload); no backend persistence.
- `chrome://extensions/` metadata (`FIG-03`) was blocked by Chrome DevTools MCP flags.

## 14. Lessons Learned
- Real browser testing + real Figma import testing exposed two truths documentation alone would have missed: (1) toasts on mobile must clear fixed bottom navbars (`bottom-20`), and (2) `position: fixed` elements may be skipped by HTML-to-Figma importers and must be planned for during Figma Refinement.
