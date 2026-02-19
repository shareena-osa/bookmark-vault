# Enable Google OAuth in Supabase - Step-by-Step Guide

## Overview

This guide will walk you through enabling Google authentication in your Supabase project. You'll need:
1. A Supabase account and project
2. Google OAuth credentials (Client ID and Secret) - see below if you don't have them yet

---

## Step 1: Log In to Supabase

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign in with your account
3. You'll see your dashboard with a list of projects

---

## Step 2: Select Your Project

1. **Find your project** in the list (e.g., "SMARI-BOOKMARK" or "smart-bookmark-app")
2. **Click on the project name** to open it
3. You'll be taken to the project dashboard

---

## Step 3: Navigate to Authentication Settings

1. **Look at the left sidebar** - you'll see a menu with various options:
   - Home
   - Table Editor
   - SQL Editor
   - **Authentication** ← Click this one!
   - Storage
   - Edge Functions
   - Settings
   - etc.

2. **Click on "Authentication"** (it has a key/lock icon 🔐)

3. **You'll see a submenu** appear with options like:
   - Users
   - Policies
   - **Providers** ← Click this one!
   - URL Configuration
   - Email Templates
   - etc.

4. **Click on "Providers"**

---

## Step 4: Find Google Provider

1. **You'll see a list of authentication providers**, such as:
   - Email
   - Phone
   - **Google** ← This is what you need!
   - GitHub
   - Apple
   - Azure
   - etc.

2. **Scroll down** if needed to find "Google"

3. **Click on "Google"** - this will expand the Google provider settings panel

---

## Step 5: Enable Google Provider

1. **At the top of the Google settings panel**, you'll see:
   - A toggle switch labeled **"Enable Google provider"**
   - It will likely be **OFF** (gray/unchecked) by default

2. **Click the toggle switch** to turn it **ON** (it should turn green/blue when enabled)

3. **The panel will expand** to show more options once enabled

---

## Step 6: Add Google Client ID

1. **Find the field labeled "Client ID (for OAuth)"** or **"Client ID"**
   - It's usually the first input field below the toggle

2. **Paste your Google Client ID** into this field
   - Your Google Client ID looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`
   - Or it might start with: `sb_publishable_...` (newer format)

3. **Where to get Google Client ID?**
   - See "How to Get Google OAuth Credentials" section below if you don't have it yet

---

## Step 7: Add Google Client Secret

1. **Find the field labeled "Client Secret (for OAuth)"** or **"Client Secret"**
   - It's usually right below the Client ID field

2. **Click the eye icon** 👁️ or **"Reveal"** button to show the secret field (it's hidden by default for security)

3. **Paste your Google Client Secret** into this field
   - Your Google Client Secret looks like: `GOCSPX-abcdefghijklmnopqrstuvwxyz`
   - It's a long string of characters

4. **Where to get Google Client Secret?**
   - See "How to Get Google OAuth Credentials" section below if you don't have it yet

---

## Step 8: Save Your Changes

1. **Scroll down** to the bottom of the Google provider settings panel

2. **Look for a "Save" button** (usually blue/green, at the bottom right)

3. **Click "Save"**

4. **Wait for confirmation** - you should see:
   - A success message like "Settings saved" or "Provider enabled"
   - The page might refresh
   - The toggle should remain ON

---

## Step 9: Verify It's Enabled

1. **Check the toggle switch** - it should be **ON** (green/blue)

2. **Check the fields** - Client ID and Secret should be filled in

3. **Look for any error messages** - if you see red error messages, double-check your credentials

---

## Visual Guide (What You'll See)

```
Supabase Dashboard
│
├── Left Sidebar
│   ├── Home
│   ├── Table Editor
│   ├── SQL Editor
│   ├── Authentication ← CLICK HERE
│   │   ├── Users
│   │   ├── Policies
│   │   ├── Providers ← CLICK HERE
│   │   ├── URL Configuration
│   │   └── ...
│   └── ...
│
└── Main Content Area
    └── Providers List
        ├── Email
        ├── Phone
        ├── Google ← CLICK TO EXPAND
        │   ├── [Toggle] Enable Google provider ← TURN ON
        │   ├── Client ID (for OAuth): [________] ← PASTE ID
        │   ├── Client Secret (for OAuth): [👁️________] ← PASTE SECRET
        │   └── [Save] ← CLICK TO SAVE
        ├── GitHub
        └── ...
```

---

## How to Get Google OAuth Credentials

If you don't have Google Client ID and Secret yet, follow these steps:

### A. Go to Google Cloud Console

1. Visit [https://console.cloud.google.com](https://console.cloud.google.com)
2. Sign in with your Google account

### B. Create or Select a Project

1. **Click the project dropdown** at the top of the page
2. Either:
   - **Select an existing project**, OR
   - **Click "New Project"**
   - Name it: "Smart Bookmark App" (or any name)
   - Click "Create"
   - Wait for it to be created

### C. Enable Google+ API

1. **Go to "APIs & Services"** → **"Library"** (in the left menu)
2. **Search for "Google+ API"** in the search bar
3. **Click on "Google+ API"** from the results
4. **Click the "Enable" button**
5. Wait for it to enable (usually instant)

### D. Configure OAuth Consent Screen

1. **Go to "APIs & Services"** → **"OAuth consent screen"** (in the left menu)
2. **Select "External"** (unless you have Google Workspace)
3. **Click "Create"**
4. **Fill in the form:**
   - **App name:** Smart Bookmark App
   - **User support email:** Your email address
   - **Developer contact information:** Your email address
5. **Click "Save and Continue"**
6. **On the Scopes page:** Click "Save and Continue" (no changes needed)
7. **On the Test users page:** Click "Save and Continue" (no changes needed)
8. **On the Summary page:** Click "Back to Dashboard"**

### E. Create OAuth Credentials

1. **Go to "APIs & Services"** → **"Credentials"** (in the left menu)
2. **Click "Create Credentials"** (blue button at the top)
3. **Select "OAuth client ID"** from the dropdown
4. **If prompted about consent screen:** Click "Configure consent screen" and complete it (see step D above)

5. **Select application type:** Choose **"Web application"**

6. **Fill in the form:**
   - **Name:** Smart Bookmark App (or any name)
   - **Authorized redirect URIs:** Click "Add URI" and add these EXACT URLs:
     ```
     https://llhjqfvtqvwbegwrrycg.supabase.co/auth/v1/callback
     http://localhost:3000/auth/callback
     ```
     ⚠️ **IMPORTANT:** 
     - Replace `llhjqfvtqvwbegwrrycg` with YOUR actual Supabase project ID (from your `.env.local` file)
     - No trailing slashes!
     - Must match EXACTLY

7. **Click "Create"**

8. **A popup will appear** with your credentials:
   - **Your Client ID:** Copy this (looks like: `123456789-abc...apps.googleusercontent.com`)
   - **Your Client Secret:** Copy this (looks like: `GOCSPX-abc...`)
   - **Click "OK"**

### F. Copy Your Credentials

1. **Client ID:** Copy the entire string (it's long)
2. **Client Secret:** Copy the entire string (it's also long)
3. **Keep these safe** - you'll paste them into Supabase

---

## Common Issues & Solutions

### Issue 1: "Toggle won't stay ON"

**Problem:** You click the toggle, but it turns back off

**Solution:**
- Make sure you've filled in BOTH Client ID and Secret
- Make sure you clicked "Save" after enabling
- Refresh the page and try again

---

### Issue 2: "Invalid Client ID" or "Invalid Client Secret"

**Problem:** Error message after saving

**Solution:**
- Double-check you copied the ENTIRE Client ID and Secret (no truncation)
- Make sure there are no extra spaces before/after
- Verify you're using the correct credentials from Google Cloud Console
- Make sure you created "Web application" type credentials (not iOS/Android)

---

### Issue 3: "Can't find Google in the providers list"

**Problem:** Google provider doesn't appear

**Solution:**
- Make sure you're in the correct project
- Refresh the page
- Check if you have the right permissions (should be project owner/admin)
- Try logging out and back in

---

### Issue 4: "Save button doesn't work"

**Problem:** Clicking Save does nothing

**Solution:**
- Check browser console for errors (F12)
- Make sure you have internet connection
- Try refreshing the page
- Make sure both Client ID and Secret fields are filled

---

## Quick Checklist

Before enabling:
- [ ] Logged into Supabase
- [ ] Selected correct project
- [ ] Have Google Client ID ready
- [ ] Have Google Client Secret ready

During setup:
- [ ] Navigated to Authentication → Providers
- [ ] Found and clicked on Google
- [ ] Toggled "Enable Google provider" to ON
- [ ] Pasted Client ID
- [ ] Pasted Client Secret
- [ ] Clicked "Save"
- [ ] Verified toggle stays ON

After setup:
- [ ] Toggle is ON (green/blue)
- [ ] Client ID is saved
- [ ] Client Secret is saved
- [ ] No error messages
- [ ] Ready to test sign-in

---

## Testing After Setup

1. **Go to your app:** `http://localhost:3000`
2. **Click "Sign in with Google"**
3. **You should be redirected to Google** (not see an error)
4. **After approving, you should be redirected back** to your app
5. **You should be logged in** (see bookmark manager, not login page)

---

## Security Notes

- ✅ **Client ID is public** - it's safe to use in frontend code
- ❌ **Client Secret is private** - never share it or commit it to git
- ✅ **Supabase stores it securely** - it's encrypted in their database
- ✅ **Only you can see it** - it's hidden by default in the UI

---

## Need Help?

If you're stuck:
1. **Check browser console** (F12) for errors
2. **Check Supabase logs:** Dashboard → Logs → Auth Logs
3. **Verify your Google credentials** are correct
4. **Make sure redirect URIs match exactly** in Google Cloud Console

---

**Once Google OAuth is enabled and saved, your sign-in should work!** 🎉
