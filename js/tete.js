/* Noméo · « Ta tête en porte-clés » : aperçu 3D (mêmes formes que les pièces imprimées) + choix en onglets, sur un seul écran.
   Têtes flottantes autour du titre : elles sont dessinées par le même moteur 3D (aucune image en plus), et un clic les essaie.
   Ajoute la création au panier comme une création sur mesure (window.A77.addCustom) : le prix est confirmé avant impression. */
(function () {
  "use strict";
  var root = document.getElementById("tete"); if (!root) return;
  var PARTS_URL = "js/tete-parts.json?v=3", KEY = "nomeo-tete-v1";
  var PRIX = [14.99, 13.49, 12.49, 11.49, 10.49];                                   // 1, 10, 25, 50, 100 pièces
  var COL = { noir: ["Noir", "#1E2024"], brun: ["Brun", "#4A2C1A"], beige: ["Beige", "#D2B58F"], jaune: ["Jaune", "#F4C20D"], orange: ["Orange", "#F07A1A"], rouge: ["Rouge", "#C2272D"],
              rose: ["Rose", "#E76F9A"], blanc: ["Blanc", "#F2F0EA"], gris: ["Gris", "#8B9097"], bleu: ["Bleu", "#1F5FBF"], vert: ["Vert", "#1B8F4B"], menthe: ["Menthe", "#86CDB0"] };
  var PEAU = { "peau-ivoire": ["Ivoire", "#EDCDB1"], "peau-sable": ["Sable", "#D6A57C"], "peau-caramel": ["Caramel", "#AE7347"], "peau-brun": ["Brun foncé", "#5C3420"] };
  var COUL = Object.keys(COL);
  var COIFF = [["aucun", "Aucune"], ["courts", "Courts"], ["pics", "En pics"], ["chignon", "Chignon"], ["queue", "Queue de cheval"], ["afro", "Afro"], ["boucles", "Boucles"],
               ["mi-longs", "Mi-longs"], ["carre", "Carré"], ["iroquoise", "Iroquoise"], ["casquette", "Casquette"], ["bonnet", "Bonnet"]];
  var DEF = { style: "galet", peau: "peau-sable", cheveux: "chignon", cheveux_c: "brun", lunettes: "aucune", acc: "aucun", acc_c: "rose" };
  var G = {                                                                          // g : groupes de choix ; chaque onglet en réunit un ou deux
    style: { t: "Style", ch: [["galet", "Galet"], ["facette", "Facette"]] },
    peau: { t: "Peau", sw: PEAU },
    cheveux: { t: "Coiffure", ch: COIFF },
    cheveux_c: { t: "Couleur", sw: COUL, si: function (s) { return s.cheveux !== "aucun"; } },
    lunettes: { t: "Lunettes", ch: [["aucune", "Aucune"], ["rondes", "Rondes"], ["carrees", "Carrées"], ["soleil", "De soleil"]] },
    acc: { t: "Accessoire", ch: [["aucun", "Aucun"], ["noeud", "Nœud"], ["oreilles-chat", "Oreilles de chat"], ["couronne", "Couronne"], ["bandeau", "Bandeau"]] },
    acc_c: { t: "Couleur", sw: COUL, si: function (s) { return s.acc !== "aucun"; } }
  };
  var TABS = [["visage", "Visage", ["style", "peau"]], ["coiffure", "Coiffure", ["cheveux", "cheveux_c"]], ["lunettes", "Lunettes", ["lunettes"]], ["acc", "Accessoire", ["acc", "acc_c"]]];
  var SPRITES = [                                                                    // les têtes qui flottent autour du titre (clic = les essayer)
    { style: "galet", peau: "peau-ivoire", cheveux: "chignon", cheveux_c: "brun", lunettes: "aucune", acc: "noeud", acc_c: "rose" },
    { style: "facette", peau: "peau-caramel", cheveux: "pics", cheveux_c: "jaune", lunettes: "soleil", acc: "aucun", acc_c: "rose" },
    { style: "galet", peau: "peau-brun", cheveux: "afro", cheveux_c: "noir", lunettes: "aucune", acc: "bandeau", acc_c: "bleu" },
    { style: "facette", peau: "peau-sable", cheveux: "iroquoise", cheveux_c: "vert", lunettes: "aucune", acc: "aucun", acc_c: "rose" },
    { style: "galet", peau: "peau-sable", cheveux: "casquette", cheveux_c: "rouge", lunettes: "rondes", acc: "aucun", acc_c: "rose" },
    { style: "galet", peau: "peau-ivoire", cheveux: "boucles", cheveux_c: "rose", lunettes: "carrees", acc: "aucun", acc_c: "rose" },
    { style: "facette", peau: "peau-caramel", cheveux: "bonnet", cheveux_c: "bleu", lunettes: "aucune", acc: "aucun", acc_c: "rose" },
    { style: "galet", peau: "peau-sable", cheveux: "queue", cheveux_c: "orange", lunettes: "aucune", acc: "oreilles-chat", acc_c: "blanc" }
  ];
  function valeurs(k) { var g = G[k]; return g.ch ? g.ch.map(function (c) { return c[0]; }) : Array.isArray(g.sw) ? g.sw : Object.keys(g.sw); }
  var st = load(), tab = "visage", view = document.getElementById("th-view"), canvas = document.getElementById("th-canvas"), optsEl = document.getElementById("th-opts"), tabsEl = document.getElementById("th-tabs"),
      note = document.getElementById("th-note"), addBtn = document.getElementById("th-add"), priceEl = document.getElementById("th-prix"), randBtn = document.getElementById("th-rand"), sky = document.getElementById("th-sky");
  var three = null, parts = null, meshes = {}, gcache = {}, pivot, ren, cam, scn, raf = 0, drag = null, idleAt = 0, vis = true, ready = false;

  function load() { var s = Object.assign({}, DEF); try { var j = JSON.parse(localStorage.getItem(KEY) || "{}"); Object.keys(DEF).forEach(function (k) { if (typeof j[k] === "string") s[k] = j[k]; }); } catch (e) {} return valid(s); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function valid(s) {
    Object.keys(G).forEach(function (k) {
      var ok = valeurs(k);
      if (ok.indexOf(s[k]) < 0) s[k] = DEF[k];
    });
    return s;
  }
  function hex(k) { return (COL[k] || PEAU[k] || ["", "#888888"])[1]; }
  function nom(k) { return (COL[k] || PEAU[k] || [k])[0]; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lib(k, v) { var c = (G[k].ch || []).filter(function (x) { return x[0] === v; })[0]; return c ? c[1] : v; }

  function resume() {
    var p = ["style " + st.style, "peau " + nom(st.peau).toLowerCase()];
    p.push(st.cheveux === "aucun" ? "sans coiffure" : "coiffure " + lib("cheveux", st.cheveux).toLowerCase() + " " + nom(st.cheveux_c).toLowerCase());
    if (st.lunettes !== "aucune") p.push("lunettes " + lib("lunettes", st.lunettes).toLowerCase());
    if (st.acc !== "aucun") p.push(lib("acc", st.acc).toLowerCase() + " " + nom(st.acc_c).toLowerCase());
    return "Porte-clés tête : " + p.join(", ");
  }

  // ---------- interface : onglets, un seul groupe de choix visible à la fois
  function renderTabs() {
    tabsEl.textContent = "";
    TABS.forEach(function (t) {
      var b = el("button", "th-tab", t[1]); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(tab === t[0])); b.id = "th-tab-" + t[0];
      b.addEventListener("click", function () { tab = t[0]; renderTabs(); renderOpts(); }); tabsEl.appendChild(b);
    });
  }
  function renderOpts() {
    optsEl.textContent = ""; optsEl.setAttribute("aria-labelledby", "th-tab-" + tab);
    var def = TABS.filter(function (t) { return t[0] === tab; })[0];
    def[2].forEach(function (k) {
      var g = G[k]; if (g.si && !g.si(st)) return;
      var d = el("div", "th-g"); d.appendChild(el("h3", "", g.t)); var row = el("div", "th-row"); d.appendChild(row);
      if (g.ch) g.ch.forEach(function (c) {
        var b = el("button", "th-chip", c[1]); b.type = "button"; b.setAttribute("aria-pressed", String(st[k] === c[0]));
        b.addEventListener("click", function () { choisir(k, c[0]); }); row.appendChild(b);
      });
      else valeurs(k).forEach(function (v) {
        var b = el("button", "th-sw"); b.type = "button"; b.style.background = hex(v); b.title = nom(v); b.setAttribute("aria-label", nom(v)); b.setAttribute("aria-pressed", String(st[k] === v));
        b.addEventListener("click", function () { choisir(k, v); }); row.appendChild(b);
      });
      optsEl.appendChild(d);
    });
  }
  function choisir(k, v) { st[k] = v; valid(st); save(); renderOpts(); majScene(); if (note) note.textContent = "Imprimée et assemblée à la main. Prix confirmé avant l’impression."; }
  function appliquer(cfg) { st = valid(Object.assign({}, cfg)); save(); renderOpts(); majScene(); if (note) note.textContent = "Imprimée et assemblée à la main. Prix confirmé avant l’impression."; }
  function auHasard() {
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    var coul = pick(COUL), cfg = { style: pick(["galet", "facette"]), peau: pick(Object.keys(PEAU)), cheveux: pick(COIFF)[0], cheveux_c: coul,
      lunettes: Math.random() < .55 ? "aucune" : pick(["rondes", "carrees", "soleil"]), acc: Math.random() < .5 ? "aucun" : pick(["noeud", "oreilles-chat", "couronne", "bandeau"]), acc_c: pick(COUL) };
    if (Math.random() < .12) cfg.cheveux = "aucun";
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
    var r = plis(f, decode(p.t, Uint16Array), /facette/.test(name) ? 12 : 38), g = new three.BufferGeometry();
    g.setAttribute("position", new three.BufferAttribute(r[0], 3)); g.setAttribute("normal", new three.BufferAttribute(r[1], 3)); return (gcache[name] = g);
  }
  function material(name) {
    var m = new three.MeshStandardMaterial({ color: 0xffffff, roughness: .55, metalness: 0 });
    if (/^(traits|blanc|iris|lun-|verres)/.test(name)) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
    return m;
  }
  function liste(s) {                                                               // pièces à montrer pour une configuration : [[maillage, couleur], …]
    var z = s.style, h = s.cheveux, L = [["tete-" + z, hex(s.peau)], ["blanc-" + z, hex("blanc")], ["iris-" + z, hex("brun")], ["traits-" + z, hex("noir")]];
    if (h !== "aucun") L.push(["hair-" + h + "-" + z, hex(s.cheveux_c)]); else L.push(["anneau", hex(s.peau)]);      // l'anneau fait partie de la coiffure
    if (s.lunettes !== "aucune") { L.push(["lun-" + s.lunettes + "-" + z, hex("noir")]); if (s.lunettes === "soleil") L.push(["verres-" + z, hex("noir")]); }
    if (s.acc !== "aucun") L.push(["acc-" + s.acc + "-" + h + "-" + z, hex(s.acc_c)]);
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
    setTimeout(flottantes, 250);
  }
  function fit() {
    if (!ren) return; var w = view.clientWidth || 300, h = view.clientHeight || 300; ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .85 ? 34 : 26; cam.updateProjectionMatrix();
    cam.position.set(0, 25, 128); cam.lookAt(0, 19.5, 0);
  }
  function tick() {
    raf = requestAnimationFrame(tick); if (!vis || document.hidden) return;
    if (!drag && Date.now() > idleAt && !matchMedia("(prefers-reduced-motion: reduce)").matches) pivot.rotation.y += .0055;
    ren.render(scn, cam);
  }

  // ---------- têtes flottantes : une image par tête, dessinée hors écran avec les mêmes pièces 3D
  function flottantes() {
    if (!sky) return; var off, sc, cm, i = 0, rot = [-.62, .5, -.35, .66, -.5, .38, -.68, .45];
    try {
      off = new three.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); off.setPixelRatio(1); off.setSize(360, 360, false); off.setClearColor(0x000000, 0);
      sc = new three.Scene(); lumieres(sc); cm = new three.PerspectiveCamera(24, 1, 10, 1000); cm.position.set(0, 24, 134); cm.lookAt(0, 19.5, 0);
    } catch (e) { return; }
    (function suite() {
      if (i >= SPRITES.length) { try { off.dispose(); if (off.forceContextLoss) off.forceContextLoss(); } catch (e) {} return; }
      var cfg = SPRITES[i], g = new three.Group(), md = new three.Group(), mats = [];
      md.rotation.x = -Math.PI / 2; g.add(md); g.rotation.y = rot[i % rot.length]; sc.add(g);
      liste(cfg).forEach(function (e) { var ge = geo(e[0]); if (!ge) return; var m = material(e[0]); m.color.set(e[1]); mats.push(m); md.add(new three.Mesh(ge, m)); });
      off.render(sc, cm); var url = ""; try { url = off.domElement.toDataURL("image/webp", .92); } catch (e) {}
      sc.remove(g); mats.forEach(function (m) { m.dispose(); });
      var b = sky.querySelector('[data-i="' + i + '"]');
      if (b && url) { var im = new Image(); im.alt = ""; im.width = 360; im.height = 360; im.decoding = "async"; im.src = url; b.appendChild(im); b.classList.add("is-on"); b.addEventListener("click", function () { appliquer(cfg); var v = document.getElementById("th-view"); if (v && v.getBoundingClientRect().top > innerHeight * .6) v.scrollIntoView({ behavior: "smooth", block: "center" }); }); }
      i++; setTimeout(suite, 60);
    })();
  }
  function fail() { if (!view.querySelector(".th-fail")) view.appendChild(el("p", "th-fail", "L’aperçu 3D n’a pas pu se charger. Recharge la page : tes choix sont gardés.")); }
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
    var code = JSON.stringify(st);
    api.addCustom({ key: "t" + hash(code), label: "Porte-clés tête", desc: resume().slice(0, 300), combo: "jaune-noir", qty: 1, tiers: PRIX, code: "tete:" + code });
    if (note) note.textContent = "Ajouté à ta commande. Tu peux en composer un autre.";
  }

  if (priceEl) priceEl.textContent = PRIX[0].toFixed(2).replace(".", ",") + " €";
  if (addBtn) addBtn.addEventListener("click", ajouter);
  if (randBtn) randBtn.addEventListener("click", auHasard);
  renderTabs(); renderOpts(); start();
  window.A77 = window.A77 || {}; window.A77.tete = { state: function () { return JSON.parse(JSON.stringify(st)); } };
})();
