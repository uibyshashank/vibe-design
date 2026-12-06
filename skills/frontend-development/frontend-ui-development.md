# Frontend UI Development

## Skill Name
`frontend-ui-development`

## Purpose
Translate design direction, wireframes, and tokens into clean, semantic, maintainable, and accessible frontend code.

## When to Use It
During Stage 6 (AI-Assisted Development) when building screens and components.

## Required Inputs
- Wireframe Plan, Design Tokens, and Target Stack (React+TS+Tailwind, Next.js, or Vanilla HTML/CSS/JS).

## Step-by-Step Instructions
1. Set up design tokens first (`index.css` / `tokens.css`) before writing component markup.
2. Build semantic HTML landmarks and reusable components (`Button`, `Input`, `Modal`, `Toast`).
3. Implement realistic product copy and all 4 UI states (loading, empty, error, success).
4. Keep components focused and modular; avoid mixing unrelated files or installing unnecessary packages.
5. Run type checks (`npx tsc --noEmit`) and production build (`npm run build`) to confirm zero compile errors.

## Expected Outputs
Working, type-safe, accessible frontend code ready for Chrome Browser QA.

## Quality Checklist
- [ ] `npx tsc --noEmit` and `npm run build` pass with zero errors.
- [ ] Zero hardcoded secrets, API keys, or private credentials in frontend files.
- [ ] Semantic HTML and accessible labels used throughout.

## Common Mistakes
- Leaving dead `onClick={() => {}}` buttons or "Lorem ipsum" text in the interface.

## Beginner Explanation
Frontend UI Development is turning your design plan into real buttons, text, and layouts that run inside a web browser.

## Advanced Considerations
Prevent unnecessary re-renders, lazy-load heavy routes, and keep third-party dependencies minimal and audited.

## Related Skills
- [Component Architecture](../component-design/component-architecture.md)
- [Browser QA](../browser-testing/browser-qa.md)
