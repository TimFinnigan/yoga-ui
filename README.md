# yoga-ui

Personal browser for Yoga with Adriene videos. Filter by duration, search by keyword, favorite sessions, sort by popularity.

## Setup

```bash
npm install
npm run dev
```

The app loads from `public/videos.json`. Fetch that file first (see below).

## Fetching videos

Requires a YouTube Data API v3 key in `.env.local`:

```
VITE_YT_API_KEY=AIza...
```

Then run:

```bash
npm run fetch-videos
```

This hits the API once, writes all videos to `public/videos.json`, and exits. The app itself never calls the API — it just reads the JSON. Run this periodically (monthly-ish) to pick up new uploads.

To get an API key: Google Cloud Console → create project → enable YouTube Data API v3 → Credentials → Create API Key.

## Filters

- **Duration buckets** — ~5m / ~10m / ~20m / ~30m / ~45m / 60m+ (with slack, e.g. ~5m matches anything under 8 min)
- **Search** — matches title and description
- **Sort** — most viewed (default), newest, shortest, longest
- **Favorites** — heart any video; toggle "Favorites only" to see saved sessions

Hidden by default: videos under 4 min, meditation titles, single-pose demos, and non-yoga content (travel vlogs, Q&As, etc.) detected by title analysis.

## Deploying to GitHub Pages

1. Set base path in `vite.config.js`: `base: '/yoga-ui/'`
2. `npm install --save-dev gh-pages`
3. Add to `package.json` scripts: `"deploy": "vite build && gh-pages -d dist"`
4. `npm run deploy`

Note: `public/videos.json` is committed and served as a static asset — no API key needed in the deployed app.
