# OAuth Callback Fix - What Was Wrong and How It's Fixed

## The Problem

After clicking "Sign in with Google", the callback route was failing because:

1. **Cookie Handling Issue**: In Next.js App Router route handlers, cookies need to be handled differently than in Server Components. The `createClient()` function from `utils/supabase/server.ts` is designed for Server Components, not Route Handlers.

2. **Cookies Not Set in Response**: When `exchangeCodeForSession()` was called, the cookies were being set in the cookie store but weren't being properly included in the redirect response, causing the session to be lost.

3. **Response Object**: The redirect was happening before cookies were properly attached to the response object.

---

## The Fix

### What Changed:

1. **Direct Supabase Client Creation**: Instead of using the Server Component helper, we now create the Supabase client directly in the route handler with proper cookie handling.

2. **Proper Cookie Setting**: Cookies are now explicitly set in the redirect response using `response.cookies.set()`.

3. **Request Type**: Changed from `Request` to `NextRequest` to have better access to Next.js-specific features.

### Code Changes:

**Before:**
```typescript
const supabase = await createClient();
const { data } = await supabase.auth.exchangeCodeForSession(code);
return NextResponse.redirect(redirectUrl.toString());
```

**After:**
```typescript
const cookieStore = await cookies();
const supabase = createServerClient(..., {
  cookies: {
    getAll() { return cookieStore.getAll(); },
    setAll(cookiesToSet) { ... }
  }
});

const { data } = await supabase.auth.exchangeCodeForSession(code);

const response = NextResponse.redirect(redirectUrl.toString());
// Explicitly set cookies in response
cookieStore.getAll().forEach((cookie) => {
  response.cookies.set(cookie.name, cookie.value, {...});
});

return response;
```

---

## Why This Works

1. **Route Handlers vs Server Components**: Route handlers run in a different context than Server Components. They need direct access to the `cookies()` function and must explicitly set cookies in the response.

2. **Cookie Persistence**: By explicitly setting cookies in the redirect response, we ensure the session cookies are sent to the browser, allowing the user to stay logged in after the redirect.

3. **Proper Response Handling**: Using `NextRequest` and explicitly managing the response object ensures cookies are properly included in the HTTP response headers.

---

## Testing the Fix

After this fix:

1. Click "Sign in with Google"
2. You should be redirected to Google
3. After approving, you should be redirected back to your app
4. **You should now be logged in** (see bookmark manager, not login page)
5. Session should persist across page refreshes

---

## If Still Not Working

Check these:

1. **Google OAuth Enabled**: Supabase → Authentication → Providers → Google (must be ON)

2. **Redirect URLs Configured**:
   - Google Cloud: `https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback`
   - Supabase: `http://localhost:3000/auth/callback`

3. **Environment Variables**: `.env.local` has correct Supabase URL and key

4. **Browser Console**: Check for any errors (F12 → Console)

5. **Server Restarted**: After code changes, restart dev server

---

## Technical Details

### Route Handler Cookie Handling

In Next.js App Router route handlers:
- Use `await cookies()` to get cookie store
- Cookies must be explicitly set in the response object
- Use `response.cookies.set()` to include cookies in redirects

### Supabase SSR Pattern

The `@supabase/ssr` package provides `createServerClient` which:
- Handles cookie reading/writing
- Manages session tokens
- Works with Next.js middleware and route handlers

### Cookie Options

Cookies are set with:
- `httpOnly: true` - Prevents JavaScript access (security)
- `secure: true` in production - HTTPS only
- `sameSite: "lax"` - CSRF protection
- `path: "/"` - Available site-wide

---

**The fix ensures cookies are properly set and the OAuth flow completes successfully!** ✅
