# Level 2 — Intermediate / Junior Designer

**Who this is for:** Designers who have completed a course or started working professionally and want to master product thinking, research synthesis, IA, interaction design, component architecture, design systems, prototyping, frontend collaboration, and accessibility.

## 1. Learning Objectives
Architect a multi-view interface with reusable components, semantic design tokens, WCAG 2.2 AA accessibility, and complete interaction states.

## 2. Prerequisites
- [Level 1 — Beginner Designer](beginner-designer.md) or equivalent layout and wireframing experience.

## 3. Recommended Skills
- [`ux-research`](../skills/ux-research/ux-research.md) & [`competitor-analysis`](../skills/ux-research/competitor-analysis.md)
- [`information-architecture`](../skills/information-architecture/information-architecture.md)
- [`component-architecture`](../skills/component-design/component-architecture.md) & [`design-systems`](../skills/design-systems/design-systems.md)
- [`interaction-design`](../skills/interaction-design/interaction-design.md) & [`accessibility`](../skills/accessibility/accessibility.md)

## 4. Practical Exercise
1. Study [`examples/ecommerce/`](../examples/ecommerce/README.md) (`Kanso Studio`).
2. Conduct a 3-product competitor analysis and design an IA map (`<= 7` top-level items).
3. Build or extend a reusable `Modal` or `Drawer` component with `Tab`/`Shift+Tab` focus trapping, `Escape` closing, and focus restoration.
4. Run a Lighthouse Accessibility check in Chrome and resolve any contrast or `aria-label` issues.

## 5. Expected Deliverables
- Competitor matrix + IA map.
- Reusable accessible component with loading, empty, error, and success states.

## 6. Evaluation Criteria
- [ ] 100% keyboard operable (`Tab`, `Shift+Tab`, `Enter`, `Escape`) with visible focus rings.
- [ ] All touch targets `>= 44×44px` on mobile.
- [ ] Lighthouse Desktop Accessibility score `100` with zero missing form labels.

## 7. Next Learning Stage
- [Level 3 — Experienced Designer / Design Engineer](mid-level-designer.md)
