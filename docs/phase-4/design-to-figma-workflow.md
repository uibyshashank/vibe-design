# Design-to-Figma Workflow (Phase 4)

The complete pipeline:
**Idea -> UX Planning -> Visual Design -> AI-Assisted Development -> Browser QA -> Chrome-to-Figma Import -> Layer Inspection -> Figma Refinement -> Developer Handoff**

---

## 1. Browser Preparation & Viewport Selection
1. Run the app locally and complete **Browser QA** (`vd-19`) first, never import broken layouts into Figma.
2. Close dev overlays, cookie banners, or extension popups that obscure the page.
3. Set Chrome to exact target viewports: **`375×812`** (Mobile), **`768×1024`** (Tablet), and **`1440×900`** (Desktop).

## 2. Extension Requirements & Import Procedure
- **Browser Requirement:** Chrome-to-Figma capture extensions (such as `html.to.design` or extension ID `fkmaohpngenfoccdgceedjkfhkdcohmg`) require a **Chromium-based browser** to read `localhost` DOM nodes directly.
- **Important:** Different extensions have different capabilities, pricing, and CSS support, do not assume all extensions behave identically.
- **Procedure:** Open the `localhost` tab at the target viewport -> trigger your extension capture -> paste/import into a dedicated Figma page (`01 - Imported Captures`).

## 3. Post-Import Layer Inspection Checklist (Roamly Evidence)
Based on our live **Roamly** (`examples/mobile-app/`) Phase 3.2/3.3 import inspection:
- **Layer Editability & Auto Layout:** Verify imported frames use Auto Layout (`Container` -> `Header`, `Main Content`) rather than a flattened screenshot.
- **Typography Checks:** Confirm text nodes are editable (`Text` layers, not rasterised). In Roamly, `Add` imported as editable `SF Pro`, `600`, `14px`, line-height `20`, `#134E4A`.
- **Vector Checks:** Confirm SVG icons (e.g., Lucide `+`) imported as editable `Vector` stroke layers rather than bitmaps.
- **Colour & Image Fidelity:** Verify brand colours (`#115E59` teal-800, `#E2E8F0` slate-200) and image aspect ratios match Chrome.
- **Responsive Width Check:** Confirm captured frame width matches intended viewport (note: Roamly's `max-w-md` container imported at `448px` rather than `375px`).

## 4. Known Limitation: Fixed-Position Elements (`FIG-02`)
- **What Happened in Roamly:** Roamly's `<nav>` uses `position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); z-index: 30;`. The Chrome-to-Figma importer omitted this out-of-flow `position: fixed` element from the `448 × 876` `Container` frame.
- **Policy:** **Do not** break your app's working production `position: fixed` CSS just to satisfy an importer.
- **Manual Reconstruction Procedure in Figma:**
  1. Create a `375 × 56` (or `448 × 56`) horizontal Auto Layout frame pinned to the bottom of the screen (`1px` `#E2E8F0` top stroke, `#FFFFFF` fill).
  2. Add 3 equal `Fill container` items (`Trips`, `Expenses`, `Checklist`) with `20×20` Lucide icons and `12px` SemiBold labels (`#115E59` active, `#475569` inactive).

## 5. Figma Refinement & Final Handoff Criteria (`vd-20`, `vd-22`)
- Imported pages are **starting points**, not production design systems.
- Before Developer Handoff:
  - [ ] Move cleaned frames to `02 - Refined Designs` and flatten redundant `<div>` wrapper frames.
  - [ ] Convert repeated buttons, cards, and list rows into Figma Component Variants.
  - [ ] Bind colours/typography to Figma Variables matching your CSS tokens.
  - [ ] Reconstruct any omitted `position: fixed` bars or open modal/drawer states as separate frames.
