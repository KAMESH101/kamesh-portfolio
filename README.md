# Kamesh: freelance web developer portfolio

React, TypeScript, Vite, Tailwind CSS and Framer Motion. Every page is prerendered to HTML at build time, so it loads quickly, works with search engines and needs no backend.

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run build` | Type-checks, builds, then writes one HTML file per route, `404.html`, `sitemap.xml` and `robots.txt` to `dist/` |
| `npm run lint` | ESLint |
| `npm test` | Unit and component tests (Vitest) |

On Windows, if Vitest reports "failed to find the current suite", the terminal opened the folder with a lowercase drive letter. Run `cd C:\path\to\project` with a capital `C` and try again.

## Change the content

| To change | Edit |
|---|---|
| Email, WhatsApp, GitHub, LinkedIn, tagline | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Services, website types, budget ranges | `src/data/services.ts` |
| Process, FAQ, reasons, technologies | `src/data/content.ts` |
| Colours and fonts | `src/index.css` |

A new project needs screenshots in `public/projects/` as WebP: `name-1-720.webp` and `name-1-1440.webp` (16:10), plus optional `name-mobile-400.webp` and `name-mobile-780.webp`. Its page, sitemap entry and metadata are created automatically.

## Environment variables

Copy `.env.example` to `.env.local`. In Vercel, add them under Settings > Environment Variables, then redeploy, because they are read at build time.

| Name | Needed | Purpose |
|---|---|---|
| `VITE_WEB3FORMS_KEY` | Recommended | Delivers form enquiries to your inbox. Create a free key at [web3forms.com](https://web3forms.com) with the address that should receive them. The key is public by design. |
| `SITE_URL` | Optional | Full site address for canonical links and share previews. Vercel's production domain is used if this is empty. |

Without a form key, the form still validates the enquiry, then lets the visitor send it through WhatsApp or their email app.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import it. `vercel.json` already sets the build command, output folder and security headers.
3. Add `VITE_WEB3FORMS_KEY`, then deploy.
4. On the live site, send yourself a test enquiry, open a case study directly by its address, and visit a made-up address to see the 404 page.

Each push to the main branch deploys again. To use your own domain later, add it under Settings > Domains and redeploy so canonical links pick it up.

If you add another external service, allow its address in the `Content-Security-Policy` line of `vercel.json`, or the browser will block it.
