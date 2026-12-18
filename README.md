# Dakota Lee: Astro theme

> **Free theme by [Flowmance](https://www.flowmance.com/?ref=github-dakota-lee).** Use it for personal and commercial sites (see [LICENSE](LICENSE)). Live demo: https://dakota-lee-astro.flowmance.com. More free and premium Astro themes, plus 1,000+ sections: [flowmance.com/astro-templates](https://www.flowmance.com/astro-templates?ref=github-dakota-lee).

A bold personal portfolio theme with projects, a blog, pricing and smooth Webflow-style motion. Built with Astro 7, static output, no UI framework at runtime.

- **Live demo:** https://dakota-lee-astro.flowmance.com
- **Made by:** Flowmance

## What's inside

- **Astro 7** (static output) with **TypeScript** and content collections (posts, projects).
- **GSAP 3** (ScrollTrigger, SplitText, CustomEase) replays every animation of the original design: the page-load intro, headline and text reveals, the custom cursor, scroll-driven image animations, hover states on cards and buttons and the navigation.
- **Unbounded** (variable), self-hosted through `@fontsource-variable` (Open Font License), the same family the original loads from Google Fonts.
- Lighthouse 92 to 100 in all four categories (performance 99 to 100, accessibility 96 to 100, best practices 100, SEO 92 to 100) on every page type, on phones and desktops; the lowest scores come from the original design: the "Read more" link text on the blog and posts (SEO 92) and the light caption text in the style guide's colour swatches.

## Requirements

- Node.js **22** (LTS): https://nodejs.org
- npm (comes with Node)

## Get started

1. Unzip the download and open a terminal in the `theme` folder.
2. Install the packages:
   ```
   npm install
   ```
3. Start the dev server and open http://localhost:4321:
   ```
   npm run dev
   ```

On a Mac you can instead double-click `START.command` (the first time: right-click > Open). It installs the packages if needed and starts the dev server.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with live reload |
| `npm run build` | Builds the static site into `dist/` |
| `npm run preview` | Serves `dist/` locally to check the build |
| `npm run check` | Type-checks the project (`astro check`) |

## First things to change

1. **Your URL and name:** `src/theme.config.ts`
   - `siteUrl`: your live address, no trailing slash. Used for canonical links, Open Graph tags, `sitemap-index.xml` and `robots.txt`.
   - `siteName`: shown after each page title. `homeTitle`: the home page's browser-tab title.
   - `description`: default meta description.
   - `smoothScroll`: off, like the original design (it uses the browser's own scrolling). `true` turns on Lenis.
   - `buyUrl`: optional purchase/"Get template" link used by demos. Leave it `""`.
2. **Contact details and social links:** the navigation (`src/components/shared/Navigation.astro`), the footer (`src/components/shared/Footer.astro`) and the Contact page (`src/components/sections/contact/`). The demo uses `example.com` addresses and root-domain social links.
3. **Logo and favicon:** the logo is an image in the navigation and footer (`public/assets/images/`); the favicon and touch icon are set in `src/data/site.json` (`public/favicon.ico` is the same icon for hosts' own pages).
4. **Forms:** forms show their success message without a server. To receive submissions, set the form's `action` to your form service's endpoint (Formspree, Basin, Netlify Forms or similar); the theme posts the form data there and shows the original success or error message.

## Pages

| Page | URL | File |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| Not Found | `/404` | `src/pages/404.astro` |
| Blog | `/blog` | `src/pages/blog.astro` |
| Licensing | `/licensing` | `src/pages/licensing.astro` |
| Pricing | `/pricing` | `src/pages/pricing.astro` |
| Style Guide | `/style-guide` | `src/pages/style-guide.astro` |
| Work | `/work` | `src/pages/work.astro` |
| Blog posts | `/post/<file name>` | `src/pages/post/[slug].astro` + `src/content/posts/` |
| Projects | `/project/<file name>` | `src/pages/project/[slug].astro` + `src/content/projects/` |

**Shop parts:** the original is a Webflow Ecommerce template. A static Astro site has no shop backend, so the cart opens as an empty cart and "Buy Now" leads to the Contact page. To sell plans online, point those buttons at your checkout (LemonSqueezy, Stripe Payment Links, Snipcart or similar) on the pricing page, and remove the cart from the navigation if you don't need it.

## Editing content

### Blog posts
One Markdown file per entry in `src/content/posts/`. The file name is the URL (`curating-a-workplace-that-inspires-all.md` → `/post/curating-a-workplace-that-inspires-all`).

- `title`
- `image`: Cover photo (also the card image).
- The Markdown/HTML body below the front matter is the article text.
- `cardDate`
- `cardCategory`
- `order`: position in lists (lower comes first).
- `related`: file names listed at the bottom of the page (empty = the next ones in order).
- `cards`: the crop each list shows (lists use their own image sizes); a new entry falls back to its main image.
- `draft: true` hides an entry.

To add one, copy an existing file, rename it and change the values. Images are paths in `public/`.

### Projects
One Markdown file per entry in `src/content/projects/`. The file name is the URL (`vision-spark.md` → `/project/vision-spark`).

- `title`
- `service`: Service line.
- `image`: Main photo (also the card image).
- `image2`: Second photo.
- The Markdown/HTML body below the front matter is the article text.
- `order`: position in lists (lower comes first).
- `related`: file names listed at the bottom of the page (empty = the next ones in order).
- `cards`: the crop each list shows (lists use their own image sizes); a new entry falls back to its main image.
- `draft: true` hides an entry.

To add one, copy an existing file, rename it and change the values. Images are paths in `public/`.

### Page text
Every page is split into small section components with the original HTML inside: `src/components/sections/<page>/`. Parts shared by every page are in `src/components/shared/`. Lists of entries are in `src/components/cms/` (the first card is the template for every entry).

## Animations and accessibility

- The animations replay the original Webflow interaction data (`src/data/ix/<page>.json`) with two small engines (`src/scripts/ix2.ts`, `src/scripts/ix3.ts`) on GSAP. Timing, easing, distances and trigger points are the original's. Each page loads only its own data.
- Elements that animate in stay hidden until their first frame is ready (`src/data/head/`), so nothing flashes on load. If a script fails, everything shows after 4 seconds.
- Visitors who prefer reduced motion get native scrolling.
- Styles: the original stylesheet is `src/styles/template.css` (colours and sizes as CSS variables near the top); additions are in `src/styles/theme.css`.

## Deploy

The build is a static folder (`dist/`). Any static host works.

- **Vercel:** import the repository, framework preset "Astro", build command `npm run build`, output `dist`, Node 22.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **Cloudflare Pages:** framework preset "Astro", build command `npm run build`, output `dist`.
- **Any host:** run `npm run build` and upload the contents of `dist/`.

Set `siteUrl` in `src/theme.config.ts` to your domain before the build.

## Credits

- Design: Flowmance (Dakota Lee template).
- Photos: as listed on the Licensing page of the theme (`/licensing`).
- Fonts: Unbounded (SIL Open Font License 1.1).
- Icons: Lucide (ISC) location pin in the same box and colour as the original icon.
- GSAP (Standard "no charge" licence), Astro (MIT), installed from npm (Lenis and lottie-web are installed too, unused by this design).

## Licence

See `LICENSE` (Flowmance License Agreement).
