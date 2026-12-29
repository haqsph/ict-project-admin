"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { getInitials } from "@/lib/utils";

export default function PicsPage() {
  const [rows, setRows] = useState<any[]>([]);
  const [divisions, setDivisions] = useState<any[]>([]);

  const load = async () => {
    const [p, d] = await Promise.all([
      fetch("/api/pics").then((r) => r.json()),
      fetch("/api/divisions").then((r) => r.json()),
    ]);
    setRows(p);
    setDivisions(d);
  };

  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    await fetch("/api/pics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    form.reset();
    load();
  };

  const remove = async (id: number) => {
    await fetch(`/api/pics/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Data PIC / Tim IT</h2>
        <p className="text-sm text-slate-500 mt-1">Kelola personel penanggung jawab item kegiatan proyek.</p>
      </div>

      <form onSubmit={add} className="grid grid-cols-1 sm:grid-cols-5 gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <input name="name" required placeholder="Nama Lengkap" className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <input name="role" required placeholder="Jabatan" className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <input name="email" type="email" required placeholder="Email" className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none" />
        <select name="divisionId" required className="px-3 py-2 bg-slate-50 border rounded-xl text-sm outline-none">
          {divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <button className="inline-flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold px-4 py-2">
          <Plus className="w-4 h-4" /> Tambah PIC
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3.5 text-left">Nama & Jabatan</th>
              <th className="px-5 py-3.5 text-left">Divisi</th>
              <th className="px-5 py-3.5 text-left">Kontak</th>
              <th className="px-5 py-3.5 text-center">Kegiatan</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">{getInitials(r.name)}</span>
                    <div>
                      <p className="font-semibold text-slate-800">{r.name}</p>
                      <p className="text-xs text-slate-500">{r.role}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-xs font-medium text-slate-700">{r.division?.name}</td>
                <td className="px-5 py-3.5 text-xs text-slate-600"><div>{r.email}</div><div className="text-slate-400">{r.phone || "-"}</div></td>
                <td className="px-5 py-3.5 text-center font-bold text-slate-700">{r._count?.activities ?? 0}</td>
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
