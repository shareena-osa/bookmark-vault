# PKCE Code Verifier Error - Explained & Fixed

## What Does This Error Mean?

**Error:** `PKCE code verifier not found in storage`

### Simple Explanation

When you click "Sign in with Google", a security handshake happens:

1. **Step 1 (Your app):** Creates a secret code called `code_verifier` and stores it
2. **Step 2 (Redirect to Google):** Sends a different code (`code_challenge`) to Google
3. **Step 3 (User approves):** Google redirects back with an authorization `code`
4. **Step 4 (Complete sign-in):** Your app must send BOTH the `code` AND the original `code_verifier` to prove it's the same app

**The error means:** In Step 4, your app couldn't find the `code_verifier` it saved in Step 1.

---

## Why Did It Happen?

### The Problem: Client vs Server Storage

| Where sign-in started | Where code_verifier was stored | Where callback runs | Result |
|----------------------|-------------------------------|---------------------|--------|
| **Browser (client)** | localStorage (browser only)    | **Server** (route handler) | Server can't read localStorage → **Error!** |

- **Client-side** `signInWithOAuth` stores `code_verifier` in **localStorage**
- **localStorage** is only available in the browser, not on the server
- The **callback route** runs on the **server** when Google redirects back
- The server **cannot access** localStorage
- So the server can't find the `code_verifier` → **PKCE error**

---

## The Fix: Use Server Action

| Where sign-in starts | Where code_verifier is stored | Where callback runs | Result |
|---------------------|-------------------------------|---------------------|--------|
| **Server (action)** | Cookies (sent with every request) | **Server** (route handler) | Server reads cookies → **Success!** |

- **Server Action** `signInWithGoogle` stores `code_verifier` in **cookies**
- **Cookies** are sent automatically with every HTTP request
- When Google redirects to the callback, the request **includes the cookies**
- The server **can read** the cookies and find the `code_verifier`
- Sign-in completes successfully

---

## What Was Changed

### 1. Created Server Action (`app/actions/auth.ts`)

```typescript
"use server";

export async function signInWithGoogle() {
  const supabase = await createClient();  // Server client - uses cookies
  
  const { data } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: "http://localhost:3000/auth/callback" },
  });

  redirect(data.url);  // Redirects to Google - code_verifier stored in cookies
}
```

### 2. Updated AuthButton (`components/AuthButton.tsx`)

**Before:** Client-side sign-in (stored in localStorage)
```typescript
const handleSignIn = async () => {
  const supabase = createClient();  // Browser client
  await supabase.auth.signInWithOAuth({...});  // Stores in localStorage
};
```

**After:** Server action (stores in cookies)
```typescript
const handleSignIn = () => {
  signInWithGoogle();  // Server action - stores in cookies
};
```

---

## Technical Details: PKCE Flow

**PKCE** = Proof Key for Code Exchange (security for OAuth)

1. **code_verifier:** Random string (43-128 chars)
2. **code_challenge:** Hash of code_verifier (SHA-256)
3. **Flow:**
   - App creates code_verifier → stores it
   - App creates code_challenge → sends to Google
   - User approves → Google redirects with `code`
   - App sends `code` + `code_verifier` to get tokens
   - Server verifies code_verifier matches code_challenge

**Storage requirement:** code_verifier must persist from step 1 to step 4. With redirects, only **cookies** persist across client→server boundaries.

---

## Summary

| Aspect | Before (Broken) | After (Fixed) |
|--------|-----------------|---------------|
| **Initiates from** | Client (browser) | Server (action) |
| **Stores code_verifier in** | localStorage | Cookies |
| **Callback can access** | No | Yes |
| **Result** | PKCE error | Sign-in works |

---

## If You Still Get the Error

1. **Restart dev server** after code changes
2. **Clear browser cookies** for localhost
3. **Try in incognito** (fresh session)
4. **Check** `NEXT_PUBLIC_APP_URL` in `.env.local` (or it defaults to localhost:3000)

---

**The fix ensures the code_verifier is stored in cookies so the server can access it during the OAuth callback!** ✅
