"use client";

import React, { useEffect, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Download } from "lucide-react";

export default function ReportsPage() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    fetch("/api/dashboard").then((r) => r.json()).then(setData);
  }, []);

  if (!data) return <div className="p-6 text-sm text-slate-500">Memuat laporan...</div>;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Laporan & Analitik</h2>
          <p className="text-sm text-slate-500 mt-1">Ringkasan performa proyek berdasarkan kategori dan rata-rata progres.</p>
        </div>
        <a href="/api/export/csv" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm">
          <Download className="w-3.5 h-3.5" /> Unduh Laporan CSV Lengkap
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">Rata-rata Progress</p>
          <h3 className="text-3xl font-bold text-indigo-600 mt-2">{data.summary.avgProgress}%</h3>
          <p className="text-xs text-slate-400 mt-1">Dari seluruh proyek terdaftar</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">Rasio Selesai</p>
          <h3 className="text-3xl font-bold text-emerald-600 mt-2">{data.summary.completionRate}%</h3>
          <p className="text-xs text-slate-400 mt-1">Proyek berstatus Selesai</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase">Prioritas Tinggi / Kritis</p>
          <h3 className="text-3xl font-bold text-rose-600 mt-2">{data.summary.highPriority}</h3>
          <p className="text-xs text-slate-400 mt-1">Memerlukan monitoring ketat</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h3 className="font-semibold text-slate-900 text-sm mb-4">Rata-rata Progress per Kategori Proyek (%)</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.categoryProgress}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} fontSize={12} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="progress" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
