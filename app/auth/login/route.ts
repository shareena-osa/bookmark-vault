import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";

/**
 * Route handler for initiating Google OAuth.
 * Using a route handler ensures the PKCE code_verifier cookie is properly
 * set in the redirect response (server actions may not include cookies in redirects).
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const next = requestUrl.searchParams.get("next") || "/";

  const cookieStore = await cookies();
  const redirectTo = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/callback?next=${encodeURIComponent(next)}`;

  // Store cookies that Supabase sets (for code_verifier) so we can add them to redirect
  const cookiesToSet: Array<{ name: string; value: string; options?: CookieOptions }> = [];

  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !supabaseKey) {
    return NextResponse.redirect(
      `${requestUrl.origin}/?error=config&error_description=Missing+Supabase+credentials`
    );
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToAdd: { name: string; value: string; options?: CookieOptions }[]) {
          try {
            cookiesToAdd.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
              cookiesToSet.push({ name, value, options });
            });
          } catch (err) {
            console.error("Error setting cookies:", err);
          }
        },
      },
    }
  );

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo },
  });

  if (error) {
    console.error("OAuth error:", error);
    return NextResponse.redirect(
      `${requestUrl.origin}/?error=auth_failed&error_description=${encodeURIComponent(error.message)}`
    );
  }

  if (data.url) {
    const response = NextResponse.redirect(data.url);

    // Add PKCE code_verifier and other auth cookies to the redirect response
    cookiesToSet.forEach(({ name, value, options }) => {
      response.cookies.set(name, value, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        ...options,
      });
    });

    return response;
  }

  return NextResponse.redirect(
    `${requestUrl.origin}/?error=auth_failed&error_description=No+redirect+URL`
  );
}
