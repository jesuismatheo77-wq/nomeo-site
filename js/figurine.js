/* Noméo · « Crée ta figurine » : aperçu 3D (mêmes formes que les pièces imprimées) + choix des pièces.
   Ajoute la figurine au panier comme une création sur mesure (window.A77.addCustom) : le prix est confirmé avant impression. */
(function () {
  "use strict";
  var PARTS_URL = "js/figurine-parts.json?v=3", KEY = "nomeo-figurine-v3";
  var PRIX = [24.99, 22.99, 21.49, 19.99, 18.99];                                  // 1, 10, 25, 50, 100 pièces
  var COL = { rouge: ["Rouge", "#C2272D"], blanc: ["Blanc", "#F2F0EA"], jaune: ["Jaune", "#F4C20D"], noir: ["Noir", "#1E2024"], vert: ["Vert", "#1B8F4B"],
              bleu: ["Bleu", "#1F5FBF"], orange: ["Orange", "#F07A1A"], gris: ["Gris", "#8B9097"], brun: ["Brun", "#4A2C1A"] };
  var PEAU = { "peau-ivoire": ["Ivoire", "#EDCDB1"], "peau-sable": ["Sable", "#D6A57C"], "peau-caramel": ["Caramel", "#AE7347"], "peau-brun": ["Brun foncé", "#5C3420"] };
  var HAIR = ["noir", "brun", "jaune", "orange", "rouge", "blanc", "gris"], ALL = ["rouge", "blanc", "jaune", "noir", "vert", "bleu", "orange", "gris", "brun"];
  var DEF = { peau: "peau-sable", yeux: "ronds", bouche: "sourire", cheveux: "courts", cheveux_c: "brun", haut: "raye", haut_c: "rouge", haut_c2: "blanc", bas_type: "long", bas: "bleu", chaussures: "noir" };
  var GROUPS = [
    { k: "peau", t: "Peau", sw: PEAU },
    { k: "yeux", t: "Yeux", ch: [["ronds", "Ronds"], ["contents", "Contents"], ["lunettes", "Lunettes"]] },
    { k: "bouche", t: "Bouche", ch: [["aucune", "Aucune"], ["sourire", "Sourire"], ["ouvert", "Ouverte"]] },
    { k: "cheveux", t: "Cheveux ou chapeau", ch: [["aucun", "Aucun"], ["courts", "Courts"], ["pics", "En pics"], ["chignon", "Chignon"], ["queue", "Queue de cheval"], ["afro", "Afro"], ["casquette", "Casquette"], ["bonnet", "Bonnet"]] },
    { k: "cheveux_c", t: "Couleur des cheveux", sw: HAIR, si: function (s) { return s.cheveux !== "aucun"; } },
    { k: "haut", t: "Haut", ch: [["uni", "Uni"], ["raye", "Rayé"]] },
    { k: "haut_c", t: "Couleur du haut", sw: ALL },
    { k: "haut_c2", t: "Couleur des rayures", sw: ALL, si: function (s) { return s.haut === "raye"; } },
    { k: "bas_type", t: "Bas", ch: [["long", "Pantalon"], ["short", "Short"]] },
    { k: "bas", t: "Couleur du bas", sw: ALL },
    { k: "chaussures", t: "Chaussures", sw: ALL }
  ];
  var scn, st = load(), root, canvas, three = null, parts = null, mats = {}, meshes = {}, pivot, ren, cam, raf = 0, auto = true, drag = null, lastFocus = null;

  function load() { var s = Object.assign({}, DEF); try { var j = JSON.parse(localStorage.getItem(KEY) || "{}"); Object.keys(DEF).forEach(function (k) { if (typeof j[k] === "string") s[k] = j[k]; }); } catch (e) {} return valid(s); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function valid(s) {
    GROUPS.forEach(function (g) {
      var ok = g.ch ? g.ch.map(function (c) { return c[0]; }) : Array.isArray(g.sw) ? g.sw : Object.keys(g.sw);
      if (ok.indexOf(s[g.k]) < 0) s[g.k] = DEF[g.k];
    });
    if (s.haut === "raye" && s.haut_c2 === s.haut_c) s.haut_c2 = s.haut_c === "blanc" ? "noir" : "blanc";
    return s;
  }
  function hex(k) { return (COL[k] || PEAU[k] || ["", "#888888"])[1]; }
  function nom(k) { return (COL[k] || PEAU[k] || [k])[0]; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function resume() {
    var o = { "ronds": "yeux ronds", "contents": "yeux contents", "lunettes": "lunettes" }, b = { "aucune": "sans bouche", "sourire": "sourire", "ouvert": "bouche ouverte" };
    var p = ["peau " + nom(st.peau).toLowerCase(), o[st.yeux], b[st.bouche]];
    if (st.cheveux !== "aucun") p.push({ courts: "cheveux courts", pics: "cheveux en pics", chignon: "chignon", queue: "queue de cheval", afro: "afro", casquette: "casquette", bonnet: "bonnet" }[st.cheveux] + " " + nom(st.cheveux_c).toLowerCase());
    p.push("haut " + (st.haut === "raye" ? "rayé " + nom(st.haut_c).toLowerCase() + " et " + nom(st.haut_c2).toLowerCase() : nom(st.haut_c).toLowerCase()));
    p.push((st.bas_type === "short" ? "short " : "pantalon ") + nom(st.bas).toLowerCase(), "chaussures " + nom(st.chaussures).toLowerCase(), "mains vides");
    return "Figurine grosse tête : " + p.join(", ");
  }

  // ---------- interface
  function build() {
    root = el("div", "fg"); root.id = "fg"; root.hidden = true; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Créer ma figurine");
    var bar = el("div", "fg-bar"); bar.appendChild(el("strong", "", "Crée ta figurine"));
    var x = el("button", "fg-x", "✕"); x.type = "button"; x.setAttribute("aria-label", "Fermer"); x.addEventListener("click", close); bar.appendChild(x); root.appendChild(bar);
    var body = el("div", "fg-body"), view = el("div", "fg-view"); canvas = el("canvas"); canvas.setAttribute("aria-label", "Aperçu 3D de ta figurine, à faire tourner"); view.appendChild(canvas);
    view.appendChild(el("p", "fg-hint", "Fais-la tourner avec le doigt ou la souris")); body.appendChild(view);
    var opts = el("div", "fg-opts"); opts.id = "fg-opts"; GROUPS.forEach(function (g) { var d = el("div", "fg-g"); d.dataset.k = g.k; d.appendChild(el("h3", "", g.t)); d.appendChild(el("div", "fg-row")); opts.appendChild(d); });
    body.appendChild(opts); root.appendChild(body);
    var foot = el("div", "fg-foot"), pr = el("div"); var p1 = el("strong", "fg-prix", PRIX[0].toFixed(2).replace(".", ",") + " €"), p2 = el("span", "fg-note", " · prix confirmé avant l’impression");
    pr.appendChild(p1); pr.appendChild(p2); foot.appendChild(pr);
    var add = el("button", "fg-add", "Ajouter à ma commande"); add.type = "button"; add.addEventListener("click", ajouter); foot.appendChild(add); root.appendChild(foot);
    document.body.appendChild(root);
    root.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    renderOpts();
  }
  function renderOpts() {
    GROUPS.forEach(function (g) {
      var d = root.querySelector('.fg-g[data-k="' + g.k + '"]'), row = d.querySelector(".fg-row"); row.textContent = "";
      d.hidden = !!(g.si && !g.si(st));
      if (g.ch) g.ch.forEach(function (c) {
        var b = el("button", "fg-chip", c[1]); b.type = "button"; b.setAttribute("aria-pressed", String(st[g.k] === c[0]));
        b.addEventListener("click", function () { st[g.k] = c[0]; valid(st); save(); renderOpts(); majScene(); }); row.appendChild(b);
      });
      else (Array.isArray(g.sw) ? g.sw : Object.keys(g.sw)).forEach(function (k) {
        var b = el("button", "fg-sw"); b.type = "button"; b.style.background = hex(k); b.title = nom(k); b.setAttribute("aria-label", nom(k)); b.setAttribute("aria-pressed", String(st[g.k] === k));
        b.addEventListener("click", function () { st[g.k] = k; valid(st); save(); renderOpts(); majScene(); }); row.appendChild(b);
      });
    });
  }

  // ---------- 3D
  function decode(b64, Type) { var s = atob(b64), n = s.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = s.charCodeAt(i); return new Type(u.buffer); }
  // Normales avec angle de pli : lisses sur les surfaces rondes, nettes sur les arêtes (sinon les extrusions ont des traînées).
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
  function geo(p) {
    var q = decode(p.v, Uint16Array), f = new Float32Array(q.length);
    for (var i = 0; i < q.length; i += 3) { f[i] = q[i] * p.s + p.o[0]; f[i + 1] = q[i + 1] * p.s + p.o[1]; f[i + 2] = q[i + 2] * p.s + p.o[2]; }
    var r = plis(f, decode(p.t, Uint16Array), 38), g = new three.BufferGeometry();
    g.setAttribute("position", new three.BufferAttribute(r[0], 3)); g.setAttribute("normal", new three.BufferAttribute(r[1], 3)); return g;
  }
  function mat(c, over) { var m = new three.MeshStandardMaterial({ color: c, roughness: .55, metalness: 0 }); if (over) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; } return m; }
  function initScene() {
    ren = new three.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    var sc = new three.Scene(); cam = new three.PerspectiveCamera(28, 1, 10, 1500); cam.position.set(0, 58, 300); cam.lookAt(0, 53, 0);
    sc.add(new three.HemisphereLight(0xffffff, 0x555560, .7)); var d1 = new three.DirectionalLight(0xffffff, .65); d1.position.set(120, 200, 260); sc.add(d1);
    var d2 = new three.DirectionalLight(0xffe2b8, .35); d2.position.set(-200, 80, -120); sc.add(d2);
    pivot = new three.Group(); var model = new three.Group(); model.rotation.x = -Math.PI / 2; pivot.add(model); sc.add(pivot);
    Object.keys(parts.p).forEach(function (k) { var m = new three.Mesh(geo(parts.p[k]), mat(0xffffff, /^(yeux|bouche|rayures|reflets|ceinture)/.test(k))); m.name = k; meshes[k] = m; model.add(m); });
    pivot.rotation.y = -.5; scn = sc; fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(canvas.parentNode); window.addEventListener("resize", fit);
    canvas.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, r: pivot.rotation.y, id: e.pointerId }; auto = false; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
    canvas.addEventListener("pointermove", function (e) { if (drag && e.pointerId === drag.id) pivot.rotation.y = drag.r + (e.clientX - drag.x) * .012; });
    var fin = function (e) { if (drag && e.pointerId === drag.id) drag = null; }; canvas.addEventListener("pointerup", fin); canvas.addEventListener("pointercancel", fin);
    majScene();
  }
  function fit() { if (!ren) return; var w = canvas.parentNode.clientWidth || 300, h = canvas.parentNode.clientHeight || 300; ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .8 ? 36 : 28; cam.updateProjectionMatrix(); }
  function col(k) { return new three.Color(hex(k)); }
  function majScene() {
    if (!ren) return; var M = meshes;
    function set(n, c, vis) { if (M[n]) { M[n].material.color.copy(c); M[n].visible = vis !== false; } }
    var court = st.bas_type === "short";
    set("tete", col(st.peau)); set("main-d", col(st.peau)); set("main-g", col(st.peau)); set("manche-d", col(st.haut_c)); set("manche-g", col(st.haut_c));
    set("chaussures", col(st.chaussures)); set("semelle", col("blanc")); set("pantalon", col(st.bas), !court); set("short", col(st.bas), court); set("jambes", col(st.peau), court);
    set("haut", col(st.haut_c)); set("rayures", col(st.haut_c2), st.haut === "raye"); set("ceinture", col("noir"), false);
    ["ronds", "contents", "lunettes"].forEach(function (y) { set("yeux-" + y, col("noir"), st.yeux === y); set("reflets-" + y, col("blanc"), st.yeux === y); });
    ["sourire", "ouvert"].forEach(function (b) { set("bouche-" + b, col("noir"), st.bouche === b); });
    ["courts", "pics", "chignon", "queue", "afro", "casquette", "bonnet"].forEach(function (c) { set("cheveux-" + c, col(st.cheveux_c), st.cheveux === c); });
  }
  function tick() { raf = requestAnimationFrame(tick); if (auto && !drag && !matchMedia("(prefers-reduced-motion: reduce)").matches) pivot.rotation.y += .006; ren.render(scn, cam); }

  // ---------- ouverture / panier
  function ensure(cb) {
    if (!root) build();
    if (ren) return cb();
    var t0 = Date.now(), wait = function () {
      if (window.THREE) {
        three = window.THREE;
        if (parts) { try { initScene(); } catch (e) { return fail(); } return cb(); }
        fetch(PARTS_URL).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { parts = j; initScene(); cb(); }).catch(fail);
      } else if (Date.now() - t0 > 12000) fail(); else setTimeout(wait, 150);
    };
    wait();
  }
  function fail() { var v = root.querySelector(".fg-view"); if (v && !v.querySelector(".fg-fail")) v.appendChild(el("p", "fg-fail", "L’aperçu 3D n’a pas pu se charger. Recharge la page : tes choix sont gardés.")); }
  function open() {
    lastFocus = document.activeElement; ensure(function () { if (!raf) tick(); });
    root.hidden = false; document.documentElement.style.overflow = "hidden"; auto = true; var x = root.querySelector(".fg-x"); if (x) x.focus();
    if (location.hash !== "#figurine") { try { history.replaceState(null, "", "#figurine"); } catch (e) {} }
  }
  function close() {
    if (!root) return; root.hidden = true; document.documentElement.style.overflow = ""; if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (location.hash === "#figurine") { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function ajouter() {
    var api = window.A77; if (!api || !api.addCustom) { var n = root.querySelector(".fg-note"); if (n) n.textContent = "Le panier n’est pas encore prêt, réessaie dans un instant."; return; }
    var code = JSON.stringify(st), desc = resume();
    api.addCustom({ key: "f" + hash(code), label: "Figurine à ton image", desc: desc.slice(0, 300), combo: "jaune-noir", qty: 1, tiers: PRIX, code: "figurine:" + code });
    close();
  }

  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-figurine]"); if (b) { e.preventDefault(); open(); } });
  if (location.hash === "#figurine") window.addEventListener("load", function () { setTimeout(open, 300); });
  window.A77 = window.A77 || {}; window.A77.openFigurine = open;
})();
