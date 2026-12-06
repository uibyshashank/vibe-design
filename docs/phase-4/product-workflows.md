# Product-Category Workflows (Phase 4)

The five adaptive workflows live in [`workflows/`](../../workflows/README.md) and reuse exact skill IDs (`vd-01`–`vd-22`) from `skills/index.json` and agent roles from `agents/orchestration.md`.

## Validation Method Distinction
- **Implementation Validations (`[VERIFIED]` in code & Chrome):** `saas-dashboard.md` (PulseMetrics), `ecommerce.md` (Kanso Studio), and `mobile-app.md` (Roamly) are backed by working builds and live Chrome QA.
- **Structural Documentation Walkthroughs (`[VERIFIED]` as documentation walkthroughs; no standalone app built in `examples/`):** `marketing-website.md` and `internal-tool.md` were walked through step-by-step against `project-template/` and `skills/index.json` without claiming unbuilt code exists.

---

## Structural Walkthrough 1: Marketing Website (`workflows/marketing-website.md`)
- **Scenario:** Single-page launch site for a local design studio using the **Light Track**.
- **Walkthrough Result:**
  1. `vd-01` (`PROJECT-BRIEF.md`) defines target audience, primary CTA ("Book a Consultation"), and non-goals in 5 minutes—skipping `02-research/` and `04-information-architecture/` per Adaptive Rule 1.
  2. `vd-06` + `vd-07`–`vd-10` define section priority (Hero -> Services -> Case Studies -> CTA) and `max-w-prose` typography tokens in `07-visual-design/`.
  3. `vd-18` builds on `starter-kits/vanilla-html-css/` (or `nextjs/` for multi-page SEO).
  4. `vd-19` verifies `375×812`, `768×1024`, `1440×900`, `<meta name="description">`, and zero console errors.
- **Outcome:** Clean Light Track fit with zero unnecessary enterprise ceremony.

## Structural Walkthrough 2: Internal Business Tool (`workflows/internal-tool.md`)
- **Scenario:** Customer support refund-triage queue for 15 internal operators using the **Standard Track (lean UI)**.
- **Walkthrough Result:**
  1. `vd-01` (`01-discovery/`) captures operator workflow and permissions; skips public competitor marketing analysis (`vd-03`) per workflow rules.
  2. `vd-04` + `vd-05` (`04-information-architecture/`, `05-user-flows/`) map queue -> inspect -> approve/reject confirmation modal -> error recovery.
  3. `vd-11` + `vd-14` + `vd-15` enforce keyboard-only navigation (`Tab`, `Enter`, `Escape`), focus-trapped confirmation modals, and duplicate-submit prevention.
  4. `vd-18` + `vd-19` verify frontend env var isolation (`SECURITY.md`) and Chrome QA; `vd-20` (Figma import) is skipped unless design sign-off is requested.
- **Outcome:** Standard Track rigour applied to UX/a11y/security without wasted visual-branding overhead.
