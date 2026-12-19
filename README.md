# rudra-th.github.io

Source for **[rudra-th.github.io](https://rudra-th.github.io/)** — the personal index of Rudra Th (Rudra Thorat): 14 public projects in one flat list, main builds first, plus a toolkit, about and contact.

Hand-written HTML and CSS, self-hosted fonts, no framework, no build step, and a small vanilla JavaScript layer for feedback and scroll state. No third-party requests.

## Structure

- `index.html` — the single page: sticky header with a thin scroll-progress hairline, typographic hero with Flit's desktop and Android screenshots, flat index of all 14 projects (the six main builds first: Flit, Lockin, JEE Arena, QR Code It, WhatTheySee, Cadence), toolkit band, about, colophon and footer. Includes meta/Open Graph/Twitter tags, a Google Search Console verification tag, a Bing Webmaster Tools placeholder comment and JSON-LD (`WebSite`, `ProfilePage`, `Person`, `ItemList` with 14 entries).
  - Every project has public source on GitHub and shows a **Source** link alongside **Live build** where a live build exists (12 of 14).
  - Each card shows its real screenshot (or a quiet typographic plate for the two source-only projects), a kicker, three grounded highlights, platform, stack, a status marker and action buttons. JEE Focus Guard and Ombra are source-only and have no live link.
- `assets/site.css` — all styling and motion: near-black neutral ground, warm ivory type, hairline borders, responsive breakpoints at 1024/900/860/720/560/380px, fine-pointer hover effects, a one-time hero entrance and a `prefers-reduced-motion` fallback.
- `assets/site.js` — progressive enhancement only: header scrolled state, scroll-progress hairline, active nav link and the copy-email confirmation. Content stays visible and usable without JavaScript.
- `assets/fonts/` — Instrument Sans and Geist Mono (variable WOFF2, self-hosted, licences included).
- `assets/flit-desktop.webp`, `assets/flit-android.webp` — Flit 1.0.0 desktop and Android stills, shown in the hero.
- `assets/projects/*.webp` — real project screenshots (12 of 14 project cards). The 720×615 captures (Lockin, QR Code It) contain-fit inside the uniform 16:10 media frame.
- `favicon.svg`, `og.png` — monogram mark and 1200×630 share card in the same neutral palette.
- `robots.txt`, `sitemap.xml`, `llms.txt` — crawler and AI-readable discovery files.

The page loads no external images, fonts, scripts or trackers, and project screenshots are `loading="lazy"`.

## Deploy

Push to `main` of this repository, then in **Settings → Pages** choose **Deploy from a branch**, branch `main`, folder `/`. The `.nojekyll` file is included.

The Flit product site lives separately at `https://rudra-th.github.io/Flit/` and is deployed from the `Flit` repository, not from this one.

## Search engine verification

Google Search Console ownership for `https://rudra-th.github.io/` is separate from the existing `https://rudra-th.github.io/Flit/` property.

1. Add a **new URL-prefix property** in Search Console: `https://rudra-th.github.io/`.
2. Choose the **HTML tag** verification method.
3. Paste the meta tag Google gives you into the `<head>` of `index.html` where the verification comment is, commit and push, then click **Verify**.
4. Submit `https://rudra-th.github.io/sitemap.xml` and use **URL Inspection → Request indexing** for the homepage.

For Bing Webmaster Tools, either import from Google Search Console or add the site and paste the optional `msvalidate.01` meta tag in the same place.

## Updating the index

`index.html` is static; there is no generator to run. To add or change a project, edit:

1. Its `<article class="project-card">` in the flat list, keeping the main six builds first and the secondary builds after them.
2. The status counts and colophon snapshot (`14` projects, `12` live builds), the index note and `sitemap.xml` `lastmod`.
3. The `ItemList` JSON-LD block, keeping `position` values in the same order: a project with a live URL is a `SoftwareApplication` with `url` and `codeRepository`; a source-only project is a `SoftwareSourceCode` with `codeRepository` and no `url`. Only list public repositories.
4. `llms.txt` so the plain-text flat list matches.

Screenshots are 720×450 WebP captures (16:10); the two tall captures (Lockin, QR Code It) are 720×615 and use the `is-tall` contain fit. Flit stills come from the latest `docs/store/desktop-*.png` and `android-*.png` in the Flit repository. Keep new screenshots dark or neutral where possible so they sit calmly against the page.

To refresh `og.png`, render a 1200×630 browser viewport from a temporary HTML source using the same fonts and palette, and save it over `og.png`.
