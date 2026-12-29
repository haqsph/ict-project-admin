"use client";

import React, { useState } from "react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Pengaturan Sistem</h2>
        <p className="text-sm text-slate-500 mt-1">Sesuaikan identitas aplikasi dan preferensi notifikasi.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm max-w-2xl overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nama Aplikasi</label>
              <input defaultValue="ICTPro" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-400" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nama Organisasi</label>
              <input defaultValue="Enterprise Ops" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-400" />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Preferensi Notifikasi</h4>
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-slate-800">Pengingat Deadline Proyek</p>
                <p className="text-xs text-slate-500">Kirim notifikasi 7 hari sebelum tenggat waktu.</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-indigo-600 rounded" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-slate-800">Ringkasan Mingguan Eksekutif</p>
                <p className="text-xs text-slate-500">Kirim laporan progres otomatis setiap Senin pagi.</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-indigo-600 rounded" />
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-600">{saved ? "Pengaturan berhasil disimpan." : ""}</span>
            <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-sm">
              Simpan Pengaturan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
