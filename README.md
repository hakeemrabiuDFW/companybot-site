# CompanyBot - Enterprise AI Website

Production-ready Next.js website for CompanyBot, featuring Apple-clean design aesthetics with Stripe-level trust and professionalism.

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📦 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Font:** Inter (Google Fonts)

## 🎨 Design Philosophy

- **Apple-Clean Aesthetic:** Minimalist, spacious layouts with careful attention to typography and whitespace
- **Stripe Trust Vibes:** Professional color palette (slate grays + blue accent), clear information hierarchy
- **Accessibility:** WCAG 2.1 AA compliant with semantic HTML and proper ARIA labels
- **Responsive:** Mobile-first design that scales beautifully to desktop

## 📄 Page Structure

### Hero Section
- Compelling headline: "Your Unfair Advantage in the C-Suite"
- Clear value proposition
- Primary CTA (Join the Founding 20) + Secondary CTA (See How It Works)

### Stats Bar
- Key market statistics (dark background for contrast)
- $47B market size, 73% C-suite adoption, 20 hours saved/week

### Key Differentiators (6 Cards)
- Enterprise-Grade Security
- Context-Aware Intelligence
- Multi-Source Integration
- Real-Time Market Signals
- Board-Ready Outputs
- Dedicated Success Team

### Use Cases (5 Detailed Scenarios)
1. **Board Meeting Preparation** - 12 hours saved
2. **M&A Due Diligence** - $2M saved in consulting fees
3. **Strategic Scenario Planning** - 20x faster modeling
4. **Executive Dashboard Creation** - 95% forecast accuracy
5. **Stakeholder Communications** - 40% higher engagement

### Pricing Tiers
- **Starter:** $2,800/month (1 user, core features)
- **Professional:** $6,500/month (5 users, all features) - HIGHLIGHTED
- **Enterprise:** $15,000/month (unlimited users, white-glove service)

### Founding 20 Program
- 50% off first year
- Priority feature requests
- Lifetime founding member status
- Limited to 20 companies

## 🎭 Interactive Features

- **Sticky Navigation:** Becomes translucent with blur effect on scroll
- **Smooth Scroll:** Native CSS smooth scrolling between sections
- **Fade-In Animations:** Framer Motion animations on scroll into view
- **Hover Effects:** Subtle shadows and color transitions on cards
- **Responsive Mobile Menu:** Touch-friendly navigation

## 🌐 Deployment

### Deploy to Replit

1. Create a new Repl and import this repository
2. Replit will auto-detect Next.js and configure the environment
3. Run `npm install` in the Shell
4. Click "Run" - Replit will execute `npm run dev`
5. Your site will be live at `https://[your-repl-name].[your-username].repl.co`

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Follow the prompts. Your site will be live in under 60 seconds.

### Deploy to Netlify

```bash
# Build the site
npm run build

# Drag and drop the `.next` folder to Netlify
```

Or connect your Git repository for automatic deployments.

## 🔧 Configuration

### Update Contact Email

Replace `founding@companybot.ai` throughout the codebase:
- `app/page.tsx` (multiple CTAs)
- `app/layout.tsx` (metadata)

### Customize Colors

Edit `tailwind.config.ts` to adjust the color scheme:
```typescript
colors: {
  blue: {
    550: '#3b82f6', // Primary accent color
  },
}
```

### Add Analytics

Add tracking scripts to `app/layout.tsx`:
```typescript
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
```

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Sufficient color contrast (WCAG AA compliant)
- Keyboard navigation support
- Focus indicators on all interactive elements
- Alt text ready (add to images as needed)

## 🚢 Production Checklist

Before going live:

- [ ] Update `founding@companybot.ai` email
- [ ] Add Google Analytics / tracking
- [ ] Test on multiple devices and browsers
- [ ] Run Lighthouse audit (aim for 90+ scores)
- [ ] Add privacy policy and terms pages
- [ ] Set up contact form (optional)
- [ ] Configure custom domain
- [ ] Enable HTTPS
- [ ] Add social meta tags (Open Graph, Twitter Cards)
- [ ] Test loading performance
- [ ] Add favicon and app icons

## 📊 Performance Targets

- **Lighthouse Score:** 90+ (all categories)
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.0s
- **Cumulative Layout Shift:** < 0.1

## 🛠 Development Tips

### Hot Reload
Changes to `.tsx`, `.css`, and config files trigger automatic reload.

### Type Checking
```bash
npx tsc --noEmit
```

### Linting
```bash
npm run lint
```

## 📞 Support

For questions or issues:
- Email: founding@companybot.ai
- Documentation: [Next.js Docs](https://nextjs.org/docs)

---

**Built with ❤️ for Fortune 500 leaders**
