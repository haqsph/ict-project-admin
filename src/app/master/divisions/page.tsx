"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function DivisionsPage() {
  const [rows, setRows] = useState<any[]>([]);
  const load = () => fetch("/api/divisions").then((r) => r.json()).then(setRows);
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    await fetch("/api/divisions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    form.reset();
    load();
  };

  const remove = async (id: number) => {
    const res = await fetch(`/api/divisions/${id}`, { method: "DELETE" });
    if (!res.ok) alert("Divisi masih digunakan.");
    load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Master Unit / Divisi</h2>
        <p className="text-sm text-slate-500 mt-1">Struktur unit kerja pengelola dan pemilik kebutuhan sistem ICT.</p>
      </div>

      <form onSubmit={add} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <input name="name" required placeholder="Nama Divisi..." className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <input name="head" placeholder="Kepala Unit..." className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <input name="desc" placeholder="Deskripsi..." className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <button className="inline-flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold px-4 py-2">
          <Plus className="w-4 h-4" /> Tambah
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3.5 text-left">Kode</th>
              <th className="px-5 py-3.5 text-left">Nama Unit / Divisi</th>
              <th className="px-5 py-3.5 text-left">Kepala Unit</th>
              <th className="px-5 py-3.5 text-center">PIC</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{r.code}</td>
                <td className="px-5 py-3.5 font-semibold text-slate-800">{r.name}<p className="text-xs font-normal text-slate-400">{r.desc}</p></td>
                <td className="px-5 py-3.5 text-slate-600">{r.head || "-"}</td>
                <td className="px-5 py-3.5 text-center font-semibold">{r._count?.pics ?? 0}</td>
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
