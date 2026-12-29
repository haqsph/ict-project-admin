"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, User } from "lucide-react";
import { STATUS_OPTIONS, BADGE_COLORS, getPriorityMeta } from "@/lib/utils";

export default function KanbanPage() {
  const [activities, setActivities] = useState<any[]>([]);

  const load = () => fetch("/api/activities").then((r) => r.json()).then(setActivities);
  useEffect(() => { load(); }, []);

  const moveStatus = async (id: number, targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= STATUS_OPTIONS.length) return;
    const status = STATUS_OPTIONS[targetIdx].value;
    await fetch(`/api/activities/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(status === "COMPLETED" ? { progress: 100 } : {}) }),
    });
    load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Board Kanban Item Kegiatan</h2>
        <p className="text-sm text-slate-500 mt-1">Pindahkan status item kegiatan secara cepat antar 5 kolom workflow.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-start">
        {STATUS_OPTIONS.map((col, idx) => {
          const items = activities.filter((a) => a.status === col.value);
          return (
            <div key={col.value} className="bg-slate-100/80 rounded-2xl p-3 border border-slate-200/60 space-y-3 min-h-[260px]">
              <div className="flex items-center justify-between px-1">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">{col.label}</h4>
                <span className="text-[11px] font-bold bg-white text-slate-600 px-2 py-0.5 rounded-full shadow-sm">{items.length}</span>
              </div>
              <div className="space-y-2.5">
                {items.map((a) => {
                  const pr = getPriorityMeta(a.priority);
                  const catStyle = BADGE_COLORS[a.project?.category?.color] || BADGE_COLORS.indigo;
                  return (
                    <div key={a.id} className="bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-sm space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${catStyle}`}>{a.project?.code}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${pr.color}`}>{pr.label}</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-900 leading-snug">{a.title}</p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {a.pic?.name ?? "-"}</span>
                        <span className="font-bold text-slate-700">{a.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${a.progress}%` }} />
                      </div>
                      <div className="pt-1 border-t border-slate-100 flex items-center justify-between">
                        <button onClick={() => moveStatus(a.id, idx - 1)} disabled={idx === 0} className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 disabled:opacity-30">
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <button onClick={() => moveStatus(a.id, idx + 1)} disabled={idx === STATUS_OPTIONS.length - 1} className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 disabled:opacity-30">
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
