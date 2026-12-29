import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const project = await prisma.project.update({
      where: { id: Number(params.id) },
      data: {
        code: body.code,
        name: body.name,
        description: body.description || null,
        startDate: new Date(body.startDate),
        endDate: new Date(body.endDate),
        status: body.status,
        priority: body.priority,
        categoryId: Number(body.categoryId),
        divisionId: Number(body.divisionId),
      },
    });
    return NextResponse.json(project);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.project.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
