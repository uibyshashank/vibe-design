# Spacing and Layout

## Skill Name
`spacing-and-layout`

## Purpose
Apply a consistent 4px/8px spacing scale, predictable Flexbox/Grid layouts, and clean alignment across all screens.

## When to Use It
When planning wireframes, building components, or reviewing visual alignment.

## Required Inputs
- Wireframe Plan and target breakpoints (`375px`, `768px`, `1440px`).

## Step-by-Step Instructions
1. Use a strict spacing scale (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`).
2. Set a consistent container `max-width` (e.g., `1200px` or `1280px`) with horizontal page padding (`16px` mobile, `24px`–`32px` desktop).
3. Use Flexbox for 1D alignment (navbars, button rows) and CSS Grid for 2D card/dashboard layouts.
4. Apply Proximity: tighter spacing *inside* a group (`8px`–`16px`), larger spacing *between* distinct sections (`32px`–`64px`).

## Expected Outputs
Layout grid rules and spacing token definitions.

## Quality Checklist
- [ ] Zero arbitrary pixel values (like `13px` or `27px`) outside the spacing scale.
- [ ] Zero horizontal scrollbars at `375px`, `768px`, and `1440px`.
- [ ] Layouts use clean Flexbox/Grid suitable for Chrome-to-Figma capture.

## Common Mistakes
- Using equal spacing everywhere so related items do not visually group together.

## Beginner Explanation
Spacing is the invisible glue of good design: consistent gaps make a page feel calm, organised, and easy to scan.

## Advanced Considerations
Avoid layout shift (CLS < 0.1) by reserving explicit aspect ratios on images and containers.

## Related Skills
- [Responsive UI](../responsive-design/responsive-ui.md)
- [Chrome-to-Figma Import](../figma-workflow/chrome-to-figma-import.md)
