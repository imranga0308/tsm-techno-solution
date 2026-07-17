# TSM Techno — Website

Static, framework-free website for TSM Techno Solution (tsmtechno.com). Nine HTML pages, one shared CSS file, one small JS file. No build step — every page opens directly in a browser via `file://` and deploys to any static host.

## Folder layout

```
website/
├── index.html          Homepage
├── consumables.html    Inks, makeup, filters, ribbons (P1)
├── spares.html         Spares by platform (P1)
├── service.html        Breakdown & remote support (P1)
├── amc.html            AMC plans, on-call, loaners (P1)
├── contact.html        Quote form + NAP + map slot (P1)
├── industries.html     Six industry sections (P2)
├── about.html          Story, workshop, team (P2)
├── resources.html      Article hub, 6 stubs (P3)
├── css/style.css       Single sitewide stylesheet
├── js/main.js          Nav, accordions, form validation
├── assets/             Logo SVGs (favicon = logo-symbol.svg)
├── robots.txt
├── sitemap.xml
└── STRATEGY.md         Strategy & CTA map
```

## How to deploy

Upload the contents of `website/` to the web root of any static host — shared hosting (cPanel `public_html/`), Netlify, Cloudflare Pages, GitHub Pages, S3, anything. There is nothing to compile.

1. Upload all files, preserving the folder structure (`css/`, `js/`, `assets/`).
2. Confirm `https://tsmtechno.com/` serves `index.html`.
3. Set up the redirects below (important — the old site's URLs must not 404).
4. Submit `https://tsmtechno.com/sitemap.xml` in Google Search Console.

### Redirect map (old site → new site)

Add 301 redirects. On Apache shared hosting, put this in `.htaccess` in the web root:

```apache
Redirect 301 /index.php    https://tsmtechno.com/
Redirect 301 /services.php https://tsmtechno.com/service.html
Redirect 301 /about.php    https://tsmtechno.com/about.html
Redirect 301 /contact.php  https://tsmtechno.com/contact.html
```

On Netlify, use a `_redirects` file instead:

```
/index.php    /                301
/services.php /service.html    301
/about.php    /about.html      301
/contact.php  /contact.html    301
```

## How to edit copy

Every page is plain HTML — open it in any editor and change the text between tags. Things to know:

- **Header, footer and mobile bottom bar are repeated on every page.** If you change a phone number or address, change it on all nine pages (search-and-replace the old value across the folder).
- **Phone numbers** appear as visible text and inside `tel:` / WhatsApp links. Update both.
- **WhatsApp links** contain URL-encoded prefilled text (`%20` = space). Edit the text after `&text=` and keep the encoding.
- **Titles and meta descriptions** are in each page's `<head>`. Keep titles ≤ 60 characters and descriptions ~150.
- **JSON-LD blocks** (the `<script type="application/ld+json">` in each head) contain the address, phone and hours in structured form — update these too if facts change, and re-check with https://validator.schema.org.

## Before launch — required edits

1. **GSTIN**: replace `GSTIN: [add GST number]` in every page's footer.
2. **Map embed**: in `contact.html`, replace the `.map-slot` placeholder with your Google Maps embed iframe (Google Maps → your listing → Share → Embed a map).
3. **Testimonials**: the three homepage quotes are marked as examples in HTML comments. Replace with real, permitted quotes or remove the section until you have them.
4. **Business hours**: pages say Mon–Sat 9:00–18:30. Correct if wrong (also in the JSON-LD `openingHoursSpecification`).
5. **Geo coordinates**: JSON-LD uses approximate Nagasandra coordinates (13.048, 77.501). Replace with your exact pin from Google Maps for best local SEO.

## Connecting the quote form

The form on `contact.html` currently validates input and then opens WhatsApp with the enquiry pre-filled — zero backend needed, works from day one.

To also receive enquiries by email, sign up for a form endpoint service (e.g. Formspree or Web3Forms, both have free tiers), then in `js/main.js` replace the WhatsApp block (marked with a comment) with a `fetch()` POST to your endpoint. Keep the validation code above it unchanged.

## Replacing photo placeholders

The site now ships with licensed stock photography (Unsplash/Pexels, free for commercial use) in `assets/img/`. Two spots still await the real plant photoshoot: the three team-member cards on the about page (dashed "Photo slot" blocks), and the workshop photos on the about page are stock stand-ins worth replacing with genuine shots. Replace each `<div class="photo-slot">…</div>` with:

```html
<img src="assets/photos/workshop-bench.jpg" alt="Engineer repairing a CIJ printer at the TSM workshop in Nagasandra" loading="lazy" style="border-radius:16px">
```

Use real, descriptive alt text; add `loading="lazy"` on every below-fold image; keep files under ~200 KB (export at 1200px wide, JPEG quality ~75).

## Adding resource articles

Each card on `resources.html` is a stub. To publish an article: copy any inner page as a template, write the article in the `<main>`, save it as e.g. `cij-not-printing.html`, then point the card's link to it, remove the "coming soon" chip, and add the URL to `sitemap.xml`.

## Brand quick reference

- Colors (aligned to the TSM Techno Solutions logo): navy `#0C2340` (primary), deep navy `#08182F` (footer/CTA band only), azure `#1E9BE0` (CTAs & accents), sky tint `#EEF4FB` (alternating sections), green `#16A34A` (availability signals only), WhatsApp green `#25D366` (WhatsApp buttons only), white/off-white backgrounds. Hex values sampled from the logo — centralized as tokens in `css/style.css` `:root`; replace with the designer's exact codes if a brand sheet exists.
- Fonts: Archivo (headings/buttons, 600–900) + Inter (body, 400–700), both Google Fonts. System fallback is built into the CSS.
- Logo: TSM Techno Solutions — dot-matrix + wordmark. Web masters in `assets/`: `logo-horizontal.png` (header), `logo-reversed.png` (dark footer), `logo-full.png` (with tagline), `og-image.png` (1200×630 social); dot-matrix favicon in `logo-symbol.svg`. Source artwork (`TSM logo.png`, `TSM with tag line.jpeg`) kept in the repo root.
- Voice: plant-floor direct. No "solutions for all your needs", no "elevate your brand". Buttons always say what the visitor gets.
- Legal: never claim OEM partnership. Approved phrasing: "experience across leading CIJ/TIJ platforms", "compatible consumables from an independent supplier".
