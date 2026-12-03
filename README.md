# ElectroCompare - Static Electronics Comparison Site

A static electronics comparison website (English, global audience) built for ad revenue / affiliate monetization. It now includes a **Market Watch** workflow for regular manual market checks.

## What's included
- Responsive static HTML/CSS/JS site (no build step)
- Home page, comparisons listing, 3 sample comparison articles
- **Market Watch page** with update log, schedule, and check workflow
- "Last checked / Next check" status boxes on comparison pages
- Legal/info pages: About, Contact, Privacy Policy, Terms, Affiliate Disclosure
- AdSense placeholder slots
- `robots.txt` and `sitemap.xml`

## Automation status

### What is automatic now
- `.github/workflows/update-market.yml` runs **every Monday** (and can be run manually from GitHub Actions).
- `scripts/update-market.mjs` updates:
  - `data/market-data.json`
  - "Last Checked / Next Check" dates in HTML pages
  - `sitemap.xml` lastmod dates
- The workflow commits changes back to the repo automatically.

### What is NOT fully automatic yet
- **Real market/product research is not fully automatic.** The script does not magically know the best products/prices without a data source/API.
- To make real market checking automatic, connect a product/price API in `scripts/update-market.mjs` (e.g. SerpApi, affiliate network API, or your own data source) and store the API key as a GitHub Secret.

### Easiest setup (recommended)
1. Create a GitHub repo and upload this project.
2. In GitHub, enable **Actions** and **Pages** (Deploy from branch).
3. The weekly workflow will keep check dates/sitemap updated automatically.
4. When ready, add an API key as a GitHub Secret and extend `scripts/update-market.mjs` to fetch real market data.

## Quick setup before publishing
1. Replace `https://YOUR-DOMAIN.com` in all files with your real domain.
2. Replace `contact@example.com` with your real contact email.
3. Replace AdSense placeholders with your real ad code after approval.
4. Replace `Check price` `href="#"` links with your affiliate links.
5. Verify product specs/prices/availability before publishing.
6. Review Privacy Policy/Terms for your actual tools and jurisdiction.

## Weekly market-check workflow
1. Open each comparison page and check current prices, availability, and new models.
2. Update product picks, specs, pros/cons, and FAQs if needed.
3. Change the **Last Checked** and **Next Check** dates on that page.
4. Add an entry to `market-watch.html` update log.
5. Update `sitemap.xml` `<lastmod>` dates for changed pages.
6. Upload changed files to your hosting.

## Deploy (typical shared hosting / File Manager)
1. Log in to your hosting control panel (cPanel/hPanel/DirectAdmin).
2. Open **File Manager**.
3. Go to `public_html` (or your domain's web root).
4. Upload all site files/folders, keeping the same structure.
5. Make sure `index.html` is in the web root.
6. Enable SSL/HTTPS in the hosting panel.
7. Visit your domain and test all pages.

## Add a new comparison page
1. Copy one file from `comparisons/`.
2. Rename it (e.g. `best-gaming-monitors-2026.html`).
3. Update title, meta description, content, table, FAQs, and status dates.
4. Add the new page card/link in `comparisons/index.html` and optionally on `index.html`.
5. Add the URL to `sitemap.xml`.
6. Add an update entry to `market-watch.html`.
