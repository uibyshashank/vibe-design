# Accessibility

## Skill Name
`accessibility`

## Purpose
Build interfaces that everyone (including keyboard-only users, screen reader users, and people with low vision or motion sensitivity) can use independently.

## When to Use It
From the very first wireframe through final browser QA and Figma handoff.

## Required Inputs
- UI design, HTML/React code, or running localhost page.

## Step-by-Step Instructions
1. Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<button>`, `<a href>`, `<label for>`). Never use clickable `<div>` elements for buttons.
2. Maintain a single `<h1>` per page and logical heading order (`h1` -> `h2` -> `h3`).
3. Verify WCAG 2.2 AA contrast: `>= 4.5:1` for normal text, `>= 3:1` for large text, icons, and input borders.
4. Ensure visible `:focus-visible` outlines on every interactive element and logical `Tab` order.
5. Associate form inputs with `<label>` and error text via `aria-describedby` and `aria-invalid`.
6. Respect `@media (prefers-reduced-motion: reduce)` for all animations.

## Expected Outputs
Accessible UI code and a completed WCAG AA verification checklist.

## Quality Checklist
- [ ] Entire page is operable using only `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`.
- [ ] Contrast passes `>= 4.5:1` (text) and `>= 3:1` (UI controls).
- [ ] Every icon-only button has an `aria-label`.

## Common Mistakes
- Removing `:focus` outlines (`outline: none`) without providing a clear replacement focus ring.

## Beginner Explanation
Accessibility means making sure your website works for everyone, including people who navigate with a keyboard instead of a mouse or listen to pages with a screen reader.

## Advanced Considerations
Implement full WAI-ARIA Authoring Practices for composite widgets (focus trapping in modals, `aria-live` regions for toasts, roving `tabindex` for menus).

## Related Skills
- [Browser QA](../browser-testing/browser-qa.md)
- [Frontend UI Development](../frontend-development/frontend-ui-development.md)
