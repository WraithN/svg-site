# SVG Animation Checker

A free, fully client-side tool to **check SVG animation** files. Drop an `.svg`
or paste its markup to see every SMIL, CSS and JavaScript animation inside it —
timing, repeats, easing — plus diagnostics for the errors that make an animated
SVG silently fail. Nothing is uploaded to a server.

Live site: <https://checksvganimation.com/>
(`www.checksvganimation.com` 301-redirects to the apex; the workers.dev URL
<https://svg-site.nathon-wang713.workers.dev/> stays available as a fallback).

## Features

- Detects SMIL (`<animate>`, `<animateTransform>`, `<animateMotion>`, `<set>`),
  CSS `@keyframes` / inline `animation`, and script-driven animation
- Live preview in a sandboxed iframe with replay, pause and 0.25×–2× speed
- Validation rules: missing `dur`, missing `@keyframes`, unmatched selectors,
  `keyTimes`/`values` mismatch, missing targets, inline-handler security flags
- Animation timeline and sortable detection table
- Export the report as Markdown (clipboard) or JSON (download)
- Works offline once the page is loaded — no build step, no dependencies

## Structure

```
├── index.html        # The complete app (markup, styles, parser, UI)
├── 404.html          # Branded not-found page
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── _headers          # Cloudflare Pages security/cache headers
└── test-svg/         # Six fixtures, one per common animation failure mode
```

## Run locally

The site is a single static HTML file. Open `index.html` directly in a browser,
or serve the folder:

```bash
npx serve .
```

## Deploy

Hosted on Cloudflare Pages (the current Workers-based static-assets model),
configured by `wrangler.jsonc`:

```bash
npx wrangler deploy
```

The site is served at <https://checksvganimation.com/> via two Workers custom
domains (apex + www). `worker.js` handles all canonical-URL normalization with
permanent 301s — http-to-https, www-to-apex, trailing-slash and `.html`
stripping, collapsed into a single hop; every other request falls through to
the static assets binding. Any static host
(GitHub Pages, Netlify, Vercel, S3) works the same way — publish the
repository root as the output directory and remove the Worker entry point.

`.github/workflows/uptime.yml` runs a daily external HTTP probe and can be
triggered manually via `workflow_dispatch`.

## License

[MIT](LICENSE) — free for personal and commercial use.
