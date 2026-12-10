# Toolbox — tools.jawadurrafid.com

*Every tool you need. Nothing uploaded.*

Free online tools that run entirely in the browser. Built with Next.js 16, Tailwind v4, `pdf-lib` and `qrcode`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Adding a tool

1. Create `src/tools/<slug>/meta.ts` (name, category, lucide icon, SEO text, steps, FAQ) and `src/tools/<slug>/Tool.tsx` (a `"use client"` component, default export). The folder name must equal the slug.
2. Run `npm run tools:sync`. It regenerates `registry.ts`, `loaders.tsx` and `ToolIcon.tsx` — don't edit those by hand.

The homepage, search, category pages, sitemap, related tools and 404 handling all pick it up automatically.

Shared building blocks: `FileDrop`, `FileList` and `CopyButton` in `src/components`, file helpers in `src/lib/files.ts`, and `downloadAsZip` in `src/lib/zip.ts` for multi-file downloads.

## Deploying

The site is a static export (`output: "export"`): every tool and category page is prerendered into `out/` at build time, with no server code.

It is hosted on Cloudflare as Worker static assets — the `jawadurrafid-tools` Worker in [`wrangler.jsonc`](wrangler.jsonc), served at `tools.jawadurrafid.com`.

```bash
npx wrangler login   # once
npm run preview      # build, then serve out/ locally the way Cloudflare does
npm run deploy       # build, then upload out/
```

Unknown tool or category slugs get `404.html` with a real 404 status. [`public/_headers`](public/_headers) gives the extension-less generated images (Open Graph cards, Apple icon) their `image/png` type.
