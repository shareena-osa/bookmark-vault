# Fix 404 Errors - Step by Step Guide

## The Problem
You're seeing 404 errors for CSS and JS files:
- `/next/static/css/app/layout.css` - 404
- `/next/static/chunks/...` - 404

This means Next.js isn't building the static files properly.

## Solution Steps

### Step 1: Stop All Node Processes
```powershell
# Kill all Node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

### Step 2: Clean Everything
```powershell
cd c:\Users\share\BOOKMARK

# Remove build cache
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# Remove node_modules cache
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue

# Remove package lock (optional, but helps)
# Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
```

### Step 3: Verify Environment Variables
```powershell
# Check .env.local exists and has values
Get-Content .env.local
```

Should show:
```
NEXT_PUBLIC_SUPABASE_URL=https://llhjqfvtqvwbegwrrycg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_QZTmW6uttzIP6AJM5XmaAQ_3hcIEXsZ
```

### Step 4: Reinstall Dependencies (if needed)
```powershell
npm install
```

### Step 5: Start Dev Server Fresh
```powershell
npm run dev
```

**Important:** Wait for it to say "Ready" before opening browser!

### Step 6: Check Terminal Output
Look for:
- ✅ "Ready in X.Xs" - Good!
- ✅ "Local: http://localhost:3000" - Good!
- ❌ Any red errors - Bad, share them!

### Step 7: Open Browser
1. Go to `http://localhost:3000`
2. Open DevTools (F12)
3. Check Console tab
4. Check Network tab

## If Still Getting 404s

### Option A: Try Different Port
```powershell
# Stop server, then:
$env:PORT=3001; npm run dev
```

### Option B: Check File Permissions
Make sure you have write permissions in the project folder.

### Option C: Full Clean Reinstall
```powershell
# Backup .env.local first!
Copy-Item .env.local .env.local.backup

# Remove everything
Remove-Item -Recurse -Force node_modules, .next, package-lock.json

# Reinstall
npm install

# Restore .env.local
Copy-Item .env.local.backup .env.local

# Start fresh
npm run dev
```

## Expected Behavior After Fix

1. **Terminal shows:** "Ready in X.Xs"
2. **Browser loads:** Page with styles (blue gradient background)
3. **Button shows:** "Sign in with Google" (not "Loading...")
4. **Console:** No 404 errors
5. **Network tab:** CSS and JS files load successfully (200 status)

## Still Not Working?

Share:
1. Full terminal output when running `npm run dev`
2. Browser console errors (F12 → Console)
3. Network tab errors (F12 → Network → look for red 404s)
