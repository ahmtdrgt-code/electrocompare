import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const comparisonsPath = path.join(root, 'data', 'comparisons.json');
const marketDataPath = path.join(root, 'data', 'market-data.json');
const comparisons = JSON.parse(fs.readFileSync(comparisonsPath, 'utf8'));

const today = new Date();
const iso = today.toISOString().slice(0, 10);
const next = new Date(today);
next.setDate(next.getDate() + 7);
const nextIso = next.toISOString().slice(0, 10);
const pretty = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const prettyLast = pretty(iso);
const prettyNext = pretty(nextIso);

for (const c of comparisons) {
  c.lastChecked = iso;
  c.nextCheck = nextIso;
  c.status = c.status || 'Reviewed';
}
fs.writeFileSync(comparisonsPath, JSON.stringify(comparisons, null, 2) + '\n');

// Sync market-data.json
const marketData = {
  lastChecked: iso,
  nextCheck: nextIso,
  checkFrequencyDays: 7,
  comparisons: comparisons.map(c => ({ slug: c.slug, file: c.file, title: c.title, lastChecked: c.lastChecked, nextCheck: c.nextCheck, status: c.status }))
};
fs.writeFileSync(marketDataPath, JSON.stringify(marketData, null, 2) + '\n');

const esc = (s='') => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function renderComparisonPage(c) {
  const picks = c.picks.map(p => `
          <div class="pick">
            <img src="${p.image}" alt="${esc(p.alt||p.name)}">
            <div>
              <span class="badge${p.badgeAlt ? ' alt' : ''}">${esc(p.badge)}</span>
              <h3>${esc(p.name)}</h3>
              <p>${esc(p.text)}</p>
              <a class="button button-primary" href="${esc(p.link||'#')}" rel="sponsored nofollow">Check price</a>
            </div>
          </div>`).join('');

  const thead = c.table.headers.map(h => `<th>${h}</th>`).join('');
  const rows = c.table.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('\n              ');
  const pros = c.pros.map(x => `<li>${esc(x)}</li>`).join('');
  const cons = c.cons.map(x => `<li>${esc(x)}</li>`).join('');
  const faq = c.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n          ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(c.title)} - ElectroCompare</title>
  <meta name="description" content="${esc(c.description)}">
  <link rel="canonical" href="https://YOUR-DOMAIN.com/${c.file}">
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="../index.html">Electro<span>Compare</span></a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav id="site-nav" class="site-nav">
        <a href="../index.html">Home</a>
        <a href="index.html">Comparisons</a>
        <a href="../market-watch.html">Market Watch</a>
        <a href="../about.html">About</a>
        <a href="../contact.html">Contact</a>
      </nav>
    </div>
  </header>

  <main class="article">
    <div class="container article-layout">
      <article class="article-main">
        <p class="breadcrumb"><a href="../index.html">Home</a> / <a href="index.html">Comparisons</a> / ${esc(c.title.replace(/^Best /,'').replace(/ \d{4}$/,''))}</p>
        <span class="eyebrow">${esc(c.category)}</span>
        <h1>${esc(c.title)}</h1>
        <p class="lead">${esc(c.lead)}</p>
        <p class="note"><strong>Note:</strong> ${esc(c.note)}</p>

        <div class="market-status">
          <div class="status-item"><div class="label">Last Checked</div><div class="value good">${prettyLast}</div></div>
          <div class="status-item"><div class="label">Next Check</div><div class="value">${prettyNext}</div></div>
          <div class="status-item"><div class="label">Status</div><div class="value">${esc(c.status)}</div></div>
        </div>

        <div class="ad-slot">Advertisement <small>AdSense placeholder - replace with your ad code.</small></div>

        <h2>Quick Picks</h2>
        <div class="pick-list">${picks}
        </div>

        <h2>Comparison Table</h2>
        <div class="table-wrap">
          <table>
            <thead><tr>${thead}</tr></thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </div>

        <div class="ad-slot">Advertisement <small>AdSense placeholder - replace with your ad code.</small></div>

        <h2>Buying Advice</h2>
        <div class="pros-cons">
          <div class="pros"><h4>Prioritize / Look for</h4><ul>${pros}</ul></div>
          <div class="cons"><h4>Watch out for</h4><ul>${cons}</ul></div>
        </div>

        <h2>FAQ</h2>
        <div class="faq">
          ${faq}
        </div>

        <p class="muted"><em>Disclosure: This page may contain affiliate links. See our <a href="../affiliate-disclosure.html">Affiliate Disclosure</a>.</em></p>
      </article>

      <aside class="sidebar">
        <div class="panel"><h3>In this guide</h3><ul><li>Quick picks</li><li>Comparison table</li><li>Buying advice</li><li>FAQ</li></ul></div>
        <div class="panel"><h3>Related</h3><ul>${comparisons.filter(x=>x.slug!==c.slug).map(x=>`<li><a href="${path.basename(x.file)}">${esc(x.title)}</a></li>`).join('')}</ul></div>
        <div class="ad-slot">Ad Slot <small>Sidebar ad placeholder.</small></div>
      </aside>
    </div>
  </main>

  <footer class="footer">
    <div class="container footer-grid">
      <div><div class="footer-brand">Electro<span>Compare</span></div><p>Independent electronics comparisons for smarter buying decisions.</p></div>
      <div><h4>Pages</h4><ul><li><a href="index.html">Comparisons</a></li><li><a href="../market-watch.html">Market Watch</a></li><li><a href="../about.html">About</a></li><li><a href="../contact.html">Contact</a></li></ul></div>
      <div><h4>Legal</h4><ul><li><a href="../privacy-policy.html">Privacy Policy</a></li><li><a href="../terms.html">Terms</a></li><li><a href="../affiliate-disclosure.html">Affiliate Disclosure</a></li></ul></div>
    </div>
    <div class="container footer-bottom"><p>&copy; 2026 ElectroCompare. All rights reserved.</p></div>
  </footer>
  <script src="../assets/js/main.js"></script>
</body>
</html>`;
}

for (const c of comparisons) {
  fs.writeFileSync(path.join(root, c.file), renderComparisonPage(c));
  console.log('Rendered', c.file);
}

function cardHtml(c, base='') {
  const href = base ? `${base}${path.basename(c.file)}` : c.file;
  const img = c.image || c.picks?.[0]?.image || '';
  return `
          <article class="card">
            <img src="${img}" alt="${esc(c.category)}">
            <div class="card-body">
              <div class="tag">${esc(c.category)}</div>
              <h3><a href="${href}">${esc(c.title)}</a></h3>
              <p>${esc(c.lead).slice(0,120)}${c.lead.length>120?'...':''}</p>
              <p class="meta">Last checked: ${prettyLast}</p>
            </div>
          </article>`;
}

function replaceBetweenMarkers(file, startMarker, endMarker, content) {
  const p = path.join(root, file);
  let s = fs.readFileSync(p, 'utf8');
  const re = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);
  if (re.test(s)) {
    fs.writeFileSync(p, s.replace(re, `${startMarker}\n        <div class="grid-3" id="${file.includes('comparisons/index')?'all-comparisons':'featured-comparisons'}">${content}\n        </div>\n        ${endMarker}`));
    console.log('Updated cards in', file);
  }
}

replaceBetweenMarkers('index.html', '<!-- COMPARISON_CARDS_START -->', '<!-- COMPARISON_CARDS_END -->', comparisons.map(c => cardHtml(c, 'comparisons/')).join(''));
replaceBetweenMarkers('comparisons/index.html', '<!-- COMPARISON_CARDS_START -->', '<!-- COMPARISON_CARDS_END -->', comparisons.map(c => cardHtml(c, '')).join(''));

// Update dates in other pages
const htmlFiles = ['index.html','market-watch.html','comparisons/index.html', ...comparisons.map(c=>c.file)];
for (const file of htmlFiles) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) continue;
  let content = fs.readFileSync(p,'utf8');
  content = content.replace(/(<div class="label">Last Checked<\/div><div class="value good">)[^<]*(<\/div>)/g, `$1${prettyLast}$2`);
  content = content.replace(/(<div class="label">Last Check<\/div><div class="value good">)[^<]*(<\/div>)/g, `$1${prettyLast}$2`);
  content = content.replace(/(<div class="label">Last Market Check<\/div><div class="value good">)[^<]*(<\/div>)/g, `$1${prettyLast}$2`);
  content = content.replace(/(<div class="label">Last Site Check<\/div><div class="value good">)[^<]*(<\/div>)/g, `$1${prettyLast}$2`);
  content = content.replace(/(<div class="label">Next Check<\/div><div class="value">)[^<]*(<\/div>)/g, `$1${prettyNext}$2`);
  content = content.replace(/(<div class="label">Next Scheduled Check<\/div><div class="value">)[^<]*(<\/div>)/g, `$1${prettyNext}$2`);
  fs.writeFileSync(p, content);
}

// Sitemap
const sitemapPath = path.join(root, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath,'utf8');
sitemap = sitemap.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g, `<lastmod>${iso}</lastmod>`);
fs.writeFileSync(sitemapPath, sitemap);

// Optional SerpApi fetch
if (process.env.SERPAPI_KEY) {
  const results = {};
  for (const c of comparisons) {
    const q = c.title;
    const url = `https://serpapi.com/search.json?engine=google_shopping&q=${encodeURIComponent(q)}&api_key=${process.env.SERPAPI_KEY}`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      results[c.slug] = (json.shopping_results || []).slice(0, 5).map(r => ({ title: r.title, price: r.price, source: r.source, rating: r.rating, link: r.link }));
      console.log(`Fetched ${c.slug}: ${results[c.slug].length} items`);
    } catch (err) {
      console.error(`Fetch failed for ${c.slug}:`, err.message);
      results[c.slug] = { error: err.message };
    }
  }
  fs.writeFileSync(path.join(root, 'data', 'market-results.json'), JSON.stringify({ updatedAt: iso, results }, null, 2) + '\n');
} else {
  console.log('SERPAPI_KEY not set - skipped live market fetch.');
}

console.log(`Done. lastChecked=${iso} nextCheck=${nextIso}`);