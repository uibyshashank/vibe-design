# Animation Direction

## Skill Name
`animation-direction`

## Purpose
Establish coherent motion rules (timing, easing, choreography, and reduced-motion fallbacks) so animation serves comprehension rather than decoration.

## When to Use It
When a product uses page transitions, scroll reveals, modal choreography, or data visualisations.

## Required Inputs
- Product tone and list of key animated transitions.

## Step-by-Step Instructions
1. Define 3 standard duration tokens: `--duration-fast: 150ms`, `--duration-base: 220ms`, `--duration-slow: 350ms`.
2. Define standard easing curves for entrances (`ease-out`) and exits (`ease-in`).
3. Ensure every animation has a clear purpose (orienting spatial change, showing cause-and-effect, or indicating progress).
4. Provide a global `prefers-reduced-motion: reduce` rule that swaps spatial movement for instant or subtle opacity fades.

## Expected Outputs
Motion tokens and documented animation rules.

## Quality Checklist
- [ ] Every animation serves a UX purpose (no gratuitous looping/floating blobs).
- [ ] Global `prefers-reduced-motion` fallback is implemented and tested.
- [ ] Zero layout shift (CLS < 0.1) caused by entrance animations.

## Common Mistakes
- Staggering 20 list items by 100ms each so the user waits 2 seconds just to read the page.

## Beginner Explanation
Animation Direction sets the personality and speed of movement in your app, making sure motion helps users understand what changed instead of distracting them.

## Advanced Considerations
Evaluate whether CSS transitions suffice before adding heavy animation libraries; use Motion (`motiondivision/motion`) for complex layout/exit choreography.

## Related Skills
- [Microinteractions](../interaction-design/microinteractions.md)
- [Performance](../../quality-standards/performance.md)
