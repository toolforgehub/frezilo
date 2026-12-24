# FreeZilo

Official website: [https://frezilo.pages.dev/](https://frezilo.pages.dev/)

FreeZilo is a static website with free browser-based image, text, calculator, security and developer utilities.

## Cloudflare Pages deployment

- Repository: `toolforgehub/frezilo`
- Production branch: `main`
- Framework preset: `None`
- Build command: leave empty
- Build output directory: `.` (the repository root)
- Production URL: `https://frezilo.pages.dev`

## Current tools

### Image tools
- Image Compressor
- Image Resizer

### Calculators
- Percentage Calculator
- Age Calculator
- Unit Converter

### Security
- Password Generator

### Text tools
- Word Counter
- Character Counter
- Case Converter
- Text Cleaner

### Developer and SEO tools
- JSON Formatter & Validator
- URL Slug Generator

## Design and accessibility

- Responsive glass-style interface with shared navigation and footer.
- Searchable tool directory with categories.
- Keyboard focus styles, skip links, semantic landmarks and reduced-motion support.
- Custom SVG favicon, web manifest and a branded 404 page.
- No external UI framework, font download or JavaScript dependency is required.

## Validation

A GitHub Actions workflow runs `node scripts/check-site.mjs` on pushes and pull requests to `main`. It checks page titles, descriptions, viewport metadata, canonical URLs, local references, JSON-LD syntax, inline JavaScript syntax, sitemap entries and tool links.

Run the same check locally with Node.js 20 or newer:

```bash
node scripts/check-site.mjs
```

## SEO and launch checklist

- Confirm the latest Cloudflare Pages deployment is successful and the public pages.dev site serves the current commit.
- Test every tool on desktop and mobile, especially image input/output formats and calculation edge cases.
- Verify the deployed canonical URLs, `robots.txt`, `sitemap.xml`, favicon and custom 404 page.
- Add the site to Google Search Console and submit `https://frezilo.pages.dev/sitemap.xml`.
- Monitor Page Indexing, Core Web Vitals, impressions, clicks and search queries in Search Console.
- Improve pages using real query data. Create genuinely helpful original examples and explanations; avoid keyword stuffing, doorway pages and mass-produced near-duplicate content.
- Earn relevant links through useful resources and legitimate outreach. Do not buy spam backlinks or use automated link schemes.
- Keep page titles and descriptions accurate and unique.

## Privacy and advertising

The current tools are designed to process their inputs in the browser. The hosting provider may still process technical delivery and security information; see `privacy.html`.

No advertising publisher script is included. Before adding an ad network, update the privacy and consent information and review the Content Security Policy in `_headers` so only the required, verified provider origins are allowed. Do not weaken the policy broadly or add unknown scripts.

## Contact and support

Use the public [GitHub Issues page](https://github.com/toolforgehub/frezilo/issues) to report bugs or suggest improvements. Do not post passwords, private information or sensitive content in public issues.
