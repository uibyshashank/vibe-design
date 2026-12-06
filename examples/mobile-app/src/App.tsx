import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, CheckSquare, Compass, Plus, Receipt, X } from "lucide-react";

type Tab = "Trips" | "Expenses" | "Checklist";

interface Expense {
  id: string;
  label: string;
  amount: number;
  day: string;
}

const INITIAL_EXPENSES: Expense[] = [
  { id: "e1", label: "Train pass (Kyoto)", amount: 42, day: "Day 1" },
  { id: "e2", label: "Morning coffee & pastry", amount: 11, day: "Day 2" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("Expenses");
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    Passport: true,
    "Power adapter": false,
    "Offline map": false,
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const labelInputRef = useRef<HTMLInputElement>(null);
  const modalPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    labelInputRef.current?.focus();
    const selector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        return;
      }
      if (e.key === "Tab" && modalPanelRef.current) {
        const focusables = Array.from(modalPanelRef.current.querySelectorAll<HTMLElement>(selector));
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
  }, [modalOpen]);

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleAddExpense = (e: FormEvent) => {
    e.preventDefault();
    const cleanLabel = label.trim();
    const numericAmount = Number(amount);
    if (!cleanLabel || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a description and an amount greater than 0.");
      return;
    }
    setError(null);
    setExpenses((prev) => [
      { id: `e-${Date.now()}`, label: cleanLabel, amount: numericAmount, day: "Today" },
      ...prev,
    ]);
    setLabel("");
    setAmount("");
    setModalOpen(false);
    showToast(`Added "${cleanLabel}"`);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-white shadow-sm">
      <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Roamly</h1>
          <p className="text-xs text-slate-600">Kyoto 5-Day Trip</p>
        </div>
        <button
          type="button"
          onClick={() => setSyncError(!syncError)}
          className="min-h-[44px] rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {syncError ? "Clear Offline" : "Test Offline"}
        </button>
      </header>

      <main className="flex-1 space-y-4 p-4 pb-24">
        {syncError && (
          <div role="alert" className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Offline mode: new entries will sync when connected.</span>
          </div>
        )}

        {tab === "Trips" && (
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">Active Itinerary</h2>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Kyoto & Osaka</p>
              <p className="mt-1 text-sm text-slate-600">5 days · 2 travellers · Budget $850</p>
            </div>
          </section>
        )}

        {tab === "Expenses" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-teal-800 p-4 text-white">
              <div>
                <p className="text-xs uppercase tracking-wide text-teal-100">Total Spent</p>
                <p className="text-2xl font-bold">${totalSpent}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-white px-3 text-sm font-semibold text-teal-900 hover:bg-teal-50"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>

            {expenses.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
                No expenses recorded yet. Tap Add to log your first expense.
              </div>
            ) : (
              <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                {expenses.map((item) => (
                  <li key={item.id} className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-600">{item.day}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900">${item.amount}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {tab === "Checklist" && (
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">Packing Checklist</h2>
            <ul className="space-y-2">
              {Object.entries(checkedItems).map(([item, done]) => (
                <li key={item}>
                  <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() =>
                        setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }))
                      }
                      className="h-5 w-5 accent-teal-700"
                    />
                    <span className={`text-sm font-medium ${done ? "line-through text-slate-500" : "text-slate-900"}`}>
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {/* BOTTOM TAB BAR */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-md -translate-x-1/2 border-t border-slate-200 bg-white"
      >
        {(
          [
            { id: "Trips", icon: Compass },
            { id: "Expenses", icon: Receipt },
            { id: "Checklist", icon: CheckSquare },
          ] as const
        ).map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            aria-current={tab === id ? "page" : undefined}
            className={`flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-xs font-semibold ${
              tab === id ? "text-teal-800" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{id}</span>
          </button>
        ))}
      </nav>

      {/* ADD EXPENSE MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="expense-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div ref={modalPanelRef} className="w-full max-w-md rounded-t-2xl bg-white p-6 sm:rounded-2xl">
            <div className="flex items-center justify-between">
              <h2 id="expense-modal-title" className="text-lg font-bold text-slate-900">Add Expense</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleAddExpense} noValidate className="mt-4 space-y-4">
              <div>
                <label htmlFor="exp-label" className="block text-sm font-semibold text-slate-900">Description</label>
                <input
                  ref={labelInputRef}
                  id="exp-label"
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g., Museum ticket"
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? "exp-form-error" : undefined}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-base"
                />
              </div>
              <div>
                <label htmlFor="exp-amount" className="block text-sm font-semibold text-slate-900">Amount ($)</label>
                <input
                  id="exp-amount"
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="18"
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? "exp-form-error" : undefined}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-base"
                />
              </div>
              {error && <p id="exp-form-error" className="text-sm text-red-700">{error}</p>}
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-lg bg-teal-800 px-4 text-sm font-semibold text-white hover:bg-teal-900"
              >
                Save Expense
              </button>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
