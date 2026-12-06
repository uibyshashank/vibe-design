import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  FolderKanban,
  Loader2,
  Menu,
  RefreshCw,
  Search,
  Settings,
  X,
} from "lucide-react";

type WorkspaceStatus = "Healthy" | "Warning" | "Paused";
type ViewState = "ready" | "loading" | "error";

interface WorkspaceMetric {
  id: string;
  name: string;
  owner: string;
  activeUsers: number;
  conversionRate: string;
  status: WorkspaceStatus;
  updatedAt: string;
}

const WORKSPACES: WorkspaceMetric[] = [
  { id: "ws-1", name: "Checkout Flow v2", owner: "Design Ops", activeUsers: 14280, conversionRate: "4.8%", status: "Healthy", updatedAt: "2 mins ago" },
  { id: "ws-2", name: "Onboarding Checklist", owner: "Growth Team", activeUsers: 9120, conversionRate: "6.1%", status: "Healthy", updatedAt: "14 mins ago" },
  { id: "ws-3", name: "Billing Upgrade Modal", owner: "Monetisation", activeUsers: 3840, conversionRate: "2.3%", status: "Warning", updatedAt: "1 hour ago" },
  { id: "ws-4", name: "Legacy Docs Portal", owner: "Platform", activeUsers: 610, conversionRate: "1.1%", status: "Paused", updatedAt: "Yesterday" },
];

export default function App() {
  const [navSection, setNavSection] = useState<"Overview" | "Funnels" | "Settings">("Overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | WorkspaceStatus>("All");
  const [viewState, setViewState] = useState<ViewState>("ready");
  const [selected, setSelected] = useState<WorkspaceMetric | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const detailModalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const activePanel = selected ? detailModalRef.current : mobileMenuOpen ? mobileDrawerRef.current : null;
    if (!activePanel) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const selector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const initial = activePanel.querySelectorAll<HTMLElement>(selector);
    initial[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setMobileMenuOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const focusables = Array.from(activePanel.querySelectorAll<HTMLElement>(selector));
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
  }, [selected, mobileMenuOpen]);

  const filtered = useMemo(() => {
    return WORKSPACES.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.owner.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [search, statusFilter]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const simulateRefresh = () => {
    setViewState("loading");
    window.setTimeout(() => {
      setViewState("ready");
      showToast("Metrics refreshed");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {/* 1. DESKTOP SIDEBAR */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 lg:flex lg:flex-col">
        <div className="flex items-center gap-2 px-2 py-2 text-lg font-bold text-slate-900">
          <BarChart3 className="h-5 w-5 text-indigo-700" aria-hidden="true" />
          <span>PulseMetrics</span>
        </div>
        <nav aria-label="Dashboard sections" className="mt-6 space-y-1">
          {(["Overview", "Funnels", "Settings"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setNavSection(item)}
              aria-current={navSection === item ? "page" : undefined}
              className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 ${
                navSection === item ? "bg-indigo-50 text-indigo-800" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item === "Overview" && <Activity className="h-4 w-4" aria-hidden="true" />}
              {item === "Funnels" && <FolderKanban className="h-4 w-4" aria-hidden="true" />}
              {item === "Settings" && <Settings className="h-4 w-4" aria-hidden="true" />}
              <span>{item}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* 2. MOBILE HEADER */}
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 text-slate-700 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{navSection}</h1>
              <p className="text-sm text-slate-600">Product funnel health across active teams</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewState(viewState === "error" ? "ready" : "error")}
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {viewState === "error" ? "Recover Error" : "Simulate Error"}
            </button>
            <button
              type="button"
              onClick={simulateRefresh}
              aria-label="Refresh metrics"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        {/* 3. MAIN CONTENT */}
        <main className="mx-auto max-w-6xl space-y-6 p-4 lg:p-8">
          {/* KPI GRID */}
          <section aria-label="Key metrics" className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-600">Weekly Active Users</p>
              <p className="tabular-nums mt-2 text-3xl font-bold text-slate-900">27,850</p>
              <p className="mt-1 text-sm text-emerald-700">+8.4% vs last week</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-600">Median Conversion</p>
              <p className="tabular-nums mt-2 text-3xl font-bold text-slate-900">4.3%</p>
              <p className="mt-1 text-sm text-slate-600">Target: 4.0%</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-600">Funnels Needing Review</p>
              <p className="tabular-nums mt-2 text-3xl font-bold text-slate-900">1</p>
              <p className="mt-1 text-sm text-amber-800">Billing Upgrade Modal</p>
            </div>
          </section>

          {/* FILTERS & TABLE */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-xs">
                <label htmlFor="funnel-search" className="sr-only">
                  Search funnels
                </label>
                <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-500" aria-hidden="true" />
                <input
                  id="funnel-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search funnels or teams..."
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 pl-9 pr-3 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
                />
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
                {(["All", "Healthy", "Warning", "Paused"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    aria-pressed={statusFilter === status}
                    className={`min-h-[44px] rounded-lg border px-3 text-sm font-medium ${
                      statusFilter === status
                        ? "border-indigo-700 bg-indigo-50 text-indigo-800"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {viewState === "loading" && (
              <div className="mt-6 flex items-center gap-2 rounded-lg bg-slate-100 p-4 text-sm text-slate-700" aria-live="polite">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Refreshing funnel metrics...
              </div>
            )}

            {viewState === "error" && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
                <span className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Unable to reach analytics service. Showing cached snapshot.
                </span>
                <button
                  type="button"
                  onClick={simulateRefresh}
                  className="min-h-[44px] rounded-lg bg-red-800 px-3 text-sm font-semibold text-white hover:bg-red-900"
                >
                  Retry
                </button>
              </div>
            )}

            {viewState === "ready" && filtered.length === 0 && (
              <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-8 text-center">
                <p className="text-sm font-medium text-slate-900">No funnels match your filters</p>
                <p className="mt-1 text-sm text-slate-600">Try clearing the search query or selecting All.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("All");
                  }}
                  className="mt-4 min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {viewState === "ready" && filtered.length > 0 && (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-600">
                      <th className="py-3 pr-4 font-semibold">Funnel</th>
                      <th className="py-3 pr-4 font-semibold">Owner</th>
                      <th className="py-3 pr-4 font-semibold">Users</th>
                      <th className="py-3 pr-4 font-semibold">Conversion</th>
                      <th className="py-3 pr-4 font-semibold">Status</th>
                      <th className="py-3 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filtered.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900">{row.name}</td>
                        <td className="py-3 pr-4 text-slate-600">{row.owner}</td>
                        <td className="tabular-nums py-3 pr-4 text-slate-900">{row.activeUsers.toLocaleString()}</td>
                        <td className="tabular-nums py-3 pr-4 text-slate-900">{row.conversionRate}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.status === "Healthy"
                                ? "bg-emerald-100 text-emerald-900"
                                : row.status === "Warning"
                                  ? "bg-amber-100 text-amber-900"
                                  : "bg-slate-200 text-slate-800"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button
                            type="button"
                            onClick={() => setSelected(row)}
                            className="min-h-[44px] rounded-lg px-3 font-semibold text-indigo-700 hover:bg-indigo-50"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-900/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div ref={mobileDrawerRef} className="w-64 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">PulseMetrics</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-1">
              {(["Overview", "Funnels", "Settings"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setNavSection(item);
                    setMobileMenuOpen(false);
                  }}
                  className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div ref={detailModalRef} className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 id="detail-title" className="text-lg font-bold text-slate-900">{selected.name}</h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close funnel details"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-600">Owner</dt><dd className="font-medium">{selected.owner}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-600">Active Users</dt><dd className="tabular-nums font-medium">{selected.activeUsers.toLocaleString()}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-600">Conversion</dt><dd className="tabular-nums font-medium">{selected.conversionRate}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-600">Last Updated</dt><dd className="font-medium">{selected.updatedAt}</dd></div>
            </dl>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[44px] rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
