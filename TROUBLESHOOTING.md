# Troubleshooting Common Terminal Errors

## Common Errors and Solutions

### 1. "Cannot find module" or "Module not found"

**Error:**
```
Error: Cannot find module '@supabase/ssr'
Module not found: Can't resolve '@/utils/supabase/client'
```

**Solution:**
```bash
npm install
```

If that doesn't work:
```bash
rm -rf node_modules package-lock.json
npm install
```

**On Windows PowerShell:**
```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

---

### 2. "Invalid API key" or "NEXT_PUBLIC_SUPABASE_URL is undefined"

**Error:**
```
Invalid API key: undefined
Error: NEXT_PUBLIC_SUPABASE_URL is not defined
```

**Solution:**
1. Make sure `.env.local` file exists in the project root (not `.env.local.example`)
2. Check the file contains:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
3. **Restart the dev server** after creating/editing `.env.local`:
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

---

### 3. TypeScript Errors

**Error:**
```
Property 'bookmarks' does not exist on type 'Database'
Type 'X' is not assignable to type 'Y'
```

**Solution:**
1. Check `types/database.types.ts` exists and has the correct structure
2. If you modified the database schema, regenerate types or update manually
3. Restart TypeScript server in your IDE (VS Code: Ctrl+Shift+P → "TypeScript: Restart TS Server")

---

### 4. Port Already in Use

**Error:**
```
Port 3000 is already in use
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
**Option A:** Kill the process using port 3000
```bash
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use a different port
PORT=3001 npm run dev
```

**Option B:** Use a different port (Next.js will auto-try 3001, 3002, etc.)

---

### 5. "SyntaxError" or Build Errors

**Error:**
```
SyntaxError: Unexpected token
Failed to compile
```

**Solution:**
1. Check for syntax errors in your code
2. Make sure all files are saved
3. Clear Next.js cache:
   ```bash
   rm -rf .next
   npm run dev
   ```

**On Windows:**
```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

---

### 6. "EACCES" Permission Error

**Error:**
```
Error: EACCES: permission denied
```

**Solution:**
**Windows:** Run PowerShell/Command Prompt as Administrator
**Mac/Linux:** Use `sudo` (not recommended) or fix permissions:
```bash
sudo chown -R $(whoami) node_modules
```

---

### 7. Dependency Version Conflicts

**Error:**
```
npm ERR! peer dep missing
npm ERR! conflicting peer dependency
```

**Solution:**
```bash
npm install --legacy-peer-deps
```

Or update package.json to compatible versions.

---

### 8. "Cannot use import statement outside a module"

**Error:**
```
SyntaxError: Cannot use import statement outside a module
```

**Solution:**
- Make sure you're using Next.js (which handles ES modules)
- Check `package.json` has `"type": "module"` OR use `.mjs` extension
- Verify `tsconfig.json` has correct module settings

---

### 9. Supabase Connection Errors

**Error:**
```
Failed to fetch
Network error
CORS policy error
```

**Solution:**
1. Check `.env.local` has correct Supabase URL
2. Verify Supabase project is active (not paused)
3. Check internet connection
4. Verify Supabase project URL in dashboard matches `.env.local`

---

### 10. "use client" Directive Errors

**Error:**
```
Error: useSearchParams() should be wrapped in a suspense boundary
```

**Solution:**
- Make sure components using hooks/browser APIs have `"use client"` at the top
- Server components (without `"use client"`) cannot use hooks or browser APIs

---

### 11. Middleware Errors

**Error:**
```
Middleware error
TypeError: Cannot read property 'getAll' of undefined
```

**Solution:**
1. Check `middleware.ts` exists in project root
2. Verify it's using `@supabase/ssr` correctly
3. Make sure cookies() is awaited (Next.js 15+)

---

### 12. Build Fails but Dev Works

**Error:**
```
Error occurred while generating the page
Build failed
```

**Solution:**
1. Check for server-only code in client components
2. Verify all imports are correct
3. Check for missing environment variables in production
4. Run build locally to see errors:
   ```bash
   npm run build
   ```

---

## Quick Diagnostic Commands

Check if everything is installed:
```bash
npm list --depth=0
```

Check Node.js version (should be 18+):
```bash
node --version
```

Check npm version:
```bash
npm --version
```

Verify environment variables are loaded:
```bash
# Windows PowerShell
Get-Content .env.local

# Linux/Mac
cat .env.local
```

Clear all caches and reinstall:
```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules, .next, package-lock.json
npm install
npm run dev

# Linux/Mac
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

---

## Still Having Issues?

1. **Check the browser console** (F12) for client-side errors
2. **Check the terminal** for server-side errors
3. **Verify all setup steps** in README.md were completed
4. **Check Supabase dashboard** for database/auth errors
5. **Share the exact error message** for specific help

---

## Getting Help

When asking for help, include:
- The exact error message
- What command you ran
- Your Node.js version (`node --version`)
- Your operating system
- Steps you've already tried
