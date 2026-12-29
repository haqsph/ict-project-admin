"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { BADGE_COLORS } from "@/lib/utils";

export default function CategoriesPage() {
  const [rows, setRows] = useState<any[]>([]);
  const load = () => fetch("/api/categories").then((r) => r.json()).then(setRows);
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    await fetch("/api/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    form.reset();
    load();
  };

  const remove = async (id: number) => {
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (!res.ok) alert("Kategori masih digunakan oleh proyek.");
    load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Master Kategori Proyek</h2>
        <p className="text-sm text-slate-500 mt-1">Kelompokkan jenis proyek ICT. Tersinkron otomatis ke form Proyek.</p>
      </div>

      <form onSubmit={add} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <input name="name" required placeholder="Nama Kategori..." className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <select name="color" className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none">
          <option value="indigo">Indigo</option>
          <option value="blue">Blue</option>
          <option value="emerald">Emerald</option>
          <option value="amber">Amber</option>
          <option value="rose">Rose</option>
        </select>
        <input name="desc" placeholder="Deskripsi singkat..." className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <button className="inline-flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold px-4 py-2">
          <Plus className="w-4 h-4" /> Tambah
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3.5 text-left">Kode</th>
              <th className="px-5 py-3.5 text-left">Nama Kategori</th>
              <th className="px-5 py-3.5 text-left">Badge</th>
              <th className="px-5 py-3.5 text-center">Proyek</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{r.code}</td>
                <td className="px-5 py-3.5 font-semibold text-slate-800">{r.name}<p className="text-xs font-normal text-slate-400">{r.desc}</p></td>
                <td className="px-5 py-3.5"><span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${BADGE_COLORS[r.color] || BADGE_COLORS.indigo}`}>{r.name}</span></td>
                <td className="px-5 py-3.5 text-center font-semibold">{r._count?.projects ?? 0}</td>
                <td className="px-5 py-3.5 text-right">
                  <button onClick={() => remove(r.id)} className="p-1.5 text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
