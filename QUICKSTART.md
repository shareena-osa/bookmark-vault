# Quick Start Guide

Get your Smart Bookmark App running in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Supabase account created
- [ ] Google Cloud account created

## Step-by-Step Setup

### 1. Install Dependencies (1 minute)

```bash
npm install
```

### 2. Set Up Supabase (3 minutes)

1. **Create Supabase Project**
   - Go to [app.supabase.com](https://app.supabase.com)
   - Click "New Project"
   - Wait for it to be ready

2. **Get Your Credentials**
   - Go to Settings → API
   - Copy **Project URL** and **anon key**

3. **Set Up Database**
   - Go to SQL Editor
   - Copy and paste contents of `supabase-setup.sql`
   - Click "Run"

4. **Enable Google OAuth**
   - Go to Authentication → Providers → Google
   - Toggle "Enable Google provider"
   - You'll add credentials in next step

### 3. Set Up Google OAuth (2 minutes)

1. **Create Google Cloud Project**
   - Go to [console.cloud.google.com](https://console.cloud.google.com)
   - Create new project

2. **Create OAuth Credentials**
   - Go to APIs & Services → Credentials
   - Create OAuth client ID (Web application)
   - Add redirect URI: `https://[YOUR_SUPABASE_PROJECT_ID].supabase.co/auth/v1/callback`
   - Copy Client ID and Client Secret

3. **Add to Supabase**
   - Paste Client ID and Secret in Supabase → Authentication → Providers → Google
   - Save

4. **Configure Redirect URLs**
   - In Supabase → Authentication → URL Configuration
   - Add: `http://localhost:3000/auth/callback`

### 4. Configure Environment Variables (30 seconds)

1. Create `.env.local` file in project root
2. Add:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 5. Run the App (30 seconds)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## Testing Checklist

- [ ] Can sign in with Google
- [ ] Can add a bookmark
- [ ] Can see bookmarks list
- [ ] Can delete a bookmark
- [ ] Real-time works (open two tabs, add bookmark in one, see it in other)

## Common Issues

**"Invalid API key"**
- Check `.env.local` exists and has correct values
- Restart dev server after changing `.env.local`

**OAuth redirect loop**
- Check redirect URLs match exactly in Supabase and Google Cloud Console
- No trailing slashes!

**Real-time not working**
- Make sure you ran the SQL script (enables Realtime)
- Check browser console for errors

**Can't see bookmarks**
- Check RLS policies were created (run SQL script)
- Verify you're logged in (check user email in top right)

## Need Help?

See `README.md` for detailed explanations and troubleshooting.
