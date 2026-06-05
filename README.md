# Trams — Front End React Assignment

A responsive React landing page built for the Trams Front End Development Internship assignment.

---

## Tech Stack

- **React 18** (Create React App)
- **Pure CSS** (CSS variables, no UI library)
- **Google Fonts** — Syne (display) + DM Sans (body)

---

## Project Structure

```
src/
├── App.js
├── index.js
├── styles/
│   └── global.css          ← Design tokens (CSS variables)
└── components/
    ├── Navbar.jsx / .css    ← Sticky nav with mobile hamburger
    ├── Hero.jsx / .css      ← Hero section with live tram card
    ├── Features.jsx / .css  ← 6-feature grid
    ├── HowItWorks.jsx / .css← 4-step process with phone mockup
    ├── Pricing.jsx / .css   ← 3-tier pricing with yearly toggle
    ├── Testimonials.jsx/.css← 3 customer reviews
    ├── Contact.jsx / .css   ← Contact form with validation
    └── Footer.jsx / .css    ← Multi-column footer
```

---

## Running Locally

### Prerequisites
- Node.js v18+ (check: `node -v`)
- npm v9+ (check: `npm -v`)

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

The app opens at **http://localhost:3000**

---

## Building for Production

```bash
npm run build
```

This creates an optimised `build/` folder ready for deployment.

---

## Deploying to Vercel

### Option A — Vercel CLI (fastest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# From the project root
vercel

# Follow the prompts:
#   Set up and deploy? → Y
#   Which scope? → your account
#   Link to existing project? → N
#   Project name → trams-app (or any name)
#   Directory → ./  (press Enter)
#   Override build settings? → N

# For production deployment:
vercel --prod
```

### Option B — Vercel Dashboard (GUI)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Framework Preset: **Create React App** (auto-detected)
5. Click **Deploy**

A live URL is generated instantly (e.g. `https://trams-app.vercel.app`).

---

## Features Implemented

| Section | Details |
|---|---|
| **Navbar** | Sticky, scroll-aware, mobile hamburger menu, smooth scroll |
| **Hero** | Animated badge, stats grid, floating live tram card widget |
| **Features** | 6-card responsive grid, hover states |
| **How It Works** | Step-by-step layout, animated phone mockup |
| **Pricing** | 3-tier cards, monthly/yearly toggle, highlighted plan |
| **Testimonials** | 3 review cards with hover lift |
| **Contact** | Controlled form, validation, success state |
| **Footer** | 4-column links, social icons, copyright |

### Responsiveness
- **Desktop** (1200px+): full multi-column layouts
- **Tablet** (768–1100px): 2-column grids, hidden hero visual
- **Mobile** (<560px): single-column, hamburger nav, compact stats

### Animations
- CSS `@keyframes` fade-up entry on all sections
- Floating tram card (Hero)
- Pulsing live status dot
- Animated route progress bar
- Animated phone tram mockup
- Glow orbs with float animation
- Hover lift on cards

---

## Notes

Since the Figma design link required authentication to view, this implementation is built as a professional transport-tech landing page following modern SaaS/startup design conventions, fully responsive and component-driven.
