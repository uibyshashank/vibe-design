# Stage 5: Vibe Coding (AI-Assisted Development)

## 1. What Is This?
Vibe coding is the practice of collaborating with an AI coding environment (such as Google Antigravity, Cursor, VS Code, or Claude Code) to turn your product brief, user flows, and design direction into real, working frontend code.

## 2. Why Does It Matter?
Instead of waiting weeks to see how a design feels in a browser, you build interactive components right away and catch layout, content, and usability issues early.

## 3. Recommended Stack
- **Primary starter:** React, TypeScript, Tailwind CSS, and Lucide icons (`starter-kits/react-typescript/`).
- **Zero-build option:** Vanilla HTML, CSS, and JavaScript (`starter-kits/vanilla-html-css/`).
- **Full-stack React option:** Next.js (`starter-kits/nextjs/`).

Do not force one stack onto every project, choose what fits the product's requirements.

## 4. What the AI Agent Must Build
Always instruct the agent to implement:
1. **Your design tokens** (never random one-off colours or spacing).
2. **Reusable, semantic components** (`<button>`, `<nav>`, `<main>`, `<label>`).
3. **All real UI states:**
   - **Loading state** (skeleton or clear progress indicator).
   - **Empty state** (helpful message + clear next action).
   - **Error state** (plain-English explanation + recovery action).
   - **Success state** (confirmation toast or inline feedback).
4. **Responsive layouts** tested from `375px` mobile up to `1440px` desktop.

## 5. Mistakes to Avoid
- Asking "make it look premium" without giving typography, contrast, or spacing rules.
- Leaving placeholder "Lorem ipsum" text in place of realistic product content.

## 6. Learn More
- Skill: [Frontend UI Development](../skills/frontend-development/frontend-ui-development.md)
- Prompts: [Screen Generation](../prompts/screen-generation.md), [Interaction Generation](../prompts/interaction-generation.md)
