"use client";

import React, { useEffect, useState } from "react";
import { STATUS_OPTIONS, getStatusMeta, formatDateID } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export default function SchedulePage() {
  const [mode, setMode] = useState<"project" | "activity">("project");
  const [projects, setProjects] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/projects").then((r) => r.json()).then(setProjects);
    fetch("/api/activities").then((r) => r.json()).then(setActivities);
  }, []);

  const rows = mode === "project" ? projects : activities;
  const yearStart = new Date("2026-01-01").getTime();
  const yearEnd = new Date("2026-12-31").getTime();
  const totalMs = yearEnd - yearStart;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Penjadwalan & Timeline Proyek</h2>
          <p className="text-sm text-slate-500 mt-1">Visualisasi jadwal Gantt-chart tahun 2026 (Jan – Des).</p>
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          <button
            onClick={() => setMode("project")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === "project" ? "bg-indigo-600 text-white" : "text-slate-600"}`}
          >
            Mode Proyek
          </button>
          <button
            onClick={() => setMode("activity")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === "activity" ? "bg-indigo-600 text-white" : "text-slate-600"}`}
          >
            Mode Item Kegiatan
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-700">Kalender Pelaksanaan 2026 (Jan – Des)</span>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
            {STATUS_OPTIONS.map((s) => (
              <span key={s.value} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${s.dot}`} /> {s.label}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold text-slate-500">
              <div className="col-span-3 px-4 py-3 border-r border-slate-200">Proyek / Kegiatan</div>
              <div className="col-span-9 grid grid-cols-12 text-center py-3">
                {MONTHS.map((m) => <span key={m}>{m}</span>)}
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {rows.map((item) => {
                const st = getStatusMeta(item.status);
                const s = Math.max(yearStart, new Date(item.startDate).getTime());
                const e = Math.min(yearEnd, new Date(item.endDate ?? item.dueDate).getTime());
                const leftPct = ((s - yearStart) / totalMs) * 100;
                const widthPct = Math.max(5, ((e - s) / totalMs) * 100);
                return (
                  <div key={item.id} className="grid grid-cols-12 items-center hover:bg-slate-50 transition-colors">
                    <div className="col-span-3 px-4 py-3 border-r border-slate-100 min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate">{item.name ?? item.title}</p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {mode === "activity" ? `${item.project?.code} • ${item.pic?.name ?? "-"}` : `${item.category?.name} • ${item.progress ?? 0}%`}
                      </p>
                    </div>
                    <div className="col-span-9 relative h-12 flex items-center px-1">
                      <div className="absolute inset-0 grid grid-cols-12 pointer-events-none">
                        {MONTHS.map((m) => <div key={m} className="border-r border-slate-100/70" />)}
                      </div>
                      <div
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                        className={`relative h-7 ${st.bar} rounded-lg shadow-sm text-white text-[10px] font-semibold flex items-center px-2 truncate`}
                        title={`${formatDateID(item.startDate)} – ${formatDateID(item.endDate ?? item.dueDate)}`}
                      >
                        {item.progress ?? 0}% &bull; {st.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
