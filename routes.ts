/**
 * AN array of routes that are accessible to the public
 * these routes dont require authentication
 * @type{string[]}
 */

export const publicRoutes: string[] = [

]
/**
 *  an array of routes that are protected
 *  these routes require authentication
 * @type{string[]}
 */
export const protectedRoutes: string[] = ["/",

]
/**
 *  an array of routes that are accessible to the public
 * routes that start with this (/api/auth ) prefix do not require authentication
 * @type{string[]}
 */
export const authRoutes: string[] = ["/",
    "/auth/sign-in",
]
/**
 *  an array of routes that are accessible to the public
 * routes that start with this (/api/auth ) prefix do not require authentication
 * @type{string[]}
 */
export const apiAuthPrefix: string = "/api/auth"
export const DEFAULT_LOGIN_REDIRECT = "/";//Change to redirect to the home page after login.
