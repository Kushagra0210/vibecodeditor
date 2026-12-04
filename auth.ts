import authConfig from "@/auth.config";
import { PrismaAdapter } from "@auth/prisma-adapter"; //bridge db manager user data-->prisma format
import NextAuth from "next-auth"; // bouncer
import { db } from "./lib/db"; // db manager

export const { handlers, signIn, signOut, auth } = NextAuth({
    callbacks: {
        async signIn(user, account) {
            if (!user || !account) return false;
            const existingUser = await db.user.findUnique({
                where: { email: user.email! }
            })
            if (!existingUser) {
                const newUser = await db.user.create({
                    data: {
                        email: user.email!,
                        name: user.name,
                        image: user.image,

                        accounts: {
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            //@ts-expect-error
                            create: {
                                type: account.type,
                                provider: account.provider,
                                providerAccountId: account.providerAccountId,
                                refreshToken: account.refreshToken,
                                accessToken: account.accessToken,
                                expiresAt: account.expiresAt,
                                tokenType: account.tokenType,
                                scope: account.scope,
                                idToken: account.id_token,
                                sessionState: account.session_state,
                            },
                        },
                    }
                });
                if (!newUser) return false;
            }
            else {
                const existingAccount = await db.account.findUnique({
                    where: {
                        provider_providerAccountId: {
                            provider: account.provider,
                            providerAccountId: account.providerAccountId,
                        }
                    }
                });
            }
            return true;
        },
        async jwt() { },
        async session() { },
    },
    secret: process.env.AUTH_SECRET,
    adapter: PrismaAdapter(db),
    ...authConfig
})
