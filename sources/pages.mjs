// Fabrique les pages produit partageables (p/<nom>/), leur image de partage (p/img/<nom>.jpg), l'image de partage du site (og.jpg) et sitemap.xml.
// Noms, descriptions, tailles et prix sont lus sur le vrai site (la boutique telle qu'elle s'affiche) : relancer après chaque changement de produit ou de prix.
//   node sources/pages.mjs        (depuis la racine du dépôt, après sources/construire.mjs ; il faut playwright)
import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs'; import http from 'http'; import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
const BASE = 'https://nomeo-atelier.com', R = process.cwd(), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let p = path.join(R, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : d); }); }).listen(8772), L = 'http://localhost:8772/';
const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1300, height: 900 }, locale: 'fr-FR' }), p = await c.newPage(); await p.goto(L); await p.waitForSelector('#shop-tout h3', { timeout: 20000 }); await p.waitForTimeout(1500);
const ADR = new Function('return ' + fs.readFileSync('sources/ui.js', 'utf8').match(/var ADRESSES = (\{[\s\S]*?\});/)[1])();
const brut = await p.evaluate(() => [...document.querySelectorAll('#shop-tout>*')].map(c => ({ id: c.dataset.pk ? 'pack-' + c.dataset.pk : c.dataset.id || c.dataset.vit, vit: !!c.dataset.vit, t: c.querySelector('h3').textContent.trim(), px: (c.querySelector('.sp-p').textContent.match(/\d+,\d\d/) || [''])[0], des: /^dès/.test(c.querySelector('.sp-p').textContent.trim()), d: (c.querySelector('.sp-d') || {}).textContent || '', s: [...c.querySelectorAll('.sp-s label')].map(l => { const k = [...l.querySelectorAll('*')].filter(e => !e.children.length && e.tagName !== 'INPUT').map(e => e.textContent.trim()).filter(Boolean); if (!/\d,\d\d\s*€$/.test(k.at(-1) || '')) throw new Error('prix de taille introuvable : ' + l.outerHTML); return k; }), img: [...c.querySelectorAll('img')].map(i => i.getAttribute('src')) })));
const OUTILS = { tete: ['porte-cles-tete', '/#tete', 'Créer ma tête', 'Votre tête, ou celle d’un proche, en porte-clés. Vous choisissez la peau, la coiffure, la barbe, les lunettes et l’accessoire, et vous la voyez tourner en 3D avant de commander. Les yeux sont peints à la main.'], portrait: ['portrait-lumineux', '/#portrait', 'Choisir ma photo', 'Votre photo en relief dans une plaque fine. Éteinte, elle est blanche. Allumez la lumière derrière, et la photo apparaît. Trois tailles, avec ou sans boîte lumineuse.'], pays: ['porte-cles-pays', '/#pays', 'Choisir mon pays', 'Le contour et les montagnes de votre pays en relief, jaune sur socle noir, avec son anneau. 232 pays et territoires au choix.'], creation: ['votre-modele', '/#creer', 'Dessiner mon modèle', 'Posez du texte, des formes, une boule, un cône ou un trou d’attache sur une plaque. L’outil vérifie en direct que la pièce est imprimable, et vous la recevez imprimée en deux couleurs.'] };
const P = brut.map(x => { const o = OUTILS[x.id]; return { ...x, nom: o ? o[0] : ADR[x.id], lien: o ? o[1] : '/#' + ADR[x.id], bouton: o ? o[2] : /^pack/.test(x.id) ? 'Composer le pack' : 'Personnaliser', d: (o ? o[3] : x.d).replace(/\s+/g, ' ').trim(), plein: /v-portrait/.test(x.img[0]) }; }).filter(x => x.nom);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), v = crypto.createHash('sha256').update(fs.readFileSync('css/page.css')).digest('hex').slice(0, 8), eur = s => s + '&nbsp;€';
const home = fs.readFileSync('index.html', 'utf8'), i0 = home.indexOf('<svg class="mark"'), LOGO = home.slice(i0, home.indexOf('</a>', i0)), liv = JSON.parse(fs.readFileSync('livraison.json', 'utf8')), port = (liv.cents / 100).toFixed(2).replace('.', ','), seuil = liv.gratuitDes / 100, delai = fs.readFileSync('sources/ui.js', 'utf8').match(/\bdelai: "([^"]+)"/)[1];
fs.rmSync('p', { recursive: true, force: true }); fs.mkdirSync('p/img', { recursive: true });
const court = s => { const f = s.split(/(?<=[.!?]) /); let r = ''; for (const x of f) { if ((r + x).length > 158) break; r += (r ? ' ' : '') + x; } return r || s.slice(0, 155) + '…'; };
for (const [k, x] of P.entries()) {
  const ap = x.s.length ? x.s.map(s => parseFloat(s.at(-1).replace(',', '.'))) : [parseFloat(x.px.replace(',', '.'))], voisins = [1, 2, 3, 4].map(n => P[(k + n) % P.length]), titre = `${x.t}${/^pack|creation/.test(x.id) ? '' : ' imprimé en 3D'}`.replace(/^(Sous-verres[^·]*|.*volume|Lampe moirée|Plaque de porte)( imprimé)/, (m, a, b) => a + (/^Sous-verres/.test(a) ? ' imprimés' : /^Lampe|^Plaque/.test(a) ? ' imprimée' : b));
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: x.t, description: x.d, image: [`${BASE}/p/img/${x.nom}.jpg`], brand: { '@type': 'Brand', name: 'Noméo' }, offers: { ...(Math.min(...ap) === Math.max(...ap) ? { '@type': 'Offer', price: ap[0].toFixed(2) } : { '@type': 'AggregateOffer', lowPrice: Math.min(...ap).toFixed(2), highPrice: Math.max(...ap).toFixed(2), offerCount: ap.length }), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: `${BASE}/p/${x.nom}/`, shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: (liv.cents / 100).toFixed(2), currency: 'EUR' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'FR' } } } };
  const fig = x.img.length > 1 ? `<figure class="pack">${x.img.slice(0, 4).map(i => `<img src="/${i}" alt="">`).join('')}</figure>` : `<figure${x.plein ? ' class="plein"' : ''}><img src="/${x.img[0]}" alt="${esc(x.t)}" fetchpriority="high"></figure>`;
  fs.mkdirSync(`p/${x.nom}`); fs.writeFileSync(`p/${x.nom}/index.html`, `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titre)}, ${x.des ? 'dès ' : ''}${x.px} € · Noméo</title>
<meta name="description" content="${esc(court(x.d))}">
<link rel="canonical" href="${BASE}/p/${x.nom}/">
<meta name="theme-color" content="#0E0D0C">
<meta property="og:type" content="product"><meta property="og:site_name" content="Noméo"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(x.t)}, ${x.des ? 'dès ' : ''}${x.px} €"><meta property="og:description" content="${esc(court(x.d))}">
<meta property="og:url" content="${BASE}/p/${x.nom}/"><meta property="og:image" content="${BASE}/p/img/${x.nom}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/svg+xml" href="/icon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/schibsted.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/page.css?v=${v}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header><div class="w"><a class="logo" href="/" aria-label="Noméo, accueil">${LOGO}</a><a class="bt" href="/#boutique">La boutique</a></div></header>
<main class="w">
  ${fig}
  <div>
    <h1>${esc(x.t)}</h1>
    <p class="px">${x.des ? '<small>dès</small> ' : ''}${eur(x.px)}</p>
    <p class="d">${esc(x.d)}</p>${x.s.length ? `
    <ul class="sz">${x.s.map(s => `<li><b>${esc(s[0])}</b>${s.length > 2 ? ` <i>${esc(s.slice(1, -1).join(' '))}</i>` : ''}<span>${esc(s.at(-1)).replace(/\s*€/, '&nbsp;€')}</span></li>`).join('')}</ul>` : ''}
    <a class="go" href="${x.lien}">${x.bouton}</a>
    <ul class="ok"><li>Aperçu en 3D avant de commander</li><li>Livraison ${port}&nbsp;€, offerte dès ${seuil}&nbsp;€ d’achat</li><li>Chez vous en ${esc(delai)}</li><li>Imprimé en France, à l’unité</li></ul>
  </div>
</main>
<section class="v" aria-labelledby="av"><div class="w"><h2 id="av">À voir aussi</h2><ul class="g">${voisins.map(y => `<li><a href="/p/${y.nom}/"><div${y.plein ? ' class="plein"' : ''}><img src="/${y.img[0]}" alt="" loading="lazy" decoding="async"></div><b>${esc(y.t)}</b><span>${y.des ? 'dès ' : ''}${eur(y.px)}</span></a></li>`).join('')}</ul></div></section>
<footer><div class="w"><span>© Noméo</span><a href="/">Accueil</a><a href="/#questions">Questions</a><a href="/confidentialite.html">Confidentialité</a></div></footer>
</body>
</html>
`);
}
// ---------- images de partage (1200 × 630)
const gab = (corps, css) => `<!doctype html><meta charset="utf-8"><base href="${L}"><style>@font-face{font-family:S;font-weight:400 900;src:url(${L}fonts/schibsted.woff2)}*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0E0D0C;color:#F6F1E6;font-family:S;position:relative}.logo{position:absolute;left:64px;top:54px;display:flex;gap:14px;align-items:center}.mark{width:54px;height:auto}.word{width:154px;height:auto}.top,.ac{fill:#FFC61A}.lay,.wd{fill:#fff}h1{margin:0;font-weight:700;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}${css}</style>${corps}`;
await p.setViewportSize({ width: 1200, height: 630 });
for (const x of P) {
  const im = x.img.length > 1 ? `<div class="m n${Math.min(4, x.img.length)}">${x.img.slice(0, 4).map(i => `<img src="${L}${i}">`).join('')}</div>` : `<div class="m"><img src="${L}${x.img[0]}"${x.plein ? ' style="object-fit:cover"' : ''}></div>`;
  await p.setContent(gab(`<div class="logo">${LOGO}</div><div class="t"><h1>${esc(x.t)}</h1><p>${x.des ? 'dès ' : ''}${x.px} €</p></div>${im}`, `body{background:radial-gradient(70% 90% at 72% 44%,#3a342b,#191714 60%,#0E0D0C)}.t{position:absolute;left:64px;bottom:70px;width:520px}h1{font-size:${x.t.length > 22 ? 62 : 74}px}p{margin:20px 0 0;font-size:40px;font-weight:600;color:#FFC61A}.m{position:absolute;right:40px;top:35px;width:560px;height:560px${x.plein ? ';border-radius:36px;overflow:hidden;box-shadow:0 30px 60px #0008' : ''}}.m img{width:100%;height:100%;object-fit:contain}.m.n3,.m.n4{display:grid;grid-template-columns:1fr 1fr;gap:6px}.m.n3 img:first-child{grid-column:1/3;height:280px}.m.n3 img,.m.n4 img{height:270px}`), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `p/img/${x.nom}.jpg`, type: 'jpeg', quality: 80 });
}
await p.setContent(gab(`<img class="f" src="${L}img/studio/hero.webp"><i></i><div class="logo">${LOGO}</div><div class="t"><h1>Du nom à l’objet.</h1><p>Des cadeaux à votre nom, imprimés en 3D</p></div>`, `.f{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:82% 60%}i{position:absolute;inset:0;background:linear-gradient(90deg,#0E0D0C 4%,#0E0D0Ccc 28%,transparent 56%)}.t{position:absolute;left:64px;bottom:70px;width:480px}h1{font-size:82px}p{margin:22px 0 0;font-size:31px;line-height:1.3;color:#D9D1C1}`), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: 'og.jpg', type: 'jpeg', quality: 84 });
const j = new Date().toISOString().slice(0, 10), u = (l, pr) => `  <url><loc>${BASE}${l}</loc><lastmod>${j}</lastmod>${pr ? `<priority>${pr}</priority>` : ''}</url>`;
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[u('/', '1.0'), ...P.map(x => u('/p/' + x.nom + '/', '0.8')), u('/catalogue.html'), u('/confidentialite.html')].join('\n')}\n</urlset>\n`);
console.log(P.length, 'pages :', P.map(x => x.nom).join(' ')); await b.close(); srv.close();
