import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/server-auth";

interface Props { params: Promise<{ slug: string }> }

export default async function GigDetailPage({ params }: Props) {
	const { slug } = await params;
	const gig = await prisma.gig.findUnique({ where: { slug }, include: { seller: true, reviews: true } });
	if (!gig) return notFound();
	return (
		<div className="mx-auto max-w-4xl px-6 md:px-10 py-10">
			<h1 className="text-3xl font-semibold">{gig.title}</h1>
			<p className="text-[--color-muted-foreground] mt-2">by {gig.seller?.name}</p>
			<p className="mt-6 whitespace-pre-wrap">{gig.description}</p>
			<div className="mt-8 card p-5">
				<p className="text-xl font-medium">₹{gig.price.toLocaleString('en-IN')}</p>
				<p className="text-sm text-[--color-muted-foreground] mt-1">Delivery in {gig.deliveryDays} days</p>
				<form action={createOrder} className="mt-3">
					<input type="hidden" name="gigId" value={gig.id} />
					<button className="btn-primary rounded-lg px-4 py-2 text-sm">Buy now</button>
				</form>
			</div>
		</div>
	);
}

async function createOrder(formData: FormData) {
	"use server";
	const session = await auth();
	if (!session?.user?.id) {
		redirect("/signin");
	}
	const gigId = String(formData.get("gigId"));
	const gig = await prisma.gig.findUnique({ where: { id: gigId } });
	if (!gig) return;
	
	await prisma.order.create({
		data: {
			gigId: gig.id,
			buyerId: session.user.id,
			sellerId: gig.sellerId,
			amount: gig.price,
		},
	});
	redirect("/dashboard");
}
