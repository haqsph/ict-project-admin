"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  FileSpreadsheet,
} from "lucide-react";
import {
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
  BADGE_COLORS,
  getStatusMeta,
  getPriorityMeta,
  formatDateID,
  toInputDate,
  getInitials,
} from "@/lib/utils";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [divisions, setDivisions] = useState<any[]>([]);
  const [pics, setPics] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [projectModal, setProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [activityModal, setActivityModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState<any>(null);
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  const loadAll = async () => {
    const [p, c, d, pc] = await Promise.all([
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
      fetch("/api/divisions").then((r) => r.json()),
      fetch("/api/pics").then((r) => r.json()),
    ]);
    setProjects(p);
    setCategories(c);
    setDivisions(d);
    setPics(pc);
  };

  useEffect(() => { loadAll(); }, []);

  const filtered = projects.filter((p) => {
    const matchText =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase());
    const matchCat = !catFilter || String(p.categoryId) === catFilter;
    const matchStatus = !statusFilter || p.status === statusFilter;
    return matchText && matchCat && matchStatus;
  });

  const saveProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    const url = editingProject ? `/api/projects/${editingProject.id}` : "/api/projects";
    await fetch(url, {
      method: editingProject ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setProjectModal(false);
    setEditingProject(null);
    loadAll();
  };

  const deleteProject = async (id: number) => {
    if (!confirm("Hapus proyek beserta seluruh item kegiatannya?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    loadAll();
  };

  const saveActivity = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload: any = Object.fromEntries(new FormData(e.currentTarget).entries());
    payload.projectId = activeProjectId;
    const url = editingActivity ? `/api/activities/${editingActivity.id}` : "/api/activities";
    await fetch(url, {
      method: editingActivity ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setActivityModal(false);
    setEditingActivity(null);
    loadAll();
  };

  const deleteActivity = async (id: number) => {
    if (!confirm("Hapus item kegiatan ini?")) return;
    await fetch(`/api/activities/${id}`, { method: "DELETE" });
    loadAll();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Semua Proyek ICT</h2>
          <p className="text-sm text-slate-500 mt-1">Klik ikon panah di kiri baris untuk membuka & mengelola Item Kegiatan.</p>
        </div>
        <div className="flex items-center gap-2">
          <a href="/api/export/csv" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm">
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" /> Ekspor CSV
          </a>
          <button
            onClick={() => { setEditingProject(null); setProjectModal(true); }}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm"
          >
            <Plus className="w-4 h-4" /> Tambah Proyek
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode atau nama proyek..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 rounded-xl text-xs outline-none"
            />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none">
            <option value="">Kategori: Semua</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none">
            <option value="">Status: Semua</option>
            {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="w-10 px-4 py-3.5"></th>
                <th className="px-4 py-3.5">Proyek</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5">Timeline</th>
                <th className="px-4 py-3.5 w-36">Progress</th>
                <th className="px-4 py-3.5">Prioritas</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((p) => {
                const isOpen = !!expanded[p.id];
                const st = getStatusMeta(p.status);
                const pr = getPriorityMeta(p.priority);
                const catStyle = BADGE_COLORS[p.category?.color] || BADGE_COLORS.indigo;
                return (
                  <React.Fragment key={p.id}>
                    <tr className="hover:bg-slate-50/90 transition-colors">
                      <td className="px-4 py-3.5">
                        <button onClick={() => setExpanded((prev) => ({ ...prev, [p.id]: !prev[p.id] }))} className="p-1 rounded-lg hover:bg-slate-200">
                          {isOpen ? <ChevronDown className="w-4 h-4 text-slate-600" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 min-w-[220px]">
                        <span className="font-mono text-[10px] font-bold bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">{p.code}</span>
                        <p className="font-semibold text-slate-900 mt-1">{p.name}</p>
                        <p className="text-[11px] text-slate-400">{p.division?.name} &bull; {p.activities.length} item</p>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium border ${catStyle}`}>
                          {p.category?.name}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-xs text-slate-600">
                        <div className="font-medium">{formatDateID(p.startDate)}</div>
                        <div className="text-[11px] text-slate-400">s/d {formatDateID(p.endDate)}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden min-w-[60px]">
                            <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${p.progress}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 w-8 text-right">{p.progress}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-semibold border ${pr.color}`}>{pr.label}</span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${st.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />{st.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-right">
                        <button onClick={() => { setEditingProject(p); setProjectModal(true); }} className="p-1.5 text-slate-400 hover:text-amber-600 rounded-lg"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => deleteProject(p.id)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>

                    {isOpen && (
                      <tr className="bg-slate-50/70">
                        <td colSpan={8} className="px-8 py-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                              Item Kegiatan ({p.completedActivities}/{p.activities.length} Selesai)
                            </h4>
                            <button
                              onClick={() => { setActiveProjectId(p.id); setEditingActivity(null); setActivityModal(true); }}
                              className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                            >
                              <Plus className="w-3.5 h-3.5" /> Tambah Item
                            </button>
                          </div>

                          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                            <table className="w-full text-xs">
                              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                                <tr>
                                  <th className="px-3.5 py-2.5 text-left">Kegiatan</th>
                                  <th className="px-3.5 py-2.5 text-left">PIC</th>
                                  <th className="px-3.5 py-2.5 text-left">Jadwal</th>
                                  <th className="px-3.5 py-2.5 text-left">Progress</th>
                                  <th className="px-3.5 py-2.5 text-left">Status</th>
                                  <th className="px-3.5 py-2.5 text-right">Aksi</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {p.activities.map((a: any) => {
                                  const ast = getStatusMeta(a.status);
                                  return (
                                    <tr key={a.id}>
                                      <td className="px-3.5 py-2.5 font-semibold text-slate-800">{a.title}</td>
                                      <td className="px-3.5 py-2.5">
                                        {a.pic ? (
                                          <div className="flex items-center gap-2">
                                            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold flex items-center justify-center">
                                              {getInitials(a.pic.name)}
                                            </span>
                                            <span>{a.pic.name}</span>
                                          </div>
                                        ) : "-"}
                                      </td>
                                      <td className="px-3.5 py-2.5 text-slate-600">{formatDateID(a.startDate)} – {formatDateID(a.dueDate)}</td>
                                      <td className="px-3.5 py-2.5 font-bold text-indigo-600">{a.progress}%</td>
                                      <td className="px-3.5 py-2.5">
                                        <span className={`inline-flex px-2 py-0.5 rounded-full border font-semibold ${ast.color}`}>{ast.label}</span>
                                      </td>
                                      <td className="px-3.5 py-2.5 text-right">
                                        <button onClick={() => { setActiveProjectId(p.id); setEditingActivity(a); setActivityModal(true); }} className="p-1 text-slate-400 hover:text-amber-600"><Pencil className="w-3.5 h-3.5" /></button>
                                        <button onClick={() => deleteActivity(a.id)} className="p-1 text-slate-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                                      </td>
                                    </tr>
                                  );
                                })}
                                {p.activities.length === 0 && (
                                  <tr><td colSpan={6} className="px-3.5 py-4 text-center text-slate-400">Belum ada item kegiatan.</td></tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Proyek */}
      {projectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-900">{editingProject ? "Edit Proyek" : "Tambah Proyek ICT Baru"}</h3>
              <button onClick={() => setProjectModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={saveProject} className="p-6 space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kode</label>
                  <input name="code" required defaultValue={editingProject?.code} placeholder="PRJ-005" className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Prioritas</label>
                  <select name="priority" defaultValue={editingProject?.priority ?? "MEDIUM"} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                    {PRIORITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Proyek</label>
                <input name="name" required defaultValue={editingProject?.name} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
                  <select name="categoryId" required defaultValue={editingProject?.categoryId} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Divisi</label>
                  <select name="divisionId" required defaultValue={editingProject?.divisionId} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                    {divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mulai</label>
                  <input type="date" name="startDate" required defaultValue={toInputDate(editingProject?.startDate)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Deadline</label>
                  <input type="date" name="endDate" required defaultValue={toInputDate(editingProject?.endDate)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select name="status" defaultValue={editingProject?.status ?? "PLANNED"} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                  {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div className="pt-3 border-t flex justify-end gap-2">
                <button type="button" onClick={() => setProjectModal(false)} className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Item Kegiatan */}
      {activityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-900">{editingActivity ? "Edit Item Kegiatan" : "Tambah Item Kegiatan"}</h3>
              <button onClick={() => setActivityModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={saveActivity} className="p-6 space-y-3.5 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Judul Kegiatan</label>
                <input name="title" required defaultValue={editingActivity?.title} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">PIC</label>
                  <select name="picId" defaultValue={editingActivity?.picId ?? ""} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                    <option value="">-- Pilih PIC --</option>
                    {pics.map((pc) => <option key={pc.id} value={pc.id}>{pc.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Progress (%)</label>
                  <input type="number" name="progress" min={0} max={100} defaultValue={editingActivity?.progress ?? 0} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mulai</label>
                  <input type="date" name="startDate" required defaultValue={toInputDate(editingActivity?.startDate)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Target Selesai</label>
                  <input type="date" name="dueDate" required defaultValue={toInputDate(editingActivity?.dueDate)} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select name="status" defaultValue={editingActivity?.status ?? "PLANNED"} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                    {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Prioritas</label>
                  <select name="priority" defaultValue={editingActivity?.priority ?? "MEDIUM"} className="w-full px-3 py-2 bg-slate-50 border rounded-xl outline-none">
                    {PRIORITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="pt-3 border-t flex justify-end gap-2">
                <button type="button" onClick={() => setActivityModal(false)} className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
