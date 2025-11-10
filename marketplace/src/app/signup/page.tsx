"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
	const router = useRouter();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError(null);
		const res = await fetch("/api/register", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ name, email, password }),
		});
		if (!res.ok) {
			setError("Signup failed");
			setLoading(false);
			return;
		}
		router.push("/signin");
	}

	return (
		<div className="mx-auto max-w-md px-6 md:px-10 py-16">
			<h1 className="text-2xl font-semibold">Join NovaMarket</h1>
			<form onSubmit={onSubmit} className="mt-6 space-y-4">
				<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2" />
				<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2" />
				<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2" />
				{error && <p className="text-red-400 text-sm">{error}</p>}
				<button disabled={loading} className="btn-primary rounded-lg px-4 py-2 text-sm">{loading ? "Creating..." : "Create account"}</button>
			</form>
		</div>
	);
}

