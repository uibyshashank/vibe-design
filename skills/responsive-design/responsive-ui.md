# Responsive UI

## Skill Name
`responsive-ui`

## Purpose
Ensure layouts, typography, navigation, and touch targets adapt cleanly from mobile (`375px`) to tablet (`768px`) to desktop (`1440px`).

## When to Use It
During every frontend implementation and browser QA pass.

## Required Inputs
- Working UI components or Wireframe Plan.

## Step-by-Step Instructions
1. Design **mobile-first** (`375px`): single-column stack, readable `>= 16px` body text, `>= 44x44px` tap targets.
2. Add tablet (`768px`) and desktop (`1440px`) breakpoints using CSS Grid/Flexbox (`min-width` media queries or Tailwind `md:` / `lg:`).
3. Ensure tables, code blocks, and charts scroll cleanly inside their container rather than breaking the whole page width.
4. Test all 3 breakpoints in Chrome DevTools Device Toolbar.

## Expected Outputs
Responsive CSS/Tailwind classes verified at `375px`, `768px`, and `1440px`.

## Quality Checklist
- [ ] Zero horizontal page scroll (`scrollWidth <= innerWidth`) at `375px`, `768px`, and `1440px`.
- [ ] All interactive targets on mobile are `>= 44x44px`.
- [ ] Navigation remains accessible and usable on small screens.

## Common Mistakes
- Hiding essential desktop actions on mobile without providing an alternative way to reach them.

## Beginner Explanation
Responsive UI means your website rearranges itself gracefully whether someone opens it on a small phone or a wide monitor.

## Advanced Considerations
Use CSS `clamp()`, container queries (`@container`), and responsive image `srcset` / explicit `aspect-ratio` to prevent layout shift.

## Related Skills
- [Spacing and Layout](../layout-design/spacing-and-layout.md)
- [Browser QA](../browser-testing/browser-qa.md)
