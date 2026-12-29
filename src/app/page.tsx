"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  FolderKanban,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  FileSpreadsheet,
  Hourglass,
} from "lucide-react";
import { formatDateID, getStatusMeta } from "@/lib/utils";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/dashboard").then((r) => r.json()).then(setData);
  }, []);

  if (!data) {
    return <div className="p-6 text-sm text-slate-500">Memuat dashboard ICTPro...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Manajemen Proyek ICT</h2>
          <p className="text-sm text-slate-500 mt-1">Ringkasan eksekutif progres proyek, beban tim, dan tenggat waktu terdekat.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/schedule" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-colors">
            <CalendarDays className="w-3.5 h-3.5 text-indigo-600" /> Lihat Timeline
          </Link>
          <a href="/api/export/csv" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-colors">
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" /> Ekspor CSV
          </a>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total Proyek ICT</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1.5">{data.summary.total}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FolderKanban className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-2 text-xs">
            <span className="font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              {data.summary.categories} Kategori
            </span>
            <span className="text-slate-400">Aktif TA 2026</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Dalam Proses / Review</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1.5">{data.summary.inProgress}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Loader2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-2 text-xs">
            <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">On Track</span>
            <span className="text-slate-400">Pelaksanaan aktif</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Selesai (Completed)</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1.5">{data.summary.completed}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-2 text-xs">
            <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {data.summary.completionRate}%
            </span>
            <span className="text-slate-400">Tingkat penyelesaian</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Tertunda / Risiko</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1.5">{data.summary.delayed}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-2 text-xs">
            <span className="font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">Tindak Lanjut</span>
            <span className="text-slate-400">Perlu eskalasi</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <h3 className="font-semibold text-slate-900 text-sm">Distribusi Status Proyek</h3>
          <p className="text-xs text-slate-500 mb-3">Proporsi status proyek aktif</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.statusChart} dataKey="value" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={3}>
                  {data.statusChart.map((entry: any, i: number) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm lg:col-span-2">
          <h3 className="font-semibold text-slate-900 text-sm">Beban Kerja per PIC</h3>
          <p className="text-xs text-slate-500 mb-3">Jumlah item kegiatan yang ditangani oleh setiap penanggung jawab</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.picChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="kegiatan" fill="#4f46e5" radius={[8, 8, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Deadlines */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
            <Hourglass className="w-4 h-4 text-amber-500" /> Tenggat Waktu Terdekat
          </h3>
          <Link href="/projects" className="text-xs font-medium text-indigo-600 hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.upcoming.map((p: any) => {
            const st = getStatusMeta(p.status);
            return (
              <div key={p.id} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                <div className="min-w-0 pr-3">
                  <p className="text-sm font-semibold text-slate-800 truncate">{p.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {p.picName} &bull; Deadline {formatDateID(p.endDate)}
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${st.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                  {st.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
