import { useEffect, useState } from "react";
import { AlertCircle, Loader2, X } from "lucide-react";

const STATUSES = ["applied", "interview", "offer", "rejected"];

function toDateInputValue(dateValue) {
  if (!dateValue) return new Date().toISOString().slice(0, 10);
  const date = new Date(dateValue);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export default function ApplicationFormModal({ isOpen, initialData, onClose, onSave }) {
  const isEditing = Boolean(initialData?._id);

  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    location: "",
    jobUrl: "",
    appliedDate: toDateInputValue(),
    status: "applied",
    notes: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setFieldErrors({});
    setServerError("");
    setForm({
      companyName: initialData?.companyName || "",
      jobTitle: initialData?.jobTitle || "",
      location: initialData?.location || "",
      jobUrl: initialData?.jobUrl || "",
      appliedDate: toDateInputValue(initialData?.appliedDate),
      status: initialData?.status || "applied",
      notes: initialData?.notes || "",
    });
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const errors = {};
    if (!form.companyName.trim()) errors.companyName = "Company name is required.";
    if (!form.jobTitle.trim()) errors.jobTitle = "Job title is required.";

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSaving(true);
    try {
      await onSave({
        companyName: form.companyName.trim(),
        jobTitle: form.jobTitle.trim(),
        location: form.location.trim(),
        jobUrl: form.jobUrl.trim(),
        appliedDate: form.appliedDate || undefined,
        status: form.status,
        notes: form.notes.trim(),
      });
    } catch (err) {
      setServerError(err.response?.data?.message || "Failed to save application.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6">
      <div className="w-full max-w-lg border border-border bg-surface text-zinc-100 max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            {isEditing ? "Edit application" : "New application"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="text-zinc-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {serverError && (
            <div className="flex items-start gap-2.5 border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{serverError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="companyName" className="block text-xs font-medium text-zinc-300">
                Company *
              </label>
              <input
                id="companyName"
                type="text"
                value={form.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
                placeholder="Stripe"
                className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400"
              />
              {fieldErrors.companyName && (
                <p className="text-xs text-rose-400">{fieldErrors.companyName}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="jobTitle" className="block text-xs font-medium text-zinc-300">
                Role Title *
              </label>
              <input
                id="jobTitle"
                type="text"
                value={form.jobTitle}
                onChange={(e) => handleChange("jobTitle", e.target.value)}
                placeholder="Frontend Engineer"
                className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400"
              />
              {fieldErrors.jobTitle && (
                <p className="text-xs text-rose-400">{fieldErrors.jobTitle}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="location" className="block text-xs font-medium text-zinc-300">
                Location
              </label>
              <input
                id="location"
                type="text"
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="Remote / San Francisco"
                className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="status" className="block text-xs font-medium text-zinc-300">
                Status
              </label>
              <select
                id="status"
                value={form.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-zinc-400 capitalize"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s} className="bg-surface text-zinc-100 capitalize">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="appliedDate" className="block text-xs font-medium text-zinc-300">
                Applied Date
              </label>
              <input
                id="appliedDate"
                type="date"
                value={form.appliedDate}
                onChange={(e) => handleChange("appliedDate", e.target.value)}
                className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-zinc-400 tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="jobUrl" className="block text-xs font-medium text-zinc-300">
                Job URL
              </label>
              <input
                id="jobUrl"
                type="url"
                value={form.jobUrl}
                onChange={(e) => handleChange("jobUrl", e.target.value)}
                placeholder="https://..."
                className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="notes" className="block text-xs font-medium text-zinc-300">
              Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Recruiter contact, interview focus, compensation range..."
              className="w-full bg-bg border border-border px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 resize-y"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2 border border-border text-sm text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors disabled:opacity-50"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{saving ? "Saving..." : isEditing ? "Save changes" : "Add application"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
