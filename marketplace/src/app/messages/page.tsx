import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/server-auth";

export default async function MessagesPage() {
	const session = await auth();
	if (!session?.user?.id) return <div className="px-6 py-16">Please sign in to view messages.</div>;
	const userId = session.user.id;
	const messages = await prisma.message.findMany({
		where: { OR: [{ senderId: userId }, { receiverId: userId }] },
		orderBy: { createdAt: "desc" },
		include: { sender: true, receiver: true },
	});
	return (
		<div className="mx-auto max-w-3xl px-6 md:px-10 py-16">
			<h1 className="text-2xl font-semibold">Messages</h1>
			<div className="mt-6 space-y-3">
				{messages.map((m) => (
					<div key={m.id} className="card p-4">
						<p className="text-sm text-[--color-muted-foreground]">{m.senderId === userId ? "You →" : `${m.sender.name} →`} {m.receiverId === userId ? "You" : m.receiver.name}</p>
						<p className="mt-1">{m.content}</p>
					</div>
				))}
				{messages.length === 0 && <p className="text-[--color-muted-foreground]">No messages yet.</p>}
			</div>
		</div>
	);
}

