import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { hash } from "bcrypt";

export async function POST(req: Request) {
	const { name, email, password } = await req.json();
	if (!name || !email || !password) return new NextResponse("Missing fields", { status: 400 });
	const exists = await prisma.user.findUnique({ where: { email } });
	if (exists) return new NextResponse("Email already in use", { status: 409 });
	const hashed = await hash(password, 10);
	await prisma.user.create({ data: { name, email, password: hashed } });
	return NextResponse.json({ ok: true });
}

