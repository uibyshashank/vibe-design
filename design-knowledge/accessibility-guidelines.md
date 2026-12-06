# Accessibility Guidelines

## 1. What Is This?
Accessibility ensures people with visual, motor, auditory, or cognitive disabilities can perceive, navigate, and use your product.

## 2. WCAG 2.2 Level AA Baseline
- **Semantic HTML:** Use `<button>` for actions, `<a href>` for links, `<nav>`, `<main>`, and `<label for>`.
- **Keyboard Navigation:** Every interactive element must be reachable via `Tab` with a clearly visible `:focus-visible` ring.
- **Contrast:** `>= 4.5:1` for normal text, `>= 3:1` for large text and UI controls.
- **Forms:** Every input needs a visible `<label>` (never rely on placeholder text alone) and clear error text linked with `aria-describedby`.
- **Touch Targets:** Minimum `44x44px` clickable/tappable area on mobile.
- **Motion:** Respect `prefers-reduced-motion: reduce`.
