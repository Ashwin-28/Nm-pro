import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/server-auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default async function ProfilePage() {
	const session = await auth();
	if (!session?.user?.id) return <div className="px-6 py-16">Please sign in to view your profile.</div>;
	const user = await prisma.user.findUnique({ where: { id: session.user.id } });
	return (
		<div className="mx-auto max-w-2xl px-6 md:px-10 py-16">
			<h1 className="text-2xl font-semibold">Your profile</h1>
			<form action={updateProfile} className="mt-6 space-y-4">
				<input type="hidden" name="id" value={user?.id} />
				<input name="name" defaultValue={user?.name ?? ""} placeholder="Name" className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2" />
				<textarea name="description" defaultValue={(user as any)?.description ?? ""} placeholder="Bio" rows={5} className="w-full rounded-lg border border-[--color-border] bg-[--color-card] px-4 py-2" />
				<button className="btn-primary rounded-lg px-4 py-2 text-sm">Save</button>
			</form>
		</div>
	);
}

async function updateProfile(formData: FormData) {
	"use server";
	const session = await auth();
	if (!session?.user?.id) {
		redirect("/signin");
	}
	const id = String(formData.get("id"));
	if (id !== session.user.id) {
		throw new Error("Forbidden");
	}
	const name = String(formData.get("name"));
	const description = String(formData.get("description") ?? "");
	await prisma.user.update({ where: { id }, data: { name, description } });
	revalidatePath("/profile");
}

