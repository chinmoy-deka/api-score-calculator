# Free API Score Calculator — prototype v0.2

Initial system: Assam Assistant Professor selection, Government of Assam OM AHE.239/2021/68 (24 January 2022), referenced by the recruitment advertisement.

## Run

From this folder run `python -m http.server 8000` and open http://localhost:8000 . Do not open index.html directly as a file; JSON loading requires a web server. Run `node tests/scoring.test.mjs` to check scoring boundaries.

## Publish

Upload this folder to a GitHub repository and deploy to Cloudflare Pages with no build command and `/` as output directory (or upload the static folder directly). No database is needed.

## Important limitations

This is a working **prototype**, not an authoritative eligibility determination. The source advertisement and OM PDF are not distributed with this website. Validate each clause and any subsequent amendments before advertising it as accurate for all Assam recruitments. Academic thresholds, publication maxima, and 100-mark allocation are configured in `rules/assam-ap-2022.json`.

The following need particular review: postgraduate category relaxation; PhD and MPhil/MTech simultaneous award; degree recognition; eligible publications; teaching-experience institutions and proportional calculation. A score is still displayed but flagged as provisional. No candidate data is sent to the server. PDF export uses jsPDF loaded from a CDN, requiring internet for that feature.

## SEO and launch

The page includes descriptive title and meta description, social sharing metadata, WebApplication structured data, visible static explanatory content, and robots.txt. No meta keywords tag or invented search volume is used.

After choosing the actual public HTTPS domain, add a canonical link to index.html and og:url, create sitemap.xml containing the canonical homepage URL, and append its absolute URL to robots.txt as Sitemap: https://YOUR-ACTUAL-DOMAIN/sitemap.xml (replace the example before publishing). Submit the sitemap and inspect the homepage in Google Search Console. No placeholder canonical or sitemap is deployed in this package.

If the old PDF was previously published, delete it from the hosting deployment and verify its URL returns 404 or 410 rather than a fallback homepage. Remove it from any public repository history if necessary.

SEO references: https://developers.google.com/search/docs/fundamentals/seo-starter-guide and https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics .
