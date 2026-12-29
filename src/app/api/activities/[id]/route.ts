import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const data: any = {};
    if (body.title !== undefined) data.title = body.title;
    if (body.description !== undefined) data.description = body.description || null;
    if (body.picId !== undefined) data.picId = body.picId ? Number(body.picId) : null;
    if (body.startDate !== undefined) data.startDate = new Date(body.startDate);
    if (body.dueDate !== undefined) data.dueDate = new Date(body.dueDate);
    if (body.progress !== undefined) data.progress = Number(body.progress);
    if (body.status !== undefined) data.status = body.status;
    if (body.priority !== undefined) data.priority = body.priority;

    const activity = await prisma.activity.update({
      where: { id: Number(params.id) },
      data,
    });
    return NextResponse.json(activity);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.activity.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
