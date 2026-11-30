# DX Performance — Xiomara Rios, Fitness Coach

Single-page landing site (Spanish copy) built with Angular (standalone components, signals, plain CSS, no UI libraries).
Three sections: get to know the visitor (goal + level), Xiomara's story, and plans. Every call to action opens WhatsApp
with a prefilled message so Xiomara closes the sale directly.

```
web/   Angular app (landing page)
api/   (reserved) Node backend, to be added later
```

## Run locally

```bash
cd web
npm ci
npm start          # http://localhost:4200
```

## Build and test

```bash
cd web
npm run build      # static output in web/dist/web/browser
npm test -- --watch=false
```

## Edit content

All editable content lives in **one file**: `web/src/app/content/site.content.ts`
(WhatsApp number, Instagram handle, story text, stats, plans, prices, features, media paths).
Values the client still has to provide are marked `// TODO(client)`. Visible `[PLACEHOLDER]` strings are
intentional so the client can see what is missing.

Find everything pending with:

```bash
grep -rn "TODO(client)" web/src
```

WhatsApp links are built by `web/src/app/lib/whatsapp.ts` as `https://wa.me/<number>?text=<encoded message>`.

## Replace media placeholders

The dashed boxes (hero video, portrait, before, after, process video) are one reusable `MediaSlot` component.
1. Drop the file in `web/public/media/` (images: jpg/png/webp, video: mp4/webm).
2. In `site.content.ts`, set the matching key in `media`, e.g. `portrait: '/media/xiomara.jpg'`.

An empty string keeps the placeholder. Videos autoplay muted, looped and inline.
Brand assets, favicon and the OG image are in `web/public/brand/` and `web/public/`.

## Deploy (Cloudflare Pages)

Project: `dx-performance`.

- `main` branch -> production
- `staging` branch -> staging (preview)
- Build command: `cd web && npm ci && npm run build`
- Output directory: `web/dist/web/browser`
