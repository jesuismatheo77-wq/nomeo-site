/* Noméo · « Ta tête en porte-clés » : aperçu 3D (mêmes formes que les pièces imprimées) + parcours guidé en 6 étapes, une question à la fois, sur un seul écran, dans une fenêtre plein écran (ouverte par « Créer ma tête »).
   Chaque choix (coiffure, lunettes, accessoire, peau) est une petite image de la tête avec ce choix, dessinée par le même moteur 3D.
   Têtes flottantes autour du titre : elles sont dessinées par le même moteur 3D (aucune image en plus), et un clic les essaie.
   Ajoute la création au panier comme une création sur mesure (window.A77.addCustom) : le prix est confirmé avant impression. */
(function () {
  "use strict";
  var root = document.getElementById("tete"); if (!root) return;
  var PARTS_URL = "js/tete-parts.json?v=13", KEY = "nomeo-tete-v1";
  var PRIX = [14.99, 13.49, 12.49, 11.49, 10.49];                                   // 1, 10, 25, 50, 100 pièces
  var COL = { noir: ["Noir", "#1E2024"], brun: ["Brun", "#4A2C1A"], beige: ["Beige", "#D2B58F"], jaune: ["Jaune", "#F4C20D"], orange: ["Orange", "#F07A1A"], rouge: ["Rouge", "#C2272D"],
              rose: ["Rose", "#E76F9A"], blanc: ["Blanc", "#F2F0EA"], gris: ["Gris", "#8B9097"], bleu: ["Bleu", "#1F5FBF"], vert: ["Vert", "#1B8F4B"], menthe: ["Menthe", "#86CDB0"] };
  var PEAU = { "peau-ivoire": ["Ivoire", "#EDCDB1"], "peau-sable": ["Sable", "#D6A57C"], "peau-caramel": ["Caramel", "#AE7347"], "peau-brun": ["Brun foncé", "#5C3420"] };
  var COUL = Object.keys(COL);
  var COIFF = [["aucun", "Aucune"], ["courts", "Courts"], ["pics", "En pics"], ["chignon", "Chignon"], ["queue", "Queue de cheval"], ["afro", "Afro"], ["boucles", "Boucles"],
               ["carre", "Carré"], ["mi-longs", "Ondulés"], ["longs", "Longs à raie"], ["mulet", "Mulet"], ["iroquoise", "Iroquoise"]];
  var SANS_BR = ["carre", "mi-longs", "longs", "boucles", "afro"];                      // coiffures qui couvrent les tempes : lunettes sans branches
  var CHAP = [["aucun", "Aucun"], ["casquette", "Casquette"], ["bonnet", "Bonnet"]];
  var DEF = { peau: "peau-sable", yeux: "croix", bouche: "oui", cheveux: "chignon", cheveux_c: "brun", chapeau: "aucun", chapeau_c: "rouge", pompon_c: "blanc", lunettes: "aucune", acc: "aucun", acc_c: "rose" };
  var G = {                                                                          // g : groupes de choix ; chaque onglet en réunit un ou deux
    peau: { t: "Peau", sw: Object.keys(PEAU) },
    yeux: { t: "Yeux", n: "Les yeux sont peints à la main sur ta tête.", ch: [["croix", "En croix"], ["ovales", "Ovales"]] },
    bouche: { t: "Bouche", ch: [["oui", "Avec bouche"], ["non", "Sans bouche"]] },
    coiff_x: { t: "Coiffure", txt: "Tu as choisi un chapeau : il cache les cheveux. Choisis une coiffure pour l’enlever.", si: function (s) { return s.chapeau !== "aucun"; } },
    cheveux: { t: "Coiffure", ch: COIFF },
    cheveux_c: { t: "Couleur", sw: COUL, si: function (s) { return s.cheveux !== "aucun" && s.chapeau === "aucun"; } },
    chapeau: { t: "Chapeau", ch: CHAP },
    chapeau_c: { t: "Couleur du chapeau", sw: COUL, si: function (s) { return s.chapeau !== "aucun"; } },
    pompon_c: { t: "Couleur du pompon", sw: COUL, si: function (s) { return s.chapeau === "bonnet"; } },
    lunettes: { t: "Lunettes", ch: [["aucune", "Aucune"], ["rondes", "Rondes"], ["carrees", "Carrées"], ["soleil", "De soleil"]] },
    acc_x: { t: "Accessoire", txt: "Pas d’accessoire avec un chapeau : il passerait à travers. Enlève le chapeau pour en choisir un.", si: function (s) { return s.chapeau !== "aucun"; } },
    acc: { t: "Accessoire", ch: [["aucun", "Aucun"], ["noeud", "Nœud"], ["oreilles-chat", "Oreilles de chat"], ["couronne", "Couronne"], ["bandeau", "Bandeau"]], si: function (s) { return s.chapeau === "aucun"; } },
    acc_c: { t: "Couleur", sw: COUL, si: function (s) { return s.acc !== "aucun" && s.acc !== "couronne" && s.chapeau === "aucun"; } }
  };
  var SV = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS = {                                                                      // icônes fixes des onglets (aucune donnée du visiteur)
    visage: SV + '<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="11" r=".9" fill="currentColor"/><circle cx="15" cy="11" r=".9" fill="currentColor"/><path d="M9 15c1.6 1.4 4.4 1.4 6 0"/></svg>',
    coiffure: SV + '<path d="M5 14c0-5.500 3-9 7-9s7 3.500 7 9"/><path d="M5.500 12c3 0 5-2 6-4 1 2.500 3.500 4 7 4"/><path d="M6 14v4m12-4v4"/></svg>',
    chapeau: SV + '<path d="M5 15c0-5 3-8 7-8s7 3 7 8"/><path d="M3.500 15h17M16 15c1.500 0 4 .8 4.500 2"/><circle cx="12" cy="5.500" r="1.300"/></svg>',
    lunettes: SV + '<circle cx="7" cy="13.500" r="3.500"/><circle cx="17" cy="13.500" r="3.500"/><path d="M10.500 13c1-.8 2-.8 3 0M3.500 12.500 2 9.500m18.500 3L22 9.500"/></svg>',
    acc: SV + '<path d="M4 18V8l4.500 4L12 5l3.500 7L20 8v10z"/><path d="M4 21h16"/></svg>'
  };
  var TABS = [                                                                       // étapes du parcours : [id, nom court, groupes, question]
    ["peau", "Peau", ["peau"], "Quelle couleur de peau ?"],
    ["visage", "Visage", ["yeux", "bouche"], "Quel visage ?"],
    ["coiffure", "Coiffure", ["coiff_x", "cheveux_c", "cheveux"], "Quelle coiffure ?"],
    ["chapeau", "Chapeau", ["chapeau", "chapeau_c", "pompon_c"], "Un chapeau ?"],
    ["lunettes", "Lunettes", ["lunettes"], "Des lunettes ?"],
    ["acc", "Accessoire", ["acc_x", "acc_c", "acc"], "Un accessoire ?"],
    ["fin", "Terminé", [], "C’est prêt !"]
  ];
  var SPRITES = [                                                                    // les trois exemples du haut de page (clic = les essayer)
    { peau: "peau-ivoire", yeux: "croix", bouche: "non", cheveux: "chignon", cheveux_c: "brun", lunettes: "aucune", acc: "noeud", acc_c: "rose" },
    { peau: "peau-caramel", yeux: "ovales", bouche: "oui", cheveux: "pics", cheveux_c: "jaune", lunettes: "soleil", acc: "couronne", acc_c: "rouge" },
    { peau: "peau-brun", yeux: "croix", bouche: "oui", cheveux: "afro", cheveux_c: "noir", lunettes: "rondes", acc: "bandeau", acc_c: "bleu" }
  ];
  function valeurs(k) { var g = G[k]; if (g.txt) return []; return g.ch ? g.ch.map(function (c) { return c[0]; }) : Array.isArray(g.sw) ? g.sw : Object.keys(g.sw); }
  var st = load(), tab = "peau", view = document.getElementById("th-view"), canvas = document.getElementById("th-canvas"), optsEl = document.getElementById("th-opts"), tabsEl = document.getElementById("th-tabs"),
      note = document.getElementById("th-note"), addBtn = document.getElementById("th-add"), nextBtn = document.getElementById("th-next"), prevBtn = document.getElementById("th-prev"), randBtn = document.getElementById("th-rand"), sky = document.getElementById("th-sky");
  var pend = [], tiles = [], sw = [], colH = {}, lastSig = "", vgo = false, tren = null, tsc = null, tcam = null, tqid = 0;
  var three = null, parts = null, meshes = {}, gcache = {}, pivot, ren, cam, scn, raf = 0, drag = null, idleAt = 0, vis = true, ready = false;

  function load() { var s = Object.assign({}, DEF); try { var j = JSON.parse(localStorage.getItem(KEY) || "{}"); Object.keys(DEF).forEach(function (k) { if (typeof j[k] === "string") s[k] = j[k]; }); if (j.cheveux === "casquette" || j.cheveux === "bonnet") { s.chapeau = j.cheveux; s.chapeau_c = j.cheveux_c || s.chapeau_c; s.cheveux = DEF.cheveux; } } catch (e) {} return valid(s); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function valid(s) {
    Object.keys(G).forEach(function (k) {
      if (G[k].txt) return; var ok = valeurs(k);
      if (ok.indexOf(s[k]) < 0) s[k] = DEF[k];
    });
    if (s.acc === "couronne") s.acc_c = "jaune";                                      // la couronne n'existe qu'en jaune
    if (s.chapeau !== "aucun") s.acc = "aucun";                                      // un accessoire traverserait le chapeau : impossible
    return s;
  }
  function hex(k) { return (COL[k] || PEAU[k] || ["", "#888888"])[1]; }
  function nom(k) { return (COL[k] || PEAU[k] || [k])[0]; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lib(k, v) { var c = (G[k].ch || []).filter(function (x) { return x[0] === v; })[0]; return c ? c[1] : v; }

  function resume() {
    var p = ["peau " + nom(st.peau).toLowerCase(), "yeux " + (st.yeux === "ovales" ? "ovales" : "en croix") + " (peints à la main)", st.bouche === "non" ? "sans bouche" : "avec bouche"];
    if (st.chapeau !== "aucun") p.push(lib("chapeau", st.chapeau).toLowerCase() + " " + nom(st.chapeau_c).toLowerCase() + (st.chapeau === "bonnet" ? ", pompon " + nom(st.pompon_c).toLowerCase() : ""));
    else p.push(st.cheveux === "aucun" ? "sans coiffure" : "coiffure " + lib("cheveux", st.cheveux).toLowerCase() + " " + nom(st.cheveux_c).toLowerCase());
    if (st.lunettes !== "aucune") p.push("lunettes " + lib("lunettes", st.lunettes).toLowerCase());
    if (st.acc !== "aucun") p.push(lib("acc", st.acc).toLowerCase() + " " + nom(st.acc_c).toLowerCase());
    return "Porte-clés tête : " + p.join(", ");
  }

  // ---------- interface : parcours guidé. Une question à la fois (grosses images), l'aperçu reste visible, « Suivant » avance, la dernière étape ajoute au panier
  function tabDef() { return TABS.filter(function (t) { return t[0] === tab; })[0]; }
  function tabIdx() { return TABS.map(function (t) { return t[0]; }).indexOf(tab); }
  function sig() { return tab + "|" + tabDef()[2].filter(function (k) { return !G[k].si || G[k].si(st); }).join(","); }
  function aller(id) { tab = id; renderTabs(); renderOpts(); majNext(); }
  function majNext() {
    var i = tabIdx(), fin = i >= TABS.length - 1;
    if (nextBtn) { nextBtn.hidden = fin; nextBtn.textContent = i === TABS.length - 2 ? "Voir le résumé" : "Suivant"; }
    if (addBtn) addBtn.hidden = !fin;
    if (prevBtn) prevBtn.hidden = i === 0;
  }
  function renderTabs() {                                                            // barre de progression : une pastille par étape, cliquable
    tabsEl.textContent = "";
    TABS.forEach(function (t, i) {
      var b = el("button", "th-tab"); b.type = "button"; b.setAttribute("aria-label", "Étape " + (i + 1) + " sur " + TABS.length + " : " + t[1]); b.id = "th-tab-" + t[0];
      b.setAttribute("aria-current", tab === t[0] ? "step" : "false"); b.dataset.done = String(i < tabIdx());
      b.appendChild(el("span", "th-dot", String(i + 1))); b.appendChild(el("span", "th-tn", t[1]));
      b.addEventListener("click", function () { aller(t[0]); }); tabsEl.appendChild(b);
    });
  }
  function recap() {
    var d = el("div", "th-recap"), rows = [["peau", "Peau", nom(st.peau)], ["visage", "Yeux", lib("yeux", st.yeux)], ["visage", "Bouche", lib("bouche", st.bouche)],
      ["coiffure", "Coiffure", st.chapeau !== "aucun" ? "Cachée par le chapeau" : st.cheveux === "aucun" ? "Aucune" : lib("cheveux", st.cheveux) + " · " + nom(st.cheveux_c)],
      ["chapeau", "Chapeau", st.chapeau === "aucun" ? "Aucun" : lib("chapeau", st.chapeau) + " · " + nom(st.chapeau_c) + (st.chapeau === "bonnet" ? " · pompon " + nom(st.pompon_c).toLowerCase() : "")], ["lunettes", "Lunettes", lib("lunettes", st.lunettes)],
      ["acc", "Accessoire", st.acc === "aucun" ? "Aucun" : lib("acc", st.acc) + " · " + nom(st.acc_c)]];
    rows.forEach(function (r) {
      var b = el("button", "th-rr"); b.type = "button"; b.appendChild(el("span", "th-rk", r[1])); b.appendChild(el("span", "th-rv", r[2])); b.appendChild(el("span", "th-rm", "Modifier"));
      b.addEventListener("click", function () { aller(r[0]); }); d.appendChild(b);
    });
    d.appendChild(el("p", "th-rp", "Dès 14,99 € l’unité · prix confirmé avant l’impression. Les yeux sont peints à la main."));
    return d;
  }
  function renderOpts() {
    optsEl.textContent = ""; optsEl.scrollTop = 0;
    tiles = []; sw = []; colH = {}; lastSig = sig();
    var i = tabIdx(), q = el("div", "th-q"); q.appendChild(el("p", "th-step", "Étape " + (i + 1) + " sur " + TABS.length)); q.appendChild(el("h2", "th-qt", tabDef()[3])); optsEl.appendChild(q);
    if (tab === "fin") { optsEl.appendChild(recap()); majUI(); return; }
    tabDef()[2].forEach(function (k) {
      var g = G[k]; if (g.si && !g.si(st)) return;
      if (g.txt) { var dx = el("div", "th-g"); dx.appendChild(el("h3", "", g.t)); dx.appendChild(el("p", "th-aide", g.txt)); optsEl.appendChild(dx); return; }
      var d = el("div", "th-g" + (g.sw ? " th-col" : "")), h = el("h3", "", g.t); d.appendChild(h); if (g.n) d.appendChild(el("p", "th-aide", g.n));
      if (g.ch) {
        var grid = el("div", "th-grid" + (g.ch.length <= 4 ? " th-big" : "")); d.appendChild(grid);
        g.ch.forEach(function (c) {
          var b = el("button", "th-tile"); b.type = "button"; b.setAttribute("aria-pressed", String(st[k] === c[0] && !(k === "cheveux" && st.chapeau !== "aucun")));
          var cv = document.createElement("canvas"); cv.width = cv.height = 192; cv.setAttribute("aria-hidden", "true"); b.appendChild(cv); b.appendChild(el("span", "th-tl", c[1]));
          b.addEventListener("click", function () { choisir(k, c[0]); }); grid.appendChild(b); tiles.push({ b: b, k: k, v: c[0], cv: cv });
        });
      } else {
        colH[k] = h; var row = el("div", "th-row"); d.appendChild(row);
        valeurs(k).forEach(function (v) {
          var b = el("button", "th-sw"); b.type = "button"; b.style.background = hex(v); b.title = nom(v); b.setAttribute("aria-label", nom(v)); b.setAttribute("aria-pressed", String(st[k] === v));
          if (k === "peau") b.classList.add("th-peau");
          b.addEventListener("click", function () { choisir(k, v); }); row.appendChild(b); sw.push({ b: b, k: k, v: v });
        });
      }
      optsEl.appendChild(d);
    });
    majUI(); vignettes();
  }
  function majUI() {
    tiles.forEach(function (t) { t.b.setAttribute("aria-pressed", String(st[t.k] === t.v && !(t.k === "cheveux" && st.chapeau !== "aucun"))); });
    sw.forEach(function (t) { t.b.setAttribute("aria-pressed", String(st[t.k] === t.v)); });
    Object.keys(colH).forEach(function (k) { colH[k].textContent = G[k].t + " · " + nom(st[k]); });
  }
  function choisir(k, v) {
    st[k] = v; if (k === "cheveux") st.chapeau = "aucun"; valid(st); save();
    if (sig() !== lastSig) renderOpts(); else { majUI(); if (G[k].sw) vignettes(); }   // choisir dans une grille ne change pas ses propres images ; changer une couleur, si
    majScene(); if (note) note.textContent = "Imprimée en 3D, yeux peints à la main · prix confirmé avant l’impression";
  }
  function appliquer(cfg) { st = valid(Object.assign({}, cfg)); save(); renderOpts(); majScene(); if (note) note.textContent = "Imprimée en 3D, yeux peints à la main · prix confirmé avant l’impression"; }
  function auHasard() {
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    var coul = pick(COUL), cfg = { peau: pick(Object.keys(PEAU)), yeux: pick(["croix", "ovales"]), bouche: Math.random() < .6 ? "oui" : "non", cheveux: pick(COIFF)[0], cheveux_c: coul, chapeau: "aucun", chapeau_c: pick(COUL), pompon_c: pick(["blanc", "blanc", "jaune", "rouge", "rose"]),
      lunettes: Math.random() < .55 ? "aucune" : pick(["rondes", "carrees", "soleil"]), acc: Math.random() < .5 ? "aucun" : pick(["noeud", "oreilles-chat", "couronne", "bandeau"]), acc_c: pick(COUL) };
    if (Math.random() < .12) cfg.cheveux = "aucun";
    if (Math.random() < .2) { cfg.chapeau = pick(["casquette", "bonnet"]); cfg.acc = "aucun"; }
    appliquer(cfg); idleAt = 0;
  }

  // ---------- 3D
  function decode(b64, Type) { var s = atob(b64), n = s.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = s.charCodeAt(i); return new Type(u.buffer); }
  // Normales avec angle de pli : lisses sur les surfaces rondes, nettes sur les arêtes (les facettes du style Facette restent visibles).
  function plis(f, idx, deg) {
    var nT = idx.length / 3, nV = f.length / 3, un = new Float32Array(nT * 3), ar = new Float32Array(nT), adj = new Array(nV), t, i, k;
    for (t = 0; t < nT; t++) {
      var a = idx[t * 3] * 3, b = idx[t * 3 + 1] * 3, c = idx[t * 3 + 2] * 3;
      var ux = f[b] - f[a], uy = f[b + 1] - f[a + 1], uz = f[b + 2] - f[a + 2], vx = f[c] - f[a], vy = f[c + 1] - f[a + 1], vz = f[c + 2] - f[a + 2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      un[t * 3] = nx / l; un[t * 3 + 1] = ny / l; un[t * 3 + 2] = nz / l; ar[t] = l;
      for (k = 0; k < 3; k++) { var v = idx[t * 3 + k]; (adj[v] || (adj[v] = [])).push(t); }
    }
    var cs = Math.cos(deg * Math.PI / 180), P = new Float32Array(nT * 9), N = new Float32Array(nT * 9);
    for (t = 0; t < nT; t++) for (k = 0; k < 3; k++) {
      var vi = idx[t * 3 + k], sx = 0, sy = 0, sz = 0, L = adj[vi];
      for (i = 0; i < L.length; i++) { var g = L[i]; if (un[t * 3] * un[g * 3] + un[t * 3 + 1] * un[g * 3 + 1] + un[t * 3 + 2] * un[g * 3 + 2] > cs) { sx += un[g * 3] * ar[g]; sy += un[g * 3 + 1] * ar[g]; sz += un[g * 3 + 2] * ar[g]; } }
      var m = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1, o = t * 9 + k * 3;
      P[o] = f[vi * 3]; P[o + 1] = f[vi * 3 + 1]; P[o + 2] = f[vi * 3 + 2]; N[o] = sx / m; N[o + 1] = sy / m; N[o + 2] = sz / m;
    }
    return [P, N];
  }
  function geo(name) {                                                              // géométries construites à la demande, puis gardées
    if (gcache[name] !== undefined) return gcache[name];
    var p = parts.p[name]; if (!p) return (gcache[name] = null);
    var q = decode(p.v, Uint16Array), f = new Float32Array(q.length);
    for (var i = 0; i < q.length; i += 3) { f[i] = q[i] * p.s + p.o[0]; f[i + 1] = q[i + 1] * p.s + p.o[1]; f[i + 2] = q[i + 2] * p.s + p.o[2]; }
    var r = plis(f, decode(p.t, Uint16Array), 38), g = new three.BufferGeometry();
    g.setAttribute("position", new three.BufferAttribute(r[0], 3)); g.setAttribute("normal", new three.BufferAttribute(r[1], 3)); return (gcache[name] = g);
  }
  function material(name) {
    var m = new three.MeshStandardMaterial({ color: 0xffffff, roughness: .55, metalness: 0 });
    if (/^(sourcils|bouche|yeux-|lun-|verres)/.test(name)) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
    return m;
  }
  function liste(s) {                                                               // pièces à montrer pour une configuration : [[maillage, couleur], …]
    var cp = s.chapeau || "aucun", h = cp !== "aucun" ? cp : s.cheveux, hc = cp !== "aucun" ? s.chapeau_c : s.cheveux_c, ac = cp !== "aucun" ? "aucun" : s.acc, L = [["tete-lisse", hex(s.peau)], ["sourcils", hex("noir")]];
    if (s.bouche !== "non") L.push(["bouche", hex("noir")]);
    if (s.yeux === "ovales") L.push(["yeux-blanc", hex("blanc")], ["yeux-iris", hex("brun")], ["yeux-pupille", hex("noir")]); else L.push(["yeux-croix", hex("noir")]);
    if (h !== "aucun") L.push(["hair-" + h + "-lisse", hex(hc)]); else L.push(["anneau", hex(s.peau)]);
    if (h === "bonnet") L.push(["pompon-bonnet-lisse", hex(s.pompon_c || "blanc")]);      // l'anneau fait partie de la coiffure
    if (s.lunettes !== "aucune") { L.push(["lun-" + s.lunettes + (SANS_BR.indexOf(h) >= 0 ? "-sb" : "") + "-lisse", hex("noir")]); if (s.lunettes === "soleil") L.push(["verres-lisse", hex("noir")]); }
    if (ac !== "aucun") L.push(["acc-" + ac + "-" + h + "-lisse", hex(s.acc_c)]);
    return L;
  }
  function mesh(name) {
    if (meshes[name] !== undefined) return meshes[name];
    var g = geo(name); if (!g) return (meshes[name] = null);
    var o = new three.Mesh(g, material(name)); o.name = name; o.visible = false; pivot.children[0].add(o); return (meshes[name] = o);
  }
  function majScene() {
    if (!ready) return; var want = {};
    liste(st).forEach(function (e) { var m = mesh(e[0]); if (!m) return; m.material.color.set(e[1]); m.visible = true; want[e[0]] = 1; });
    Object.keys(meshes).forEach(function (n) { if (meshes[n] && !want[n]) meshes[n].visible = false; });
  }
  function lumieres(sc) {
    sc.add(new three.HemisphereLight(0xffffff, 0x4a4a52, .5)); var d1 = new three.DirectionalLight(0xffffff, .55); d1.position.set(90, 160, 220); sc.add(d1);
    var d2 = new three.DirectionalLight(0xffe2b8, .25); d2.position.set(-160, 60, -100); sc.add(d2);
  }
  function initScene() {
    ren = new three.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    scn = new three.Scene(); cam = new three.PerspectiveCamera(26, 1, 10, 1000); lumieres(scn);
    pivot = new three.Group(); var model = new three.Group(); model.rotation.x = -Math.PI / 2; pivot.add(model); scn.add(pivot);
    pivot.rotation.y = -.55; ready = true; fit(); majScene();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(view); window.addEventListener("resize", fit);
    canvas.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, r: pivot.rotation.y, id: e.pointerId }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
    canvas.addEventListener("pointermove", function (e) { if (drag && e.pointerId === drag.id) { pivot.rotation.y = drag.r + (e.clientX - drag.x) * .012; idleAt = Date.now() + 3500; } });
    var fin = function (e) { if (drag && e.pointerId === drag.id) { drag = null; idleAt = Date.now() + 3500; } }; canvas.addEventListener("pointerup", fin); canvas.addEventListener("pointercancel", fin);
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(view);
    canvas.hidden = false; view.classList.add("is-3d"); tick();
    setTimeout(flottantes, 250); setTimeout(function () { vgo = true; vignettes(); }, 900);
  }
  function fit() {
    if (!ren) return; var w = view.clientWidth || 300, h = view.clientHeight || 300; ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .85 ? 36 : 33; cam.updateProjectionMatrix();
    cam.position.set(0, 25, 128); cam.lookAt(0, 19.5, 0);
  }
  function tick() {
    raf = requestAnimationFrame(tick); if (!vis || document.hidden) return;
    if (!drag && Date.now() > idleAt && !matchMedia("(prefers-reduced-motion: reduce)").matches) pivot.rotation.y += .0055;
    ren.render(scn, cam);
  }

  // ---------- têtes flottantes : une image par tête, dessinée hors écran avec les mêmes pièces 3D
  function flottantes() {
    if (!sky) return; var off, sc, cm, i = 0, rot = [-.55, .35, -.3];
    try {
      off = new three.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); off.setPixelRatio(1); off.setSize(640, 640, false); off.setClearColor(0x000000, 0);
      sc = new three.Scene(); lumieres(sc); cm = new three.PerspectiveCamera(22, 1, 10, 1000); cm.position.set(0, 24, 134); cm.lookAt(0, 19.5, 0);
    } catch (e) { return; }
    (function suite() {
      if (i >= SPRITES.length) { try { off.dispose(); if (off.forceContextLoss) off.forceContextLoss(); } catch (e) {} return; }
      var cfg = SPRITES[i], g = new three.Group(), md = new three.Group(), mats = [];
      md.rotation.x = -Math.PI / 2; g.add(md); g.rotation.y = rot[i % rot.length]; sc.add(g);
      liste(cfg).forEach(function (e) { var ge = geo(e[0]); if (!ge) return; var m = material(e[0]); m.color.set(e[1]); mats.push(m); md.add(new three.Mesh(ge, m)); });
      off.render(sc, cm); var url = ""; try { url = off.domElement.toDataURL("image/webp", .92); } catch (e) {}
      sc.remove(g); mats.forEach(function (m) { m.dispose(); });
      var b = sky.querySelector('[data-i="' + i + '"]');
      if (b && url) { var im = new Image(); im.alt = ""; im.width = 640; im.height = 640; im.decoding = "async"; im.src = url; b.appendChild(im); b.classList.add("is-on"); b.addEventListener("click", function () { appliquer(cfg); ouvrir(b); }); }
      i++; setTimeout(suite, 60);
    })();
  }
  function fail() { if (!view.querySelector(".th-fail")) view.appendChild(el("p", "th-fail", "L’aperçu 3D n’a pas pu se charger. Recharge la page : tes choix sont gardés.")); }
  // ---------- vignettes : chaque choix est dessiné sur la tête actuelle (hors écran, une image par image d'écran pour ne pas figer la page)
  function vignetteInit() {
    if (tren) return true;
    try {
      tren = new three.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); tren.setPixelRatio(1); tren.setSize(192, 192, false); tren.setClearColor(0x000000, 0);
      tsc = new three.Scene(); lumieres(tsc); tcam = new three.PerspectiveCamera(22, 1, 10, 1000);
    } catch (e) { tren = null; return false; }
    return true;
  }
  function dessine(t) {
    var cfg = Object.assign({}, st); cfg[t.k] = t.v; var face = tab === "lunettes" || tab === "visage";
    var g = new three.Group(), md = new three.Group(), mats = []; md.rotation.x = -Math.PI / 2; g.add(md); g.rotation.y = face ? -.3 : -.5; tsc.add(g);
    liste(cfg).forEach(function (e) { var ge = geo(e[0]); if (!ge) return; var m = material(e[0]); m.color.set(e[1]); mats.push(m); md.add(new three.Mesh(ge, m)); });
    if (face) { tcam.position.set(0, 20, 100); tcam.lookAt(0, 16.5, 0); } else { tcam.position.set(0, 24, 134); tcam.lookAt(0, 19.5, 0); }
    tren.render(tsc, tcam);
    var cx = t.cv.getContext("2d"); if (cx) { cx.clearRect(0, 0, 192, 192); cx.drawImage(tren.domElement, 0, 0, 192, 192); t.cv.classList.add("is-on"); }
    tsc.remove(g); mats.forEach(function (m) { m.dispose(); });
  }
  function vignettes() {
    if (!ready || !vgo || !tiles.length || !vignetteInit()) return;
    var id = ++tqid, q = tiles.slice();
    (function suite() { if (id !== tqid) return; var t = q.shift(); if (!t) return; try { dessine(t); } catch (e) {} requestAnimationFrame(suite); })();
  }
  function start() {
    var t0 = Date.now(), wait = function () {
      if (window.THREE) {
        three = window.THREE;
        fetch(PARTS_URL).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { parts = j; initScene(); }).catch(fail);
      } else if (Date.now() - t0 > 15000) fail(); else setTimeout(wait, 120);
    };
    wait();
  }

  // ---------- panier
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function ajouter() {
    var api = window.A77; if (!api || !api.addCustom) { if (note) note.textContent = "Le panier n’est pas encore prêt, réessaie dans un instant."; return; }
    var o = Object.assign({}, st); if (o.chapeau !== "aucun") { o.cheveux = o.chapeau; o.cheveux_c = o.chapeau_c; o.acc = "aucun"; } else o.pompon_c = "blanc"; delete o.chapeau; delete o.chapeau_c;
    var code = JSON.stringify(o);
    api.addCustom({ key: "t" + hash(code), label: "Porte-clés tête", desc: resume().slice(0, 300), combo: "jaune-noir", qty: 1, tiers: PRIX, code: "tete:" + code });
    if (note) note.textContent = "Ajouté à ta commande. Tu peux en composer un autre.";
    fermer(); var c = document.getElementById("cart"), cb = document.getElementById("cart-open"); if (cb && c && !c.open) setTimeout(function () { if (!c.open) cb.click(); }, 60);
  }

  if (addBtn) addBtn.addEventListener("click", ajouter);
  if (randBtn) randBtn.addEventListener("click", auHasard);
  if (nextBtn) nextBtn.addEventListener("click", function () { var i = tabIdx() + 1; if (i < TABS.length) aller(TABS[i][0]); });
  if (prevBtn) prevBtn.addEventListener("click", function () { var i = tabIdx() - 1; if (i >= 0) aller(TABS[i][0]); });

  // ---------- fenêtre plein écran : le configurateur s'ouvre depuis la carte « Porte-clés tête » (ou une tête d'exemple), plus en haut de l'accueil
  var ouvert = false, opener = null, pousse = false, inertes = [];
  function rendreInerte(on) {
    if (on) { inertes = []; Array.prototype.forEach.call(document.body.children, function (n) { if (n === root || /^(SCRIPT|STYLE|LINK|DIALOG|NOSCRIPT)$/.test(n.tagName) || n.inert) return; n.inert = true; inertes.push(n); }); }
    else { inertes.forEach(function (n) { n.inert = false; }); inertes = []; }
  }
  function ouvrir(src) {
    if (ouvert) return; ouvert = true; opener = src || document.activeElement;
    document.documentElement.classList.add("th-open"); root.setAttribute("aria-hidden", "false"); rendreInerte(true); root.scrollTop = 0;
    if (location.hash !== "#tete") { try { history.pushState({ th: 1 }, "", "#tete"); pousse = true; } catch (e) {} }
    var c = document.getElementById("th-close"); if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
    try { window.dispatchEvent(new Event("resize")); } catch (e) {}
  }
  function fermer(depuisHistorique) {
    if (!ouvert) return; ouvert = false;
    document.documentElement.classList.remove("th-open"); root.setAttribute("aria-hidden", "true"); rendreInerte(false);
    if (!depuisHistorique && location.hash === "#tete") { try { if (pousse) history.back(); else history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
    pousse = false;
    if (opener && opener.focus && document.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) {} }
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-tete-open]"); if (b) { e.preventDefault(); ouvrir(b); } });
  var cl = document.getElementById("th-close"); if (cl) cl.addEventListener("click", function () { fermer(); });
  document.addEventListener("keydown", function (e) { if (ouvert && e.key === "Escape") { e.preventDefault(); fermer(); } });
  function surHistorique() { if (location.hash === "#tete") ouvrir(); else fermer(true); }
  window.addEventListener("popstate", surHistorique); window.addEventListener("hashchange", surHistorique);
  if (location.hash === "#tete") ouvrir();
  renderTabs(); renderOpts(); majNext(); start();
  window.A77 = window.A77 || {}; window.A77.tete = { state: function () { return JSON.parse(JSON.stringify(st)); } };
})();
