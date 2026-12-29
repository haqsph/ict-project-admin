import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.category.findMany({
    include: { _count: { select: { projects: true } } },
    orderBy: { code: "asc" },
  });
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const count = await prisma.category.count();
    const row = await prisma.category.create({
      data: {
        code: body.code || `KAT-${String(count + 1).padStart(2, "0")}`,
        name: body.name,
        color: body.color || "indigo",
        desc: body.desc || null,
      },
    });
    return NextResponse.json(row, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
