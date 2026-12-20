import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CheckCircle2, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import BrandLogo from "../components/BrandLogo";
import { HairlineRule, Reveal } from "../components/MotionPrimitives";

const MOCK_ROWS = [
  {
    company: "Linear",
    role: "Senior Frontend Engineer",
    location: "Remote",
    status: "interview",
    date: "2026-12-14",
  },
  {
    company: "Stripe",
    role: "Full-Stack Engineer, Billing",
    location: "San Francisco, CA",
    status: "applied",
    date: "2026-12-12",
  },
  {
    company: "Vercel",
    role: "Product Engineer",
    location: "Remote",
    status: "offer",
    date: "2026-12-08",
  },
  {
    company: "Datadog",
    role: "Software Engineer II",
    location: "New York, NY",
    status: "rejected",
    date: "2026-12-03",
  },
];

const STATUS_STYLE = {
  applied: "border-white/15 text-zinc-300",
  interview: "border-sky-500/40 text-sky-300",
  offer: "border-emerald-500/40 text-emerald-300",
  rejected: "border-rose-500/40 text-rose-300",
};

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-bg text-zinc-100 flex flex-col">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <BrandLogo showTagline />
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 bg-zinc-100 text-zinc-950 font-medium hover:bg-white transition-colors"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-zinc-400 hover:text-zinc-100 transition-colors px-2 py-1"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-zinc-100 text-zinc-950 font-medium hover:bg-white transition-colors"
                >
                  Get started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              Application Ledger
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Every role, stage, and follow-up in one disciplined ledger.
            </h1>
            <p className="text-base text-zinc-400 leading-relaxed max-w-lg">
              Built for focused job searches. Track submissions, filter active interviews, and
              review conversion metrics without spreadsheet clutter.
            </p>
          </div>

          <HairlineRule />

          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Structured status tracking across applied, interview, offer, and closed stages.</span>
            </li>
            <li className="flex items-center gap-3">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Instant search across company, role title, and location.</span>
            </li>
            <li className="flex items-center gap-3">
              <BarChart3 className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Real-time pipeline counts scoped privately to your account.</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to={user ? "/dashboard" : "/register"}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors"
            >
              <span>{user ? "Go to dashboard" : "Create account"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="inline-flex items-center px-5 py-2.5 border border-border text-sm text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
              >
                Sign in
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="border border-border bg-surface">
            <div className="px-5 py-3.5 border-b border-border flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Pipeline Preview
              </span>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">4 ACTIVE</span>
            </div>

            <div className="grid grid-cols-4 border-b border-border divide-x divide-border">
              {[
                { label: "Total", value: "24" },
                { label: "Applied", value: "14" },
                { label: "Interview", value: "06" },
                { label: "Offer", value: "02" },
              ].map((stat) => (
                <div key={stat.label} className="p-4">
                  <div className="text-xs text-zinc-500">{stat.label}</div>
                  <div className="mt-1 font-mono text-xl font-medium text-zinc-100 tabular-nums">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="divide-y divide-border">
              {MOCK_ROWS.map((row) => (
                <div
                  key={`${row.company}-${row.role}`}
                  className="px-5 py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-zinc-100 truncate">
                      {row.company} <span className="text-zinc-500 font-normal">/ {row.role}</span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-zinc-500 tabular-nums">
                      {row.location} · {row.date}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-2 py-0.5 border font-mono text-[11px] uppercase tracking-wider ${STATUS_STYLE[row.status]}`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
