# Typography Systems

## Skill Name
`typography-systems`

## Purpose
Define a readable, accessible, and consistent type scale with clear hierarchy across all screen sizes.

## When to Use It
When setting up Design Direction or CSS/Tailwind design tokens.

## Required Inputs
- Product tone and primary reading context (long-form reading, dashboard data, marketing).

## Step-by-Step Instructions
1. Select 1–2 reliable fonts (e.g., Inter or Plus Jakarta Sans for UI, JetBrains Mono for code/numbers).
2. Set base body size to **>= 16px** (`1rem`) with line-height `1.5`–`1.6`.
3. Define a clear scale (`xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`) with consistent line heights and font weights (`400`, `500`, `600`, `700`).
4. Constrain long-form prose line length to **55–75 characters** (`max-w-prose`).
5. Use `tabular-nums` for aligned numbers in tables and dashboards.

## Expected Outputs
Typography tokens (CSS custom properties + Tailwind scale) and heading usage rules (`h1`–`h4`).

## Quality Checklist
- [ ] Body text is >= 16px on desktop and mobile.
- [ ] Heading levels are visually distinct and never skip semantic levels (`h1` -> `h2` -> `h3`).
- [ ] Line length never spans full 1440px width for body paragraphs.

## Common Mistakes
- Using 5 different font sizes that are only 1px apart, or setting body copy to 12px.

## Beginner Explanation
Typography is how you size and space words so people can read comfortably and immediately tell titles apart from body text.

## Advanced Considerations
Configure fluid typography (`clamp()`), font-display swap, and OpenType features (`tabular-nums`, `ss01`) carefully.

## Related Skills
- [Visual Design](../visual-design/visual-design.md)
- [Design Systems](../design-systems/design-systems.md)
