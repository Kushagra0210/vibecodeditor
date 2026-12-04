import authConfig from "@/auth.config";
import {
    DEFAULT_LOGIN_REDIRECT,
    apiAuthPrefix,
    authRoutes,
    publicRoutes
} from "@/routes";
import NextAuth from "next-auth";
const { auth } = NextAuth(authConfig)
export default auth((req) => {
    const { nextUrl } = req;
    const isLoggedIn = !!req.auth
    const isApiAuthRoute = nextUrl.pathname.startswith(apiAuthPrefix);
    const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
    const isApiAuthRoute = authRoutes.includes(nextUrl.pathname)
    if (isApiAuthRoute) {
        if (isLoggedIn) {
            return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nexturl));
        }
        return null;
    }
    if (!isLoggedIn && !publicRoutes) {
        return Response.redirect(new URL("/auth/sign-in", nextUrl))
    }
}
);
export const config = {
    // copied from clerk
    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],

}
