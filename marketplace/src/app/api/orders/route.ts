import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/server-auth";

export async function GET() {
	const session = await auth();
	if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
	const orders = await prisma.order.findMany({
		where: {
			OR: [
				{ buyerId: session.user.id },
				{ sellerId: session.user.id }
			]
		},
		include: {
			gig: true,
			buyer: { select: { id: true, name: true, email: true } },
			seller: { select: { id: true, name: true, email: true } },
		},
		orderBy: { createdAt: "desc" }
	});
	return NextResponse.json(orders);
}

export async function POST(req: Request) {
	const session = await auth();
	if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
	const { gigId } = await req.json();
	if (!gigId) return new NextResponse("gigId required", { status: 400 });
	const gig = await prisma.gig.findUnique({ where: { id: gigId } });
	if (!gig) return new NextResponse("Gig not found", { status: 404 });
	const order = await prisma.order.create({
		data: {
			gigId: gig.id,
			buyerId: session.user.id,
			sellerId: gig.sellerId,
			amount: gig.price,
		},
	});
	return NextResponse.json({ id: order.id });
}

