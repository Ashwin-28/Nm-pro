import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function GigsPage() {
	const gigs = await prisma.gig.findMany({
		orderBy: { createdAt: "desc" },
		select: { id: true, title: true, slug: true, price: true, seller: { select: { name: true } } },
	});
	return (
		<div className="mx-auto max-w-6xl px-6 md:px-10 py-10">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold">Gigs</h1>
				<Link href="/gigs/new" className="btn-primary rounded-lg px-4 py-2 text-sm">New gig</Link>
			</div>
			<div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
				{gigs.map((gig) => (
					<Link key={gig.id} href={`/gigs/${gig.slug}`} className="card p-5 block hover:translate-y-[-2px] transition-transform">
						<p className="font-medium">{gig.title}</p>
						<p className="text-sm text-[--color-muted-foreground] mt-1">by {gig.seller?.name ?? "Seller"}</p>
						<p className="mt-3">₹{gig.price.toLocaleString('en-IN')}</p>
					</Link>
				))}
			</div>
		</div>
	);
}

