(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__8978dbac._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createServerClient.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/exports/index.js [middleware-edge] (ecmascript)");
;
;
// Security headers to add to all responses
const securityHeaders = {
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-XSS-Protection': '1; mode=block',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};
// Admin security headers (stricter)
const adminSecurityHeaders = {
    ...securityHeaders,
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Pragma': 'no-cache',
    'Referrer-Policy': 'no-referrer'
};
// Secret admin route prefix (configured via environment variable)
const ADMIN_ROUTE_PREFIX = process.env.ADMIN_ROUTE_PREFIX || '/internal/ops-portal';
// Admin session cookie name
const ADMIN_SESSION_COOKIE = '__pickstocks_admin_session';
// Admin auth pages (setup, verify, 2fa) - these go to /admin-auth instead of /admin-internal
const ADMIN_AUTH_PAGES = [
    '/setup',
    '/verify',
    '/setup-2fa'
];
async function middleware(request) {
    let supabaseResponse = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next({
        request
    });
    // Add security headers to all responses
    Object.entries(securityHeaders).forEach(([key, value])=>{
        supabaseResponse.headers.set(key, value);
    });
    const pathname = request.nextUrl.pathname;
    // ====== HONEYPOT TRAP ======
    // Direct /admin access → serve fake login page
    if (pathname === '/admin' || pathname === '/admin/') {
        // Rewrite to honeypot page (which logs the visit)
        const url = request.nextUrl.clone();
        url.pathname = '/honeypot';
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].rewrite(url);
    }
    // Block any /admin/* subpaths that aren't API routes
    // (Redirects to home - doesn't reveal anything)
    if (pathname.startsWith('/admin/') && !pathname.startsWith('/api/')) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL('/', request.url));
    }
    // ====== REAL ADMIN ACCESS (via secret prefix) ======
    if (ADMIN_ROUTE_PREFIX && pathname.startsWith(ADMIN_ROUTE_PREFIX)) {
        // Get the path after the prefix (e.g., /setup, /verify, /users)
        const subPath = pathname.replace(ADMIN_ROUTE_PREFIX, '') || '/';
        // Check if this is an auth page (setup, verify, setup-2fa)
        const isAuthPage = ADMIN_AUTH_PAGES.some((page)=>subPath === page || subPath.startsWith(page + '/'));
        // For auth pages, we need to ensure Supabase session is maintained
        // Process Supabase auth first before rewriting
        if (isAuthPage) {
            const supabaseUrl = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
            const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmcW52bHl3b2ZxZmlxdXlia3JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1Mjk5OTgsImV4cCI6MjA4MjEwNTk5OH0.lA2HOGLpeAUzbwEjcTWfLlojbY9odIlyV69ZUhsuO88");
            if ("TURBOPACK compile-time truthy", 1) {
                const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createServerClient"])(supabaseUrl, supabaseAnonKey, {
                    cookies: {
                        getAll () {
                            return request.cookies.getAll();
                        },
                        setAll (cookiesToSet) {
                            cookiesToSet.forEach(({ name, value })=>request.cookies.set(name, value));
                        }
                    }
                });
                // Refresh session if needed
                await supabase.auth.getUser();
            }
        }
        const url = request.nextUrl.clone();
        if (isAuthPage) {
            // Auth pages go to /admin-auth (no authentication required)
            url.pathname = '/admin-auth' + subPath;
        } else {
            // Other admin pages go to /admin-internal (requires auth)
            url.pathname = '/admin-internal' + subPath;
            // Check for admin session cookie
            const adminSessionCookie = request.cookies.get(ADMIN_SESSION_COOKIE);
            if (!adminSessionCookie?.value) {
                // No admin session - redirect to verify page
                const verifyUrl = request.nextUrl.clone();
                verifyUrl.pathname = ADMIN_ROUTE_PREFIX + '/verify';
                verifyUrl.searchParams.set('redirect', '/admin-internal' + subPath);
                const response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(verifyUrl);
                // Add admin security headers
                Object.entries(adminSecurityHeaders).forEach(([key, value])=>{
                    response.headers.set(key, value);
                });
                return response;
            }
        // Session cookie exists - session validation happens at the page/API level
        // (We can't do async DB calls in Edge middleware efficiently)
        }
        // Create rewrite response that preserves cookies
        const rewriteUrl = request.nextUrl.clone();
        rewriteUrl.pathname = url.pathname;
        const response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].rewrite(rewriteUrl, {
            request: {
                headers: request.headers
            }
        });
        // Add stricter security headers for admin pages
        Object.entries(adminSecurityHeaders).forEach(([key, value])=>{
            response.headers.set(key, value);
        });
        return response;
    }
    // ====== BLOCK DIRECT /admin-internal and /admin-auth ACCESS ======
    // If someone tries to access these directly (without going through secret prefix)
    if (pathname.startsWith('/admin-internal') || pathname.startsWith('/admin-auth')) {
        // Redirect to home - don't reveal anything
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL('/', request.url));
    }
    // ====== BLOCK DIRECT /api/admin ACCESS WITHOUT SESSION ======
    // API routes do their own auth, but we can add a basic check here
    if (pathname.startsWith('/api/admin/') && !pathname.includes('/honeypot')) {
        // Allow setup endpoint without session (for initial setup)
        if (pathname === '/api/admin/setup') {
            return supabaseResponse;
        }
        // Allow auth endpoints (they handle their own auth)
        if (pathname.startsWith('/api/admin/auth/')) {
            return supabaseResponse;
        }
        // For other admin API endpoints, require admin session cookie
        const adminSessionCookie = request.cookies.get(ADMIN_SESSION_COOKIE);
        if (!adminSessionCookie?.value) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Admin session required'
            }, {
                status: 401
            });
        }
    }
    // Skip auth processing for callback routes to prevent redirect loops
    if (pathname.startsWith('/auth/callback') || pathname.startsWith('/api/auth')) {
        return supabaseResponse;
    }
    // Skip auth for honeypot routes (let them through to log attackers)
    if (pathname.startsWith('/honeypot') || pathname.startsWith('/api/honeypot')) {
        return supabaseResponse;
    }
    const supabaseUrl = ("TURBOPACK compile-time value", "https://ffqnvlywofqfiquybkrg.supabase.co");
    const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmcW52bHl3b2ZxZmlxdXlia3JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1Mjk5OTgsImV4cCI6MjA4MjEwNTk5OH0.lA2HOGLpeAUzbwEjcTWfLlojbY9odIlyV69ZUhsuO88");
    // If Supabase is not configured, allow the request but skip auth
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createServerClient"])(supabaseUrl, supabaseAnonKey, {
        cookies: {
            getAll () {
                return request.cookies.getAll();
            },
            setAll (cookiesToSet) {
                cookiesToSet.forEach(({ name, value })=>request.cookies.set(name, value));
                supabaseResponse = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next({
                    request
                });
                cookiesToSet.forEach(({ name, value, options })=>supabaseResponse.cookies.set(name, value, options));
            }
        }
    });
    // Refresh session if expired
    const { data: { user } } = await supabase.auth.getUser();
    // Protect dashboard route
    const isProtectedRoute = request.nextUrl.pathname.startsWith('/dashboard');
    if (isProtectedRoute && !user) {
        const redirectUrl = new URL('/login', request.url);
        redirectUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(redirectUrl);
    }
    return supabaseResponse;
}
const config = {
    matcher: [
        /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, fonts, and other static assets
     */ '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__8978dbac._.js.map