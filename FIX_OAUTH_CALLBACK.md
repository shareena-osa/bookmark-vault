# Fix OAuth Callback "This Page is Not Working" Error

## The Problem

After clicking "Sign in with Google", you're getting:
- "This page is not working" error
- Blank page
- Redirect loop
- Error messages

## Common Causes & Fixes

### 1. Google OAuth Not Enabled in Supabase

**Symptom:** Error message about "provider not enabled"

**Fix:**
1. Go to Supabase → Authentication → Providers
2. Find "Google" and toggle it ON
3. Add your Google Client ID and Secret
4. Save

See `ENABLE_GOOGLE_OAUTH.md` for detailed steps.

---

### 2. Redirect URL Mismatch

**Symptom:** "redirect_uri_mismatch" error

**Fix:**

**In Google Cloud Console:**
1. Go to APIs & Services → Credentials
2. Click your OAuth Client ID
3. Under "Authorized redirect URIs", add EXACTLY:
   ```
   https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback
   http://localhost:3000/auth/callback
   ```
4. No trailing slashes!
5. Must match EXACTLY (including http vs https)

**In Supabase:**
1. Go to Authentication → URL Configuration
2. Under "Redirect URLs", add:
   ```
   http://localhost:3000/auth/callback
   ```
3. Save

---

### 3. Callback Route Not Working

**Symptom:** Page loads but doesn't redirect properly

**Fix:** The callback route has been updated to handle errors better. Make sure:
- `app/auth/callback/route.ts` exists
- Server is restarted after changes

---

### 4. CORS/Headers Issues

**Symptom:** Network errors, CORS errors

**Fix:** 
- Make sure your Supabase project URL matches `.env.local`
- Check browser console (F12) for specific errors
- Verify middleware isn't blocking the callback route

---

### 5. Cookie Issues

**Symptom:** Session not persisting after redirect

**Fix:**
- Make sure cookies are enabled in your browser
- Check if you're in incognito/private mode (disable it)
- Clear browser cookies and try again

---

## Step-by-Step Debugging

### Step 1: Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Click "Sign in with Google"
4. Look for any red errors
5. Share the error messages

### Step 2: Check Network Tab

1. Open DevTools (F12)
2. Go to Network tab
3. Click "Sign in with Google"
4. Look for failed requests (red)
5. Check the response/error messages

### Step 3: Check Supabase Logs

1. Go to Supabase Dashboard
2. Click "Logs" → "Auth Logs"
3. Look for errors around the time you tried to sign in
4. Check for any error messages

### Step 4: Verify Configuration

**Check `.env.local`:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://llhjqfvtqvwbegwrrycg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_QZTmW6uttzIP6AJM5XmaAQ_3hcIEXsZ
```

**Check Google Cloud Console:**
- OAuth Client ID exists
- Redirect URIs are correct
- OAuth consent screen is configured

**Check Supabase:**
- Google provider is enabled
- Client ID and Secret are saved
- Redirect URLs are configured

---

## Quick Fix Checklist

- [ ] Google OAuth enabled in Supabase
- [ ] Google Client ID and Secret added to Supabase
- [ ] Redirect URIs added in Google Cloud Console:
  - [ ] `https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback`
  - [ ] `http://localhost:3000/auth/callback`
- [ ] Redirect URL added in Supabase:
  - [ ] `http://localhost:3000/auth/callback`
- [ ] `.env.local` has correct Supabase URL
- [ ] Dev server restarted after changes
- [ ] Browser cookies enabled
- [ ] Not in incognito/private mode

---

## Testing the Fix

1. **Clear browser cache and cookies**
2. **Restart dev server:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```
3. **Open fresh browser window** (not incognito)
4. **Go to:** `http://localhost:3000`
5. **Click:** "Sign in with Google"
6. **Expected flow:**
   - Redirects to Google login
   - You approve access
   - Redirects back to your app
   - Shows bookmark manager

---

## Common Error Messages

### "redirect_uri_mismatch"
- **Cause:** Redirect URI in Google Cloud doesn't match
- **Fix:** Add exact URLs to Google Cloud Console

### "invalid_client"
- **Cause:** Wrong Client ID or Secret
- **Fix:** Double-check credentials in Supabase

### "access_denied"
- **Cause:** User denied access on Google
- **Fix:** Try again and approve access

### "provider is not enabled"
- **Cause:** Google OAuth not enabled in Supabase
- **Fix:** Enable it in Supabase → Authentication → Providers

### "This page is not working" / Blank page
- **Cause:** Callback route error or redirect issue
- **Fix:** Check browser console, verify callback route exists

---

## Still Not Working?

Share these details:
1. **Browser console errors** (F12 → Console)
2. **Network tab errors** (F12 → Network → look for red requests)
3. **Supabase auth logs** (Dashboard → Logs → Auth Logs)
4. **Terminal output** when you click sign in
5. **Exact error message** you see

---

## Code Changes Made

The callback route (`app/auth/callback/route.ts`) has been updated to:
- ✅ Handle OAuth errors properly
- ✅ Show error messages on the login page
- ✅ Properly exchange code for session
- ✅ Handle edge cases and unexpected errors
- ✅ Redirect correctly after successful auth

The home page (`app/page.tsx`) has been updated to:
- ✅ Display authentication errors
- ✅ Show helpful error messages to users

---

**After fixing the configuration issues, the OAuth flow should work!** 🎉
