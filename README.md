# 2BigDev — Ubuntu-Inspired 3D Web App

Official website, documentation hub, download center, live changelog, roadmap, and trust portal for **2BigDev** and **LibreOffice AI Copilot & Theme Studio**.

- **Stack**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + React Three Fiber (`@react-three/fiber` & `@react-three/drei`) + Lucide Icons
- **Companion Extension Repo**: [ekutyebu/lo-ai-copilot](https://github.com/ekutyebu/lo-ai-copilot)
- **Live Sync**: `/`, `/download`, and `/updates` fetch the latest release, `.oxt` installer, and star count directly from GitHub Releases (revalidated every 30 minutes).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npx next build --webpack
```

## Deploy on Vercel
1. Go to <https://vercel.com/new> and import **`ekutyebu/2bigdev-web`**.
2. Leave the default Next.js settings (`Framework Preset: Next.js`).
3. Click **Deploy** — Vercel will build and host your live site automatically on every push to `main`.
