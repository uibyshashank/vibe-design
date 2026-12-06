# Wireframe Planning

## Skill Name
`wireframe-planning`

## Purpose
Establish screen structure, content priority, and responsive stacking order before applying colours, fonts, or visual styling.

## When to Use It
Before generating styled UI code or components.

## Required Inputs
- User Flow and Information Architecture for the target screen.

## Step-by-Step Instructions
1. Define semantic page landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`).
2. Rank content blocks from priority 1 (most important) to priority N.
3. Specify exact interactive controls (buttons, inputs, filters) with realistic labels.
4. Sketch mobile (`375px`) stacking order first, then desktop (`1440px`) multi-column layout.

## Expected Outputs
A low-fidelity structural wireframe specification (ASCII/Markdown layout + priority list).

## Quality Checklist
- [ ] Primary action is immediately obvious without relying on colour.
- [ ] Mobile (`375px`) and Desktop (`1440px`) layouts are both specified.
- [ ] Zero decorative clutter or placeholder "Lorem ipsum" copy.

## Common Mistakes
- Jumping into gradients, shadows, and icon choices before the layout structure makes sense.

## Beginner Explanation
A wireframe is the floor plan of a house: you decide where the doors and rooms go before picking paint colours.

## Advanced Considerations
Include maximum character lengths, truncation rules, and keyboard landmark order directly in the wireframe spec.

## Related Skills
- [Visual Design](../visual-design/visual-design.md)
- [Spacing and Layout](../layout-design/spacing-and-layout.md)
