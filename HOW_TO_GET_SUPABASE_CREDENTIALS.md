# How to Get Your Supabase Credentials

This guide will walk you through getting the two credentials you need for your `.env.local` file.

## What Are Supabase Credentials?

Supabase credentials are like passwords/keys that allow your app to connect to your Supabase project. You need two values:

1. **NEXT_PUBLIC_SUPABASE_URL** - Your project's web address
2. **NEXT_PUBLIC_SUPABASE_ANON_KEY** - A public key that allows your app to access Supabase (it's safe to use in frontend code)

---

## Step-by-Step Guide

### Step 1: Sign Up / Log In to Supabase

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign up with your email (it's free!) or log in if you already have an account

---

### Step 2: Create a New Project (If You Don't Have One)

1. Once logged in, you'll see your dashboard
2. Click the **"New Project"** button (usually green, top right or center)
3. Fill in the form:
   - **Name:** `smart-bookmark-app` (or any name you like)
   - **Database Password:** Create a strong password (save it somewhere safe!)
   - **Region:** Choose the region closest to you (e.g., "US East", "Europe West")
4. Click **"Create new project"**
5. Wait 2-3 minutes for Supabase to set up your project (you'll see a progress bar)

---

### Step 3: Get Your Credentials

Once your project is ready:

1. **Look at the left sidebar** - you'll see a menu with options like:
   - Home
   - Table Editor
   - SQL Editor
   - Authentication
   - **Settings** ← Click this one!

2. **Click on "Settings"** (it has a gear icon ⚙️)

3. **Click on "API"** in the settings submenu

4. **You'll see a page with your API credentials!** Look for these sections:

   #### Project URL
   - You'll see a section labeled **"Project URL"**
   - It looks like: `https://abcdefghijklmnop.supabase.co`
   - **Copy this entire URL** (click the copy button or select and copy)

   #### API Keys
   - Scroll down to see **"API Keys"** section
   - You'll see several keys listed:
     - `anon` `public` ← **This is the one you need!**
     - `service_role` `secret` ← Don't use this one (it's for server-side only)
   - Find the key labeled **"anon"** and **"public"**
   - Click the **eye icon** 👁️ or **copy button** to reveal and copy it
   - It's a long string starting with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

---

### Step 4: Add Credentials to Your Project

1. **Open your project folder** in your code editor (VS Code, Cursor, etc.)

2. **Find the `.env.local` file** in the root of your project (same folder as `package.json`)

3. **Open `.env.local`** - it should look like this:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Replace the placeholder values:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.abcdefghijklmnopqrstuvwxyz1234567890
   ```

   **Important:** 
   - Replace `https://abcdefghijklmnop.supabase.co` with YOUR actual Project URL
   - Replace the long `eyJ...` string with YOUR actual anon key
   - Don't add quotes around the values
   - Don't add spaces around the `=` sign

5. **Save the file** (Ctrl+S or Cmd+S)

---

### Step 5: Verify It Works

1. **Restart your dev server:**
   - Stop it if it's running (press `Ctrl+C` in the terminal)
   - Start it again: `npm run dev`

2. **Check the terminal** - you should NOT see errors about "Invalid API key" or "undefined"

3. **Open your browser** to `http://localhost:3000` (or whatever port it shows)

4. If you see the login page without errors, you're good! ✅

---

## Visual Guide (What You'll See)

### In Supabase Dashboard:

```
Settings → API

┌─────────────────────────────────────┐
│ Project URL                         │
│ https://xxxxx.supabase.co          │
│ [Copy]                              │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ API Keys                            │
│                                     │
│ anon  public                        │
│ eyJhbGciOiJIUzI1NiIsInR5cCI6...   │
│ [👁️ Reveal] [Copy]                 │
│                                     │
│ service_role  secret                │
│ (Don't use this one)                │
└─────────────────────────────────────┘
```

### In Your .env.local File:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Common Mistakes to Avoid

❌ **Don't include quotes:**
```env
# WRONG
NEXT_PUBLIC_SUPABASE_URL="https://xxxxx.supabase.co"

# CORRECT
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
```

❌ **Don't add spaces around =:**
```env
# WRONG
NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co

# CORRECT
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
```

❌ **Don't use the service_role key:**
```env
# WRONG - This is secret and should never be in frontend code!
NEXT_PUBLIC_SUPABASE_ANON_KEY=service_role_key_here

# CORRECT - Use the anon/public key
NEXT_PUBLIC_SUPABASE_ANON_KEY=anon_key_here
```

❌ **Don't forget to restart the server** after changing `.env.local`

---

## Security Notes

- ✅ The `anon` key is **safe** to use in frontend code (that's why it's called "public")
- ✅ It's already restricted by Row Level Security (RLS) policies we set up
- ✅ Never commit `.env.local` to git (it's already in `.gitignore`)
- ❌ Never share your `service_role` key (it bypasses all security)

---

## Still Having Trouble?

### Can't Find the Settings Menu?
- Look for a gear icon ⚙️ in the left sidebar
- Or click on your project name at the top, then "Settings"

### Can't See the API Keys?
- Make sure you're in the **Settings** → **API** section
- Scroll down - the keys are below the Project URL

### The Key Looks Wrong?
- Make sure you copied the **entire** key (it's very long, usually 200+ characters)
- It should start with `eyJ`
- Don't copy the `service_role` key by mistake

### Getting "Invalid API key" Error?
1. Double-check you copied the entire key (no truncation)
2. Make sure there are no extra spaces or quotes
3. Restart your dev server after saving `.env.local`
4. Verify the Project URL is correct (should end with `.supabase.co`)

---

## Quick Checklist

- [ ] Created Supabase account
- [ ] Created a new project
- [ ] Went to Settings → API
- [ ] Copied Project URL
- [ ] Copied anon/public key (not service_role)
- [ ] Pasted both into `.env.local` (no quotes, no spaces)
- [ ] Saved `.env.local`
- [ ] Restarted dev server (`npm run dev`)

---

**You're all set!** Once you have these credentials in your `.env.local` file, your app will be able to connect to Supabase. 🎉
