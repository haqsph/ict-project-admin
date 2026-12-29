"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  PieChart,
  FolderOpen,
  ListChecks,
  CalendarDays,
  Columns3,
  Database,
  Tags,
  Users,
  Building2,
  SlidersHorizontal,
  FileBarChart2,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Bell,
  Download,
  Server,
} from "lucide-react";

const BREADCRUMBS: Record<string, { group: string; title: string }> = {
  "/": { group: "Utama", title: "Dashboard" },
  "/projects": { group: "Manajemen Proyek", title: "Semua Proyek" },
  "/schedule": { group: "Manajemen Proyek", title: "Penjadwalan & Timeline" },
  "/kanban": { group: "Manajemen Proyek", title: "Board Kanban" },
  "/master/categories": { group: "Master Data", title: "Kategori Proyek" },
  "/master/pics": { group: "Master Data", title: "Data PIC / Tim IT" },
  "/master/divisions": { group: "Master Data", title: "Unit / Divisi" },
  "/master/status-priority": { group: "Master Data", title: "Status & Prioritas" },
  "/reports": { group: "Analitik", title: "Laporan & Analitik" },
  "/settings": { group: "Sistem", title: "Pengaturan Sistem" },
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openProyek, setOpenProyek] = useState(true);
  const [openMaster, setOpenMaster] = useState(true);
  const [totalProjects, setTotalProjects] = useState<number>(0);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setTotalProjects(data.length))
      .catch(() => {});
  }, [pathname]);

  const meta = BREADCRUMBS[pathname] ?? { group: "Utama", title: "Dashboard" };

  const navClass = (href: string, small = false) =>
    `w-full flex items-center justify-between ${small ? "px-3 py-2 text-xs rounded-lg" : "px-3 py-2.5 text-sm rounded-xl"} font-medium transition-colors ${
      pathname === href
        ? "bg-indigo-50 text-indigo-700 font-semibold"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-300 ease-in-out shrink-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-200">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 tracking-tight leading-none text-base">
                ICT<span className="text-indigo-600">Pro</span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">Enterprise Ops</p>
            </div>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-slate-400 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Utama</p>

          <Link href="/" className={navClass("/")} onClick={() => setMobileOpen(false)}>
            <span className="flex items-center gap-3">
              <PieChart className="w-4 h-4" /> Dashboard
            </span>
          </Link>

          {/* Dropdown Manajemen Proyek */}
          <div className="pt-1">
            <button
              onClick={() => setOpenProyek(!openProyek)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors"
            >
              <span className="flex items-center gap-3">
                <FolderOpen className="w-4 h-4" /> Manajemen Proyek
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${openProyek ? "rotate-180" : ""}`} />
            </button>
            {openProyek && (
              <div className="pl-4 pr-1 space-y-0.5 mt-0.5">
                <Link href="/projects" className={navClass("/projects", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <ListChecks className="w-3.5 h-3.5 text-slate-400" /> Semua Proyek
                  </span>
                  <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {totalProjects}
                  </span>
                </Link>
                <Link href="/schedule" className={navClass("/schedule", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <CalendarDays className="w-3.5 h-3.5 text-slate-400" /> Penjadwalan & Timeline
                  </span>
                </Link>
                <Link href="/kanban" className={navClass("/kanban", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <Columns3 className="w-3.5 h-3.5 text-slate-400" /> Board Kanban
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* Dropdown Master Data */}
          <div className="pt-1">
            <button
              onClick={() => setOpenMaster(!openMaster)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors"
            >
              <span className="flex items-center gap-3">
                <Database className="w-4 h-4" /> Master Data
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${openMaster ? "rotate-180" : ""}`} />
            </button>
            {openMaster && (
              <div className="pl-4 pr-1 space-y-0.5 mt-0.5">
                <Link href="/master/categories" className={navClass("/master/categories", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <Tags className="w-3.5 h-3.5 text-slate-400" /> Kategori Proyek
                  </span>
                </Link>
                <Link href="/master/pics" className={navClass("/master/pics", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" /> Data PIC / Tim IT
                  </span>
                </Link>
                <Link href="/master/divisions" className={navClass("/master/divisions", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> Unit / Divisi
                  </span>
                </Link>
                <Link href="/master/status-priority" className={navClass("/master/status-priority", true)} onClick={() => setMobileOpen(false)}>
                  <span className="flex items-center gap-2.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" /> Status & Prioritas
                  </span>
                </Link>
              </div>
            )}
          </div>

          <p className="px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-5 mb-1.5 pt-3 border-t border-slate-100">
            Analitik & Sistem
          </p>

          <Link href="/reports" className={navClass("/reports")} onClick={() => setMobileOpen(false)}>
            <span className="flex items-center gap-3">
              <FileBarChart2 className="w-4 h-4" /> Laporan & Analitik
            </span>
          </Link>
          <Link href="/settings" className={navClass("/settings")} onClick={() => setMobileOpen(false)}>
            <span className="flex items-center gap-3">
              <Settings className="w-4 h-4" /> Pengaturan Sistem
            </span>
          </Link>
        </nav>

        <div className="p-3.5 border-t border-slate-100">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-3.5 text-white shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-semibold bg-white/20 px-2 py-0.5 rounded-full">ICT Ops</span>
              <Server className="w-3.5 h-3.5 text-indigo-200" />
            </div>
            <p className="text-xs font-semibold">Ekspor Laporan Proyek</p>
            <p className="text-[11px] text-indigo-100 mt-0.5 mb-2.5">Unduh data MySQL ke CSV.</p>
            <a
              href="/api/export/csv"
              className="w-full py-1.5 bg-white text-indigo-700 hover:bg-indigo-50 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download CSV
            </a>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-xl">
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-slate-400 hidden sm:inline">ICTPro</span>
              <ChevronRight className="w-3 h-3 text-slate-300 hidden sm:inline" />
              <span className="text-slate-500 hidden md:inline">{meta.group}</span>
              <ChevronRight className="w-3 h-3 text-slate-300 hidden md:inline" />
              <span className="font-semibold text-slate-800 truncate">{meta.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> MySQL Ready
            </span>
            <button className="relative p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
            </button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <div className="flex items-center gap-2.5">
              <div className="text-right hidden md:block">
                <p className="text-xs font-semibold text-slate-800 leading-none">Budi Santoso</p>
                <p className="text-[11px] text-slate-500 mt-1">Head of ICT</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center ring-2 ring-indigo-100">
                BS
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {children}
          <footer className="text-center text-xs text-slate-400 py-6 mt-4">
            &copy; 2026 <span className="font-semibold text-slate-500">ICTPro</span> — Enterprise Admin Manajemen Proyek ICT.
          </footer>
        </main>
      </div>
    </div>
  );
}
