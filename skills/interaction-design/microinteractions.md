# Microinteractions

## Skill Name
`microinteractions`

## Purpose
Add subtle, purposeful feedback details (button press, toggle switch, toast entrance, validation shake/highlight) that improve clarity without slowing users down.

## When to Use It
After core layout and functional states are working.

## Required Inputs
- Working interactive components and design tokens.

## Step-by-Step Instructions
1. Identify where a small transition clarifies state change (e.g., modal open/close, toast appear, accordion expand).
2. Keep durations fast: **120ms–220ms** with natural easing (`cubic-bezier(0.22, 1, 0.36, 1)` or `ease-out`).
3. Animate only GPU-friendly properties (`transform`, `opacity`), avoid animating `width`, `height`, or `top/left`.
4. Disable or simplify motion when `prefers-reduced-motion: reduce` is active.

## Expected Outputs
Clean CSS/Motion microinteractions that feel responsive and never block input.

## Quality Checklist
- [ ] Transitions are `<= 250ms` and never delay user clicks.
- [ ] Respects `prefers-reduced-motion: reduce`.
- [ ] Only `transform` and `opacity` are animated for smooth 60fps performance.

## Common Mistakes
- Adding slow 800ms bouncy animations to everyday buttons that users click dozens of times.

## Beginner Explanation
Microinteractions are the tiny, helpful details (like a button gently pressing down or a notification sliding in smoothly) that make an app feel alive and responsive.

## Advanced Considerations
Coordinate focus management with exit animations (e.g., keep modal mounted until exit finishes or return focus immediately on close).

## Related Skills
- [Animation Direction](../animation/animation-direction.md)
- [Interaction Design](interaction-design.md)
