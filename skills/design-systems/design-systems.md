# Design Systems

## Skill Name
`design-systems`

## Purpose
Create and govern a single source of truth for design tokens, reusable components, and usage rules across code and Figma.

## When to Use It
When building any multi-screen product or aligning design and frontend engineering teams.

## Required Inputs
- Typography, Colour, Spacing, and Component Architecture specs.

## Step-by-Step Instructions
1. Centralise all design tokens in one file (e.g., `tokens.css` + Tailwind config).
2. Document each core component's purpose, when to use it, when *not* to use it, and its variants.
3. Enforce token usage in code, ban one-off hex codes or arbitrary spacing values.
4. Keep Figma Variables and component names synchronised with code tokens.

## Expected Outputs
A token stylesheet, documented component library, and usage guidelines.

## Quality Checklist
- [ ] Single source of truth for colours, fonts, spacing, and radii.
- [ ] Components reuse tokens rather than hardcoding values.
- [ ] Clear governance rule for proposing new components or tokens.

## Common Mistakes
- Building a massive design system before validating a single real user flow.

## Beginner Explanation
A Design System is the shared rulebook and toolkit for your product so every screen feels like it belongs to the same family.

## Advanced Considerations
Version design tokens cleanly (primitive -> semantic -> component tokens) and automate contrast and token-drift checks in CI.

## Related Skills
- [Component Architecture](../component-design/component-architecture.md)
- [Design Handoff](../handoff/design-handoff.md)
