# Fix "Invalid API Key" Error

## The Problem

You're seeing: **Authentication Error: Invalid API key**

This usually means the Supabase API key in `.env.local` is wrong, expired, or in an unsupported format.

---

## Solution: Use the Anon Key (JWT Format)

Supabase has two types of client-side keys. Some features work better with the **anon key** (JWT format).

### Step 1: Get Your Anon Key from Supabase

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Select your project
3. Go to **Settings** → **API** (or **API Keys**)
4. Look for **Legacy API Keys** or **anon** key
5. Copy the **anon** key - it looks like:
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6...
   ```
   (Long string starting with `eyJ`)

### Step 2: Update .env.local

Replace or add the anon key in your `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://llhjqfvtqvwbegwrrycg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your_full_anon_key_here
```

**Important:**
- Use `NEXT_PUBLIC_SUPABASE_ANON_KEY` (anon key works with Auth, Realtime, etc.)
- Paste the **entire** key - no spaces, no truncation
- No quotes around the value

### Step 3: Restart Dev Server

```bash
# Stop server (Ctrl+C)
npm run dev
```

---

## If You Only Have Publishable Key

If your Supabase project only shows the publishable key (`sb_publishable_...`):

1. Check **Legacy API Keys** tab in Supabase → Settings → API Keys
2. If legacy keys are disabled, you may need to enable them
3. Or create a new project and use the anon key from there

---

## Checklist

- [ ] Copied the **full** anon key (starts with `eyJ`)
- [ ] Pasted into `.env.local` as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] No extra spaces or quotes
- [ ] Restarted dev server
- [ ] Cleared browser cache/cookies

---

## Verify Your Setup

Your `.env.local` should look like:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx...
```

Optional for OAuth:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

**After switching to the anon key, the Invalid API key error should be resolved.**
