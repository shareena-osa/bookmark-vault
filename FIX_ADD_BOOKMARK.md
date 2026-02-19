# Fix "Failed to Add Bookmark" Error

## The Problem

When you click "Add Bookmark", you get: **Failed to add bookmark. Please try again.**

## Most Common Cause: Database Not Set Up

The **bookmarks table** and its policies must be created in Supabase before you can add bookmarks.

---

## Fix: Run the Database Setup Script

### Step 1: Open Supabase SQL Editor

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Select your project (**SMARI-BOOKMARK** or similar)
3. Click **SQL Editor** in the left sidebar
4. Click **New query**

### Step 2: Run the Setup Script

1. Open the file `supabase-setup.sql` in your project folder
2. Copy **all** of its contents
3. Paste into the Supabase SQL Editor
4. Click **Run** (or press Ctrl+Enter)

### Step 3: Confirm Success

You should see: **Success. No rows returned** (or similar).

### Step 4: Try Again

1. Go back to your app: `http://localhost:3000`
2. Try adding a bookmark again

---

## What the Script Does

- Creates the `bookmarks` table
- Enables Row Level Security (RLS)
- Adds policies so users can only see/edit their own bookmarks
- Enables Realtime for live updates
- Adds indexes for performance

---

## If You Still Get Errors

### Error: "relation 'bookmarks' does not exist" (code 42P01)

**Cause:** The table was not created.

**Fix:** Run `supabase-setup.sql` in the Supabase SQL Editor.

---

### Error: "permission denied" or "new row violates row-level security" (code 42501)

**Cause:** RLS policies are missing or incorrect.

**Fix:** Run the full `supabase-setup.sql` script again. It recreates the policies.

---

### Error: "duplicate key value"

**Cause:** Unlikely for bookmarks; usually means a unique constraint violation.

**Fix:** Check that the script ran without errors and that the table schema matches the app.

---

## Quick Checklist

- [ ] Opened Supabase project
- [ ] Went to SQL Editor
- [ ] Copied contents of `supabase-setup.sql`
- [ ] Pasted and ran the query
- [ ] Saw "Success" message
- [ ] Refreshed the app and tried adding a bookmark again

---

**After running the script, adding bookmarks should work.**
