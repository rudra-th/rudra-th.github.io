# rudra-th.github.io

Source for **[rudra-th.github.io](https://rudra-th.github.io/)** — the personal index of Rudra Th (Rudra Thorat): 22 projects in four chapters, plus a toolbelt, about and contact.

Hand-written HTML and CSS, self-hosted fonts, no build step, no JavaScript, no third-party requests.

## Structure

- `index.html` — the single page: sticky header, editorial hero, scrolling project ticker, four-chapter index of all 22 projects, toolkit band, about, colophon and footer. Includes meta/Open Graph/Twitter tags, a Google Search Console verification placeholder comment and JSON-LD (`WebSite`, `ProfilePage`, `Person`, `ItemList` with 22 entries).
  - 14 projects have public source and show a **Source** link; on the 3 public repos with no live demo it is the only link.
  - 8 projects are private for now. The 5 that have a public live demo show **Live** plus a non-clickable “Source private” label; the other 3 show “Source private” only. No private repository URLs appear in the page, `llms.txt` or JSON-LD.
- `assets/site.css` — all styling and responsive breakpoints. No framework, no JS.
- `assets/fonts/` — Instrument Serif (regular + italic), Instrument Sans and Geist Mono (variable WOFF2, self-hosted, licences included).
- `assets/projects/*.webp` — real screenshots folded behind each entry's **Show screen** toggle (12 projects).
- `assets/flit-desktop.webp`, `assets/flit-android.webp` — Flit 1.0.0 desktop and Android stills, shown side by side inside the folded Flit preview.
- `favicon.svg`, `og.png` — brand mark and 1200×630 share card.
- `robots.txt`, `sitemap.xml`, `llms.txt` — crawler and AI-readable discovery files.

No screenshot is visible on load: `<details>` toggles keep the page text-first, and all preview images are `loading="lazy"`.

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

1. The entry in the correct chapter (`Study & focus`, `Transfer & privacy`, `Media & tools`, `Play & experiments`) and its chapter count in the chapter label.
2. The scrolling ticker names if needed.
3. The `<dl class="facts">` totals, the index note, the colophon snapshot and `sitemap.xml` `lastmod`.
4. The `ItemList` JSON-LD block: a public repo with a live URL is a `SoftwareApplication` with `url` and `codeRepository`; a public repo with no live URL is a `SoftwareSourceCode`; a private project with a live URL is a `SoftwareApplication` with `url` but no `codeRepository`; a private experiment with no live URL is a `CreativeWork`. Never add private repository URLs.
   - Source links in the entry markup mirror the same rule: private projects get `<span class="entry-link is-private">Source private</span>` instead of an `<a>`.
5. `llms.txt` so the plain-text index matches — it also says “Source private for now” and never links private repos.

Screenshots are 720×450 WebP captures (16:10); the two wide captures (Lockin, QR Code It) are 720×615. Flit stills come from the latest `docs/store/desktop-*.png` and `android-*.png` in the Flit repository.

To refresh `og.png`, render a 1200×630 browser viewport from a temporary HTML source using the same fonts, and save it over `og.png`.
