import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/server-auth";

export async function GET() {
	const session = await auth();
	if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
	const userId = session.user.id;
	const messages = await prisma.message.findMany({
		where: { OR: [{ senderId: userId }, { receiverId: userId }] },
		orderBy: { createdAt: "desc" },
		include: {
			sender: { select: { id: true, name: true, email: true, image: true } },
			receiver: { select: { id: true, name: true, email: true, image: true } },
		},
	});
	return NextResponse.json(messages);
}

export async function POST(req: Request) {
	const session = await auth();
	if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
	const senderId = session.user.id;
	const { receiverId, content } = await req.json();
	if (!receiverId || !content) return new NextResponse("Missing fields", { status: 400 });
	const msg = await prisma.message.create({ 
		data: { senderId, receiverId, content },
		include: {
			sender: { select: { id: true, name: true, email: true, image: true } },
			receiver: { select: { id: true, name: true, email: true, image: true } },
		}
	});
	return NextResponse.json(msg);
}

