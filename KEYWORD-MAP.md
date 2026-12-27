# FreeZilo search-intent map

This map assigns one main search intent to each existing tool page and gives supporting phrases to use naturally in page copy, titles, relevant guides and internal-link anchors. These are **target query ideas**, not verified search-volume or difficulty metrics. Use actual Search Console impressions and clicks to refine them over time.

## Tool-page keyword targets

| Tool page | Primary search intent | Supporting query variations |
|---|---|---|
| /word-counter | free online word counter | count words online, word count for essay, count words and reading time |
| /character-counter | online character counter | count characters including spaces, character count for text, check text length |
| /case-converter | text case converter | uppercase converter, lowercase converter, title case converter, sentence case |
| /text-cleaner | online text cleaner | remove extra spaces, remove blank lines, clean copied text |
| /json-formatter | JSON formatter and validator | format JSON online, beautify JSON, minify JSON, validate JSON syntax |
| /slug-generator | URL slug generator | SEO-friendly slug generator, title to URL, create URL slug |
| /image-compressor | online image compressor | compress JPG online, compress PNG, compress WebP, reduce image file size |
| /image-resizer | online image resizer | resize image to pixels, resize JPG PNG WebP, change image dimensions |
| /percentage-calculator | percentage calculator | calculate percent of a number, percentage increase, percentage decrease |
| /age-calculator | age calculator | calculate exact age, age in years months and days, age on a date |
| /unit-converter | online unit converter | length converter, weight converter, temperature converter, volume converter |
| /password-generator | strong password generator | random password generator, secure password generator, generate password with symbols |
| /qr-code-generator | QR code generator | create QR code from URL, free QR code SVG, QR code for text |
| /image-cropper | online image cropper | crop photo online, square image crop, 16:9 image crop, portrait crop |
| /emi-calculator | EMI calculator | monthly loan payment calculator, home loan EMI estimate, car loan EMI |
| /typing-speed-test | typing speed test | 60 second typing test, WPM test, typing accuracy test |
| /color-palette-generator | color palette generator | HEX color palette, complementary color generator, analogous colour palette |
| /csv-json-converter | CSV to JSON converter | convert CSV to JSON, JSON to CSV, CSV online converter |
| /pdf-merger | PDF merger | merge PDF files online, combine multiple PDFs, join PDF pages |
| /pdf-splitter | PDF splitter | split PDF online, extract PDF pages, PDF page range extractor |

## Content and linking rules

1. Keep one main search intent per tool page. Do not create many near-identical pages for small keyword variations.
2. Explain the actual tool workflow, supported inputs and outputs, practical examples, privacy behavior and limitations. Do not promise capabilities the tool does not have.
3. Link to a related tool when it genuinely helps the next step (for example, crop → resize → compress; CSV → JSON formatter; PDF merge ↔ split).
4. Use descriptive anchor text that explains the destination. Keep links as normal HTML anchors with an href.
5. Build new guides only when they answer a distinct question in useful depth. Avoid doorway pages, keyword lists pasted into page copy, spun text and mass-generated near-duplicates.
6. Treat title and description as clear summaries for users, not a place to repeat every keyword.
7. Review Search Console query and page data periodically. Give priority to pages with impressions but low CTR, relevant queries ranking near page one, and pages that receive impressions for an intent the page does not answer well.

## Discovery without depending on sitemap fetch

- Keep every important tool reachable from the homepage and from relevant related-tool links.
- Keep navigation links in crawlable `<a href="...">` markup.
- Earn relevant mentions from genuine tutorials, communities and developer resources; do not buy spam links or use automated traffic.
- A sitemap can still be submitted as an optional discovery hint, but this strategy does not depend on its fetch status.
