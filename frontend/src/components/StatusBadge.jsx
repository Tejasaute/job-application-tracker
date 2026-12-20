const STATUS_CONFIG = {
  applied: {
    label: "Applied",
    badge: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
    dot: "bg-zinc-400",
  },
  interview: {
    label: "Interview",
    badge: "border-amber-500/35 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
  offer: {
    label: "Offer",
    badge: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  rejected: {
    label: "Rejected",
    badge: "border-rose-500/35 bg-rose-500/10 text-rose-300",
    dot: "bg-rose-400",
  },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.applied;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border font-mono text-[11px] uppercase tracking-wider ${config.badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      <span>{config.label}</span>
    </span>
  );
}
