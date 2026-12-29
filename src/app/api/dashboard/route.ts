import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getStatusMeta } from "@/lib/utils";

export async function GET() {
  const [projects, categories, pics] = await Promise.all([
    prisma.project.findMany({
      include: { category: true, activities: { include: { pic: true } } },
      orderBy: { endDate: "asc" },
    }),
    prisma.category.findMany(),
    prisma.pic.findMany({ include: { activities: true } }),
  ]);

  const statusCounts: Record<string, number> = {};
  projects.forEach((p) => {
    statusCounts[p.status] = (statusCounts[p.status] ?? 0) + 1;
  });

  const statusChart = Object.entries(statusCounts).map(([key, value]) => ({
    name: getStatusMeta(key).label,
    value,
    fill: getStatusMeta(key).hex,
  }));

  const picChart = pics.map((p) => ({
    name: p.name.split(" ")[0],
    kegiatan: p.activities.length,
  }));

  const inProgress = projects.filter((p) => p.status === "IN_PROGRESS" || p.status === "REVIEW").length;
  const completed = projects.filter((p) => p.status === "COMPLETED").length;
  const delayed = projects.filter((p) => p.status === "ON_HOLD").length;

  const upcoming = projects
    .filter((p) => p.status !== "COMPLETED")
    .slice(0, 4)
    .map((p) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      endDate: p.endDate,
      status: p.status,
      picName: p.activities[0]?.pic?.name ?? "-",
    }));

  const categoryProgress = categories.map((c) => {
    const items = projects.filter((p) => p.categoryId === c.id);
    const avg =
      items.length === 0
        ? 0
        : Math.round(
            items.reduce((acc, p) => {
              const pAvg =
                p.activities.length === 0
                  ? 0
                  : p.activities.reduce((a, b) => a + b.progress, 0) / p.activities.length;
              return acc + pAvg;
            }, 0) / items.length
          );
    return { name: c.name, progress: avg };
  });

  const totalAvgProgress =
    projects.length === 0
      ? 0
      : Math.round(
          projects.reduce((acc, p) => {
            const pAvg =
              p.activities.length === 0
                ? 0
                : p.activities.reduce((a, b) => a + b.progress, 0) / p.activities.length;
            return acc + pAvg;
          }, 0) / projects.length
        );

  return NextResponse.json({
    summary: {
      total: projects.length,
      categories: categories.length,
      inProgress,
      completed,
      delayed,
      completionRate: projects.length ? Math.round((completed / projects.length) * 100) : 0,
      avgProgress: totalAvgProgress,
      highPriority: projects.filter((p) => p.priority === "HIGH" || p.priority === "CRITICAL").length,
    },
    statusChart,
    picChart,
    upcoming,
    categoryProgress,
  });
}
