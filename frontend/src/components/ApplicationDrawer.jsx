import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ExternalLink, Loader2, MapPin, Pencil, Trash2, X } from "lucide-react";
import StatusBadge from "./StatusBadge";

function formatDate(dateValue) {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getSafeUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

export default function ApplicationDrawer({ application, onClose, onEdit, onDelete }) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setConfirmingDelete(false);
    setDeleting(false);
  }, [application?._id]);

  async function handleConfirmDelete() {
    if (!application?._id) return;
    setDeleting(true);
    try {
      await onDelete(application._id);
    } finally {
      setDeleting(false);
    }
  }

  const safeUrl = getSafeUrl(application?.jobUrl);

  return (
    <AnimatePresence>
      {application && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-surface border-l border-border h-full flex flex-col text-zinc-100"
          >
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Application Detail
              </span>
              <button
                type="button"
                onClick={onClose}
                className="text-zinc-400 hover:text-white transition-colors"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-3">
                <StatusBadge status={application.status} />
                <div>
                  <h2 className="text-xl font-semibold text-white">{application.jobTitle}</h2>
                  <p className="text-sm text-zinc-400 mt-0.5">{application.companyName}</p>
                </div>
              </div>

              <div className="border-t border-b border-border py-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-zinc-400">
                    <MapPin className="w-4 h-4" />
                    Location
                  </span>
                  <span className="text-zinc-200">{application.location || "Not specified"}</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-zinc-400">
                    <Calendar className="w-4 h-4" />
                    Applied
                  </span>
                  <span className="font-mono text-xs text-zinc-200 tabular-nums">
                    {formatDate(application.appliedDate)}
                  </span>
                </div>

                {safeUrl && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-400">Posting</span>
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-white underline underline-offset-4"
                    >
                      <span>Open job link</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">Notes</h3>
                <div className="border border-border bg-bg p-4 text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed min-h-24">
                  {application.notes || "No notes recorded."}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-border space-y-3">
              {!confirmingDelete ? (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onEdit(application)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 border border-rose-500/40 text-sm text-rose-300 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              ) : (
                <div className="border border-rose-500/40 bg-rose-500/10 p-3 space-y-3">
                  <p className="text-xs text-rose-200">
                    Permanently delete this application for {application.companyName}?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleConfirmDelete}
                      disabled={deleting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-rose-500 text-white text-xs font-medium hover:bg-rose-600 transition-colors disabled:opacity-50"
                    >
                      {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{deleting ? "Deleting..." : "Confirm delete"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingDelete(false)}
                      disabled={deleting}
                      className="px-3 py-1.5 border border-border text-xs text-zinc-300 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
