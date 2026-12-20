export default function BrandLogo({ showTagline = false }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="w-7 h-7 border border-white/20 bg-white/5 flex items-center justify-center shrink-0">
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <rect x="2" y="2" width="5" height="5" fill="currentColor" />
          <rect x="9" y="2" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2" y="9" width="12" height="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="flex items-baseline gap-2 min-w-0">
        <span className="text-sm font-semibold tracking-tight text-white">ApplyHub</span>
        {showTagline && (
          <span className="hidden sm:inline text-xs text-zinc-400 truncate">
            Every application, one place
          </span>
        )}
      </div>
    </div>
  );
}
