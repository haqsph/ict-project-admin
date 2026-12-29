"use client";

import React from "react";
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from "@/lib/utils";

export default function StatusPriorityPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Master Status & Prioritas</h2>
        <p className="text-sm text-slate-500 mt-1">Konfigurasi indikator warna dan deskripsi standar sistem.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 text-sm">Daftar Status Proyek</h3>
            <span className="text-xs text-slate-400">{STATUS_OPTIONS.length} Status</span>
          </div>
          <div className="divide-y divide-slate-100">
            {STATUS_OPTIONS.map((s) => (
              <div key={s.value} className="px-5 py-3.5">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-1 ${s.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />{s.label}
                </span>
                <p className="text-xs text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 text-sm">Daftar Level Prioritas</h3>
            <span className="text-xs text-slate-400">{PRIORITY_OPTIONS.length} Level</span>
          </div>
          <div className="divide-y divide-slate-100">
            {PRIORITY_OPTIONS.map((p) => (
              <div key={p.value} className="px-5 py-3.5">
                <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-semibold border mb-1 ${p.color}`}>
                  {p.label}
                </span>
                <p className="text-xs text-slate-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
