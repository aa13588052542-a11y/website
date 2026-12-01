# Red Dragon Hardware Website — Kimi Code Handover

## 1. Project status

The complete company website is built and browser-verified. It is a frontend-only static React application; no backend, account system, database, or server-side form submission is required for the current site.

The website uses the supplied Red Dragon Hardware 2026 catalogue for its branding, product range, product images, specifications, and company/contact content. The supplied lifting-clutch GLB is the immediately visible interactive homepage feature.

Verified on 1 December 2026 with installed Google Chrome and Playwright:

- Zero browser console errors
- Zero uncaught page errors
- Zero failed HTTP responses
- All 26 products render across six product systems
- Product reference search and category filters work
- Product detail pages render catalogue specification tables
- Quote validation and pre-filled sales email generation work
- Desktop and 375 px mobile layouts pass horizontal-overflow checks
- Mobile navigation works
- The 3D model loads and rotate, zoom, reset, auto-rotate, fullscreen, and keyboard controls work

## 2. Open and run in Kimi Code

Open the `reddragon-website` folder as the project root.

Verified environment: Node.js 24.21.0.

```bash
npm ci
npm run dev -- --host 0.0.0.0 --port 7100
```

Then open `http://localhost:7100/`.

For a production build:

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 7100
```

`npm run build` performs the TypeScript build and writes the static production site to `dist/`.

`node_modules/` is intentionally excluded from the handover ZIP. `package-lock.json` is included so `npm ci` restores the exact dependency tree. Temporary browser-test screenshots are also excluded.

## 3. Implemented routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage with interactive 5T lifting clutch and company/product overview |
| `/products` | Searchable/filterable catalogue containing all 26 products |
| `/products/:slug` | Dynamic product details, specifications, related products, safety note, and quote CTA |
| `/products/lifting-clutch` | Lifting clutch detail page with five specification rows |
| `/applications` | Precast handling workflows and application-led product selection |
| `/manufacturing` | Manufacturing, robotic welding, quality control, proof testing, and OEM content |
| `/about` | Company profile, commitments, address, and contact links |
| `/contact` | Contact details and quotation form |
| Any unknown route | Branded 404 page |

Navigation, footer links, catalogue downloads, related-product links, and quotation CTAs are connected.

## 4. Product catalogue

All product data is centralized in:

```text
src/data/products.ts
```

The six systems and counts are:

- Rapid lifting: 6 products
- Heavy lifting: 7 products
- Thread system: 2 products
- Plastic accessories: 4 products
- Magnetic accessories: 4 products
- Other accessories: 3 products

Total: 26 products.

Search matches product names, descriptive content, category information, and reference numbers from specification rows. Product tables retain the supplied catalogue reference numbers and dimensions. Edit the data file rather than duplicating product information in individual pages.

## 5. Interactive 3D model

Main files:

```text
src/components/ClutchViewer.tsx
public/models/lifting-clutch-5t.glb
public/images/clutch-poster.webp
source-assets/鸭嘴扣_实物色.glb
```

The original source model is included in `source-assets/` for future editing or re-optimization. It is not served by the website.

Optimization results:

- Original GLB: 75,297,736 bytes
- Web GLB: 8,064,212 bytes
- Source geometry retained: 966,942 triangles and 606,434 vertices
- No mesh decimation or substitute model
- Meshopt compression and 2K WebP textures

Required GLB extensions are `EXT_meshopt_compression`, `EXT_texture_webp`, and `KHR_mesh_quantization`. Three.js `GLTFLoader` is configured with the Meshopt decoder.

Viewer capabilities:

- Pointer/touch rotation
- Mouse-wheel/pinch zoom
- Reset and auto-rotate controls
- Fullscreen mode
- Arrow keys, `+`, `-`, and `0` keyboard controls
- Loading progress and static poster fallback
- On-demand rendering while idle to reduce unnecessary GPU work

The homepage title and quotation CTA remain semantic HTML outside the canvas.

## 6. Quotation flow

Main file:

```text
src/components/QuoteForm.tsx
```

The form validates required fields and prepares a structured email to `abbi@red-dragon.com`. Product CTAs pre-select the requested product through the contact-page query string.

Important limitation: this static website does not send or store form submissions. The visitor must confirm and send the prepared request in their email application. This behavior is stated in the interface. A backend/form service is required if direct in-page submission, attachment upload, storage, or CRM integration is wanted later.

## 7. Assets and licensing

See `CREDITS.md` for the complete records.

Customer-supplied assets:

- Original catalogue: `public/documents/RedDragon-Hardware-Catalogue-2026.pdf`
- Product images: `public/images/products/`
- Clutch poster: `public/images/clutch-poster.webp`
- Original source model: `source-assets/鸭嘴扣_实物色.glb`

The manufacturing and construction photographs are licensed representative Pexels imagery, not photographs claimed to show Red Dragon's own premises. Their captions identify them as representative where appropriate.

For the most authentic production website, replace these representative files with customer-owned factory and welding-robot photographs while preserving the filenames or updating the corresponding page references:

```text
public/images/manufacturing/robotic-welding.jpg
public/images/manufacturing/welding-cell.jpg
public/images/applications/crane-lifting.jpg
```

## 8. Styling, SEO, and loading

- Brand styling and responsive rules: `src/index.css`
- Fonts: locally bundled Archivo and Barlow Condensed packages
- Route-level code splitting: `src/App.tsx`
- Page metadata: page components and `index.html`
- Crawling files: `public/robots.txt` and `public/sitemap.xml`
- Vite base path: `/` in `vite.config.ts`

The production build may report a large homepage chunk because Three.js and the interactive viewer are part of that route. Other routes are lazy-loaded. The model is compressed separately and displays a poster while loading.

Before launching on a different public domain, review canonical URLs and `public/sitemap.xml`.

## 9. Deployment requirements

Deploy the contents of `dist/` to a static web host.

Because this is a client-side routed application, configure the host to rewrite unknown application routes to `index.html`. This is required for direct visits to URLs such as `/products/lifting-clutch`. Static assets should still be served normally.

The included `vite.config.ts` uses `base: '/'`, so the current build is intended for deployment at the domain root. If deploying below a subpath, update the base and test all asset and route URLs again.

No environment variables or secrets are required for the current frontend.

## 10. Browser verification

The reusable browser check is:

```text
scripts/verify.mjs
```

To run it on the current Windows machine:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 7100
node scripts/verify.mjs
```

Run the preview in a separate terminal before running the verification command. The script currently expects:

- Site URL: `http://127.0.0.1:7100`
- Chrome executable: `C:\Program Files\Google\Chrome\Application\chrome.exe`

Adjust those values if Kimi Code runs on another machine. The script creates an `artifacts/` folder containing screenshots and `verification.json`; these are test outputs and are not needed in production.

Playwright MCP is installed as a development dependency. Verify its CLI with:

```bash
npx playwright-mcp --help
```

Do not run `npm audit fix --force` as part of routine setup. Review dependency advisories and upgrades deliberately before production deployment; no vulnerability-free claim is made for the dependency tree.

## 11. Suggested continuation tasks

1. Replace representative manufacturing/application photography with Red Dragon's own licensed images.
2. Confirm current contact details, product claims, and the final production domain before launch.
3. Add direct quote submission or drawing uploads only with a real backend and an agreed data-retention policy.
4. Re-run `npm run build` and `node scripts/verify.mjs` after functional or content changes.
