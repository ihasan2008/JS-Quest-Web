# JS Quest — Web App

**JavaScript — Programming with Problem Solving**  
Created by **HaSaN**.

JS Quest is an offline-first JavaScript learning and problem-solving platform. This repository contains the web application source code. The Android APK is distributed separately through the [JS-Quest-App](https://github.com/ihasan2008/JS-Quest-App) repository.

## Features
- JavaScript learning path, lessons and problem-solving exercises
- English and Bangla interface
- Local-first progress/data storage
- PWA install support and offline caching
- Optional GitHub progress backup/restore (configured by the user)

## Requirements
- Node.js 22 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`.

## Deploy

### GitHub Pages
1. Push this repository to `ihasan2008/JS-Quest-Web`.
2. Open **Settings → Pages** and select **GitHub Actions** as the build/deployment source.
3. The workflow at `.github/workflows/deploy-pages.yml` builds and deploys the app on every push to `main` (and can also be run manually).
4. Expected URL: `https://ihasan2008.github.io/JS-Quest-Web/`.

### Vercel
1. Import `ihasan2008/JS-Quest-Web` into Vercel.
2. Use the Vite preset, build command `npm run build`, output directory `dist`.
3. Leave `VITE_BASE_PATH` unset/empty for the Vercel deployment.
4. Deploy. Vercel uses `vercel.json` for SPA route fallback.

The same source repository powers both deployments. GitHub Pages uses the repository subpath as its Vite base; Vercel uses `/`.

## Configuration and privacy
- Do not commit `.env.local`, API keys, access tokens, or private user data.
- `.env.example` is a template only. No real secrets should be placed in it.
- This export contains no Android project or APK.
- User learning data is intended to remain on the user's device unless the user explicitly uses an optional backup feature.

## Repository layout
- `src/` — React application, pages, components, curriculum and problem data
- `public/` — icons, PWA assets and static media
- `.github/workflows/` — GitHub Pages deployment workflow

## Android version
Download the Android APK and read Android installation/release information from [JS-Quest-App](https://github.com/ihasan2008/JS-Quest-App).
