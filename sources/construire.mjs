// Fabrique les fichiers servis par le site à partir des sources lisibles :
//   sources/ui.js            -> js/ui.js (réduit)
//   css/*.css (liste CSS)    -> css/site.css (un seul fichier réduit)
//   index.html, catalogue.html, confidentialite.html : numéros de version (?v=) d'après le contenu, empreintes CSP des scripts en ligne
// Lancer depuis la racine du dépôt :  node sources/construire.mjs   (esbuild : npm i -g esbuild, ou NODE_PATH)
import fs from 'fs'; import crypto from 'crypto'; import { createRequire } from 'module';
const req = createRequire(process.env.ESBUILD_DIR ? process.env.ESBUILD_DIR + '/x.js' : import.meta.url), es = req('esbuild');
const lire = f => fs.readFileSync(f, 'utf8'), h = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
const ecrire = (f, t) => { if (!fs.existsSync(f) || lire(f) !== t) { fs.writeFileSync(f, t); console.log('écrit', f, t.length); } };
export const CSS = ['noir', 'recherche', 'accueil', 'premium', 'pays', 'calme', 'tete', 'studio', 'fiches', 'pro'];
ecrire('js/ui.js', es.buildSync({ entryPoints: ['sources/ui.js'], minify: true, charset: 'utf8', target: ['es2018'], write: false }).outputFiles[0].text);
ecrire('css/site.css', '/* fabriqué par sources/construire.mjs : ne pas modifier ici */\n' + es.transformSync(CSS.map(f => lire('css/' + f + '.css')).join('\n'), { loader: 'css', minify: true, charset: 'utf8', target: ['safari14', 'chrome90', 'firefox90'] }).code);
for (const page of ['index.html', 'catalogue.html', 'confidentialite.html', '404.html'].filter(f => fs.existsSync(f))) {
  let t = lire(page);
  t = t.replace(/((?:href|src|data-src)=")((?:js|css)\/[\w./-]+\.(?:js|css))(?:\?v=[\w.-]*)?"/g, (m, a, f) => fs.existsSync(f) ? a + f + '?v=' + h(f) + '"' : m);
  const sc = [...t.matchAll(/<script(?![^>]*\b(?:src|type)=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => "'sha256-" + crypto.createHash('sha256').update(m[1]).digest('base64') + "'");
  t = t.replace(/script-src ([^;"]*)/, (m, l) => 'script-src ' + l.split(' ').filter(x => !x.startsWith("'sha256-")).flatMap(x => x === "'self'" ? [x, ...new Set(sc)] : [x]).join(' '));
  ecrire(page, t);
}
