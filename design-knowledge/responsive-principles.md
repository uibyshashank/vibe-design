# Responsive Principles

## 1. What Is This?
Responsive design ensures your interface works smoothly across phones, tablets, laptops, and large monitors without separate codebases.

## 2. Core Rules
- **Design Mobile-First (`375px`):** If a screen works cleanly in a single `375px` column, expanding it to `768px` and `1440px` is straightforward.
- **No Horizontal Overflow:** Nothing should force the whole page to scroll sideways.
- **Fluid Media:** Give images `max-width: 100%; height: auto;` and an explicit `aspect-ratio` to prevent layout jumps.
- **Never Hide Critical Actions:** If a toolbar action is important on desktop, ensure it remains accessible on mobile.
