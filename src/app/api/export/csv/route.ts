import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatDateID, getPriorityMeta, getStatusMeta } from "@/lib/utils";

export async function GET() {
  const projects = await prisma.project.findMany({
    include: {
      category: true,
      division: true,
      activities: { include: { pic: true } },
    },
    orderBy: { code: "asc" },
  });

  const headers = [
    "Kode Proyek",
    "Nama Proyek",
    "Kategori",
    "Divisi",
    "Status Proyek",
    "Prioritas",
    "Item Kegiatan",
    "PIC",
    "Mulai",
    "Deadline",
    "Progress (%)",
  ];

  const rows: string[] = [headers.join(",")];
  projects.forEach((p) => {
    if (p.activities.length === 0) {
      rows.push(
        [
          p.code,
          `"${p.name.replace(/"/g, '""')}"`,
          p.category.name,
          p.division.name,
          getStatusMeta(p.status).label,
          getPriorityMeta(p.priority).label,
          "-",
          "-",
          formatDateID(p.startDate),
          formatDateID(p.endDate),
          "0",
        ].join(",")
      );
    } else {
      p.activities.forEach((a) => {
        rows.push(
          [
            p.code,
            `"${p.name.replace(/"/g, '""')}"`,
            p.category.name,
            p.division.name,
            getStatusMeta(p.status).label,
            getPriorityMeta(a.priority).label,
            `"${a.title.replace(/"/g, '""')}"`,
            a.pic?.name ?? "-",
            formatDateID(a.startDate),
            formatDateID(a.dueDate),
            String(a.progress),
          ].join(",")
        );
      });
    }
  });

  return new NextResponse(rows.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Laporan_Proyek_ICTPro.csv"',
    },
  });
}
