# Colour Systems

## Skill Name
`colour-systems`

## Purpose
Build a restrained, semantic, WCAG AA-compliant colour palette using design tokens.

## When to Use It
During Design Direction and Design System setup.

## Required Inputs
- Brand/product tone and light/dark mode requirements.

## Step-by-Step Instructions
1. Define neutral surface tokens: `--bg-canvas`, `--bg-surface`, `--bg-subtle`, `--border-default`.
2. Define text tokens: `--text-primary`, `--text-secondary`, `--text-muted`.
3. Choose **one primary accent** (`--accent-primary`, `--accent-hover`, `--accent-text`) and optional secondary accent.
4. Define semantic state tokens: `--status-success`, `--status-warning`, `--status-error`, `--status-info` (with accessible text/background pairs).
5. Test every foreground/background pair for **>= 4.5:1** contrast (normal text) and **>= 3:1** (large text, icons, borders).

## Expected Outputs
A complete CSS custom properties colour palette with verified contrast ratios.

## Quality Checklist
- [ ] Every body text pair passes WCAG AA (>= 4.5:1).
- [ ] Meaning never relies on colour alone (pair with icons or text labels).
- [ ] No hardcoded hex codes scattered inside components, tokens only.

## Common Mistakes
- Light grey placeholder or secondary text on white backgrounds that fails contrast checks.

## Beginner Explanation
A colour system gives every colour a clear job (like "page background", "primary button", or "error message") and makes sure text is always easy to read.

## Advanced Considerations
Use OKLCH or HSL perceptually balanced scales for predictable dark mode and accessible focus ring contrast.

## Related Skills
- [Accessibility](../accessibility/accessibility.md)
- [Design Systems](../design-systems/design-systems.md)
