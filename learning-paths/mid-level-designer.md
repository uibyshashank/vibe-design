# Level 3 — Experienced Designer / Design Engineer

**Who this is for:** Mid-level/experienced designers improving advanced design systems, design engineering, AI-assisted development, frontend architecture, design-to-code workflows, browser QA, performance, and complex product experiences.

## 1. Learning Objectives
Ship complex, multi-state product workflows end-to-end—maintaining token parity between code and Figma, enforcing quality gates, and collaborating seamlessly with engineers.

## 2. Prerequisites
- [Level 2 — Intermediate / Junior Designer](junior-designer.md) and experience shipping production web/mobile features.

## 3. Recommended Skills
- [`frontend-ui-development`](../skills/frontend-development/frontend-ui-development.md)
- [`microinteractions`](../skills/interaction-design/microinteractions.md) & [`animation-direction`](../skills/animation/animation-direction.md)
- [`browser-qa`](../skills/browser-testing/browser-qa.md) & [`chrome-to-figma-import`](../skills/figma-workflow/chrome-to-figma-import.md)
- [`design-review`](../skills/design-review/design-review.md) & [`design-handoff`](../skills/handoff/design-handoff.md)

## 4. Practical Exercise
1. Study [`examples/saas-dashboard/`](../examples/saas-dashboard/README.md) (`PulseMetrics`) and [`examples/mobile-app/`](../examples/mobile-app/README.md) (`Roamly`).
2. Execute the full Standard Track workflow for a new feature (e.g., multi-filter analytics table or offline-capable mobile list).
3. Validate in Chrome (`375×812`, `768×1024`, `1440×900`), import into Figma, reconstruct any omitted `position: fixed` elements, and write a complete Component Contract handoff.

## 5. Expected Deliverables
- Type-safe React/Next.js implementation (`tsc --noEmit` & `npm run build` passing).
- Browser QA log + refined Figma frames + Developer Handoff package.

## 6. Evaluation Criteria
- [ ] Zero TypeScript errors, zero console errors, zero `npm audit` vulnerabilities.
- [ ] Reduced-motion (`prefers-reduced-motion`) respected across all transitions.
- [ ] Zero generic AI UI clichés; tokens match 1:1 between CSS and Figma.

## 7. Next Learning Stage
- [Level 4 — Senior Designer](senior-designer.md) & [Design Lead](design-lead.md)
