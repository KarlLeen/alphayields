# AlphaYields

Marketing site for **AlphaYields** — the intelligence layer for onchain yield. Verified, scored, monitored.

## Pages

| Path | Description |
|------|-------------|
| `/` | Home |
| `/market` | Market explorer |
| `/methodology` | Scoring methodology |
| `/developers` | Developer onboarding |
| `/api` | API reference |
| `/institutional` | Institutional |
| `/research` | Research |
| `/about` | About |
| `/contact` | Contact |

Additional: governance, security, documentation, directory, and related pages.

## Local preview

Static HTML — no build step. Serve the repo root with any static server:

```bash
npx serve .
# or: python3 -m http.server 8080
```

Open [http://localhost:3000](http://localhost:3000) (or the port your server prints).

## Deploy on Vercel

1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. **Framework Preset:** Other (no build command).
3. **Output Directory:** `.` (project root).
4. Deploy — `vercel.json` enables clean URLs (`/about` → `about.html`) and custom 404.

## Stack

- Plain HTML, CSS, vanilla JavaScript
- Shared assets in `assets/` (`styles.css`, `components.css`, `animations.css`, `navigation.js`, `charts.js`, `app.js`)

## License

All rights reserved unless otherwise noted.
