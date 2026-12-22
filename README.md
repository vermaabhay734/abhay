# Abhay Verma — Portfolio

Personal portfolio for **Abhay Verma**, Full Stack Developer specialising in **.NET Core**, **Angular**, and **SQL Server**, building with **Python**, **Generative AI**, and **Agentic AI**.

**Live site:** https://vermaabhay734.github.io/abhay/

## Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 with light/dark CSS custom properties (system preference by default + toggle)
- **Fonts:** Self-hosted Bricolage Grotesque (headings) and Instrument Sans (body) via `@fontsource-variable/*`
- **Icons:** `lucide-react` + minimal inline brand SVGs (no hotlinked external logos)
- **Contact Form:** EmailJS (`@emailjs/browser`) with client-side validation and spam honeypot
- **SEO & Rendering:** Build-time static SSR prerendering into `dist/index.html`, Person JSON-LD, Open Graph (`1200×630` card), sitemap, manifest, and SVG/PNG favicons
- **Deployment:** GitHub Pages (`gh-pages`) with Vite `base: '/abhay/'`

## Scripts

```bash
npm install            # Install dependencies
npm run dev            # Start local dev server
npm run typecheck      # Run strict TypeScript check
npm run build          # Typecheck, build client, SSR prerender dist/index.html
npm run preview        # Preview the built site locally under /abhay/
npm run deploy         # Build and publish dist/ to gh-pages
```

To regenerate optimized portrait WebP variants, icons, and the Open Graph card from `src/images/profile.png`:

```bash
node scripts/build-assets.mjs
```

## Content Structure

All copy and structured entries live under `src/data/`:

| File | Contents |
| --- | --- |
| `src/data/profile.ts` | Name, title, summary, proof points, navigation links, social links, EmailJS config |
| `src/data/products.ts` | Single array of live products (add one object to add a new app) |
| `src/data/work.ts` | Enterprise case studies (problem, what I built, result) |
| `src/data/experience.ts` | Cognizant roles and achievements timeline |
| `src/data/skills.ts` | Categorised skills matrix |
| `src/data/certification.ts` | Primary Anthropic certification + training list |
| `src/data/education.ts` | B.Tech degree details |
