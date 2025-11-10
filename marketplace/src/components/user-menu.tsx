"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { LogOut, User, Settings } from "lucide-react";

export function UserMenu() {
	const { data: session, status } = useSession();
	const [isOpen, setIsOpen] = useState(false);
	const menuRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	if (status === "loading") {
		return (
			<div className="flex items-center gap-2">
				<div className="h-8 w-8 rounded-full bg-[--color-muted] animate-pulse" />
			</div>
		);
	}

	if (!session?.user) {
		return (
			<div className="flex items-center gap-2">
				<Link href="/signin" className="rounded-xl border border-[--color-border] px-3 py-1.5 text-sm">
					Sign in
				</Link>
				<Link href="/signup" className="btn-primary rounded-xl px-3 py-1.5 text-sm">
					Join
				</Link>
			</div>
		);
	}

	const initials = session.user.name
		?.split(" ")
		.map((n) => n[0])
		.join("")
		.toUpperCase()
		.slice(0, 2) || "U";

	return (
		<div className="relative" ref={menuRef}>
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="flex items-center gap-2 rounded-xl border border-[--color-border] px-3 py-1.5 text-sm hover:bg-[--color-muted] transition-colors"
			>
				<div className="h-7 w-7 rounded-full bg-[--color-brand] flex items-center justify-center text-white text-xs font-medium">
					{initials}
				</div>
				<span className="hidden sm:inline">{session.user.name}</span>
			</button>

			{isOpen && (
				<div className="absolute right-0 mt-2 w-56 rounded-xl border border-[--color-border] bg-[--color-card] shadow-lg overflow-hidden z-50">
					<div className="p-3 border-b border-[--color-border]">
						<p className="font-medium text-sm">{session.user.name}</p>
						<p className="text-xs text-[--color-muted-foreground] truncate">{session.user.email}</p>
					</div>
					<div className="py-1">
						<Link
							href="/profile"
							onClick={() => setIsOpen(false)}
							className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-[--color-muted] transition-colors"
						>
							<User size={16} />
							<span>Profile</span>
						</Link>
						<Link
							href="/dashboard"
							onClick={() => setIsOpen(false)}
							className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-[--color-muted] transition-colors"
						>
							<Settings size={16} />
							<span>Dashboard</span>
						</Link>
					</div>
					<div className="border-t border-[--color-border]">
						<button
							onClick={() => {
								setIsOpen(false);
								signOut({ callbackUrl: "/" });
							}}
							className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-[--color-muted] transition-colors w-full text-left text-red-500"
						>
							<LogOut size={16} />
							<span>Sign out</span>
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
