# FreeZilo: organic growth playbook

This project is a static, browser-first toolbox. The goal is to attract visitors who are actively searching for a specific utility, help them complete the task quickly, and earn repeat visits through reliable tools and useful guides.

## What is live in the repository

20 tools currently target distinct needs: PDF merging, PDF page splitting, image compression, image resizing, image cropping, percentage calculation, age calculation, unit conversion, EMI estimation, password generation, QR code creation, color palettes, typing speed practice, CSV/JSON conversion, word counting, character counting, case conversion, text cleanup, JSON formatting and URL slug generation.

The recently added tools were chosen because current online-tools roundups and utility catalogues repeatedly feature QR generators, image crop/edit utilities, finance calculators and typing practice. This is directional market research, not verified keyword-volume data. Use Search Console query data to decide which topics deserve more work.

## Published supporting guides

- `/pdf-merge-split-guide` — merge documents or extract PDF page ranges.
- `/qr-code-guide` — create and safely test QR codes.
- `/image-cropping-guide` — choose image aspect ratios for common layouts.
- `/csv-json-guide` — understand headers, quotes and file conversion.
- `/emi-calculator-guide` — learn the reducing-balance EMI formula and its limits.

Each guide links to a matching tool and related pages. Keep guides updated when tool behavior changes.

## Technical launch checklist

1. Deploy the newest `main` commit to Cloudflare Pages. The configured output directory is the repository root (`.`), with no build command.
2. Check these public URLs after deployment:
   - `https://frezilo.pages.dev/`
   - `https://frezilo.pages.dev/robots.txt`
   - `https://frezilo.pages.dev/sitemap.xml`
   - `https://frezilo.pages.dev/qr-code-generator`
   - `https://frezilo.pages.dev/image-cropper`
3. In Google Search Console, use URL Inspection for the homepage and submit the sitemap once. Avoid repeatedly requesting indexing: Google applies daily quotas and crawling is not guaranteed.
4. Inspect Page Indexing for canonical, redirect, not-found and crawled-not-indexed states. Use the exact live URL in the property.
5. Run PageSpeed Insights on the homepage and each high-priority tool page, once for mobile and once for desktop. Save the scores and field-data availability before changing code.
6. Check the favicon URL directly. Google may take time to refresh the favicon or site name after recrawling.

## Priority keyword clusters

| Tool page | Primary intent | Related searches to observe |
|---|---|---|
| /pdf-merger | merge PDF files online | combine PDF, join documents |
| /pdf-splitter | split PDF online | extract PDF pages, split by page range |
| /qr-code-generator | free QR code generator | QR code for URL, text QR, Wi-Fi QR |
| /image-cropper | image cropper online | crop image square, 4:5 crop, 16:9 crop |
| /image-compressor | image compressor | compress JPG, reduce image size, WebP compressor |
| /image-resizer | image resizer | resize image pixels, resize photo online |
| /emi-calculator | EMI calculator | monthly loan payment, home loan EMI |
| /typing-speed-test | typing speed test | typing test 60 seconds, WPM test |
| /color-palette-generator | color palette generator | HEX palette, complementary colors, CSS gradient |
| /csv-json-converter | CSV to JSON converter | JSON to CSV, CSV parser online |
| /word-counter | word counter | character count, reading time |
| /json-formatter | JSON formatter | JSON validator, JSON beautifier |
| /password-generator | password generator | random password, strong password |

These are page-targeting themes, not claims about exact search volume or ranking difficulty. Avoid putting every synonym into every page. Keep one clear main intent per page and use related terms only where they help explain the actual feature.

## Four-week publishing and distribution routine

### Week 1 — verify and baseline
- Confirm the latest deployment, mobile usability and tool outputs.
- Submit the sitemap in Search Console and inspect key URLs.
- Record current impressions, clicks, CTR and average position by page/query.
- Add the site to a simple spreadsheet: date, page, query, impressions, clicks, CTR, position and next action.

### Week 2 — teach one useful task
- Publish or improve one detailed guide around a real task: QR codes for a small business, cropping images for common layouts, cleaning CSV exports, or understanding EMI calculations.
- Include original screenshots or examples captured from the working tool, not stock decoration.
- Link the guide to the exact tool and link back from the tool's guide section.
- Share one genuinely useful tip with a relevant community only where self-promotion is allowed.

### Week 3 — community distribution
- Prepare one short demo for each priority tool (a before/after image crop, a QR scan demo, a sample CSV conversion, or an EMI example).
- Share in relevant Facebook groups, forums, Discord communities or subreddits only when the post answers a real question and the community permits links.
- On Quora or similar Q&A sites, answer the question fully first. Add a tool link only when it genuinely helps the reader; do not paste duplicate promotional answers.
- Create Pinterest pins for visual tools such as image cropper and color palette generator, linking directly to the relevant page.

### Week 4 — earn relevant references
- Contact small web-design, teacher, developer and productivity blogs with a specific suggestion: a free utility their audience may find useful.
- Offer an original guide, comparison, or worked example rather than asking for a generic backlink.
- Find broken or outdated links to comparable free utilities and suggest the matching FreeZilo tool only if it is a relevant replacement.
- Review Search Console queries and improve pages that receive impressions but have low CTR or do not fully answer the search intent.

Repeat the cycle. Publish fewer, better pages rather than dozens of near-identical keyword pages.

## Ready-to-adapt launch messages

### Community post
"I made a small browser-based [tool name] for [specific task]. It runs in the browser, so you can try it without creating an account. I would appreciate feedback on the workflow or anything that does not work on mobile: https://frezilo.pages.dev/[tool-path]"

Use this only in communities where sharing your own project is allowed. Disclose that you made it.

### Helpful answer
"One way to do this is to [briefly explain the actual steps]. I also built a small free tool that handles this task in the browser: https://frezilo.pages.dev/[tool-path]. Check the output before using it for important work."

Do not use the same answer repeatedly or post links in unrelated threads.

## Campaign tracking

Use campaign-tagged links for distribution posts so that visits can be attributed when an analytics system is connected. Example:

`https://frezilo.pages.dev/qr-code-generator?utm_source=facebook&utm_medium=community&utm_campaign=qr_launch`

Change `utm_source`, `utm_medium` and `utm_campaign` to match the real placement. Do not add personal data to campaign parameters.

## Analytics and privacy

- Cloudflare Web Analytics can be enabled from the Cloudflare dashboard. Add only the official snippet generated for the FreeZilo Pages project; do not copy analytics tokens from another property.
- Keep the current browser-first privacy claims accurate. QR generation, text conversion, color palette creation and calculators run locally. Image work uses the browser's local canvas.
- Do not add ad tags, tracking scripts or third-party libraries without reviewing the privacy notice and Content Security Policy in `_headers`.
- Analytics will show visits and page views, but it does not create traffic. Distribution and useful search results bring people to the site.

## What not to do

- No bots, traffic exchanges, forced redirects, auto-refresh visits or paid click schemes.
- Do not ask people to click ads or use misleading buttons.
- Do not buy bulk backlinks, use automated comment spam or create doorway pages.
- Do not promise an exact Google position or visitor count. Search engines control crawling and ranking.

## Sources used for tool selection and SEO approach

- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google site names: https://developers.google.com/search/docs/appearance/site-names
- Google favicon guidance: https://developers.google.com/search/docs/appearance/favicon-in-search
- Current utility-category examples and trend roundups: https://toolively.com/popular and https://jobbit.uk/en/blog/free-online-tools-most-googled-2026

Third-party popularity lists are illustrative rather than independent keyword-volume measurements. Validate opportunities using Search Console data and, where possible, a keyword research dataset for the target country.
