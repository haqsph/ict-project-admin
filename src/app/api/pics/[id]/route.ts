import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.pic.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
