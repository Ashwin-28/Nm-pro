"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function NewGigPage() {
	const router = useRouter();
	const [title, setTitle] = useState("");
	const [price, setPrice] = useState(5);
	const [description, setDescription] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError(null);
		const res = await fetch("/api/gigs", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ title, price, description }),
		});
		if (!res.ok) {
			setError("Failed to create gig");
			setLoading(false);
			return;
		}
		const data = await res.json();
		router.push(`/gigs/${data.slug}`);
	}

	return (
		<div className="mx-auto max-w-2xl px-6 md:px-10 py-10">
			<h1 className="text-2xl font-semibold">Create a gig</h1>
			<form onSubmit={onSubmit} className="mt-6 space-y-4">
				<div>
					<label htmlFor="title" className="block text-sm mb-1">Gig Title</label>
					<input
						id="title"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="I will design a modern landing page"
						className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2"
					/>
				</div>
				<div>
					<label htmlFor="price" className="block text-sm mb-1">Price (₹)</label>
					<input
						id="price"
						type="number"
						value={price}
						onChange={(e) => setPrice(Number(e.target.value))}
						min={5}
						placeholder="5000"
						className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2"
					/>
				</div>
				<div>
					<label htmlFor="description" className="block text-sm mb-1">Description</label>
					<textarea
						id="description"
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						placeholder="Describe your service and what buyers will receive"
						rows={6}
						className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2"
					/>
				</div>
				{error && <p className="text-red-400 text-sm">{error}</p>}
				<button disabled={loading} className="btn-primary rounded-lg px-4 py-2 text-sm">
					{loading ? "Creating..." : "Create"}
				</button>
			</form>
		</div>
	);
}

