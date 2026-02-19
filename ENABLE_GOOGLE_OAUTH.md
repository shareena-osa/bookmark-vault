# How to Enable Google OAuth in Supabase

## The Error You're Seeing

```
{"code":400,"error_code":"validation_failed","msg": "Unsupported provider: provider is not enabled"}
```

This means Google OAuth is not enabled in your Supabase project.

---

## Step-by-Step Fix

### Step 1: Go to Supabase Authentication Settings

1. Open [https://app.supabase.com](https://app.supabase.com)
2. Select your project: **SMARI-BOOKMARK** (or whatever you named it)
3. In the left sidebar, click **"Authentication"**
4. Click **"Providers"** in the submenu

---

### Step 2: Enable Google Provider

1. Scroll down to find **"Google"** in the list of providers
2. Click on **"Google"** to expand its settings
3. Toggle the switch to **"Enable Google provider"** (turn it ON)

---

### Step 3: Add Google OAuth Credentials

You'll need to add your Google OAuth Client ID and Client Secret.

#### If You Already Have Google OAuth Credentials:

1. **Client ID (for OAuth):** Paste your Google Client ID
2. **Client Secret (for OAuth):** Paste your Google Client Secret
3. Click **"Save"**

#### If You DON'T Have Google OAuth Credentials Yet:

Follow these steps to create them:

##### A. Go to Google Cloud Console

1. Visit [https://console.cloud.google.com](https://console.cloud.google.com)
2. Sign in with your Google account

##### B. Create or Select a Project

1. Click the project dropdown at the top
2. Either:
   - Select an existing project, OR
   - Click **"New Project"**
   - Name it: **"Smart Bookmark App"** (or any name)
   - Click **"Create"**

##### C. Enable Google+ API

1. Go to **"APIs & Services"** → **"Library"**
2. Search for **"Google+ API"**
3. Click on it
4. Click **"Enable"**

##### D. Configure OAuth Consent Screen

1. Go to **"APIs & Services"** → **"OAuth consent screen"**
2. Select **"External"** (unless you have Google Workspace)
3. Click **"Create"**
4. Fill in:
   - **App name:** Smart Bookmark App
   - **User support email:** Your email
   - **Developer contact information:** Your email
5. Click **"Save and Continue"** through all steps
6. Click **"Back to Dashboard"**

##### E. Create OAuth Credentials

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"Create Credentials"** → **"OAuth client ID"**
3. If prompted, select **"Web application"**
4. Fill in:
   - **Name:** Smart Bookmark App
   - **Authorized redirect URIs:** Add these EXACT URLs:
     ```
     https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback
     http://localhost:3000/auth/callback
     ```
     ⚠️ **IMPORTANT:** Replace `llhjqfvtqvwbegwrrycg` with YOUR actual Supabase project ID if different!
5. Click **"Create"**
6. **Copy these values:**
   - **Client ID** (looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`)
   - **Client Secret** (looks like: `GOCSPX-abcdefghijklmnopqrstuvwxyz`)

##### F. Add Credentials to Supabase

1. Go back to Supabase → Authentication → Providers → Google
2. Paste:
   - **Client ID (for OAuth):** Your Google Client ID
   - **Client Secret (for OAuth):** Your Google Client Secret
3. Click **"Save"**

---

### Step 4: Configure Redirect URLs in Supabase

1. Still in Supabase, go to **Authentication** → **URL Configuration**
2. Under **"Redirect URLs"**, add:
   ```
   http://localhost:3000/auth/callback
   ```
3. If deploying, also add your production URL:
   ```
   https://yourdomain.com/auth/callback
   ```
4. Click **"Save"**

---

### Step 5: Verify Everything

1. Make sure Google provider is **enabled** (toggle is ON)
2. Make sure Client ID and Secret are **saved**
3. Make sure redirect URLs are **configured**

---

### Step 6: Test Again

1. Go back to your app: `http://localhost:3000`
2. Click **"Sign in with Google"**
3. You should be redirected to Google's login page
4. After approving, you should be redirected back to your app

---

## Common Issues

### Issue: "Redirect URI mismatch"

**Error:** "redirect_uri_mismatch"

**Fix:**
1. Check Google Cloud Console → Credentials → Your OAuth Client
2. Make sure these EXACT URLs are in "Authorized redirect URIs":
   ```
   https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback
   http://localhost:3000/auth/callback
   ```
3. No trailing slashes!
4. Must match EXACTLY (including http vs https)

### Issue: "Invalid client"

**Error:** "invalid_client"

**Fix:**
1. Double-check Client ID and Secret in Supabase
2. Make sure you copied the ENTIRE values (no spaces, no truncation)
3. Make sure you're using the correct OAuth client (not API key)

### Issue: Still getting "provider is not enabled"

**Fix:**
1. Refresh Supabase dashboard
2. Double-check the toggle is ON (green/enabled)
3. Make sure you clicked "Save" after enabling
4. Wait 30 seconds and try again (sometimes takes a moment to propagate)

---

## Quick Checklist

- [ ] Google provider enabled in Supabase (toggle ON)
- [ ] Google Client ID added to Supabase
- [ ] Google Client Secret added to Supabase
- [ ] OAuth consent screen configured in Google Cloud
- [ ] Redirect URIs added in Google Cloud Console:
  - [ ] `https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback`
  - [ ] `http://localhost:3000/auth/callback`
- [ ] Redirect URLs added in Supabase URL Configuration:
  - [ ] `http://localhost:3000/auth/callback`
- [ ] All changes saved in both Google Cloud and Supabase

---

## Need Help?

If you're still having issues:
1. Check browser console (F12) for any errors
2. Check Supabase logs: Dashboard → Logs → Auth Logs
3. Verify your Supabase project URL matches your `.env.local` file
4. Make sure you're using the correct Google OAuth credentials

---

**Once Google OAuth is enabled, your sign-in should work!** 🎉
