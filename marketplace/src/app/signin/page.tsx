"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError(null);
		const res = await signIn("credentials", { email, password, redirect: false });
		if (res?.error) {
			setError("Invalid credentials");
			setLoading(false);
		} else if (res?.ok) {
			router.push("/dashboard");
			router.refresh();
		}
	}

	return (
		<div className="mx-auto max-w-md px-6 md:px-10 py-16">
			<h1 className="text-2xl font-semibold">Sign in</h1>
			<form onSubmit={onSubmit} className="mt-6 space-y-4">
				<input
					type="email"
					placeholder="you@example.com"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2"
				/>
				<input
					type="password"
					placeholder="Your password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2"
				/>
				{error && <p className="text-red-400 text-sm">{error}</p>}
				<button disabled={loading} className="btn-primary rounded-lg px-4 py-2 text-sm">
					{loading ? "Signing in..." : "Sign in"}
				</button>
			</form>
			<div className="mt-6">
				<button onClick={() => signIn("github") } className="rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2 text-sm">
					Continue with GitHub
				</button>
			</div>
		</div>
	);
}

