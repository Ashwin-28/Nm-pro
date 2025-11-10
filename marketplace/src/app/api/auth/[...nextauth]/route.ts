import NextAuth from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import { compare } from "bcrypt";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const credentialsSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

export const authOptions = {
	adapter: PrismaAdapter(prisma),
	providers: [
		Credentials({
			name: "Credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(raw) {
				const parsed = credentialsSchema.safeParse(raw);
				if (!parsed.success) return null;
				const { email, password } = parsed.data;
				const user = await prisma.user.findUnique({ where: { email } });
				if (!user || !user.password) return null;
				const valid = await compare(password, user.password);
				return valid ? { id: user.id, email: user.email, name: user.name, image: user.image ?? undefined } : null;
			},
		}),
		GitHub({
			clientId: process.env.GITHUB_ID ?? "",
			clientSecret: process.env.GITHUB_SECRET ?? "",
			allowDangerousEmailAccountLinking: true,
		}),
	],
	pages: {
		signIn: "/signin",
	},
	session: { strategy: "jwt" as const },
	callbacks: {
		async session({ session, token }: any) {
			if (token?.sub) session.user.id = token.sub;
			return session;
		},
	},
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

