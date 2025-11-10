import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/server-auth";

export async function POST(req: Request) {
	const session = await auth();
	if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
	const { id, name, description } = await req.json();
	if (id !== session.user.id) return new NextResponse("Forbidden", { status: 403 });
	await prisma.user.update({ where: { id }, data: { name, description } });
	return NextResponse.json({ ok: true });
}

