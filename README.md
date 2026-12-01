# Red Dragon Hardware Website

Production-ready company website for Hangzhou Red Dragon Hardware Co., Ltd., built with React, TypeScript, Vite, and Three.js.

The site includes the interactive 5T lifting clutch, all 26 catalogue products across six systems, product detail pages, applications, robotic-welding manufacturing, company information, and a quotation flow.

## Run locally

```bash
npm ci
npm run dev
```

For the Kimi Work preview port:

```bash
npm run dev -- --host 0.0.0.0 --port 7100
```

## Production build

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 7100
```

The deployable static site is generated in `dist/`.

## Main editing locations

- `src/data/products.ts` — all product content, categories, references, and specification tables
- `src/components/ClutchViewer.tsx` — interactive Three.js model viewer
- `src/components/QuoteForm.tsx` — validation and email quotation flow
- `src/pages/` — page content
- `src/index.css` — branding and responsive styles
- `public/images/` — product and representative photography
- `public/models/lifting-clutch-5t.glb` — optimized web model
- `public/documents/` — original 2026 catalogue
- `source-assets/` — original customer-supplied GLB
- `CREDITS.md` — asset origins and photography licensing

See **HANDOVER.md** for routes, verification results, deployment requirements, known limitations, and recommended next steps.
