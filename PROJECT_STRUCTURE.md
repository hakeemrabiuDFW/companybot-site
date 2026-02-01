# CompanyBot Website - Project Structure

## 📁 Directory Layout

```
companybot-site/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout with metadata & fonts
│   ├── page.tsx                 # Main landing page (all sections)
│   └── globals.css              # Global Tailwind styles
│
├── public/                       # Static assets (create as needed)
│   ├── favicon.ico
│   ├── logo.png
│   └── images/
│
├── .env.example                  # Environment variables template
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── DEPLOY.md                    # Comprehensive deployment guide
├── README.md                    # Main project documentation
├── REPLIT.md                    # Replit-specific quick start
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies & scripts
├── postcss.config.js            # PostCSS for Tailwind
├── tailwind.config.ts           # Tailwind customization
└── tsconfig.json                # TypeScript configuration
```

## 🎨 Page Sections (app/page.tsx)

### 1. Navigation Bar
- **Location:** Top of page, fixed position
- **Features:** 
  - Logo + brand name
  - CTA button (Get Started)
  - Sticky with blur effect on scroll
  - Responsive mobile layout

### 2. Hero Section
- **Headline:** "Your Unfair Advantage in the C-Suite"
- **Subheadline:** Value proposition for Fortune 500 leaders
- **CTAs:** 
  - Primary: "Join the Founding 20" (email)
  - Secondary: "See How It Works" (scroll to use cases)
- **Style:** Gradient background, centered, large typography

### 3. Stats Bar
- **Background:** Dark (slate-900) for contrast
- **Metrics:**
  - $47B market size
  - 73% C-suite adoption
  - 20 hours saved per week
- **Animation:** Fade in on scroll

### 4. Key Differentiators (6 Cards)
1. **Enterprise-Grade Security** 🔒
2. **Context-Aware Intelligence** 🧠
3. **Multi-Source Integration** 🔗
4. **Real-Time Market Signals** 📡
5. **Board-Ready Outputs** 📊
6. **Dedicated Success Team** 🤝

- **Layout:** 3 columns on desktop, 1 on mobile
- **Style:** Light background cards with hover effects

### 5. Use Cases (5 Detailed Scenarios)

Each use case follows this structure:
- **Title:** Scenario name
- **The Challenge:** Problem statement
- **The CompanyBot Solution:** How we solve it
- **Impact:** Quantified results

Use cases:
1. **Board Meeting Preparation** → 12 hours saved
2. **M&A Due Diligence** → $2M saved in consulting fees
3. **Strategic Scenario Planning** → 20x faster modeling
4. **Executive Dashboard Creation** → 95% forecast accuracy
5. **Stakeholder Communications** → 40% higher engagement

### 6. Pricing Tiers (3 Cards)

| Tier | Price | Users | Highlight |
|------|-------|-------|-----------|
| **Starter** | $2,800/mo | 1 user | Standard |
| **Professional** | $6,500/mo | 5 users | ⭐ Highlighted |
| **Enterprise** | $15,000/mo | Unlimited | Premium |

- **Layout:** 3 columns, center card emphasized
- **Features:** Checkmark list, CTA button per tier

### 7. Founding 20 Program CTA
- **Background:** Blue gradient (brand color)
- **Offer:**
  - 50% off first year
  - Priority feature requests
  - Lifetime founding member status
- **Scarcity:** "7 spots remaining"
- **CTA:** "Apply for Founding Member Access"

### 8. Footer
- **Content:**
  - Logo + brand
  - Links: Contact, Privacy, Terms
  - Copyright notice
- **Style:** Dark background (slate-900)

## 🎨 Design System

### Colors
```css
Primary Blue: #3b82f6 (blue-500)
Dark Blue: #2563eb (blue-600)
Light Blue: #60a5fa (blue-400)

Background: #ffffff (white)
Secondary BG: #f8fafc (slate-50)
Dark BG: #0f172a (slate-900)

Text Primary: #0f172a (slate-900)
Text Secondary: #475569 (slate-600)
Text Muted: #94a3b8 (slate-400)
```

### Typography
```css
Font Family: Inter (Google Fonts)
Headings: 700 (bold), 600 (semibold)
Body: 400 (regular), 500 (medium)

Size Scale:
- Hero: 4xl-7xl (responsive)
- Section Titles: 4xl-5xl
- Card Titles: xl-2xl
- Body: base-xl
```

### Spacing
```css
Section Padding: py-20 (5rem vertical)
Container Max Width: max-w-7xl (1280px)
Card Padding: p-8 (2rem)
Grid Gap: gap-8 (2rem)
```

### Animations
```javascript
Framer Motion:
- initial={{ opacity: 0, y: 20 }}
- whileInView={{ opacity: 1, y: 0 }}
- transition={{ duration: 0.6 }}

Hover States:
- Cards: shadow-lg transition
- Buttons: bg color transition (200ms)
- Links: color transition
```

## 🔧 Configuration Files

### next.config.js
- Output: standalone (optimal for deployment)
- No image optimization (can add later)

### tailwind.config.ts
- Extended colors (slate-850, slate-950, blue-550)
- Custom animations (fade-in, slide-up, slide-in)
- Keyframes for smooth transitions

### tsconfig.json
- Strict mode enabled
- Path aliases: `@/*` maps to `./*`
- Modern ES modules

### package.json
Scripts:
- `npm run dev` → Development server
- `npm run build` → Production build
- `npm run start` → Production server
- `npm run lint` → ESLint check

## 📦 Dependencies

### Production
```json
{
  "next": "14.2.3",           // Framework
  "react": "^18.3.1",          // UI library
  "react-dom": "^18.3.1",      // React renderer
  "framer-motion": "^11.2.10"  // Animations
}
```

### Development
```json
{
  "@types/node": "^20.12.12",
  "@types/react": "^18.3.3",
  "@types/react-dom": "^18.3.0",
  "autoprefixer": "^10.4.19",
  "postcss": "^8.4.38",
  "tailwindcss": "^3.4.3",
  "typescript": "^5.4.5"
}
```

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Development mode (hot reload)
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Type check
npx tsc --noEmit

# Lint code
npm run lint

# Clean build
rm -rf .next node_modules
npm install
npm run build
```

## 📱 Responsive Breakpoints

```css
Mobile:   < 640px  (sm)
Tablet:   640px+   (sm)
Desktop:  1024px+  (lg)
Wide:     1280px+  (xl)
```

## ♿ Accessibility Features

- ✅ Semantic HTML (`<nav>`, `<section>`, `<main>`, `<footer>`)
- ✅ Keyboard navigation (tab order, focus states)
- ✅ Color contrast WCAG AA (4.5:1 minimum)
- ✅ Smooth scroll with `scroll-smooth`
- ✅ Alt text ready for images
- ✅ ARIA labels where needed
- ✅ Focus indicators on interactive elements

## 🎯 Performance Optimizations

- ✅ Next.js 14 App Router (automatic code splitting)
- ✅ `'use client'` only where needed
- ✅ Framer Motion lazy loaded
- ✅ CSS purged by Tailwind (only used classes)
- ✅ Font optimization (Google Fonts via Next.js)
- ✅ Scroll animations with `viewport={{ once: true }}` (no re-renders)

## 🔮 Future Enhancements

### Phase 2 (Week 2)
- [ ] Add blog section (`app/blog/page.tsx`)
- [ ] Contact form with validation
- [ ] Newsletter signup
- [ ] Case studies page
- [ ] Video testimonials

### Phase 3 (Month 1)
- [ ] Dashboard demo (interactive)
- [ ] Resource library
- [ ] Webinar/event registration
- [ ] Customer portal login
- [ ] Live chat integration

### Phase 4 (Month 2+)
- [ ] A/B testing (Vercel Edge Config)
- [ ] Personalization (industry-specific landing pages)
- [ ] Multi-language support (i18n)
- [ ] CMS integration (Sanity/Contentful)
- [ ] Advanced analytics (Mixpanel/Amplitude)

## 📚 Resources

- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind Docs:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion/
- **Replit Docs:** https://docs.replit.com
- **Vercel Docs:** https://vercel.com/docs

---

**Questions?** Email: founding@companybot.ai
