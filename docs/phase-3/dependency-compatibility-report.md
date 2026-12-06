# Phase A — Dependency & Compatibility Report

**Audit Date:** 2026-12-06  
**Scope:** All 5 Node.js projects in `starter-kits/` and `examples/`, plus `vanilla-html-css/` and CI workflows.

---

## 1. Installed Versions Inventory

| Project | Framework / Tool | React / React DOM | TypeScript | Tailwind CSS | Lockfile | `npm audit` |
| --- | --- | --- | --- | --- | --- | --- |
| `starter-kits/vanilla-html-css` | None (Native HTML/CSS/JS) | N/A | N/A | N/A | N/A | N/A |
| `starter-kits/react-typescript` | `vite ^6.0.3` | `^18.3.1` | `^5.7.2` | `^3.4.16` | Present | 0 vulnerabilities `[VERIFIED]` |
| `starter-kits/nextjs` | `next ^16.5.0` | `^18.3.1` | `^5.7.2` | `^3.4.16` | Present | 0 vulnerabilities `[VERIFIED]` |
| `examples/saas-dashboard` | `vite ^6.0.3` | `^18.3.1` | `^5.7.2` | `^3.4.16` | Present | 0 vulnerabilities `[VERIFIED]` |
| `examples/ecommerce` | `vite ^6.0.3` | `^18.3.1` | `^5.7.2` | `^3.4.16` | Present | 0 vulnerabilities `[VERIFIED]` |
| `examples/mobile-app` | `vite ^6.0.3` | `^18.3.1` | `^5.7.2` | `^3.4.16` | Present | 0 vulnerabilities `[VERIFIED]` |

---

## 2. Next.js 16.5.0 Compatibility Investigation

- **Peer Dependencies (`npm view next@16.5.0 peerDependencies`):**
  - `react`: `^18.2.0 || 19.0.0-rc-... || ^19.0.0`
  - `react-dom`: `^18.2.0 || 19.0.0-rc-... || ^19.0.0`
  - **Finding:** Installed `react@^18.3.1` and `react-dom@^18.3.1` satisfy Next.js 16.5.0 peer-dependency requirements without overrides or `--force`.
- **App Router & Build Behaviour:**
  - `starter-kits/nextjs` uses App Router (`src/app/layout.tsx`, `src/app/page.tsx`) with `"use client"` on `page.tsx` for interactive modal/form state and server-rendered metadata in `layout.tsx`.
  - `next build` (Turbopack) and `tsc --noEmit` both succeed with exit code `0`.
  - During build, Next.js 16.5.0 updated `tsconfig.json` (`"jsx": "react-jsx"` and added `.next/dev/types/**/*.ts` to `include`) and generated `next-env.d.ts` (gitignored or untracked).
- **Deprecation Notice:**
  - `next build` logs: `⚠ React 18 support is deprecated in Next.js 16 and will be removed in Next.js 17. Please upgrade to React 19.`
  - **Decision:** Keep React 18.3.1 for V0.1–V0.4 stability across all starters and examples (zero breaking changes). Plan React 19 migration prior to Next.js 17.
- **PostCSS & Tailwind Configuration:**
  - `postcss.config.js` and `tailwind.config.js` in `starter-kits/nextjs/` use CommonJS `module.exports`, matching the package's CommonJS default (no `"type": "module"`).

---

## 3. Required & Recommended Changes

- **Required Changes:** None for current build/security health — all 5 `npm audit` runs report `0 vulnerabilities`, and all TypeScript + production builds pass.
- **Recommended Changes (Future / Low Risk):**
  1. Add `"engines": { "node": ">=20.0.0" }` to `package.json` files so contributors get a clear warning on older Node versions.
  2. Update `.github/workflows/repository-validation.yml` to also build and typecheck `examples/saas-dashboard`, `examples/ecommerce`, and `examples/mobile-app` (currently it only builds `starter-kits/react-typescript` and `starter-kits/nextjs`).
  3. Plan a coordinated React 19 upgrade across `starter-kits/nextjs` when moving toward Next.js 17.

## 4. Remaining Risks
- `package-lock.json` files are present locally, but since `.git` is not yet initialised, `npm ci` in CI will only work once `package-lock.json` files are committed (and `.gitignore` does **not** ignore `package-lock.json`, which is correct).
