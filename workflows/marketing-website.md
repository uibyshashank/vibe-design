# Workflow 4: Marketing Websites

## 1. Project Suitability
Product landing pages, portfolios, launch pages, and editorial showcases focused on clarity and conversion.

## 2. Initial Information Required
- Core value proposition, target audience, primary call-to-action (CTA), and realistic product copy.

## 3. Discovery & Research Requirements
- Lean `vd-01` (1-paragraph brief + target CTA). Skip heavy `vd-02`/`vd-03` unless entering a crowded category.

## 4. Recommended Skills (`skills/index.json`)
- **Light Track:** `vd-01` -> `vd-06` -> `vd-07`, `vd-08`, `vd-09`, `vd-10` -> `vd-13`, `vd-14` -> `vd-18` -> `vd-19`.
- **Standard Track (Multi-page):** Add `vd-05` (IA), `vd-11` (Components), `vd-17` (Animation), `vd-20` (Figma), `vd-22` (Handoff).

## 5. Recommended Agents
`Project Manager` (coordinator), `UX Designer` (wireframe), `UI Designer`, `Frontend Engineer`, `Browser QA Engineer`. *(Skip `Design Researcher` & `Design System Architect` on Light Track.)*

## 6. UX & Design Deliverables
- Priority-ranked section flow (Hero -> Problem/Solution -> Proof -> CTA -> Footer) with realistic copy and clear visual hierarchy.

## 7. Development Approach
- Primary starter: `starter-kits/vanilla-html-css/` (for simple 1-pagers) or `starter-kits/nextjs/` (for SEO/multi-page sites).
- Enforce `max-w-prose` (`55–75ch`), explicit image `aspect-ratio` (CLS `< 0.1`), and `<meta name="description">`.

## 8. QA & Figma Handoff Requirements
- Verify `375×812`, `768×1024`, `1440×900` in Chrome, Lighthouse Accessibility/SEO, and zero console errors.
- Capture `1440px` + `375px` into Figma if stakeholder review is needed.

## 9. Completion Criteria
- [ ] Primary CTA and value proposition clear within 3 seconds.
- [ ] Zero broken links, zero placeholder copy, and WCAG AA contrast verified.

## 10. Light vs Standard Track Variations
- **Light Track (Default):** 4-stage fast path (`Discovery -> Visual/Wireframe -> Build -> Chrome QA`).
- **Standard Track:** Used only for multi-page marketing sites with shared CMS/component libraries.
