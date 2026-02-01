# Deployment Guide

## 🚀 Deploy to Replit (Fastest)

### Option 1: Import from GitHub

1. Push this project to GitHub
2. Go to [Replit](https://replit.com)
3. Click "Create Repl" → "Import from GitHub"
4. Paste your repository URL
5. Replit auto-detects Next.js and configures everything
6. Click "Run" - Your site is live! 🎉

### Option 2: Direct Upload

1. Create a new Repl at [Replit](https://replit.com)
2. Select "Next.js" as the template
3. Delete the default files
4. Upload all files from this project
5. In the Shell, run: `npm install`
6. Click "Run" - Your site is live! 🎉

### Replit Configuration

Replit automatically detects Next.js and creates a `.replit` file. If needed, create one manually:

```toml
run = "npm run dev"
entrypoint = "app/page.tsx"

[nix]
channel = "stable-22_11"

[deployment]
run = ["npm", "run", "start"]
build = ["npm", "run", "build"]
```

### Custom Domain on Replit

1. Click on your Repl name at the top
2. Go to "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

---

## ⚡ Deploy to Vercel (Recommended for Production)

Vercel is built by the Next.js team and offers the best performance:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

Or connect via GitHub:
1. Push to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Auto-deploy on every push

### Custom Domain on Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records (automatic with Vercel nameservers)

---

## 🌐 Deploy to Netlify

### Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --build

# Deploy to production
netlify deploy --prod --build
```

### Via Drag & Drop

1. Build the site: `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `.next` folder
4. Your site is live!

### Via Git Integration

1. Push to GitHub/GitLab/Bitbucket
2. Connect at [app.netlify.com](https://app.netlify.com)
3. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`

---

## 🐳 Deploy with Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t companybot-site .
docker run -p 3000:3000 companybot-site
```

---

## 🔒 Environment Variables

For all platforms, set these environment variables:

```bash
NEXT_PUBLIC_CONTACT_EMAIL=founding@companybot.ai
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX  # Optional
```

### Replit
Settings → Secrets → Add variable

### Vercel
Settings → Environment Variables

### Netlify
Site settings → Environment variables

---

## ✅ Post-Deployment Checklist

- [ ] Test site on mobile, tablet, desktop
- [ ] Verify all CTAs link to correct email
- [ ] Check page load speed (< 3 seconds)
- [ ] Test contact forms/buttons
- [ ] Verify custom domain (if applicable)
- [ ] Enable HTTPS (should be automatic)
- [ ] Add to Google Search Console
- [ ] Submit sitemap
- [ ] Test accessibility with Lighthouse
- [ ] Monitor with analytics

---

## 📊 Performance Monitoring

### Vercel Analytics
Automatically included - check the "Analytics" tab in your project.

### Google Analytics
Add tracking ID to `.env`:
```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Then add to `app/layout.tsx`:
```typescript
import Script from 'next/script'

// In <body>:
<Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`} />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}');
  `}
</Script>
```

---

## 🆘 Troubleshooting

### Build fails on Replit
- Run `npm install` in Shell
- Clear cache: `rm -rf .next node_modules && npm install`

### Site is slow
- Check image sizes (optimize with Next.js Image component)
- Enable caching headers
- Use CDN (Vercel/Netlify include this)

### Styles not loading
- Verify `globals.css` import in `layout.tsx`
- Clear browser cache
- Check Tailwind config paths

---

## 🎯 Quick Comparison

| Platform | Speed | Cost | Best For |
|----------|-------|------|----------|
| **Replit** | ⚡ 2 min | Free tier available | Quick demos, testing |
| **Vercel** | ⚡⚡⚡ 1 min | Free (hobby), $20+/mo | Production, best performance |
| **Netlify** | ⚡⚡ 3 min | Free tier available | Production, good performance |
| **Docker** | ⚡ 10 min | Varies (hosting dependent) | Self-hosted, full control |

**Recommendation:** Use Replit for quick testing, Vercel for production.

---

Need help? Email: founding@companybot.ai
