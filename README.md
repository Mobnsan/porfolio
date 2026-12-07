# Mohamed Ben Yadine — Portfolio

Personal portfolio (FR / EN) built with React and Vite, deployed on Cloudflare Workers.

**Live:** https://mobn-portfolio.riadpass.workers.dev

## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build     # builds dist/ and generates worker/manifest.js
npx wrangler deploy
```

## Structure

- `src/App.jsx` — page, content (FR / EN) and interactions
- `src/index.css` — styles and hover effects
- `src/assets/` — 3D logos, project objects and photos
- `worker/index.js` — Cloudflare Worker that serves the built site

3D objects: Microsoft Fluent Emoji (MIT licence) and custom renders.
