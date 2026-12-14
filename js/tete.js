/* Noméo · « Ta tête en porte-clés » : aperçu 3D (mêmes formes que les pièces imprimées) + choix, directement sur l'accueil.
   Ajoute la création au panier comme une création sur mesure (window.A77.addCustom) : le prix est confirmé avant impression. */
(function () {
  "use strict";
  var root = document.getElementById("tete"); if (!root) return;
  var PARTS_URL = "js/tete-parts.json?v=1", KEY = "nomeo-tete-v1";
  var PRIX = [14.99, 13.49, 12.49, 11.49, 10.49];                                   // 1, 10, 25, 50, 100 pièces
  var COL = { noir: ["Noir", "#1E2024"], brun: ["Brun", "#4A2C1A"], beige: ["Beige", "#D2B58F"], jaune: ["Jaune", "#F4C20D"], orange: ["Orange", "#F07A1A"], rouge: ["Rouge", "#C2272D"],
              rose: ["Rose", "#E76F9A"], blanc: ["Blanc", "#F2F0EA"], gris: ["Gris", "#8B9097"], bleu: ["Bleu", "#1F5FBF"], vert: ["Vert", "#1B8F4B"], menthe: ["Menthe", "#86CDB0"] };
  var PEAU = { "peau-ivoire": ["Ivoire", "#EDCDB1"], "peau-sable": ["Sable", "#D6A57C"], "peau-caramel": ["Caramel", "#AE7347"], "peau-brun": ["Brun foncé", "#5C3420"] };
  var COUL = Object.keys(COL);
  var COIFF = [["aucun", "Aucune"], ["courts", "Courts"], ["pics", "En pics"], ["chignon", "Chignon"], ["queue", "Queue de cheval"], ["afro", "Afro"], ["boucles", "Boucles"],
               ["mi-longs", "Mi-longs"], ["carre", "Carré"], ["iroquoise", "Iroquoise"], ["casquette", "Casquette"], ["bonnet", "Bonnet"]];
  var DEF = { style: "galet", peau: "peau-sable", cheveux: "chignon", cheveux_c: "brun", lunettes: "aucune", acc: "aucun", acc_c: "rose" };
  var GROUPS = [
    { k: "style", t: "Style", ch: [["galet", "Galet"], ["facette", "Facette"]] },
    { k: "peau", t: "Peau", sw: PEAU },
    { k: "cheveux", t: "Coiffure", ch: COIFF },
    { k: "cheveux_c", t: "Couleur des cheveux", sw: COUL, si: function (s) { return s.cheveux !== "aucun"; } },
    { k: "lunettes", t: "Lunettes", ch: [["aucune", "Aucune"], ["rondes", "Rondes"], ["carrees", "Carrées"], ["soleil", "De soleil"]] },
    { k: "acc", t: "Accessoire", ch: [["aucun", "Aucun"], ["noeud", "Nœud"], ["oreilles-chat", "Oreilles de chat"], ["couronne", "Couronne"], ["bandeau", "Bandeau"]] },
    { k: "acc_c", t: "Couleur de l’accessoire", sw: COUL, si: function (s) { return s.acc !== "aucun"; } }
  ];
  var st = load(), view = document.getElementById("th-view"), canvas = document.getElementById("th-canvas"), optsEl = document.getElementById("th-opts"),
      note = document.getElementById("th-note"), addBtn = document.getElementById("th-add"), priceEl = document.getElementById("th-prix");
  var three = null, parts = null, meshes = {}, pivot, ren, cam, scn, raf = 0, drag = null, idleAt = 0, vis = true, ready = false;

  function load() { var s = Object.assign({}, DEF); try { var j = JSON.parse(localStorage.getItem(KEY) || "{}"); Object.keys(DEF).forEach(function (k) { if (typeof j[k] === "string") s[k] = j[k]; }); } catch (e) {} return valid(s); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function valid(s) {
    GROUPS.forEach(function (g) {
      var ok = g.ch ? g.ch.map(function (c) { return c[0]; }) : Array.isArray(g.sw) ? g.sw : Object.keys(g.sw);
      if (ok.indexOf(s[g.k]) < 0) s[g.k] = DEF[g.k];
    });
    return s;
  }
  function hex(k) { return (COL[k] || PEAU[k] || ["", "#888888"])[1]; }
  function nom(k) { return (COL[k] || PEAU[k] || [k])[0]; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lib(g, k) { var c = (g.ch || []).filter(function (x) { return x[0] === k; })[0]; return c ? c[1] : k; }

  function resume() {
    var p = ["style " + st.style, "peau " + nom(st.peau).toLowerCase()];
    p.push(st.cheveux === "aucun" ? "sans coiffure" : "coiffure " + lib(GROUPS[2], st.cheveux).toLowerCase() + " " + nom(st.cheveux_c).toLowerCase());
    if (st.lunettes !== "aucune") p.push("lunettes " + lib(GROUPS[4], st.lunettes).toLowerCase());
    if (st.acc !== "aucun") p.push(lib(GROUPS[5], st.acc).toLowerCase() + " " + nom(st.acc_c).toLowerCase());
    return "Porte-clés tête : " + p.join(", ");
  }

  // ---------- interface
  function renderOpts() {
    if (!optsEl.children.length) GROUPS.forEach(function (g) { var d = el("div", "th-g"); d.dataset.k = g.k; d.appendChild(el("h3", "", g.t)); d.appendChild(el("div", "th-row")); optsEl.appendChild(d); });
    GROUPS.forEach(function (g) {
      var d = optsEl.querySelector('.th-g[data-k="' + g.k + '"]'), row = d.querySelector(".th-row"); row.textContent = "";
      d.hidden = !!(g.si && !g.si(st));
      if (g.ch) g.ch.forEach(function (c) {
        var b = el("button", "th-chip", c[1]); b.type = "button"; b.setAttribute("aria-pressed", String(st[g.k] === c[0]));
        b.addEventListener("click", function () { choisir(g.k, c[0]); }); row.appendChild(b);
      });
      else (Array.isArray(g.sw) ? g.sw : Object.keys(g.sw)).forEach(function (k) {
        var b = el("button", "th-sw"); b.type = "button"; b.style.background = hex(k); b.title = nom(k); b.setAttribute("aria-label", nom(k)); b.setAttribute("aria-pressed", String(st[g.k] === k));
        b.addEventListener("click", function () { choisir(g.k, k); }); row.appendChild(b);
      });
    });
  }
  function choisir(k, v) { st[k] = v; valid(st); save(); renderOpts(); majScene(); if (note) note.textContent = "Prix confirmé avant l’impression."; }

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
  function geo(name, p) {
    var q = decode(p.v, Uint16Array), f = new Float32Array(q.length);
    for (var i = 0; i < q.length; i += 3) { f[i] = q[i] * p.s + p.o[0]; f[i + 1] = q[i + 1] * p.s + p.o[1]; f[i + 2] = q[i + 2] * p.s + p.o[2]; }
    var r = plis(f, decode(p.t, Uint16Array), /facette/.test(name) ? 12 : 38), g = new three.BufferGeometry();
    g.setAttribute("position", new three.BufferAttribute(r[0], 3)); g.setAttribute("normal", new three.BufferAttribute(r[1], 3)); return g;
  }
  function mesh(name) {                                                     // les maillages se construisent à la demande
    if (meshes[name] !== undefined) return meshes[name];
    var p = parts.p[name]; if (!p) return (meshes[name] = null);
    var over = /^(traits|lun-|verres)/.test(name), m = new three.MeshStandardMaterial({ color: 0xffffff, roughness: .55, metalness: 0 });
    if (over) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
    var o = new three.Mesh(geo(name, p), m); o.name = name; o.visible = false; pivot.children[0].add(o); return (meshes[name] = o);
  }
  function majScene() {
    if (!ready) return;
    var s = st.style, want = {};
    function set(n, c) { var m = mesh(n); if (!m) return; m.material.color.set(c); m.visible = true; want[n] = 1; }
    set("tete-" + s, hex(st.peau)); set("traits-" + s, hex("noir"));
    set("anneau", hex(st.cheveux !== "aucun" ? st.cheveux_c : st.peau));
    if (st.cheveux !== "aucun") set("hair-" + st.cheveux + "-" + s, hex(st.cheveux_c));
    if (st.lunettes !== "aucune") { set("lun-" + st.lunettes + "-" + s, hex("gris")); if (st.lunettes === "soleil") set("verres-" + s, hex("noir")); }
    if (st.acc !== "aucun") set("acc-" + st.acc + "-" + s, hex(st.acc_c));
    Object.keys(meshes).forEach(function (n) { if (meshes[n] && !want[n]) meshes[n].visible = false; });
  }
  function initScene() {
    ren = new three.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    scn = new three.Scene(); cam = new three.PerspectiveCamera(26, 1, 10, 1000);
    scn.add(new three.HemisphereLight(0xffffff, 0x4a4a52, .5)); var d1 = new three.DirectionalLight(0xffffff, .55); d1.position.set(90, 160, 220); scn.add(d1);
    var d2 = new three.DirectionalLight(0xffe2b8, .25); d2.position.set(-160, 60, -100); scn.add(d2);
    pivot = new three.Group(); var model = new three.Group(); model.rotation.x = -Math.PI / 2; pivot.add(model); scn.add(pivot);
    pivot.rotation.y = -.55; ready = true; fit(); majScene();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(view); window.addEventListener("resize", fit);
    canvas.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, r: pivot.rotation.y, id: e.pointerId }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
    canvas.addEventListener("pointermove", function (e) { if (drag && e.pointerId === drag.id) { pivot.rotation.y = drag.r + (e.clientX - drag.x) * .012; idleAt = Date.now() + 3500; } });
    var fin = function (e) { if (drag && e.pointerId === drag.id) { drag = null; idleAt = Date.now() + 3500; } }; canvas.addEventListener("pointerup", fin); canvas.addEventListener("pointercancel", fin);
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(view);
    canvas.hidden = false; view.classList.add("is-3d"); tick();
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
  renderOpts(); start();
  window.A77 = window.A77 || {}; window.A77.tete = { state: function () { return JSON.parse(JSON.stringify(st)); } };
})();
