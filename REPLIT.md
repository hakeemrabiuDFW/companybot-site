# 🚀 Deploy to Replit - Quick Start

## Fastest Way to Get Your Site Live (2 Minutes!)

### Step 1: Create New Repl

1. Go to [https://replit.com](https://replit.com)
2. Click **"+ Create Repl"**
3. Search for **"Next.js"** template
4. Name it: `companybot-site`
5. Click **"Create Repl"**

### Step 2: Upload Files

You have two options:

#### Option A: Upload via Replit Interface
1. Delete all default files in the Repl
2. Click the three dots (⋮) next to "Files"
3. Select "Upload file" or "Upload folder"
4. Upload all files from this directory

#### Option B: Use Git (Recommended)
```bash
# In Replit Shell:
git clone [your-github-repo-url] .
```

### Step 3: Install & Run

In the Replit **Shell** tab:
```bash
npm install
```

Then click the big green **"Run"** button at the top!

Your site will be live at: `https://companybot-site.[your-username].repl.co`

---

## 🎨 Replit Configuration

Replit should auto-detect Next.js, but if you need to configure manually, create `.replit`:

```toml
run = "npm run dev"
entrypoint = "app/page.tsx"

[nix]
channel = "stable-22_11"

[deployment]
run = ["npm", "run", "start"]
build = ["npm", "run", "build"]
deploymentTarget = "cloudrun"
```

---

## 🔧 Common Replit Issues & Fixes

### Issue: "npm: command not found"
**Fix:** Replit should auto-install Node.js. If not, add to `.replit`:
```toml
[nix]
channel = "stable-22_11"
packages = ["nodejs-18_x"]
```

### Issue: Port 3000 already in use
**Fix:** Replit auto-assigns ports. No action needed.

### Issue: Build takes too long
**Fix:** Replit's free tier can be slow. Upgrade to Hacker plan for 2x speed.

### Issue: Site goes to sleep
**Fix:** Free Repls sleep after inactivity. Keep alive with:
- Upgrade to Always On ($7/month)
- Use UptimeRobot to ping every 5 minutes

---

## 🌐 Custom Domain on Replit

### Free Subdomain
You automatically get: `https://[repl-name].[username].repl.co`

### Custom Domain ($20/year + Hacker plan)
1. Click your Repl name → **"Settings"**
2. Go to **"Domains"** tab
3. Click **"Link Domain"**
4. Enter your domain (e.g., `companybot.ai`)
5. Update DNS records:
   ```
   Type: A
   Name: @
   Value: [IP provided by Replit]
   
   Type: CNAME
   Name: www
   Value: [URL provided by Replit]
   ```

---

## ⚡ Performance Tips for Replit

### Speed Up Development
```bash
# In package.json, add to scripts:
"dev:fast": "next dev --turbo"
```

### Enable Caching
```bash
# Add to next.config.js:
module.exports = {
  output: 'standalone',
  compress: true,
  swcMinify: true,
}
```

### Optimize Images
Use Next.js Image component (already configured in Tailwind):
```tsx
import Image from 'next/image'

<Image 
  src="/logo.png" 
  alt="CompanyBot" 
  width={200} 
  height={50}
  priority
/>
```

---

## 🔒 Environment Secrets

To add environment variables in Replit:

1. Click the **lock icon** (🔒) in left sidebar ("Secrets")
2. Add key-value pairs:
   ```
   Key: NEXT_PUBLIC_CONTACT_EMAIL
   Value: founding@companybot.ai
   ```
3. They'll automatically be available to your app

---

## 📊 Monitor Your Site

### Built-in Replit Analytics
- Click **"Analytics"** tab to see:
  - Request counts
  - Response times
  - Error rates

### Add Google Analytics
1. Get tracking ID from [analytics.google.com](https://analytics.google.com)
2. Add to Replit Secrets:
   ```
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
3. Code is already set up in the project!

---

## 🚨 Troubleshooting

### Site won't load
```bash
# In Shell:
rm -rf .next node_modules package-lock.json
npm install
npm run build
npm run start
```

### Changes not showing
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear cache in Replit Shell: `rm -rf .next`

### Out of memory
- Replit free tier has 512MB RAM
- Upgrade to Hacker plan (2GB RAM)
- Or optimize build: Use `next build` with `--experimental-build-memory-limit 1024`

---

## 💰 Replit Pricing

| Plan | Price | RAM | Storage | Custom Domain |
|------|-------|-----|---------|---------------|
| **Free** | $0 | 512MB | 500MB | ❌ |
| **Hacker** | $7/mo | 2GB | 5GB | ✅ |
| **Pro** | $20/mo | 4GB | 50GB | ✅ + Always On |

**Recommendation:** Start with Free for testing. Upgrade to Hacker for production.

---

## 🎯 Next Steps After Deployment

1. ✅ Test on mobile devices
2. ✅ Share the link: `https://[your-repl].repl.co`
3. ✅ Set up custom domain (optional)
4. ✅ Add Google Analytics
5. ✅ Monitor performance in Replit Analytics
6. ✅ Consider upgrading to Hacker plan for production

---

## 🆘 Need Help?

- **Replit Docs:** [docs.replit.com](https://docs.replit.com)
- **Replit Community:** [ask.replit.com](https://ask.replit.com)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Contact Us:** founding@companybot.ai

---

**Happy Deploying! 🚀**

Your site should be live and looking professional in under 5 minutes.
