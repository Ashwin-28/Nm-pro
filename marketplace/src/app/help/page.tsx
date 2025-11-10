export default function HelpPage() {
	return (
		<div className="mx-auto max-w-3xl px-6 md:px-10 py-16">
			<h1 className="text-3xl font-semibold">Help Center</h1>
			<div className="mt-6 space-y-6">
				<div className="card p-5">
					<h2 className="font-medium">How do I hire a freelancer?</h2>
					<p className="text-[--color-muted-foreground] mt-2">Browse gigs, view details, and click Buy now. Orders are tracked in your dashboard.</p>
				</div>
				<div className="card p-5">
					<h2 className="font-medium">How do I become a seller?</h2>
					<p className="text-[--color-muted-foreground] mt-2">Go to Sell and create your first gig. Complete your profile for better visibility.</p>
				</div>
			</div>
		</div>
	);
}

