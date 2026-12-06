"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, FolderOpen, Loader2, Sparkles, X } from "lucide-react";

type DemoState = "idle" | "loading" | "empty" | "error" | "success";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function HomePage() {
  const [projectName, setProjectName] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [demoState, setDemoState] = useState<DemoState>("idle");
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const modalPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const panel = modalPanelRef.current;
    const initialFocusables = panel?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    initialFocusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        return;
      }
      if (e.key === "Tab" && panel) {
        const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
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
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [modalOpen]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = projectName.trim();
    if (!trimmed) {
      setFieldError("Please enter a project name before saving.");
      return;
    }
    setFieldError(null);
    setDemoState("success");
    showToast(`Saved "${trimmed}"`);
  };

  return (
    <div className="min-h-screen bg-canvas text-slate-900">
      <header className="border-b border-slate-200 bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
            <span>Vibe Design Next.js</span>
          </a>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap items-center gap-2">
              <li>
                <a
                  href="#form-section"
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-600 hover:bg-subtle hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Form
                </a>
              </li>
              <li>
                <a
                  href="#states-section"
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-600 hover:bg-subtle hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  UI States
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-surface px-4 text-sm font-semibold text-slate-900 hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Open Modal
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:px-6">
        <section className="rounded-xl border border-slate-200 bg-surface p-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Design in the Browser, Refine in Figma
          </h1>
          <p className="mt-2 max-w-prose text-base text-slate-600">
            Next.js App Router starter with accessible form validation, keyboard-friendly modals,
            toast feedback, and loading, empty, error, and success states.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section id="form-section" className="rounded-xl border border-slate-200 bg-surface p-6">
            <h2 className="text-lg font-semibold text-slate-900">Create Project</h2>
            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
              <div>
                <label htmlFor="project-name" className="block text-sm font-semibold text-slate-900">
                  Project Name
                </label>
                <input
                  id="project-name"
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g., Clinic Booking Portal"
                  aria-invalid={fieldError ? "true" : undefined}
                  aria-describedby={fieldError ? "project-name-error" : undefined}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-surface px-3 text-base text-slate-900 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                {fieldError && (
                  <p id="project-name-error" className="mt-1.5 text-sm text-red-700">
                    {fieldError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Save Project
              </button>
            </form>
          </section>

          <section id="states-section" className="rounded-xl border border-slate-200 bg-surface p-6">
            <h2 className="text-lg font-semibold text-slate-900">UI State Explorer</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["loading", "empty", "error", "success"] as const).map((state) => (
                <button
                  key={state}
                  type="button"
                  onClick={() => setDemoState(state)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-surface px-3 text-sm font-semibold text-slate-900 hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {state.charAt(0).toUpperCase() + state.slice(1)}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-subtle p-4" aria-live="polite">
              {demoState === "idle" && (
                <p className="text-sm text-slate-600">Select a state button above to preview.</p>
              )}
              {demoState === "loading" && (
                <p className="flex items-center gap-2 text-sm text-slate-700">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Loading projects...
                </p>
              )}
              {demoState === "empty" && (
                <p className="flex items-center gap-2 text-sm text-slate-700">
                  <FolderOpen className="h-4 w-4" aria-hidden="true" />
                  No projects yet. Create one using the form.
                </p>
              )}
              {demoState === "error" && (
                <p className="flex items-center gap-2 text-sm text-red-800">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Could not load projects. Please try again.
                </p>
              )}
              {demoState === "success" && (
                <p className="flex items-center gap-2 text-sm text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Projects synced and ready for Browser QA.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nextjs-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div ref={modalPanelRef} className="w-full max-w-md rounded-xl border border-slate-200 bg-surface p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 id="nextjs-modal-title" className="text-lg font-semibold text-slate-900">
                Confirm Action
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 hover:bg-subtle hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-slate-600">
              Press Escape or click Cancel to close this dialog safely.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-surface px-4 text-sm font-semibold text-slate-900 hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  showToast("Action confirmed");
                }}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-md"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
