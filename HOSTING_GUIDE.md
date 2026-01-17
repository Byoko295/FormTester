# 🌐 Free Hosting Guide for FormTester

## Quick Recommendation: Railway.app (Best Free Option)

Railway offers free hosting with a custom domain option. Here's how to deploy:

### Step 1: Prepare for Deployment

First, let's make sure your project is ready. Create a `Procfile` (Railway uses this):

Already done! Your `package.json` has the start script configured.

### Step 2: Deploy to Railway (FREE)

1. **Sign up at Railway**
   - Go to: https://railway.app
   - Sign up with GitHub (recommended)

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account
   - Select your FormTester repository

3. **Configure Deployment**
   - Railway will auto-detect Node.js
   - It will automatically run `npm install` and `npm start`
   - Wait for deployment (2-3 minutes)

4. **Get Your URL**
   - Once deployed, Railway gives you a URL like: `https://formtester-production.up.railway.app`
   - Click "Settings" → "Generate Domain" to get your free Railway domain

### Step 3: Get a .fr Domain

**Option A: Free Subdomain with .fr-like appearance**
- Use a free service like Freenom (offers .tk, .ml, .ga, .cf, .gq)
- Or use your Railway URL directly

**Option B: Buy a .fr Domain (Recommended)**
- .fr domains cost about €8-12/year
- Providers:
  - **OVH** (French company): https://www.ovh.com/fr/
  - **Gandi** (French company): https://www.gandi.net/fr
  - **Namecheap**: https://www.namecheap.com

**To get a FREE .fr-like domain:**
1. Go to https://www.freenom.com
2. Search for your desired name
3. Select a free TLD (.tk, .ml, .ga, .cf, .gq)
4. Register for free (up to 12 months)

### Step 4: Connect Custom Domain to Railway

1. **In Railway Dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Click "Custom Domain"
   - Enter your domain (e.g., `yourname.fr`)

2. **In Your Domain Provider (OVH, Gandi, etc.):**
   - Go to DNS settings
   - Add a CNAME record:
     - Name: `@` or `www`
     - Value: Your Railway URL (e.g., `formtester-production.up.railway.app`)
   - Save changes (takes 5-60 minutes to propagate)

## Alternative: Render.com (Also FREE)

### Deploy to Render:

1. **Sign up at Render**
   - Go to: https://render.com
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - Name: `formtester`
     - Environment: `Node`
     - Build Command: `npm install`
     - Start Command: `npm start`
   - Click "Create Web Service"

3. **Get Your URL**
   - Render gives you: `https://formtester.onrender.com`
   - Free tier may sleep after inactivity (wakes up on first request)

4. **Add Custom Domain**
   - In Render dashboard → "Settings" → "Custom Domain"
   - Follow same DNS setup as Railway

## Alternative: Vercel (FREE, but requires serverless setup)

Vercel is free but requires converting to serverless functions. Let me know if you want this option.

## 📍 Where to Check if Form Submissions Worked

### Method 1: Admin Dashboard (EASIEST)
**URL:** `https://your-domain.fr/admin.html`

Example: `https://formtester.railway.app/admin.html`

- Shows all submissions in real-time
- Auto-refreshes every 10 seconds
- You can export submissions as JSON
- You can clear all submissions

### Method 2: Check Railway/Render Logs
1. Go to your Railway/Render dashboard
2. Click on your project
3. Go to "Logs" or "Deployments"
4. You'll see real-time logs showing:
```
✅ NEW FORM SUBMISSION RECEIVED:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ID: 1234567890
Name: John Doe
Email: john@example.com
...
```

### Method 3: Download submissions.json
1. In Railway/Render dashboard
2. Go to your project files
3. Download `submissions.json`
4. Open it to see all submissions

## 🚀 Quick Deploy Steps (Summary)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/FormTester.git
git push -u origin main
```

2. **Deploy to Railway:**
   - Go to https://railway.app
   - New Project → Deploy from GitHub
   - Select your repo
   - Wait 2-3 minutes
   - Get your URL!

3. **Share with Friend:**
   - Send them: `https://your-url.railway.app`
   - They fill the form
   - You check: `https://your-url.railway.app/admin.html`

## 🔧 Important: Update Test Script for Production

After deploying, update `test-script.js`:

```javascript
const SERVER_URL = 'https://your-domain.fr'; // Your production URL
```

## 💡 Tips

1. **Railway Free Tier:**
   - $5 free credit per month
   - Enough for small projects
   - No credit card required initially

2. **Render Free Tier:**
   - Completely free
   - May sleep after 15 min inactivity
   - Wakes up on first request (takes ~30 seconds)

3. **Keep submissions.json:**
   - Railway/Render may reset files on redeploy
   - Use the admin dashboard to export regularly
   - Or set up a database (MongoDB Atlas free tier)

## 🆘 Need Help?

If you want me to:
1. Help you set up GitHub repository
2. Configure for a specific hosting platform
3. Set up a database for permanent storage
4. Help with domain DNS configuration

Just let me know!

---

**Recommended Path:**
1. Deploy to Railway (2 minutes)
2. Use the free Railway URL first to test
3. Buy a .fr domain later if needed (€8-12/year)
4. Connect the .fr domain to Railway
