import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, FolderOpen, Loader2, Sparkles } from "lucide-react";
import { Button } from "./components/Button";
import { Modal } from "./components/Modal";
import { Toast } from "./components/Toast";

type DemoState = "idle" | "loading" | "empty" | "error" | "success";

export default function App() {
  const [projectName, setProjectName] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [demoState, setDemoState] = useState<DemoState>("idle");
  const [modalOpen, setModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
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
      {/* 1. HEADER & NAVIGATION */}
      <header className="border-b border-slate-200 bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
            <span>Vibe Design Starter</span>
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
                <Button variant="secondary" onClick={() => setModalOpen(true)}>
                  Open Modal
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* 2. MAIN WORKSPACE */}
      <main id="top" className="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:px-6">
        <section className="rounded-xl border border-slate-200 bg-surface p-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Design in the Browser, Refine in Figma
          </h1>
          <p className="mt-2 max-w-prose text-base text-slate-600">
            An accessible React + TypeScript + Tailwind starter with design tokens, inline form
            validation, keyboard-friendly modals, toast notifications, and all four core UI states.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {/* 3. ACCESSIBLE FORM */}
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
              <Button type="submit" variant="primary" loading={demoState === "loading"}>
                Save Project
              </Button>
            </form>
          </section>

          {/* 4. UI STATE EXPLORER */}
          <section id="states-section" className="rounded-xl border border-slate-200 bg-surface p-6">
            <h2 className="text-lg font-semibold text-slate-900">UI State Explorer</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["loading", "empty", "error", "success"] as const).map((state) => (
                <Button key={state} variant="secondary" onClick={() => setDemoState(state)}>
                  {state.charAt(0).toUpperCase() + state.slice(1)}
                </Button>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-subtle p-4" aria-live="polite">
              {demoState === "idle" && (
                <p className="text-sm text-slate-600">
                  Select a state button above to preview how this view responds.
                </p>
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
                  No projects yet. Use the form to create your first one.
                </p>
              )}
              {demoState === "error" && (
                <p className="flex items-center gap-2 text-sm text-red-800">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Could not load projects. Check your connection and try again.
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

      <Modal
        open={modalOpen}
        title="Confirm Action"
        onClose={() => setModalOpen(false)}
        onConfirm={() => {
          setModalOpen(false);
          showToast("Action confirmed");
        }}
      >
        Press Escape or click Cancel to close this dialog safely.
      </Modal>

      <Toast message={toastMessage} />
    </div>
  );
}
