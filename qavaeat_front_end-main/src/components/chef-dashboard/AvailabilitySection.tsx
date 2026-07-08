"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarOff,
  Loader2,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────

type DayOfWeek =
  | "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY"
  | "FRIDAY" | "SATURDAY" | "SUNDAY";

interface BusinessHour {
  day: DayOfWeek;
  openTime: string;  // "HH:mm", EAT local time
  closeTime: string; // "HH:mm", EAT local time
  isClosed: boolean;
}

interface Closure {
  id: string;
  startDate: string;
  endDate: string;
  reason: string | null;
}

const DAY_LABELS: Record<DayOfWeek, string> = {
  MONDAY: "Monday", TUESDAY: "Tuesday", WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday", FRIDAY: "Friday", SATURDAY: "Saturday", SUNDAY: "Sunday",
};

const DAY_ORDER: DayOfWeek[] = [
  "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY",
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});

function toDateInputValue(iso: string) {
  return iso.slice(0, 10);
}

function formatDateRange(start: string, end: string) {
  const s = new Date(start);
  const e = new Date(end);
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  if (s.toDateString() === e.toDateString()) {
    return s.toLocaleDateString("en-US", { ...opts, year: "numeric" });
  }
  return `${s.toLocaleDateString("en-US", opts)} – ${e.toLocaleDateString("en-US", { ...opts, year: "numeric" })}`;
}

function todayISODate() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function closureCoversToday(c: Closure) {
  const today = todayISODate();
  return toDateInputValue(c.startDate) <= today && today <= toDateInputValue(c.endDate);
}

// ── Toast ──────────────────────────────────────────────────────────

type ToastState = { type: "success" | "error"; message: string } | null;

function Toast({ toast }: { toast: ToastState }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className={`fixed top-4 right-4 left-4 sm:left-auto z-50 flex items-center gap-2 px-4 py-3 rounded-[var(--radius-lg)] shadow-lg text-xs font-bold ${
            toast.type === "success"
              ? "bg-primary text-primary-foreground"
              : "bg-destructive text-destructive-foreground"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main component ──────────────────────────────────────────────────

export function AvailabilitySection() {
  const [workingDays, setWorkingDays] = useState<DayOfWeek[]>([]);
  const [hours, setHours] = useState<BusinessHour[]>([]);
  const [closures, setClosures] = useState<Closure[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [savingHours, setSavingHours] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formStart, setFormStart] = useState("");
  const [formEnd, setFormEnd] = useState("");
  const [formReason, setFormReason] = useState("");
  const [savingClosure, setSavingClosure] = useState(false);
  const [pendingActionId, setPendingActionId] = useState<string | null>(null);

  const sortedWorkingDays = useMemo(
    () => DAY_ORDER.filter((d) => workingDays.includes(d)),
    [workingDays]
  );

  const showToast = useCallback((type: "success" | "error", message: string) => {
    setToast({ type, message });
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setLoadError(false);
      try {
        const [daysRes, hoursRes, closuresRes] = await Promise.all([
          fetch("/api/business/working-days"),
          fetch("/api/business/hours"),
          fetch("/api/business/closures"),
        ]);
        const daysJson = await daysRes.json();
        const hoursJson = await hoursRes.json();
        const closuresJson = await closuresRes.json();

        if (daysJson.success) setWorkingDays(daysJson.data ?? []);
        if (hoursJson.success) setHours(hoursJson.data ?? []);
        if (closuresJson.success) setClosures(closuresJson.data ?? []);

        if (!daysJson.success || !hoursJson.success || !closuresJson.success) {
          setLoadError(true);
        }
      } catch {
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function toggleDay(day: DayOfWeek) {
    setHours((prev) =>
      prev.map((h) => (h.day === day ? { ...h, isClosed: !h.isClosed } : h))
    );
  }

  function updateTime(day: DayOfWeek, field: "openTime" | "closeTime", value: string) {
    setHours((prev) => prev.map((h) => (h.day === day ? { ...h, [field]: value } : h)));
  }

  async function saveHours() {
    setSavingHours(true);
    try {
      const res = await fetch("/api/business/hours", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hours }),
      });
      const json = await res.json();
      if (json.success) {
        showToast("success", "Weekly hours saved");
      } else {
        showToast("error", json.message ?? "Couldn't save hours");
      }
    } catch {
      showToast("error", "Couldn't save hours — check your connection");
    } finally {
      setSavingHours(false);
    }
  }

  function openCreateForm() {
    setEditingId(null);
    setFormStart("");
    setFormEnd("");
    setFormReason("");
    setFormOpen(true);
  }

  function openEditForm(c: Closure) {
    setEditingId(c.id);
    setFormStart(toDateInputValue(c.startDate));
    setFormEnd(toDateInputValue(c.endDate));
    setFormReason(c.reason ?? "");
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
  }

  async function submitForm() {
    if (!formStart) {
      showToast("error", "Pick a start date first");
      return;
    }
    setSavingClosure(true);
    try {
      const isEdit = Boolean(editingId);
      const url = isEdit ? `/api/business/closures/${editingId}` : "/api/business/closures";
      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate: formStart,
          endDate: formEnd || formStart,
          reason: formReason || null,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setClosures((prev) => {
          const next = isEdit
            ? prev.map((c) => (c.id === editingId ? json.data : c))
            : [...prev, json.data];
          return [...next].sort((a, b) => a.startDate.localeCompare(b.startDate));
        });
        showToast("success", isEdit ? "Time off updated" : "Time off added");
        closeForm();
      } else {
        showToast("error", json.message ?? "Couldn't save time off");
      }
    } catch {
      showToast("error", "Couldn't save — check your connection");
    } finally {
      setSavingClosure(false);
    }
  }

  async function endNow(id: string) {
    setPendingActionId(id);
    try {
      const res = await fetch(`/api/business/closures/${id}/end-now`, { method: "POST" });
      const json = await res.json();
      if (json.success) {
        setClosures((prev) => prev.map((c) => (c.id === id ? json.data : c)));
        showToast("success", "You're back — closure ended today");
      } else {
        showToast("error", json.message ?? "Couldn't end this closure");
      }
    } catch {
      showToast("error", "Couldn't end this closure — check your connection");
    } finally {
      setPendingActionId(null);
    }
  }

  async function removeClosure(id: string) {
    setPendingActionId(id);
    try {
      const res = await fetch(`/api/business/closures/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        setClosures((prev) => prev.filter((c) => c.id !== id));
        showToast("success", "Time off removed");
      } else {
        showToast("error", json.message ?? "Couldn't remove this");
      }
    } catch {
      showToast("error", "Couldn't remove this — check your connection");
    } finally {
      setPendingActionId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        <span className="text-xs font-bold">Loading availability…</span>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 text-center px-4">
        <AlertCircle className="w-6 h-6 text-destructive" />
        <p className="text-xs font-bold text-foreground">Couldn&apos;t load your availability</p>
        <p className="text-[11px] text-muted-foreground">Check your connection and refresh the page.</p>
      </div>
    );
  }

  if (sortedWorkingDays.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 text-center px-4">
        <Clock className="w-6 h-6 text-muted-foreground" />
        <p className="text-xs font-bold text-foreground">No working days set yet</p>
        <p className="text-[11px] text-muted-foreground max-w-xs">
          Your working days are set during onboarding. Contact support if these need to change.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Toast toast={toast} />

      {/* Weekly hours card */}
      <motion.div {...fadeUp(0)} className="bg-background rounded-2xl border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <p className="text-sm font-black text-foreground">Weekly hours</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Set this once — it stays until you change it. Only the days you signed up to work are shown.
          </p>
        </div>

        <div className="divide-y divide-border">
          {sortedWorkingDays.map((day) => {
            const h = hours.find((x) => x.day === day);
            if (!h) return null;
            return (
              <div
                key={day}
                className="flex flex-col sm:flex-row sm:items-center gap-3 px-6 py-3.5"
              >
                <div className="flex items-center gap-3 sm:w-32 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleDay(day)}
                    aria-pressed={!h.isClosed}
                    aria-label={`${DAY_LABELS[day]} ${h.isClosed ? "closed" : "open"}`}
                    className={`relative w-10 h-6 rounded-full transition-colors flex-shrink-0 ${
                      h.isClosed ? "bg-muted" : "bg-primary"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        h.isClosed ? "translate-x-0" : "translate-x-4"
                      }`}
                    />
                  </button>
                  <p className="text-xs font-bold text-foreground">{DAY_LABELS[day]}</p>
                </div>

                {h.isClosed ? (
                  <span className="text-[11px] font-bold text-muted-foreground sm:pl-1">Closed</span>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    <input
                      type="time"
                      value={h.openTime}
                      onChange={(e) => updateTime(day, "openTime", e.target.value)}
                      className="text-[11px] font-semibold bg-muted/40 border border-border rounded-xl px-2 py-1.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 min-w-0"
                    />
                    <span className="text-[11px] text-muted-foreground">to</span>
                    <input
                      type="time"
                      value={h.closeTime}
                      onChange={(e) => updateTime(day, "closeTime", e.target.value)}
                      className="text-[11px] font-semibold bg-muted/40 border border-border rounded-xl px-2 py-1.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 min-w-0"
                    />
                    <span className="text-[10px] text-muted-foreground/70 font-medium">EAT</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="px-6 py-3.5 border-t border-border bg-muted/30 flex justify-end">
          <button
            onClick={saveHours}
            disabled={savingHours}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-60 hover:bg-primary/90 transition-colors"
          >
            {savingHours && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Save weekly hours
          </button>
        </div>
      </motion.div>

      {/* Closures card */}
      <motion.div {...fadeUp(0.05)} className="bg-background rounded-2xl border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-start sm:items-center justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <p className="text-sm font-black text-foreground flex items-center gap-2">
              <CalendarOff className="w-4 h-4 text-primary flex-shrink-0" />
              Time off
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Block off dates you won&apos;t be taking orders — vacation, a sick day, anything.
            </p>
          </div>
          <button
            onClick={openCreateForm}
            className="px-3 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold flex items-center gap-1.5 flex-shrink-0 hover:bg-primary/15 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add dates
          </button>
        </div>

        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-border bg-muted/20 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">
                      From
                    </label>
                    <input
                      type="date"
                      value={formStart}
                      onChange={(e) => setFormStart(e.target.value)}
                      className="w-full mt-1 text-xs font-semibold bg-muted/40 border border-border rounded-xl px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">
                      To <span className="text-muted-foreground/60">(optional)</span>
                    </label>
                    <input
                      type="date"
                      value={formEnd}
                      min={formStart || undefined}
                      onChange={(e) => setFormEnd(e.target.value)}
                      className="w-full mt-1 text-xs font-semibold bg-muted/40 border border-border rounded-xl px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">
                    Reason <span className="text-muted-foreground/60">(optional, just for you)</span>
                  </label>
                  <input
                    type="text"
                    value={formReason}
                    onChange={(e) => setFormReason(e.target.value)}
                    placeholder="e.g. Family trip"
                    className="w-full mt-1 text-xs font-medium bg-muted/40 border border-border rounded-xl px-3 py-2 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring/40"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-end gap-2 pt-1">
                  <button
                    onClick={closeForm}
                    className="px-4 py-2 rounded-full text-xs font-bold text-muted-foreground hover:bg-muted/50 transition-colors order-2 sm:order-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitForm}
                    disabled={savingClosure}
                    className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-60 hover:bg-primary/90 transition-colors order-1 sm:order-2"
                  >
                    {savingClosure && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {editingId ? "Save changes" : "Confirm"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {closures.length === 0 ? (
          <div className="px-6 py-8 text-center">
            <p className="text-xs font-semibold text-muted-foreground">
              No upcoming time off scheduled. You&apos;re open as usual.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {closures.map((c) => {
              const isToday = closureCoversToday(c);
              const isPending = pendingActionId === c.id;
              return (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 px-6 py-3.5"
                >
                  <button
                    onClick={() => openEditForm(c)}
                    className="min-w-0 text-left flex-1 group"
                  >
                    <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      {formatDateRange(c.startDate, c.endDate)}
                    </p>
                    {c.reason && (
                      <p className="text-[11px] text-muted-foreground truncate">{c.reason}</p>
                    )}
                  </button>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    {isToday && (
                      <button
                        onClick={() => endNow(c.id)}
                        disabled={isPending}
                        title="Cut this short and reopen today"
                        className="px-2.5 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center gap-1 disabled:opacity-60 hover:opacity-90 transition-opacity whitespace-nowrap"
                      >
                        {isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                        I&apos;m back
                      </button>
                    )}
                    <button
                      onClick={() => openEditForm(c)}
                      aria-label="Edit these dates"
                      className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeClosure(c.id)}
                      disabled={isPending}
                      aria-label="Delete these dates"
                      className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-60"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}