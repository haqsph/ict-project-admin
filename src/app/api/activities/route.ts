import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const activities = await prisma.activity.findMany({
    include: { project: { include: { category: true } }, pic: true },
    orderBy: { dueDate: "asc" },
  });
  return NextResponse.json(activities);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const activity = await prisma.activity.create({
      data: {
        projectId: Number(body.projectId),
        title: body.title,
        description: body.description || null,
        picId: body.picId ? Number(body.picId) : null,
        startDate: new Date(body.startDate),
        dueDate: new Date(body.dueDate),
        progress: Number(body.progress ?? 0),
        status: body.status ?? "PLANNED",
        priority: body.priority ?? "MEDIUM",
      },
    });
    return NextResponse.json(activity, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
