# FreeZilo

Official website: [https://frezilo.pages.dev/](https://frezilo.pages.dev/)

FreeZilo is a static website with 20 free browser-based tools for images, text, calculations, QR codes, design, finance and developer utilities.

## Cloudflare Pages deployment

- Repository: `toolforgehub/frezilo`
- Production branch: `main`
- Framework preset: `None`
- Build command: leave empty
- Build output directory: `.` (the repository root)
- Production URL: `https://frezilo.pages.dev`

## Current tools

### PDF tools
- PDF Merger
- PDF Splitter

### Image tools
- Image Compressor
- Image Resizer
- Image Cropper

### Calculators
- Percentage Calculator
- Age Calculator
- Unit Converter
- EMI Calculator

### Security
- Password Generator

### Text tools
- Word Counter
- Character Counter
- Case Converter
- Text Cleaner
- Typing Speed Test

### Developer and SEO tools
- JSON Formatter & Validator
- URL Slug Generator
- CSV to JSON Converter

### Other utilities
- QR Code Generator
- Color Palette Generator

### Practical guides
- PDF merging and page-splitting guide
- QR code creation guide
- Image cropping and aspect-ratio guide
- CSV and JSON conversion guide
- EMI calculation guide

## Design and accessibility

- Responsive glass-style interface with shared navigation and footer.
- Searchable 18-tool directory with categories and featured tool cards.
- Four practical guides that link to their matching tools.
- Keyboard focus styles, skip links, semantic landmarks and reduced-motion support.
- Custom SVG favicon, web manifest and a branded 404 page.
- No external UI framework, font download or runtime CDN is required. The QR code and PDF processing libraries are bundled locally; see `THIRD_PARTY_NOTICES.md` for their license notices.

## Validation

A GitHub Actions workflow runs `node scripts/check-site.mjs` on pushes and pull requests to `main`. It checks page titles, descriptions, viewport metadata, canonical URLs, local references, JSON-LD syntax, inline JavaScript syntax, sitemap entries and tool links.

Run the same check locally with Node.js 20 or newer:

```bash
node scripts/check-site.mjs
```

## SEO and launch checklist

- Confirm the latest Cloudflare Pages deployment is successful and the public pages.dev site serves the current commit.
- Check every new tool's input, output, copy/download action and mobile layout before promotion.
- Use `GROWTH-PLAYBOOK.md` for a practical, policy-safe organic traffic and distribution workflow.
- Use `PROMOTION-STARTER.md` for ready-to-adapt social posts and campaign URLs.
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
