import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Providers } from "@/components/providers";
import { UserMenu } from "@/components/user-menu";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "NovaMarket — Hire Top Talent, On Demand",
		template: "%s · NovaMarket",
	},
	description: "A modern services marketplace with a premium, polished experience.",
	icons: {
		icon: "/favicon.ico",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="bg-background text-foreground">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh bg-background`}
			>
				<Providers>
					<div className="relative min-h-dvh flex flex-col">
					<div
						className="pointer-events-none absolute inset-0 -z-10 opacity-[0.28]"
						aria-hidden
					>
						<div
							className="absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full blur-3xl"
							style={{ background: "radial-gradient(closest-side, rgba(92,124,255,0.18), transparent)" }}
						/>
						<div
							className="absolute bottom-0 left-24 h-[320px] w-[320px] rounded-full blur-3xl"
							style={{ background: "radial-gradient(closest-side, rgba(33,208,178,0.14), transparent)" }}
						/>
					</div>

					<header className="sticky top-0 z-20 backdrop-blur bg-background/70 border-b border-[--color-border]">
						<div className="mx-auto max-w-7xl px-6 md:px-10 h-14 flex items-center justify-between">
							<div className="flex items-center gap-2">
								<div className="h-6 w-6 rounded-md bg-[--color-brand]" />
								<Link href="/" className="font-semibold tracking-tight">NovaMarket</Link>
							</div>
							<nav className="hidden sm:flex items-center gap-6 text-sm text-[--color-muted-foreground]">
								<Link href="/gigs" className="hover:text-[--color-foreground]">Explore</Link>
								<Link href="/sell" className="hover:text-[--color-foreground]">Sell</Link>
								<Link href="/help" className="hover:text-[--color-foreground]">Help</Link>
								<Link href="/dashboard" className="hover:text-[--color-foreground]">Dashboard</Link>
								<Link href="/messages" className="hover:text-[--color-foreground]">Messages</Link>
							</nav>
							<UserMenu />
						</div>
					</header>

					<main className="flex-1">{children}</main>

					<footer className="border-t border-[--color-border] mt-12">
						<div className="mx-auto max-w-7xl px-6 md:px-10 py-8 text-sm text-[--color-muted-foreground] flex items-center justify-between">
							<p>© {new Date().getFullYear()} NovaMarket</p>
							<p id="help">Terms · Privacy</p>
						</div>
					</footer>
				</div>
				</Providers>
			</body>
		</html>
	);
}
