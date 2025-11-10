import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/server-auth";
import Link from "next/link";

export default async function DashboardPage() {
	const session = await auth();
	if (!session?.user?.id) return <div className="px-6 py-16">Please sign in to view your dashboard.</div>;
	const userId = session.user.id;
	const [orders, gigs] = await Promise.all([
		prisma.order.findMany({ where: { buyerId: userId }, orderBy: { createdAt: "desc" }, take: 5, include: { gig: true } }),
		prisma.gig.findMany({ where: { sellerId: userId }, orderBy: { createdAt: "desc" }, take: 5 }),
	]);
	return (
		<div className="mx-auto max-w-6xl px-6 md:px-10 py-16">
			<h1 className="text-2xl font-semibold">Dashboard</h1>
			<div className="grid md:grid-cols-2 gap-6 mt-6">
				<div className="card p-5">
					<h2 className="font-medium">Recent orders</h2>
					<div className="mt-3 space-y-2">
						{orders.map((o) => (
							<div key={o.id} className="flex items-center justify-between">
								<p className="text-sm">{o.gig.title}</p>
								<p className="text-sm">₹{o.amount.toLocaleString('en-IN')}</p>
							</div>
						))}
						{orders.length === 0 && <p className="text-[--color-muted-foreground] text-sm">No orders yet.</p>}
					</div>
				</div>
				<div className="card p-5">
					<h2 className="font-medium">Your gigs</h2>
					<div className="mt-3 space-y-2">
						{gigs.map((g) => (
							<Link key={g.id} href={`/gigs/${g.slug}`} className="text-sm hover:underline">{g.title}</Link>
						))}
						{gigs.length === 0 && <p className="text-[--color-muted-foreground] text-sm">No gigs yet.</p>}
					</div>
				</div>
			</div>
		</div>
	);
}

