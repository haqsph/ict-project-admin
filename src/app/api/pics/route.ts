import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.pic.findMany({
    include: { division: true, _count: { select: { activities: true } } },
    orderBy: { code: "asc" },
  });
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const count = await prisma.pic.count();
    const row = await prisma.pic.create({
      data: {
        code: body.code || `PIC-${String(count + 1).padStart(2, "0")}`,
        name: body.name,
        email: body.email,
        phone: body.phone || null,
        role: body.role,
        status: body.status || "Aktif",
        divisionId: Number(body.divisionId),
      },
    });
    return NextResponse.json(row, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
