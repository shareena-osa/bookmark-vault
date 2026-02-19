# Smart Bookmark App - Dev Server Restart Script
# This script will clean and restart your dev server

Write-Host "🔄 Restarting Smart Bookmark App..." -ForegroundColor Cyan
Write-Host ""

# Step 1: Kill any running Node processes
Write-Host "1. Stopping any running Node processes..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1
Write-Host "   ✓ Done" -ForegroundColor Green
Write-Host ""

# Step 2: Clean build cache
Write-Host "2. Cleaning build cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue
Write-Host "   ✓ Done" -ForegroundColor Green
Write-Host ""

# Step 3: Verify .env.local
Write-Host "3. Checking environment variables..." -ForegroundColor Yellow
if (Test-Path .env.local) {
    $envContent = Get-Content .env.local -Raw
    if ($envContent -match "NEXT_PUBLIC_SUPABASE_URL=https://" -and $envContent -match "NEXT_PUBLIC_SUPABASE_ANON_KEY=") {
        Write-Host "   ✓ .env.local is configured correctly" -ForegroundColor Green
    } else {
        Write-Host "   ⚠ .env.local exists but may be missing values" -ForegroundColor Yellow
    }
} else {
    Write-Host "   ✗ .env.local NOT FOUND!" -ForegroundColor Red
    Write-Host "   Please create .env.local with your Supabase credentials" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Step 4: Start dev server
Write-Host "4. Starting dev server..." -ForegroundColor Yellow
Write-Host "   Waiting for 'Ready' message before opening browser..." -ForegroundColor Cyan
Write-Host ""
npm run dev
