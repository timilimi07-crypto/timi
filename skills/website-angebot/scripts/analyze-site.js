#!/usr/bin/env node
// Analysiert eine Website für die Preiseinschätzung.
// Aufruf: node analyze-site.js <url> <ausgabe-ordner> [max-seiten]
// Ergebnis: <ausgabe-ordner>/analyse.json plus Screenshots (desktop.png, handy.png)

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const startUrl = process.argv[2];
const outDir = process.argv[3] || './analyse';
const maxPages = parseInt(process.argv[4] || '15', 10);
if (!startUrl) {
  console.error('Aufruf: node analyze-site.js <url> <ausgabe-ordner> [max-seiten]');
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

async function load(page, url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(1500);
      return res;
    } catch (e) {
      if (i === 2) throw e;
      await page.waitForTimeout(2000);
    }
  }
}

// Läuft im Browser: sammelt alles, was den Aufwand einer Seite verrät.
function inspect() {
  const txt = (document.body.innerText || '').replace(/\s+/g, ' ').trim();
  const html = document.documentElement.outerHTML;
  const scripts = [...document.scripts].map(s => s.src || '').filter(Boolean);
  const scriptText = [...document.scripts].map(s => s.textContent || '').join('\n');
  const css = [...document.styleSheets].map(s => { try { return [...s.cssRules].map(r => r.cssText).join('\n'); } catch { return ''; } }).join('\n');
  const all = html + '\n' + scriptText;
  const has = re => re.test(all);
  const sections = document.querySelectorAll('section, main > div, [class*="section"]').length;
  const links = [...document.querySelectorAll('a[href]')].map(a => a.href);
  return {
    title: document.title,
    words: txt ? txt.split(' ').length : 0,
    headings: [...document.querySelectorAll('h1,h2,h3')].map(h => h.innerText.trim()).filter(Boolean).slice(0, 40),
    sections,
    images: document.querySelectorAll('img, picture').length + [...document.querySelectorAll('div,section,header,figure,span,a')].filter(e => getComputedStyle(e).backgroundImage.includes('url(')).length,
    videos: document.querySelectorAll('video, iframe[src*="youtube"], iframe[src*="vimeo"]').length,
    forms: document.querySelectorAll('form').length,
    inputs: document.querySelectorAll('form input:not([type=hidden]), form textarea, form select').length,
    canvas: document.querySelectorAll('canvas').length,
    iframes: [...document.querySelectorAll('iframe')].map(f => f.src).slice(0, 10),
    links,
    features: {
      threejs: has(/three(\.module)?(\.min)?\.js|THREE\.|WebGLRenderer/),
      gsap: has(/gsap|ScrollTrigger/),
      lenisOderSmoothScroll: has(/lenis|locomotive/i),
      scrollAnimationen: has(/IntersectionObserver/) || /@keyframes|animation:/.test(css),
      stickyScroll: /position:\s*sticky/.test(css),
      slider: has(/swiper|splide|slick|glide|carousel|slider|slideshow/i),
      karte: has(/maps\.google|google\.com\/maps|openstreetmap|leaflet|mapbox/i),
      oeffnungszeitenLive: has(/Europe\/Berlin|geöffnet|geoeffnet|jetzt offen/i),
      telLinks: document.querySelectorAll('a[href^="tel:"]').length,
      mailLinks: document.querySelectorAll('a[href^="mailto:"]').length,
      shop: has(/shopify|woocommerce|add-to-cart|warenkorb|cart\.js/i),
      buchung: has(/calendly|booking|termin(buchung|vereinbar)|reservier|opentable|quandoo|treatwell|resmio/i),
      speisekarte: /speisekarte|menü|menu/i.test(txt),
      karriere: /karriere|ausbildung|azubi|stellenangebot|jobs?\b|bewerb/i.test(txt),
      bewertungen: /bewertung|rezension|sterne|google reviews/i.test(txt),
      cookieBanner: has(/cookie(consent|bot|banner)|usercentrics|borlabs/i),
      mehrsprachig: document.querySelectorAll('link[hreflang]').length > 0 || /\b(EN|DE)\s*\|\s*(DE|EN)\b/.test(txt),
      impressum: /impressum/i.test(txt),
      datenschutz: /datenschutz/i.test(txt),
      eigeneSchriften: /@font-face/.test(css),
      googleFontsExtern: has(/fonts\.googleapis\.com/),
    },
    scripts: scripts.slice(0, 30),
    text: txt.slice(0, 4000),
  };
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const origin = new URL(startUrl).origin;
  const queue = [startUrl];
  const seen = new Set();
  const pages = [];

  while (queue.length && pages.length < maxPages) {
    const url = queue.shift().split('#')[0];
    if (seen.has(url)) continue;
    seen.add(url);
    try {
      const res = await load(page, url);
      if (!res || res.status() >= 400) continue;
      const data = await page.evaluate(inspect);
      const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      pages.push({ url, pageHeight, ...data, links: undefined });
      for (const l of data.links) {
        try {
          const u = new URL(l);
          const clean = (u.origin + u.pathname).replace(/\/$/, '') || u.origin;
          if (u.origin === origin && !seen.has(clean) && !/\.(pdf|jpe?g|png|webp|zip)$/i.test(u.pathname)) queue.push(clean);
        } catch {}
      }
    } catch (e) {
      pages.push({ url, fehler: String(e.message || e).slice(0, 200) });
    }
  }

  // Screenshots der Startseite: Desktop und Handy, plus Überbreiten-Check auf dem Handy.
  // Erst warten, bis Ladebildschirme/Intro-Animationen durch sind.
  await load(page, startUrl);
  await page.waitForTimeout(4500);
  await page.screenshot({ path: path.join(outDir, 'desktop.png') });
  // Drei Ausschnitte weiter unten, damit man Effekte und Inhalte sieht.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (const [i, f] of [[1, 0.25], [2, 0.5], [3, 0.75]]) {
    await page.evaluate(y => window.scrollTo(0, y), Math.round(h * f));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, `desktop-${i}.png`) });
  }
  const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const mp = await mob.newPage();
  await load(mp, startUrl);
  await mp.waitForTimeout(4500);
  await mp.screenshot({ path: path.join(outDir, 'handy.png') });
  const handy = await mp.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, viewport: window.innerWidth, hoehe: document.documentElement.scrollHeight }));

  const ok = pages.filter(p => !p.fehler);
  const feat = {};
  for (const p of ok) for (const [k, v] of Object.entries(p.features)) feat[k] = feat[k] || v;
  const summary = {
    url: startUrl,
    analysiertAm: new Date().toISOString().slice(0, 10),
    seitenGefunden: ok.length,
    seiten: ok.map(p => ({ url: p.url, title: p.title, words: p.words, sections: p.sections, images: p.images, forms: p.forms, hoehePx: p.pageHeight })),
    gesamt: {
      woerter: ok.reduce((a, p) => a + p.words, 0),
      bilder: ok.reduce((a, p) => a + p.images, 0),
      formulare: ok.reduce((a, p) => a + p.forms, 0),
      abschnitteStartseite: ok[0] ? ok[0].sections : 0,
      startseiteHoehePx: ok[0] ? ok[0].pageHeight : 0,
    },
    features: feat,
    handy: { ...handy, ueberbreite: handy.scrollWidth > handy.viewport + 1 },
    startseite: ok[0] ? { title: ok[0].title, headings: ok[0].headings, text: ok[0].text, iframes: ok[0].iframes, scripts: ok[0].scripts } : null,
    fehlerseiten: pages.filter(p => p.fehler),
  };
  fs.writeFileSync(path.join(outDir, 'analyse.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify({ seiten: summary.seitenGefunden, gesamt: summary.gesamt, features: feat, handy: summary.handy }, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
