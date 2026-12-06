# Phase F — Beginner Usability Test Report (Simulated Level 0 Walkthrough)

**Audit Date:** 2026-12-06  
**Method:** Simulated documentation walkthrough as a Level 0 user (zero Figma, HTML/CSS, React, or AI agent experience). *(Note: This is a simulated documentation review, not a live human participant study.)*

---

## 1. 12-Step Journey Check

| Step | Goal | Result | Friction / Gap Found |
| --- | --- | --- | --- |
| 1–3 | Understand Vibe Design & workflow | `[VERIFIED]` | Clear plain-English explanations and Mermaid diagram in root `README.md` and `what-is-vibe-design.md`. |
| 4–5 | Identify tools & set up environment | `[VERIFIED]` | `prerequisites.md` and `installation.md` clearly explain Node.js, npm, Git, and ZIP download. |
| 6–7 | Open repo & select starter | `[VERIFIED]` | `starter-kits/README.md` clearly separates Vanilla (zero build) from React+TS and Next.js. |
| 8 | Run first project (`vanilla-html-css`) | `[PARTIAL]` | `first-project.md` says "Double-click `index.html` to open it in Google Chrome" — on macOS/Windows, double-clicking opens the **default** browser (often Safari or Edge), not necessarily Chrome. |
| 9–10 | Make a visual change & preview | `[VERIFIED]` | Clear prompt example provided in `first-project.md`. |
| 11–12 | Understand Chrome-to-Figma & next steps | `[VERIFIED]` | Honest explanation of `html.to.design` and clear link to `learning-paths/absolute-beginner.md`. |

## 2. Actionable Improvements (To Fix in Phase J)
- **`DOC-01` (`P2`):** Update `getting-started/first-project.md` Option A to instruct beginners to **Right-click `index.html` -> Open With -> Google Chrome** if Chrome is not their default browser.
- **Terminology & Dead Ends:** No broken internal links or unexplained technical jargon found in `getting-started/`.
