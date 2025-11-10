import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { NextResponse } from "next/server";
import { auth } from "@/lib/server-auth";

export async function GET() {
	const gigs = await prisma.gig.findMany({ orderBy: { createdAt: "desc" } });
	return NextResponse.json(gigs);
}

export async function POST(req: Request) {
	const session = await auth();
	if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });
	const { title, price, description } = await req.json();
	const slugBase = slugify(title);
	let slug = slugBase;
	let i = 1;
	while (await prisma.gig.findUnique({ where: { slug } })) {
		slug = `${slugBase}-${i++}`;
	}
	const gig = await prisma.gig.create({
		data: {
			title,
			slug,
			description,
			price: Number(price) || 5,
			deliveryDays: 3,
			sellerId: session.user.id,
		},
	});
	return NextResponse.json({ id: gig.id, slug: gig.slug });
}

