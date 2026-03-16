/**
 * Copyright (c) 2024-2026 Louis De Gong LLC. All rights reserved.
 *
 * This source code is proprietary and confidential.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * See LICENSE file for details.
 */

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { syncUserToPrisma } from '@/lib/supabase/sync-user';
import { NextResponse } from 'next/server';

// Allowlist of valid internal redirect paths to prevent open redirect attacks
const VALID_REDIRECT_PATHS = ['/', '/dashboard', '/portfolio', '/pricing', '/screener', '/billionaire-moves', '/ai-builder'];

function isValidRedirectPath(path: string): boolean {
  // Must start with / and be in allowlist, or be a valid internal path
  if (!path.startsWith('/')) return false;
  // Prevent protocol-relative URLs (//evil.com)
  if (path.startsWith('//')) return false;
  // Check against allowlist or allow paths starting with /stock/ or /dashboard/
  return VALID_REDIRECT_PATHS.includes(path) ||
         path.startsWith('/stock/') ||
         path.startsWith('/dashboard/');
}

/**
 * Get the correct base URL for redirects.
 * Priority: NEXT_PUBLIC_APP_URL > x-forwarded-host > request origin
 */
function getRedirectBaseUrl(request: Request, origin: string): string {
  // In production, prefer the configured app URL
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (appUrl) {
    return appUrl;
  }

  // For Vercel preview deployments, use forwarded host
  const forwardedHost = request.headers.get('x-forwarded-host');
  if (forwardedHost && process.env.NODE_ENV !== 'development') {
    return `https://${forwardedHost}`;
  }

  // Fallback to request origin
  return origin;
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const nextParam = searchParams.get('next') ?? '/';
  // Validate redirect path to prevent open redirect vulnerability
  const next = isValidRedirectPath(nextParam) ? nextParam : '/';

  // Get the appropriate base URL for redirects
  const baseUrl = getRedirectBaseUrl(request, origin);

  // Handle OAuth errors (e.g., user denied access, provider error)
  const oauthError = searchParams.get('error');
  const errorDescription = searchParams.get('error_description');

  if (oauthError) {
    console.error('[Auth Callback] OAuth error:', oauthError, errorDescription);
    return NextResponse.redirect(
      `${baseUrl}/login?error=${encodeURIComponent(errorDescription || oauthError)}`
    );
  }

  // If no code provided, redirect to login with error
  if (!code) {
    console.error('[Auth Callback] No authorization code provided');
    return NextResponse.redirect(`${baseUrl}/login?error=no_code`);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('[Auth Callback] Supabase not configured');
    return NextResponse.redirect(`${baseUrl}/login?error=auth_not_configured`);
  }

  const cookieStore = await cookies();

  // CRITICAL: Collect cookies to set on the redirect response
  // The cookieStore.set() method may not work properly when returning a redirect
  const responseCookies: Array<{ name: string; value: string; options: Record<string, unknown> }> = [];

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        // Collect all cookies that Supabase wants to set
        cookiesToSet.forEach(({ name, value, options }) => {
          responseCookies.push({ name, value, options: options || {} });
          // Also try to set on cookieStore for subsequent reads in this request
          try {
            cookieStore.set(name, value, options);
          } catch {
            // Ignore - we'll set on response
          }
        });
      },
    },
  });

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error('[Auth Callback] Code exchange error:', error.message, error);

    // Handle specific error types with user-friendly messages
    let errorCode = 'auth_failed';
    let errorMessage = error.message;

    if (error.message.includes('expired') || error.message.includes('invalid')) {
      errorCode = 'code_expired';
      errorMessage = 'Your login session has expired. Please try again.';
    } else if (error.message.includes('network') || error.message.includes('fetch')) {
      errorCode = 'network_error';
      errorMessage = 'Network error. Please check your connection and try again.';
    }

    return NextResponse.redirect(
      `${baseUrl}/login?error=${errorCode}&message=${encodeURIComponent(errorMessage)}`
    );
  }

  // Get the user and sync to Prisma database
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    try {
      await syncUserToPrisma(user);
    } catch (syncError) {
      console.error('[Auth Callback] Error syncing user to Prisma:', syncError);
      // Continue even if sync fails - user can be synced later
    }
  }

  // Create redirect response
  const response = NextResponse.redirect(`${baseUrl}${next}`);

  // CRITICAL: Set all collected cookies on the redirect response
  // This ensures session cookies from exchangeCodeForSession are properly sent to the browser
  responseCookies.forEach(({ name, value, options }) => {
    response.cookies.set(name, value, options as Parameters<typeof response.cookies.set>[2]);
  });

  console.log('[Auth Callback] Success! Set', responseCookies.length, 'cookies, redirecting to:', `${baseUrl}${next}`);
  return response;
}
