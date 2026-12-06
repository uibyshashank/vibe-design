# Case Study: Kanso Studio (Ecommerce Storefront)

## 1. Product Overview
**Kanso Studio** (`examples/ecommerce/`) is a warm, editorial workspace-essentials storefront demonstrating category filtering, aspect-ratio-locked product cards, and an accessible slide-over shopping cart drawer.

## 2. Original Problem
Ecommerce prototypes often break on mobile when product images shift layout (CLS), cart drawers trap keyboard users or lose focus, and empty/error checkout states are ignored.

## 3. Target Users
- **Assumed User Segment (Not Field-Interviewed):** Design-conscious remote workers browsing desk accessories on desktop or mobile.

## 4. Product Decisions
- Visually differentiated Kanso Studio from PulseMetrics (warm `stone-50` + `orange-800` terracotta palette instead of cool slate/indigo) to prove Vibe Design does not force one aesthetic on every product.
- Included a `Test Error` button inside the Cart Drawer so learners can inspect payment-failure recovery without a real payment gateway.

## 5. Research & UX Process
- Applied [`workflows/ecommerce.md`](../../workflows/ecommerce.md) (`vd-01` -> `vd-04`, `vd-05` -> `vd-07`–`vd-10` -> `vd-13`–`vd-16` -> `vd-18` -> `vd-19`).
- *Note:* No live shopper usability study was conducted; checkout patterns follow WAI-ARIA dialog and standard ecommerce conventions.

## 6. Information Architecture
- Sticky top header (`Kanso Studio` + `Cart (N)`) -> Hero + Category filter pills (`All`, `Desk`, `Lighting`, `Stationery`) -> Responsive 1/2/3-column product grid -> Slide-over Cart Drawer.

## 7. Design Direction
- Tactile, restrained editorial feel: `stone-50` canvas, `stone-900` primary text, `orange-800` (`#9a3412`) high-contrast accent, and `aspect-[4/3]` card previews to eliminate layout shift.

## 8. Design System Decisions
- Tokenised `--store-canvas`, `--store-surface`, `--store-accent` in `src/index.css` and enforced `min-h-[44px]` across all filter pills, `+`/`-`/Remove buttons, and CTAs.

## 9. Component Architecture
- Self-contained React + TypeScript storefront with explicit `aria-label` per product quantity button (e.g., `Increase quantity of Walnut Monitor Riser`) so screen reader users know which item each `+`/`-` button controls.

## 10. Implementation Decisions
- Built independently on Vite + React 18 + TypeScript + Tailwind CSS + Lucide icons.
- Implemented `Tab`/`Shift+Tab` focus trap, `Escape` closing, background scroll lock, and trigger focus return on the Cart Drawer (`A11Y-01`, `A11Y-03`).

## 11. QA Findings (`[VERIFIED]` in Live Chrome)
- Verified at `375×812`, `768×1024`, and `1440×900` with zero horizontal overflow.
- Verified category filtering, `Add to Cart`, `+`/`-` subtotal recalculation, `Place Demo Order`, keyboard focus trap, and `100/100` Lighthouse Desktop Accessibility with zero console errors.

## 12. Figma Workflow
- Not yet live-imported into Figma (`NOT TESTED` for Kanso Studio specifically; Cart Drawer should be captured as a separate open-state frame).

## 13. Known Limitations
- Product previews use CSS/colour swatches rather than external photography to keep the repository self-contained and licence-safe.
- Checkout is a simulated client-side flow (`setTimeout`), not a real Stripe/payment backend.

## 14. Lessons Learned
- Repeated icon buttons inside lists (`+`, `-`, `Trash`) must include the item name in `aria-label` to remain unambiguous for screen reader users.
