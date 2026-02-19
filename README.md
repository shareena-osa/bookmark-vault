# Smart Bookmark App

A modern bookmark manager built with Next.js, Supabase, and TailwindCSS. Features Google OAuth authentication, real-time updates across multiple tabs, and a beautiful, responsive UI.

## 🎯 Features

- ✅ Google OAuth authentication (no email/password required)
- ✅ Add bookmarks with title and URL
- ✅ Private bookmarks (each user only sees their own)
- ✅ Real-time updates (changes appear instantly across all open tabs)
- ✅ Delete bookmarks
- ✅ Beautiful, responsive UI with TailwindCSS
- ✅ Dark mode support

## 🛠️ Tech Stack

- **Next.js 14** (App Router) - React framework for production
- **Supabase** - Backend as a Service (Authentication, Database, Realtime)
- **TailwindCSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

## 📋 Prerequisites

Before you begin, make sure you have:

1. **Node.js** installed (version 18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **A Supabase account** (free tier works perfectly)
   - Sign up at [supabase.com](https://supabase.com)

4. **A Google Cloud account** (for OAuth)
   - Sign up at [cloud.google.com](https://cloud.google.com)

## 🚀 Step-by-Step Setup Guide

### Step 1: Clone or Download the Project

If you're reading this, you likely already have the project files. Navigate to the project directory:

```bash
cd BOOKMARK
```

### Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

**What this does:** Downloads all the packages listed in `package.json` (Next.js, Supabase client, TailwindCSS, etc.) into the `node_modules` folder.

**Time:** Usually takes 1-3 minutes depending on your internet speed.

### Step 3: Set Up Supabase Project

#### 3.1 Create a Supabase Project

1. Go to [app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in:
   - **Name:** smart-bookmark-app (or any name you like)
   - **Database Password:** Choose a strong password (save it!)
   - **Region:** Choose closest to you
4. Click "Create new project"
5. Wait 2-3 minutes for the project to be ready

#### 3.2 Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy these two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (a long string starting with `eyJ...`)

#### 3.3 Create the Database Table

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Paste this SQL code:

```sql
-- Create bookmarks table
CREATE TABLE bookmarks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only see their own bookmarks
CREATE POLICY "Users can view own bookmarks"
  ON bookmarks FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy: Users can insert their own bookmarks
CREATE POLICY "Users can insert own bookmarks"
  ON bookmarks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can delete their own bookmarks
CREATE POLICY "Users can delete own bookmarks"
  ON bookmarks FOR DELETE
  USING (auth.uid() = user_id);

-- Enable Realtime for bookmarks table
ALTER PUBLICATION supabase_realtime ADD TABLE bookmarks;
```

4. Click "Run" (or press Ctrl+Enter)
5. You should see "Success. No rows returned"

**What this does:**
- Creates a `bookmarks` table with columns: id, user_id, title, url, created_at
- Enables Row Level Security (RLS) so users can only access their own data
- Creates policies that enforce privacy
- Enables Realtime so changes sync instantly across tabs

#### 3.4 Set Up Google OAuth in Supabase

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** in the list and click it
3. Toggle "Enable Google provider"
4. You'll need Google OAuth credentials (see Step 4 below)
5. Once you have them, paste:
   - **Client ID (for OAuth)**
   - **Client Secret (for OAuth)**
6. Click "Save"

#### 3.5 Configure Redirect URLs

1. Still in **Authentication** → **URL Configuration**
2. Add your redirect URL:
   - For local development: `http://localhost:3000/auth/callback`
   - For production: `https://yourdomain.com/auth/callback`
3. Click "Save"

### Step 4: Set Up Google OAuth

#### 4.1 Create a Google Cloud Project

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Click the project dropdown at the top
3. Click "New Project"
4. Name it: "Smart Bookmark App"
5. Click "Create"

#### 4.2 Enable Google+ API

1. In Google Cloud Console, go to **APIs & Services** → **Library**
2. Search for "Google+ API"
3. Click on it and click "Enable"

#### 4.3 Create OAuth Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click "Create Credentials" → "OAuth client ID"
3. If prompted, configure OAuth consent screen:
   - User Type: **External** (unless you have a Google Workspace)
   - App name: Smart Bookmark App
   - User support email: Your email
   - Developer contact: Your email
   - Click "Save and Continue" through the steps
4. Back to creating credentials:
   - Application type: **Web application**
   - Name: Smart Bookmark App
   - Authorized redirect URIs: Add these:
     - `https://[YOUR_SUPABASE_PROJECT_ID].supabase.co/auth/v1/callback`
     - `http://localhost:3000/auth/callback` (for local dev)
   - Click "Create"
5. Copy the **Client ID** and **Client Secret**
6. Paste these into Supabase (from Step 3.4)

### Step 5: Configure Environment Variables

1. In your project folder, create a file named `.env.local`
2. Copy the contents from `.env.local.example`
3. Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important:** Replace `xxxxx` with your actual Supabase project URL and paste your actual anon key.

**Security Note:** Never commit `.env.local` to git (it's already in `.gitignore`)

### Step 6: Run the Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

### Step 7: Test the Application

1. **Sign In:** Click "Sign in with Google" and complete the OAuth flow
2. **Add Bookmark:** Fill in title and URL, click "Add Bookmark"
3. **Test Real-time:** Open another tab, add a bookmark, watch it appear in the first tab!
4. **Delete:** Click "Delete" on any bookmark

## 📁 Project Structure Explained

```
BOOKMARK/
├── app/                          # Next.js App Router directory
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts         # Handles OAuth callback from Google
│   ├── globals.css               # Global styles with TailwindCSS
│   ├── layout.tsx                # Root layout (wraps all pages)
│   └── page.tsx                  # Home page (main app)
├── components/                   # React components
│   ├── AuthButton.tsx            # Sign in/out button component
│   └── BookmarkManager.tsx       # Main bookmark management component
├── utils/
│   └── supabase/
│       ├── client.ts             # Supabase client for browser
│       └── server.ts             # Supabase client for server
├── types/
│   └── database.types.ts         # TypeScript types for database
├── middleware.ts                 # Next.js middleware (handles auth)
├── package.json                  # Dependencies and scripts
├── tailwind.config.ts            # TailwindCSS configuration
└── tsconfig.json                 # TypeScript configuration
```

## 🔍 How It Works (For Beginners)

### 1. Authentication Flow

```
User clicks "Sign in with Google"
    ↓
App redirects to Google OAuth
    ↓
User approves on Google
    ↓
Google redirects back to /auth/callback
    ↓
Supabase exchanges code for session
    ↓
User is logged in!
```

**Key Files:**
- `components/AuthButton.tsx` - Handles sign in/out
- `app/auth/callback/route.ts` - Processes OAuth callback
- `middleware.ts` - Protects routes and refreshes sessions

### 2. Database Structure

The `bookmarks` table has:
- `id` - Unique identifier (UUID)
- `user_id` - Links bookmark to user (from auth.users)
- `title` - Bookmark title
- `url` - Bookmark URL
- `created_at` - Timestamp

**Row Level Security (RLS):** Ensures users can only see/edit/delete their own bookmarks, even if they try to hack the API directly.

### 3. Real-time Updates

Supabase Realtime uses PostgreSQL's logical replication to push changes instantly:

```
User adds bookmark in Tab 1
    ↓
Supabase inserts into database
    ↓
PostgreSQL triggers change event
    ↓
Supabase Realtime broadcasts to all connected clients
    ↓
Tab 2 receives update via WebSocket
    ↓
React state updates automatically
    ↓
UI re-renders with new bookmark!
```

**Key Code:** In `BookmarkManager.tsx`, we subscribe to changes:
```typescript
supabase
  .channel("bookmarks-changes")
  .on("postgres_changes", { ... }, (payload) => {
    // Update state when changes occur
  })
```

### 4. Component Architecture

- **`page.tsx`** - Server component that checks auth and renders appropriate UI
- **`AuthButton.tsx`** - Client component for authentication
- **`BookmarkManager.tsx`** - Client component that manages bookmarks and real-time updates

**Why Client vs Server Components?**
- Server components: Fast, run on server, can't use hooks or browser APIs
- Client components: Can use hooks, event handlers, browser APIs, real-time subscriptions

## 🐛 Problems Encountered & Solutions

### Problem 1: "Cannot find module '@supabase/ssr'"

**Error:**
```
Module not found: Can't resolve '@supabase/ssr'
```

**Solution:**
This package needs to be installed separately. Run:
```bash
npm install @supabase/ssr
```

**Why:** The `@supabase/ssr` package is specifically for Next.js Server-Side Rendering support. It handles cookies properly for server and client components.

---

### Problem 2: Real-time Updates Not Working

**Symptom:** Bookmarks added in one tab don't appear in another tab.

**Possible Causes & Solutions:**

**A. Realtime not enabled on table**
- **Fix:** Run the SQL command to enable Realtime:
  ```sql
  ALTER PUBLICATION supabase_realtime ADD TABLE bookmarks;
  ```

**B. RLS policies blocking Realtime**
- **Fix:** Ensure RLS policies allow SELECT (they should, since users can view their own bookmarks)

**C. Channel subscription not set up correctly**
- **Fix:** Check that the filter in `BookmarkManager.tsx` matches the user_id:
  ```typescript
  filter: `user_id=eq.${user.id}`
  ```

**D. Multiple subscriptions creating duplicates**
- **Fix:** Always clean up subscriptions in useEffect cleanup:
  ```typescript
  return () => {
    supabase.removeChannel(channel);
  };
  ```

---

### Problem 3: "Invalid API key" Error

**Error:**
```
Invalid API key: undefined
```

**Solution:**
1. Check that `.env.local` exists (not just `.env.local.example`)
2. Verify environment variable names start with `NEXT_PUBLIC_`
3. Restart the dev server after changing `.env.local`
4. Check for typos in the variable names

**Why:** Next.js only exposes environment variables starting with `NEXT_PUBLIC_` to the browser. Server-side code can access all variables.

---

### Problem 4: OAuth Redirect Loop

**Symptom:** After clicking "Sign in with Google", page keeps redirecting.

**Causes & Solutions:**

**A. Redirect URL not configured in Supabase**
- **Fix:** Add `http://localhost:3000/auth/callback` to Supabase Auth → URL Configuration

**B. Redirect URL mismatch in Google Cloud Console**
- **Fix:** Ensure the redirect URI in Google Cloud Console matches exactly:
  - `https://[PROJECT_ID].supabase.co/auth/v1/callback`
  - No trailing slashes!

**C. Callback route not handling the code**
- **Fix:** Check `app/auth/callback/route.ts` exists and properly exchanges the code

---

### Problem 5: "Users can only see their own bookmarks" Not Working

**Symptom:** User A can see User B's bookmarks (security issue!)

**Solution:**
1. Verify RLS is enabled:
   ```sql
   ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
   ```

2. Check policies exist:
   ```sql
   SELECT * FROM pg_policies WHERE tablename = 'bookmarks';
   ```

3. Ensure queries include user_id filter:
   ```typescript
   .eq("user_id", user.id)
   ```

4. Test: Try accessing another user's data directly via Supabase dashboard - it should be blocked.

---

### Problem 6: TypeScript Errors with Database Types

**Error:**
```
Property 'bookmarks' does not exist on type...
```

**Solution:**
1. Generate types from Supabase:
   ```bash
   npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.types.ts
   ```
   (Requires Supabase CLI)

2. Or manually update `types/database.types.ts` if the schema changes

**Why:** TypeScript needs to know the exact structure of your database tables for type safety.

---

### Problem 7: Build Errors in Production

**Error:**
```
Module not found: Can't resolve 'fs'
```

**Solution:**
This happens when server-only code is imported in client components. Check:
1. `utils/supabase/client.ts` should only use browser APIs
2. `utils/supabase/server.ts` can use Node.js APIs (like `cookies()`)
3. Components using `createClient()` from `client.ts` must have `"use client"` directive

---

### Problem 8: Styling Not Working (TailwindCSS)

**Symptom:** Styles don't apply, page looks unstyled.

**Solutions:**

**A. Check TailwindCSS is configured**
- Verify `tailwind.config.ts` includes the correct content paths
- Ensure `postcss.config.mjs` exists

**B. Check CSS import**
- Verify `app/globals.css` imports Tailwind directives
- Ensure `app/layout.tsx` imports `globals.css`

**C. Restart dev server**
- Sometimes Tailwind needs a restart to pick up config changes

---

### Problem 9: CORS Errors

**Error:**
```
Access to fetch at 'https://xxx.supabase.co' from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solution:**
This usually means:
1. Supabase project URL is incorrect
2. Supabase project is paused (free tier pauses after inactivity)
3. Network/firewall blocking requests

**Fix:** Check Supabase dashboard → Settings → API for correct URL, and ensure project is active.

---

### Problem 10: Session Expires Too Quickly

**Symptom:** User gets logged out frequently.

**Solution:**
1. Check Supabase Auth → Settings → JWT expiry (default is 1 hour)
2. Middleware should refresh tokens automatically, but verify `middleware.ts` is set up correctly
3. Ensure cookies are being set properly (check browser DevTools → Application → Cookies)

---

## 🎓 Key Learning Points

### 1. Server vs Client Components

- **Server Components** (`page.tsx`): Run on server, can access database directly, faster initial load
- **Client Components** (`"use client"`): Run in browser, can use hooks, event handlers, real-time subscriptions

### 2. Row Level Security (RLS)

Supabase RLS ensures data privacy at the database level. Even if someone tries to bypass your app and query the API directly, they can't access other users' data.

### 3. Real-time with Supabase

Supabase Realtime uses PostgreSQL's logical replication + WebSockets to push database changes to connected clients instantly. No polling needed!

### 4. OAuth Flow

OAuth is a secure way to authenticate without handling passwords. The flow:
1. Redirect to provider (Google)
2. User approves
3. Provider redirects back with code
4. Exchange code for session token
5. Use token for authenticated requests

### 5. Environment Variables

- `NEXT_PUBLIC_*` variables are exposed to the browser
- Other variables are server-only (more secure)
- Never commit `.env.local` to git

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Update Supabase redirect URLs to include your Vercel domain
5. Deploy!

### Deploy to Other Platforms

The app works on any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify
- etc.

Just make sure to:
1. Set environment variables
2. Update redirect URLs in Supabase and Google Cloud Console

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

Feel free to fork this project and add features like:
- Bookmark categories/tags
- Search functionality
- Bookmark editing
- Import/export bookmarks
- Dark mode toggle
- Bookmark favicons

## 📝 License

This project is open source and available for learning purposes.

---

**Happy Coding! 🎉**

If you encounter any issues not covered here, check:
1. Browser console for errors
2. Terminal/command prompt for build errors
3. Supabase dashboard logs
4. Network tab in browser DevTools
