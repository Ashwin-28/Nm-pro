import Link from "next/link";

export default function SellPage() {
	return (
		<div className="mx-auto max-w-4xl px-6 md:px-10 py-16">
			<h1 className="text-3xl font-semibold">Sell on NovaMarket</h1>
			<p className="text-[--color-muted-foreground] mt-3 max-w-prose">
				Turn your skills into income. Create gig packages and reach buyers looking for top-quality work.
			</p>
			<div className="mt-6">
				<Link href="/gigs/new" className="btn-primary rounded-xl px-5 py-3 text-sm font-medium">Create your first gig</Link>
			</div>
		</div>
	);
}

