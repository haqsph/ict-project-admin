import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const projects = await prisma.project.findMany({
    include: {
      category: true,
      division: true,
      activities: { include: { pic: true }, orderBy: { dueDate: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });

  const formatted = projects.map((p) => {
    const total = p.activities.length;
    const completedActivities = p.activities.filter((a) => a.status === "COMPLETED").length;
    const progress = total === 0 ? 0 : Math.round(p.activities.reduce((s, a) => s + a.progress, 0) / total);
    return { ...p, progress, completedActivities };
  });

  return NextResponse.json(formatted);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const project = await prisma.project.create({
      data: {
        code: body.code,
        name: body.name,
        description: body.description || null,
        startDate: new Date(body.startDate),
        endDate: new Date(body.endDate),
        status: body.status ?? "PLANNED",
        priority: body.priority ?? "MEDIUM",
        categoryId: Number(body.categoryId),
        divisionId: Number(body.divisionId),
      },
    });
    return NextResponse.json(project, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
