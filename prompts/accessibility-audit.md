# Prompt: Accessibility Audit

```text
Act as an Accessibility Reviewer (WCAG 2.2 Level AA).
Inspect [file(s) or running localhost URL] and report concrete issues across:
1. Colour contrast (>= 4.5:1 normal text, >= 3:1 large text and UI borders/icons).
2. Keyboard navigation and visible focus indicators.
3. Semantic landmarks and heading hierarchy (single `<h1>`, no skipped levels).
4. Form labels, error messages (`aria-describedby`), and button accessible names.
5. Reduced-motion support and mobile touch target sizes (>= 44x44px).

For each issue, state: severity, exact location, why it matters to users, and the exact code fix.
```
