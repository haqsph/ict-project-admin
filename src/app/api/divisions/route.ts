import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.division.findMany({
    include: { _count: { select: { projects: true, pics: true } } },
    orderBy: { code: "asc" },
  });
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const count = await prisma.division.count();
    const row = await prisma.division.create({
      data: {
        code: body.code || `DIV-${String(count + 1).padStart(2, "0")}`,
        name: body.name,
        head: body.head || null,
        desc: body.desc || null,
      },
    });
    return NextResponse.json(row, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
