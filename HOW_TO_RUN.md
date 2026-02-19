# How to Run the Smart Bookmark App

## Prerequisites Checklist

Before running, make sure you have:

- [ ] **Node.js installed** (version 18 or higher)
  - Check: Open terminal and run `node --version`
  - Download: [https://nodejs.org](https://nodejs.org) if not installed

- [ ] **Supabase project created**
  - Go to [https://app.supabase.com](https://app.supabase.com)
  - Create a new project if you haven't already

- [ ] **Database set up**
  - Run the SQL from `supabase-setup.sql` in Supabase SQL Editor

- [ ] **Google OAuth configured**
  - Follow `ENABLE_GOOGLE_OAUTH.md` to set up Google sign-in

- [ ] **Environment variables configured**
  - `.env.local` file exists with your Supabase credentials

---

## Step-by-Step: Running the App

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + X` → Select "Windows PowerShell" or "Terminal"
- OR Right-click in project folder → "Open in Terminal"

**Mac/Linux:**
- Press `Cmd + Space` (Mac) or `Ctrl + Alt + T` (Linux)
- Type "Terminal" and press Enter

---

### Step 2: Navigate to Project Folder

```bash
cd c:\Users\share\BOOKMARK
```

**Or if you're already in the folder, skip this step.**

---

### Step 3: Install Dependencies (First Time Only)

If you haven't installed dependencies yet:

```bash
npm install
```

**What this does:** Downloads all required packages (Next.js, Supabase, TailwindCSS, etc.)

**Time:** Usually takes 1-3 minutes

**You only need to do this once** (or when `package.json` changes)

---

### Step 4: Verify Environment Variables

Make sure `.env.local` exists and has your credentials:

```bash
# Windows PowerShell
Get-Content .env.local

# Mac/Linux
cat .env.local
```

Should show:
```
NEXT_PUBLIC_SUPABASE_URL=https://llhjqfvtqvwbegwrrycg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_QZTmW6uttzIP6AJM5XmaAQ_3hcIEXsZ
```

---

### Step 5: Start the Development Server

```bash
npm run dev
```

**What happens:**
- Next.js starts compiling your app
- You'll see output like:
  ```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  
  ✓ Starting...
  ✓ Ready in 3.5s
  ```

**Important:** Wait for the "Ready" message before opening your browser!

---

### Step 6: Open in Browser

Once you see "Ready", open your browser and go to:

```
http://localhost:3000
```

**Or:** Click the link shown in the terminal (usually `http://localhost:3000`)

---

### Step 7: Test the App

1. **You should see:** Login page with "Sign in with Google" button
2. **Click "Sign in with Google"**
3. **Approve on Google:** You'll be redirected to Google, approve access
4. **Redirected back:** You should see the bookmark manager
5. **Add a bookmark:** Fill in title and URL, click "Add Bookmark"
6. **Test real-time:** Open another tab, add a bookmark, see it appear in the first tab!

---

## Using the Restart Script (Windows PowerShell)

If you're on Windows, you can use the automated restart script:

```powershell
.\restart-dev.ps1
```

This will:
- Stop any running servers
- Clean build cache
- Verify environment variables
- Start the dev server fresh

---

## Common Commands

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Check for Errors
```bash
npm run lint
```

### Stop the Server
Press `Ctrl + C` in the terminal

---

## Troubleshooting

### Port Already in Use

**Error:** "Port 3000 is already in use"

**Fix:**
```bash
# Windows - Find and kill process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use a different port
$env:PORT=3001; npm run dev
```

### Module Not Found Errors

**Error:** "Cannot find module..."

**Fix:**
```bash
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

### Styles Not Loading (404 Errors)

**Fix:**
```bash
# Clear build cache
Remove-Item -Recurse -Force .next
npm run dev
```

### Environment Variables Not Working

**Fix:**
1. Make sure `.env.local` exists (not `.env.local.example`)
2. Restart the dev server after changing `.env.local`
3. Check for typos in variable names (must start with `NEXT_PUBLIC_`)

---

## Development Workflow

### Normal Development:

1. **Start server:** `npm run dev`
2. **Make changes** to your code
3. **See updates instantly** in browser (hot reload)
4. **Stop server:** `Ctrl + C` when done

### After Making Changes:

- **Code changes:** Automatically reload (no restart needed)
- **Config changes** (like `.env.local`): Restart server
- **New dependencies:** Run `npm install`, then restart

---

## What Each Command Does

### `npm install`
- Installs all packages listed in `package.json`
- Creates `node_modules` folder
- Creates `package-lock.json`

### `npm run dev`
- Starts Next.js development server
- Watches for file changes
- Enables hot reload (auto-refresh on changes)
- Runs on `http://localhost:3000` by default

### `npm run build`
- Creates optimized production build
- Compiles all pages
- Generates static files
- Creates `.next` folder with production files

### `npm start`
- Starts production server
- Must run `npm run build` first
- Serves optimized version

---

## Quick Start (TL;DR)

```bash
# 1. Navigate to project
cd c:\Users\share\BOOKMARK

# 2. Install dependencies (first time only)
npm install

# 3. Start dev server
npm run dev

# 4. Open browser to http://localhost:3000

# 5. Stop server when done: Ctrl + C
```

---

## Expected Output

When you run `npm run dev`, you should see:

```
> smart-bookmark-app@0.1.0 dev
> next dev

  ▲ Next.js 14.2.35
  - Local:        http://localhost:3000

  ✓ Starting...
  ✓ Ready in 3.5s
```

**If you see errors instead:**
- Share the error message
- Check the troubleshooting section above
- Verify all prerequisites are met

---

## Next Steps After Running

1. ✅ App is running
2. ✅ Database is set up (run `supabase-setup.sql`)
3. ✅ Google OAuth is enabled (follow `ENABLE_GOOGLE_OAUTH.md`)
4. ✅ Test sign-in functionality
5. ✅ Add some bookmarks
6. ✅ Test real-time updates (open multiple tabs)

---

**That's it! Your app should now be running.** 🚀

If you encounter any issues, check the error messages and refer to `TROUBLESHOOTING.md` or `README.md` for detailed help.
