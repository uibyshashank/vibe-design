# Stage 7: Chrome-to-Figma Workflow

## 1. What Is This?
After validating your interface in Google Chrome, you can capture the rendered DOM into **Figma** so you can refine layouts, organise frames, build reusable Figma components, and prepare developer handoff.

## 2. Available Tools (Verified)

### Candidate Tool: `html.to.design` (by divriots)
- **What it is:** A Figma plugin paired with a companion Chromium browser extension (`html.to.design`) that converts live web pages into Figma layers with Auto Layout, text layers, shapes, and styles.
- **Verified Capabilities (as of 2026-12-06):**
  - Captures public URLs *and* private, logged-in, or `localhost` pages when using the Chromium browser extension (works in Chrome, Edge, Brave, Arc, Opera).
  - Supports direct clipboard paste (`Cmd/Ctrl + V`) from the extension into Figma.
  - Supports multiple responsive viewports (desktop, tablet, mobile) and light/dark themes.
  - Downloads missing Google/web fonts automatically where available.
- **Pricing Model (verified):** Freemium — Free plan includes 10 free imports/month (requires a free divriots ONE account); Pro plan is paid (billed monthly or annually) for unlimited imports, bulk imports, and high-res image rendering.
- **Verified Limitations:**
  - Requires a Chromium-based browser for the extension (no native Safari or Firefox extension).
  - Complex CSS animations, `<canvas>` / WebGL elements, and intricate blur/shadow filters may not map 1:1 to Figma's rendering engine.
  - Dynamic interaction states (hover menus, open modals) must be triggered manually in the browser before capture.

> **Tool-Independent Principle:** `html.to.design` is a strong option, not a requirement. Other HTML-to-Figma plugins or Figma's own import/capture extensions follow the same core preparation and post-import cleanup principles below.

## 3. Honest Limitations of HTML-to-Figma Conversion
Do **not** expect every imported element to arrive as a clean, production-ready native Figma component:
- Imported frames often use deeply nested Auto Layout wrappers mirroring HTML `<div>` structures.
- Interactive states (hover, focus, disabled, loading) are not automatically converted into Figma Component Variants.
- Custom SVGs or CSS effects may flatten or shift slightly and require manual cleanup.
- Design tokens in CSS do not automatically become linked Figma Variables without manual mapping.

## 4. Step-by-Step Workflow

### Step 1: Browser Preparation
- Close dev overlays, browser extensions that inject banners, and ensure the page is in a clean state.
- Confirm fonts have finished loading and images are visible.

### Step 2: Viewport Dimensions
Capture consistent standard widths:
- **Desktop:** `1440px`
- **Tablet:** `768px`
- **Mobile:** `375px`

### Step 3: Capture & Import
- For `localhost` pages, always use the **browser extension** on your active Chrome tab (Figma's cloud URL fetcher cannot reach `localhost` on your private machine).
- Paste or import each viewport into a dedicated Figma page (e.g., `01 - Imported Captures`).

### Step 4: Post-Import Refinement
- Move cleaned frames to a `02 - Refined Designs` page.
- Flatten unnecessary nested wrapper frames.
- Verify text layers are editable and mapped to consistent Figma Text Styles.
- Replace raw hex colours with Figma Colour Styles / Variables matching your CSS design tokens.
- Convert repeated elements (buttons, cards, inputs) into proper Figma Components with variants.

## 5. Learn More
- Skill: [Chrome-to-Figma Import](../skills/figma-workflow/chrome-to-figma-import.md)
- Next stage: [Design Refinement](design-refinement.md)
