import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Briefcase,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  createApplication,
  deleteApplication,
  getApplications,
  getStats,
  updateApplication,
} from "../services/application.service";
import StatusBadge from "../components/StatusBadge";
import BrandLogo from "../components/BrandLogo";
import ApplicationFormModal from "../components/ApplicationFormModal";
import ApplicationDrawer from "../components/ApplicationDrawer";

const STAT_CARDS = [
  { key: "total", filter: "all", label: "Total" },
  { key: "applied", filter: "applied", label: "Applied" },
  { key: "interview", filter: "interview", label: "Interview" },
  { key: "offer", filter: "offer", label: "Offer" },
  { key: "rejected", filter: "rejected", label: "Rejected" },
];

const FILTER_PILLS = [
  { value: "all", label: "All" },
  { value: "applied", label: "Applied" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "rejected", label: "Rejected" },
];

function formatDate(dateValue) {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interview: 0,
    offer: 0,
    rejected: 0,
  });
  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadStats = useCallback(async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      setError((prev) => prev || err.response?.data?.message || "Failed to load pipeline stats.");
    }
  }, []);

  const loadApplications = useCallback(async () => {
    setLoadingApps(true);
    setError("");
    try {
      const data = await getApplications({
        search: debouncedSearch,
        status: statusFilter,
      });
      setApplications(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoadingApps(false);
    }
  }, [debouncedSearch, statusFilter]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  function openCreateModal() {
    setEditingApp(null);
    setModalOpen(true);
  }

  function openEditModal(app) {
    setSelectedApp(null);
    setEditingApp(app);
    setModalOpen(true);
  }

  async function handleSave(payload) {
    if (editingApp?._id) {
      const updated = await updateApplication(editingApp._id, payload);
      setToast(`Updated ${updated.companyName}`);
    } else {
      const created = await createApplication(payload);
      setToast(`Added ${created.companyName}`);
    }
    setModalOpen(false);
    setEditingApp(null);
    await Promise.all([loadApplications(), loadStats()]);
  }

  async function handleDelete(id) {
    try {
      await deleteApplication(id);
      setSelectedApp(null);
      setToast("Application deleted");
      await Promise.all([loadApplications(), loadStats()]);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete application.");
    }
  }

  return (
    <div className="min-h-screen bg-bg text-zinc-100 flex flex-col lg:flex-row">
      {/* Desktop Left Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col border-r border-border bg-surface shrink-0">
        <div className="h-16 px-6 border-b border-border flex items-center">
          <BrandLogo />
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
              activeTab === "overview"
                ? "bg-white/10 text-white border border-border"
                : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("applications")}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors ${
              activeTab === "applications"
                ? "bg-white/10 text-white border border-border"
                : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Applications</span>
          </button>
        </nav>

        <div className="p-4 border-t border-border space-y-3">
          <div className="px-2">
            <div className="text-xs text-zinc-500">Signed in as</div>
            <div className="text-sm font-medium text-zinc-200 truncate">{user?.name}</div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 border border-border text-xs text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden border-b border-border bg-surface">
        <div className="px-4 h-14 flex items-center justify-between">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-400 truncate max-w-32">{user?.name}</span>
            <button
              type="button"
              onClick={logout}
              className="p-1.5 border border-border text-zinc-300 hover:text-white"
              aria-label="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="px-4 pb-2 flex items-center gap-2 border-t border-border pt-2">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1 text-xs ${
              activeTab === "overview"
                ? "bg-white/10 text-white border border-border"
                : "text-zinc-400"
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("applications")}
            className={`px-3 py-1 text-xs ${
              activeTab === "applications"
                ? "bg-white/10 text-white border border-border"
                : "text-zinc-400"
            }`}
          >
            Applications
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              {activeTab === "overview" ? "Pipeline Overview" : "All Applications"}
            </h1>
            <p className="text-sm text-zinc-400 mt-0.5">
              Track roles, interview stages, and follow-up notes.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add application</span>
          </button>
        </div>

        {toast && (
          <div className="border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-200 flex items-center justify-between">
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast("")}
              className="text-emerald-300 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {error && (
          <div className="border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError("")}
              className="text-rose-300 hover:text-white"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 5 Stat Cards */}
        {activeTab === "overview" && (
          <section className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {STAT_CARDS.map((card) => {
              const isActive = statusFilter === card.filter;
              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => setStatusFilter(card.filter)}
                  className="relative text-left border border-border bg-surface p-4 hover:border-white/25 transition-colors"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStatCard"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 border border-zinc-200 pointer-events-none"
                    />
                  )}
                  <div className="text-xs text-zinc-400">{card.label}</div>
                  <div className="mt-2 font-mono text-2xl font-medium text-white tabular-nums">
                    {stats[card.key] ?? 0}
                  </div>
                </button>
              );
            })}
          </section>
        )}

        {/* Search + Filter Bar */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search company, role, or location..."
              className="w-full bg-surface border border-border pl-9 pr-8 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_PILLS.map((pill) => {
              const active = statusFilter === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  onClick={() => setStatusFilter(pill.value)}
                  className={`relative px-3 py-1.5 text-xs transition-colors ${
                    active ? "text-zinc-950 font-medium" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{pill.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Applications Table / List */}
        <section className="border border-border bg-surface">
          {loadingApps ? (
            <div className="divide-y divide-border">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="px-5 py-4 flex items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-48 bg-white/10 animate-pulse" />
                    <div className="h-3 w-32 bg-white/5 animate-pulse" />
                  </div>
                  <div className="h-5 w-20 bg-white/10 animate-pulse" />
                </div>
              ))}
            </div>
          ) : applications.length === 0 ? (
            <div className="px-6 py-16 text-center space-y-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-zinc-200">No applications found</p>
                <p className="text-xs text-zinc-500">
                  {debouncedSearch || statusFilter !== "all"
                    ? "Try clearing your search or status filter."
                    : "Start tracking your job search by adding your first application."}
                </p>
              </div>
              <div className="flex items-center justify-center gap-3">
                {(debouncedSearch || statusFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput("");
                      setStatusFilter("all");
                    }}
                    className="px-4 py-2 border border-border text-xs text-zinc-300 hover:text-white"
                  >
                    Reset filters
                  </button>
                )}
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add application</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-border">
              <div className="hidden sm:grid sm:grid-cols-12 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                <div className="col-span-4">Company & Role</div>
                <div className="col-span-3">Location</div>
                <div className="col-span-3">Applied</div>
                <div className="col-span-2 text-right">Status</div>
              </div>

              {applications.map((app) => (
                <button
                  key={app._id}
                  type="button"
                  onClick={() => setSelectedApp(app)}
                  className="w-full text-left px-5 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center hover:bg-white/[0.04] transition-colors"
                >
                  <div className="sm:col-span-4 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{app.companyName}</div>
                    <div className="text-xs text-zinc-400 truncate mt-0.5">{app.jobTitle}</div>
                  </div>

                  <div className="sm:col-span-3 text-xs text-zinc-400 truncate">
                    {app.location || "—"}
                  </div>

                  <div className="sm:col-span-3 font-mono text-xs text-zinc-400 tabular-nums">
                    {formatDate(app.appliedDate)}
                  </div>

                  <div className="sm:col-span-2 sm:text-right">
                    <StatusBadge status={app.status} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      <ApplicationFormModal
        isOpen={modalOpen}
        initialData={editingApp}
        onClose={() => {
          setModalOpen(false);
          setEditingApp(null);
        }}
        onSave={handleSave}
      />

      <ApplicationDrawer
        application={selectedApp}
        onClose={() => setSelectedApp(null)}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />
    </div>
  );
}
