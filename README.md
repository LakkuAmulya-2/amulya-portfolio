# Amulya Lakku — AI Engineer Portfolio

Modern, dark-themed single-page portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Vercel-ready.

## Quick start

```bash
cd C:\Users\Welcome\portfolio
npm install
npm run dev
```

Then open http://localhost:3000

## Build & deploy

```bash
npm run build
npm start
```

Deploy to Vercel: `vercel` (or push to GitHub and import in the Vercel dashboard).

## File structure

```
portfolio/
├─ app/
│  ├─ globals.css         Tailwind base + custom CSS (gradient text, grid bg, glass, scrollbar)
│  ├─ layout.tsx          Root layout + SEO metadata (OG tags, Twitter card)
│  └─ page.tsx            Single-page composition of all sections
├─ components/
│  ├─ Navbar.tsx          Floating glass navbar, smooth scroll, mobile menu
│  ├─ Hero.tsx            Name, animated typing titles, particles, grid bg, CTAs
│  ├─ About.tsx           Profile photo + bio
│  ├─ Skills.tsx          Bento-grid of 5 skill groups
│  ├─ Experience.tsx      Vertical timeline (4 roles)
│  ├─ Projects.tsx        3-card grid with tags and stack
│  ├─ Achievements.tsx    Hackathon + 2 publications
│  └─ Contact.tsx         Email / LinkedIn / GitHub cards
├─ public/
│  ├─ profile.jpg         Cropped headshot (537x537)
│  └─ resume.pdf          Downloadable resume
├─ package.json
├─ tsconfig.json
├─ next.config.js
├─ tailwind.config.ts
├─ postcss.config.js
└─ next-env.d.ts
```

## Customizing

- **Theme colors**: edit `tailwind.config.ts` → `colors.accent` / `accent2`
- **Resume**: replace `public/resume.pdf`
- **Profile pic**: replace `public/profile.jpg`
- **Content**: each section's data is at the top of its component file as a plain array

## Tech

- Next.js 14, React 18, TypeScript 5
- Tailwind CSS 3.4
- Framer Motion 11
- Lucide React icons
- Fonts: Inter + JetBrains Mono (loaded from Google Fonts in globals.css)
