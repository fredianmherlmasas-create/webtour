# Tagbilaran City Tourism Web Platform — Part 1

Official homepage scaffold: **City of Peace and Friendship** brand identity, cinematic hero, and premium data widgets.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Documentation

Full UI/UX architecture blueprint: [`docs/HOMEPAGE_BLUEPRINT.md`](docs/HOMEPAGE_BLUEPRINT.md)

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (design tokens in `tailwind.config.js` + `src/index.css`)
- Framer Motion (hero, nav, widgets)

## Structure

```
src/
├── design/tokens.ts          # Programmatic tokens
├── lib/motion.ts             # Shared motion variants
├── components/
│   ├── layout/               # SiteNav, ScrollIndicator
│   ├── sections/             # HeroSection
│   └── widgets/              # Pulse, Bento, Weather
├── pages/HomePage.tsx
└── data/homepage.ts          # Demo content (swap for API/CMS)
```

## Next steps (Part 2)

- Official CMO StratCom logo and color approvals
- Hero video asset + Open-Meteo weather API
- CMS for Creative City events
- i18n (English / Cebuano)
