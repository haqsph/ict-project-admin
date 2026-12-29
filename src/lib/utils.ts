export const STATUS_OPTIONS = [
  { value: "PLANNED", label: "Perencanaan", color: "bg-slate-100 text-slate-700 border-slate-200", dot: "bg-slate-400", bar: "bg-slate-400", hex: "#94a3b8", desc: "Proyek masih dalam tahap inisiasi dan analisis kebutuhan." },
  { value: "IN_PROGRESS", label: "Dalam Proses", color: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500", bar: "bg-blue-500", hex: "#3b82f6", desc: "Proyek sedang aktif dikerjakan oleh tim teknis." },
  { value: "REVIEW", label: "Review", color: "bg-violet-50 text-violet-700 border-violet-200", dot: "bg-violet-500", bar: "bg-violet-500", hex: "#8b5cf6", desc: "Tahap pengujian (UAT), audit kualitas, atau persetujuan." },
  { value: "COMPLETED", label: "Selesai", color: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500", bar: "bg-emerald-500", hex: "#10b981", desc: "Proyek telah selesai 100% dan diserahterimakan." },
  { value: "ON_HOLD", label: "Tertunda", color: "bg-rose-50 text-rose-700 border-rose-200", dot: "bg-rose-500", bar: "bg-rose-500", hex: "#f43f5e", desc: "Mengalami kendala teknis, anggaran, atau jadwal." },
] as const;

export const PRIORITY_OPTIONS = [
  { value: "LOW", label: "Rendah", color: "bg-emerald-50 text-emerald-700 border-emerald-200", desc: "Inisiatif peningkatan jangka panjang / non-kritis." },
  { value: "MEDIUM", label: "Sedang", color: "bg-amber-50 text-amber-700 border-amber-200", desc: "Penting untuk efisiensi namun memiliki toleransi jadwal." },
  { value: "HIGH", label: "Tinggi", color: "bg-rose-50 text-rose-700 border-rose-200", desc: "Kritis dan berdampak langsung pada operasional utama." },
  { value: "CRITICAL", label: "Kritis", color: "bg-red-100 text-red-700 border-red-200", desc: "Prioritas tertinggi, eskalasi langsung." },
] as const;

export const BADGE_COLORS: Record<string, string> = {
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  violet: "bg-violet-50 text-violet-700 border-violet-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

export function getStatusMeta(value: string) {
  return STATUS_OPTIONS.find((s) => s.value === value) ?? STATUS_OPTIONS[0];
}

export function getPriorityMeta(value: string) {
  return PRIORITY_OPTIONS.find((p) => p.value === value) ?? PRIORITY_OPTIONS[1];
}

export function formatDateID(dateStr?: string | Date) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

export function toInputDate(dateStr?: string | Date) {
  if (!dateStr) return "";
  return new Date(dateStr).toISOString().split("T")[0];
}

export function getInitials(name?: string) {
  return (name || "U").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}
