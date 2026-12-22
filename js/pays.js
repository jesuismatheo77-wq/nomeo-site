/* Noméo · « Porte-clés pays » : choix du pays (recherche), aperçu du porte-clés, ajout au panier comme une création sur mesure.
   Les contours viennent de js/pays.json (fabriqué par nomeo-fichiers/porte-cles-pays/sources/export_site.py : mêmes tracés que les fichiers d'impression). */
(function () {
  "use strict";
  var URL_ = "js/pays.json?v=1", KEY = "nomeo-pays-v1", PRIX = [7.99, 6.99, 6.49, 5.99, 5.49];      // 1, 10, 25, 50, 100 pièces
  var NS = "http://www.w3.org/2000/svg", root, data = null, sel = "France", q = "", lastFocus = null, pousse = false;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svg(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function pays(slug) { for (var i = 0; i < data.length; i++) if (data[i].s === slug) return data[i]; return null; }

  function dessin(p, grand) {
    var b = p.b, m = grand ? 6 : 2, s = svg("svg", { viewBox: (b[0] - m) + " " + (b[1] - m) + " " + (b[2] + 2 * m) + " " + (b[3] + 2 * m), role: "img", "aria-label": "Porte-clés " + p.n, class: grand ? "py-big" : "py-mini" });
    if (grand) s.appendChild(svg("path", { d: p.p, transform: "translate(.7 1.1)", fill: "#000", opacity: ".35", "fill-rule": "evenodd" }));
    s.appendChild(svg("path", { d: p.p, fill: "#26262A", "fill-rule": "evenodd" }));
    s.appendChild(svg("path", { d: p.c, fill: "#F4C20D", "fill-rule": "evenodd", stroke: grand ? "#B58A00" : "none", "stroke-width": ".25", "stroke-linejoin": "round" }));
    return s;
  }
  function build() {
    root = el("div", "py"); root.hidden = true; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Porte-clés pays");
    var bar = el("div", "py-bar"); bar.appendChild(el("strong", null, "Porte-clés pays"));
    var x = el("button", "py-x"); x.appendChild(svg("svg", { viewBox: "0 0 24 24", width: 20, height: 20, fill: "none", stroke: "currentColor", "stroke-width": 2.2, "stroke-linecap": "round", "aria-hidden": "true" })).appendChild(svg("path", { d: "M5 5l14 14M19 5L5 19" })); x.type = "button"; x.setAttribute("aria-label", "Fermer"); x.addEventListener("click", function () { close(); }); bar.appendChild(x); root.appendChild(bar);
    var body = el("div", "py-body"), view = el("div", "py-view"), side = el("div", "py-side");
    view.appendChild(el("div", "py-stage")); view.appendChild(el("p", "py-info"));
    var lab = el("label", "py-lab", "Votre pays"); lab.setAttribute("for", "py-q");
    var inp = el("input", "py-q"); inp.id = "py-q"; inp.type = "search"; inp.placeholder = "France, Japon, Brésil…"; inp.autocomplete = "off"; inp.setAttribute("autocapitalize", "off"); inp.setAttribute("enterkeyhint", "search");
    inp.addEventListener("input", function () { q = norm(inp.value); liste(); });
    inp.addEventListener("focus", function () { root.classList.add("py-cherche"); });
    inp.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== inp) root.classList.remove("py-cherche"); }, 250); });      // après le toucher : la liste ne bouge pas sous le doigt
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { var f = root.querySelector(".py-it"); if (f) { e.preventDefault(); choisir(f.getAttribute("data-s")); inp.blur(); } } });
    var cnt = el("p", "py-cnt"); cnt.setAttribute("aria-live", "polite"); var ul = el("div", "py-list"); ul.setAttribute("role", "group"); ul.setAttribute("aria-label", "Pays");
    side.appendChild(lab); side.appendChild(inp); side.appendChild(cnt); side.appendChild(ul); body.appendChild(view); body.appendChild(side); root.appendChild(body);
    var foot = el("div", "py-foot"); foot.appendChild(el("p", "py-note", "Prix confirmé avant l’impression."));
    var add = el("button", "py-add", "Ajouter · " + PRIX[0].toFixed(2).replace(".", ",") + " €"); add.type = "button"; add.addEventListener("click", ajouter); foot.appendChild(add); root.appendChild(foot);
    document.body.appendChild(root);
    document.addEventListener("keydown", function (e) { if (!root.hidden && e.key === "Escape") close(); });
  }
  function liste() {
    var ul = root.querySelector(".py-list"), n = 0, frag = document.createDocumentFragment(); ul.textContent = "";
    for (var i = 0; i < data.length; i++) {
      var p = data[i]; if (q && p.q.indexOf(q) < 0) continue; n++;
      var b = el("button", "py-it"); b.type = "button"; b.setAttribute("data-s", p.s); b.setAttribute("aria-pressed", p.s === sel ? "true" : "false");
      var t = el("span", "py-th"); t.appendChild(dessin(p, false)); b.appendChild(t); b.appendChild(el("span", "py-nm", p.n)); b.addEventListener("click", (function (s) { return function () { choisir(s); }; })(p.s)); frag.appendChild(b);
    }
    ul.appendChild(frag); root.querySelector(".py-cnt").textContent = n ? (n === data.length ? data.length + " pays" : n + (n > 1 ? " pays trouvés" : " pays trouvé")) : "Aucun pays ne correspond. Essayez le nom en français.";
  }
  function apercu() {
    var p = pays(sel) || pays("France"), st = root.querySelector(".py-stage"); st.textContent = ""; st.appendChild(dessin(p, true));
    var info = p.n + " · " + p.w + " × " + p.h + " mm · environ " + Math.round(p.g) + " g";
    if (p.a) info += " · contour simplifié (très petit pays)";
    root.querySelector(".py-info").textContent = info;
    var its = root.querySelectorAll(".py-it"); for (var i = 0; i < its.length; i++) its[i].setAttribute("aria-pressed", its[i].getAttribute("data-s") === p.s ? "true" : "false");
  }
  function choisir(s) { sel = s; save(s); apercu(); var i = document.getElementById("py-q"); if (i && document.activeElement === i) i.blur(); root.classList.remove("py-cherche"); }
  function charger(cb) {
    if (data) return cb();
    fetch(URL_).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { data = j; cb(); }).catch(function () {
      var st = root.querySelector(".py-stage"); st.textContent = ""; st.appendChild(el("p", "py-fail", "La liste des pays n’a pas pu se charger. Rechargez la page.")); });
  }
  function open() {
    if (root && !root.hidden) return; if (!root) build(); lastFocus = document.activeElement; root.hidden = false; document.documentElement.style.overflow = "hidden";
    var s = saved(); if (s) sel = s;
    charger(function () { if (!pays(sel)) sel = "France"; liste(); apercu(); var it = root.querySelector('.py-it[aria-pressed="true"]'); if (it && it.scrollIntoView) { try { it.scrollIntoView({ block: "center" }); } catch (e) {} } });
    var x = root.querySelector(".py-x"); if (x) x.focus();
    if (location.hash !== "#pays") { try { history.pushState({ py: 1 }, "", "#pays"); pousse = true; } catch (e) {} }
  }
  function close(retour) {
    if (!root || root.hidden) return; root.hidden = true; document.documentElement.style.overflow = "";
    if (retour !== true && location.hash === "#pays") { try { if (pousse) history.back(); else history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
    pousse = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function photo(p) {                                                                // petite image du porte-clés, montrée dans le panier
    var s = dessin(p, true), b = p.b, m = 6, w = b[2] + 2 * m, h = b[3] + 2 * m, k = 150 / Math.max(w, h), c = document.createElement("canvas"); c.width = c.height = 168;
    var x = c.getContext("2d"), g = x.createRadialGradient(84, 72, 8, 84, 84, 120); g.addColorStop(0, "#5a5346"); g.addColorStop(1, "#29251f"); x.fillStyle = g; x.fillRect(0, 0, 168, 168);
    if (!window.Path2D) return ""; x.setTransform(k, 0, 0, k, 84 - (b[0] - m + w / 2) * k, 84 - (b[1] - m + h / 2) * k);
    x.fillStyle = "#26262A"; x.fill(new Path2D(p.p), "evenodd"); x.fillStyle = "#F4C20D"; x.fill(new Path2D(p.c), "evenodd"); return c.toDataURL("image/jpeg", .86);
  }
  function ajouter() {
    var api = window.A77, p = data && pays(sel); var n = root.querySelector(".py-note");
    if (!p) return; if (!api || !api.addCustom) { n.textContent = "Le panier n’est pas encore prêt, réessayez dans un instant."; return; }
    var image = ""; try { image = photo(p); } catch (e) {}
    api.addCustom({ key: "pays-" + p.s.toLowerCase(), label: "Porte-clés " + p.n, desc: ("Porte-clés relief « " + p.n + " », " + p.w + " × " + p.h + " mm, pays jaune sur socle noir avec anneau.").slice(0, 300), combo: "jaune-noir", qty: 1, tiers: PRIX, code: "pays:" + p.s, img: image });
    close();
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-pays]"); if (b) { e.preventDefault(); open(); } });
  function suivreAdresse() { if (location.hash === "#pays") open(); else close(true); }
  window.addEventListener("popstate", suivreAdresse); window.addEventListener("hashchange", suivreAdresse);
  if (location.hash === "#pays") open();
  window.A77 = window.A77 || {}; window.A77.openPays = open;
})();
