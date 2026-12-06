# Design Review

## Skill Name
`design-review`

## Purpose
Critically evaluate a design or live interface against usability, visual hierarchy, consistency, accessibility, and anti-AI-slop standards.

## When to Use It
After generating screens, after Figma refinement, or before final developer handoff.

## Required Inputs
- Running interface or Figma frames, plus the original Product Discovery Brief.

## Step-by-Step Instructions
1. **Product Fit:** Does the screen clearly serve the user's top task from the Discovery Brief?
2. **Hierarchy:** Can a first-time user identify the primary action and main content within 3 seconds?
3. **Consistency:** Do typography, spacing, radii, and button styles strictly match the design tokens?
4. **Anti-AI-Slop Check:** Flag any unnecessary gradients, random glassmorphism, decorative blobs, or meaningless icons.
5. **Accessibility & Copy:** Check contrast, label clarity, and error/empty state helpfulness.

## Expected Outputs
A prioritised list of specific, actionable design improvements (Critical / High / Polish) with clear reasons.

## Quality Checklist
- [ ] Every critique references a concrete principle or measurement (no vague "make it pop").
- [ ] Both visual quality and UX clarity are evaluated.

## Common Mistakes
- Nitpicking minor pixel tweaks while ignoring a confusing navigation or missing error state.

## Beginner Explanation
Design Review is stepping back with fresh eyes to ask: "Is this easy to understand, consistent, and free of clutter?"

## Advanced Considerations
Pair heuristic evaluation with a live 5-second clarity test or quick moderated walkthrough with a real user.

## Related Skills
- [Accessibility](../accessibility/accessibility.md)
- [Design Handoff](../handoff/design-handoff.md)
