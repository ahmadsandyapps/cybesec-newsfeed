# CyberSec Daily

A responsive cybersecurity news dashboard built with React + Vite and a Cloudflare Pages Function that aggregates public RSS feeds.

## Features
- Search and category filters
- RSS aggregation from The Hacker News, BleepingComputer, Krebs on Security, Dark Reading, SecurityWeek and The Record
- Related reading based on topic and tags
- Save/bookmark stories in the current session
- Responsive dark interface
- Cloudflare Pages Function for server-side RSS fetching

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Cloudflare Pages

1. Open **Workers & Pages → Create → Pages → Connect to Git** in Cloudflare.
2. Select this repository.
3. Set framework preset to **Vite**, build command to `npm run build`, and output directory to `dist`.
4. Deploy. The `/functions/api/news.js` function is deployed with the Pages site.

No API key is required. RSS availability depends on the publishers. The app links to original publishers and does not republish full articles.
