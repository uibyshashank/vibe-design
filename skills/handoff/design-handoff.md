# Design Handoff

## Skill Name
`design-handoff`

## Purpose
Deliver a complete, unambiguous handoff package (combining refined Figma frames, design tokens, state specs, accessibility notes, and verified frontend code) so engineering can ship with confidence.

## When to Use It
At the end of Stage 11, when a feature or product is ready for production engineering.

## Required Inputs
- Refined Figma file, verified browser prototype, and Design System tokens.

## Step-by-Step Instructions
1. Verify Figma frames and live code match (no undocumented drift).
2. Document all design tokens (colours, typography, spacing, radii) and component variants.
3. Explicitly specify all states (default, hover, focus, disabled, loading, empty, error, success) and edge cases (long names, missing images).
4. Include accessibility notes (heading order, keyboard shortcuts, ARIA labels, focus return on modal close).
5. Walk through the handoff synchronously or asynchronously with the engineering team.

## Expected Outputs
A complete Handoff Package (Figma link + token reference + state & accessibility checklist + prototype code).

## Quality Checklist
- [ ] Every screen includes responsive behaviour (`375px`, `768px`, `1440px`).
- [ ] All 4 system states (loading, empty, error, success) are documented.
- [ ] Accessibility and keyboard requirements are explicitly stated.

## Common Mistakes
- Handing off only the "happy path" desktop frame and leaving engineers to guess mobile layout and error handling.

## Beginner Explanation
Design Handoff is passing the baton cleanly to developers, giving them the exact measurements, states, and working examples they need so nothing gets lost in translation.

## Advanced Considerations
Use automated token sync (e.g., Style Dictionary / Figma Variables) and link Storybook or live prototype URLs directly inside Figma annotations.

## Related Skills
- [Design Systems](../design-systems/design-systems.md)
- [Design Review](../design-review/design-review.md)
