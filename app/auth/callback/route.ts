import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") || "/";
  const error = requestUrl.searchParams.get("error");
  const errorDescription = requestUrl.searchParams.get("error_description");

  // Handle OAuth errors from provider
  if (error) {
    console.error("OAuth error:", error, errorDescription);
    const errorUrl = new URL("/", requestUrl.origin);
    errorUrl.searchParams.set("error", error);
    if (errorDescription) {
      errorUrl.searchParams.set("error_description", decodeURIComponent(errorDescription));
    }
    return NextResponse.redirect(errorUrl.toString());
  }

  // Handle OAuth callback with code
  if (code) {
    try {
      const cookieStore = await cookies();
      let response = NextResponse.redirect(new URL(next, requestUrl.origin));

      // Create Supabase client for route handler with proper cookie handling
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
            setAll(cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) {
              try {
                cookiesToSet.forEach(({ name, value, options }) => {
                  cookieStore.set(name, value, options);
                  // Also set in response to ensure cookies are sent
                  response.cookies.set(name, value, {
                    ...options,
                    httpOnly: options?.httpOnly ?? true,
                    secure: options?.secure ?? process.env.NODE_ENV === "production",
                    sameSite: options?.sameSite ?? "lax",
                    path: options?.path ?? "/",
                  });
                });
              } catch (error) {
                console.error("Error setting cookies:", error);
              }
            },
          },
        }
      );

      const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

      if (exchangeError) {
        console.error("Error exchanging code for session:", exchangeError);
        const errorUrl = new URL("/", requestUrl.origin);
        errorUrl.searchParams.set("error", "auth_failed");
        errorUrl.searchParams.set("error_description", exchangeError.message);
        return NextResponse.redirect(errorUrl.toString());
      }

      if (!data.session) {
        console.error("No session returned from exchangeCodeForSession");
        const errorUrl = new URL("/", requestUrl.origin);
        errorUrl.searchParams.set("error", "no_session");
        errorUrl.searchParams.set("error_description", "Failed to create session");
        return NextResponse.redirect(errorUrl.toString());
      }

      // Return response with cookies already set
      return response;
    } catch (err) {
      console.error("Unexpected error in callback:", err);
      const errorUrl = new URL("/", requestUrl.origin);
      errorUrl.searchParams.set("error", "unexpected_error");
      errorUrl.searchParams.set(
        "error_description",
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
      return NextResponse.redirect(errorUrl.toString());
    }
  }

  // No code and no error - redirect to home
  return NextResponse.redirect(new URL("/", requestUrl.origin).toString());
}
