import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

type Category = "All" | "Desk" | "Lighting" | "Stationery";

interface Product {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  summary: string;
  swatch: string;
}

const PRODUCTS: Product[] = [
  { id: "p1", name: "Walnut Monitor Riser", category: "Desk", price: 118, summary: "Solid walnut shelf with hidden cable channel.", swatch: "bg-amber-900" },
  { id: "p2", name: "Matte Task Lamp", category: "Lighting", price: 89, summary: "Warm 2700K–4000K dimmable desk lamp.", swatch: "bg-stone-800" },
  { id: "p3", name: "Linen Sketchbook A4", category: "Stationery", price: 24, summary: "120gsm dot-grid pages that lay flat.", swatch: "bg-stone-500" },
  { id: "p4", name: "Wool Felt Desk Mat", category: "Desk", price: 46, summary: "4mm merino wool pad for quiet typing.", swatch: "bg-stone-600" },
  { id: "p5", name: "Brass Pen Tray", category: "Stationery", price: 38, summary: "Machined solid brass tray for daily tools.", swatch: "bg-amber-700" },
  { id: "p6", name: "Ambient Wall Sconce", category: "Lighting", price: 132, summary: "Glare-free indirect light for focused work.", swatch: "bg-orange-900" },
];

export default function App() {
  const [category, setCategory] = useState<Category>("All");
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1 });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [toast, setToast] = useState<string | null>(null);
  const cartDrawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const drawer = cartDrawerRef.current;
    const selector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    drawer?.querySelectorAll<HTMLElement>(selector)[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        return;
      }
      if (e.key === "Tab" && drawer) {
        const focusables = Array.from(drawer.querySelectorAll<HTMLElement>(selector));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [cartOpen]);

  const filteredProducts = useMemo(
    () => (category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)),
    [category]
  );

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id)!, qty }));
  }, [cart]);

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
    setCheckoutStatus("idle");
    showToast(`Added ${product.name}`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  };

  const handleCheckout = () => {
    setCheckoutStatus("loading");
    window.setTimeout(() => {
      setCheckoutStatus("success");
      setCart({});
      showToast("Order placed successfully");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#top" className="text-xl font-bold tracking-tight text-stone-900">
            Kanso Studio
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-900 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-800"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Cart ({totalCount})</span>
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <section className="mb-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Calm, Tactile Workspace Essentials
          </h1>
          <p className="mt-2 max-w-prose text-base text-stone-600">
            Thoughtfully crafted desk objects designed to reduce visual noise and support deep work.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Product categories">
            {(["All", "Desk", "Lighting", "Stationery"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`min-h-[44px] rounded-full px-4 text-sm font-semibold transition-colors ${
                  category === cat
                    ? "bg-orange-800 text-white"
                    : "border border-stone-300 bg-white text-stone-800 hover:bg-stone-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Products" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="flex flex-col rounded-xl border border-stone-200 bg-white p-4">
              <div className="aspect-[4/3] w-full rounded-lg bg-stone-100 p-6 flex items-end justify-between">
                <span className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-stone-700 border border-stone-200">
                  {product.category}
                </span>
                <div className={`h-14 w-14 rounded-xl ${product.swatch}`} aria-hidden="true" />
              </div>
              <div className="mt-4 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-stone-900">{product.name}</h2>
                  <span className="text-base font-bold text-stone-900">${product.price}</span>
                </div>
                <p className="mt-1 text-sm text-stone-600">{product.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="mt-4 min-h-[44px] w-full rounded-lg bg-stone-900 px-4 text-sm font-semibold text-white hover:bg-orange-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-800 focus-visible:ring-offset-2"
              >
                Add to Cart
              </button>
            </article>
          ))}
        </section>
      </main>

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-stone-900/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div ref={cartDrawerRef} className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h2 id="cart-title" className="text-lg font-bold text-stone-900">Your Cart ({totalCount})</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              {checkoutStatus === "success" && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">Thank you! Your order is confirmed.</p>
                  <p className="mt-1">Continue browsing to add more items.</p>
                </div>
              )}

              {checkoutStatus !== "success" && cartItems.length === 0 && (
                <div className="rounded-lg border border-dashed border-stone-300 p-8 text-center">
                  <p className="text-sm font-medium text-stone-900">Your cart is empty</p>
                  <p className="mt-1 text-sm text-stone-600">Add a desk essential to get started.</p>
                </div>
              )}

              <ul className="divide-y divide-stone-200">
                {cartItems.map(({ product, qty }) => (
                  <li key={product.id} className="flex items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold text-stone-900">{product.name}</p>
                      <p className="text-sm text-stone-600">${product.price} each</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-stone-300 hover:bg-stone-100"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-stone-300 hover:bg-stone-100"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -qty)}
                        aria-label={`Remove ${product.name}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-500 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-stone-200 pt-4 space-y-3">
                {checkoutStatus === "error" && (
                  <p className="flex items-center gap-2 text-sm text-red-800" role="alert">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    Payment check failed. Please retry.
                  </p>
                )}
                <div className="flex justify-between text-base font-bold">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStatus("error")}
                    className="min-h-[44px] rounded-lg border border-stone-300 px-3 text-xs font-medium text-stone-700 hover:bg-stone-100"
                  >
                    Test Error
                  </button>
                  <button
                    type="button"
                    disabled={checkoutStatus === "loading"}
                    onClick={handleCheckout}
                    className="min-h-[44px] flex-1 rounded-lg bg-orange-800 px-4 text-sm font-semibold text-white hover:bg-orange-900 disabled:opacity-60"
                  >
                    {checkoutStatus === "loading" ? "Processing..." : "Place Demo Order"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-3 text-sm font-medium text-white shadow-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
