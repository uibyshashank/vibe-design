# Level 4 — Senior Designer

**Who this is for:** Experienced designers focusing on design architecture, product strategy, scalable design systems, research synthesis, technical feasibility, and design engineering.

## 1. Learning Objectives
Architect scalable multi-product design systems, synthesise mixed-methods research into product strategy, establish accessibility engineering standards, and critique AI-generated interfaces rigorously.

## 2. Prerequisites
- [Level 3 — Experienced Designer](mid-level-designer.md) and multi-project product design leadership.

## 3. Recommended Skills & Focus Areas

1. **Three-Tier Design Token Architecture**
   - Separate **Primitive tokens** (`--slate-900`), **Semantic tokens** (`--text-primary`, `--surface-elevated`), and **Component tokens** (`--button-primary-bg`) so themes and dark mode scale without touching component code.
   - Maintain 1:1 naming parity between CSS custom properties and Figma Variables.

2. **Research Synthesis & Product Validation**
   - Combine qualitative insights (usability task failures, support tickets) with quantitative funnel telemetry before proposing redesigns.
   - Validate complex flows in working browser prototypes rather than static click-throughs, testing real keyboard tab order, validation timing, and async error recovery.

3. **Complex Interaction Design & Accessibility Strategy**
   - Apply [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) for composite widgets (modals, drawers, comboboxes, data tables).
   - Define accessibility acceptance criteria at the ticket/brief level—not as a post-build audit.

4. **Design Engineering & AI Critique**
   - Customise [Global Agent Rules](../agents/global-rules.md) for specific product domains (fintech, healthcare, ecommerce, SaaS).
   - Review AI-generated code and UI with [Design Critic](../agents/design-critic.md) to catch token drift, layout shift, and generic AI patterns early.

## 4. Practical Exercise
1. Audit an existing product's token layer and refactor it into Primitive -> Semantic -> Component tiers.
2. Review an AI-generated feature using [`agents/design-critic.md`](../agents/design-critic.md) and [`agents/accessibility-reviewer.md`](../agents/accessibility-reviewer.md) and produce a prioritised remediation plan.

## 5. Expected Deliverables & Evaluation Criteria
- **Deliverables:** 3-tier token specification + Component Contract + Accessibility Acceptance Criteria.
- **Evaluation:** Zero token drift between Figma Variables and CSS custom properties; every composite widget references WAI-ARIA APG patterns.

## 6. Next Learning Stage
- [Design Lead & DesignOps](design-lead.md)
