/* Noméo · « Votre tête en porte-clés » : aperçu 3D (mêmes formes que les pièces imprimées) + parcours guidé, une question à la fois, dans une fenêtre plein écran (ouverte par « Créer ma tête »).
   Chaque choix (coiffure, lunettes, accessoire) est une petite image de la tête avec ce choix, dessinée par le même moteur 3D.
   Les formes viennent de js/tete-1.json (tête, visage, coiffures), js/tete-2.json (barbes, lunettes, accessoires) et js/tete-3.json (casquette, bonnet et cheveux qui dépassent dessous), fabriqués par nomeo-fichiers/porte-cle-tete/sources/v2/apercu_compresser.mjs ; elles ne sont téléchargées qu'à la première ouverture.
   Ajoute la création au panier comme une création (window.A77.addCustom) ; payable en ligne, le serveur vérifie le code et recalcule le prix. */
(function () {
  "use strict";
  var root = document.getElementById("tete"); if (!root) return;
  var PARTS_1 = "js/tete-1.json?v=23", PARTS_2 = "js/tete-2.json?v=23", PARTS_3 = "js/tete-3.json?v=23", KEY = "nomeo-tete-v1";
  var PRIX = [14.99, 13.49, 12.49, 11.49, 10.49];                                   // 1, 10, 25, 50, 100 pièces
  var COL = { noir: ["Noir", "#1E2024"], brun: ["Brun", "#4A2C1A"], beige: ["Beige", "#D2B58F"], jaune: ["Jaune", "#F4C20D"], orange: ["Orange", "#F07A1A"], rouge: ["Rouge", "#C2272D"],
              rose: ["Rose", "#E76F9A"], blanc: ["Blanc", "#F2F0EA"], gris: ["Gris", "#8B9097"], bleu: ["Bleu", "#1F5FBF"], vert: ["Vert", "#1B8F4B"], menthe: ["Menthe", "#86CDB0"] };
  var PEAU = { "peau-ivoire": ["Ivoire", "#EDCDB1"], "peau-sable": ["Sable", "#D6A57C"], "peau-caramel": ["Caramel", "#AE7347"], "peau-brun": ["Brun foncé", "#5C3420"] };
  var COUL = Object.keys(COL);
  var TOP = { cheveux_c: ["noir", "brun", "beige", "jaune", "orange", "gris"], barbe_c: ["noir", "brun", "beige", "jaune", "orange", "gris"], chapeau_c: ["noir", "rouge", "bleu", "jaune", "vert", "gris"],
              pompon_c: ["blanc", "noir", "jaune", "rouge", "rose", "bleu"], acc_c: ["rose", "rouge", "jaune", "bleu", "blanc", "noir"] }, toutes = {};   // toutes : groupes de couleurs dépliés
  var COIFF = [["aucun", "Aucune"], ["courts", "Courts"], ["pics", "Fluffy"], ["chignon", "Chignon"], ["queue", "Queue de cheval"], ["afro", "Afro"], ["boucles", "Boucles"],
               ["carre", "Carré"], ["mi-longs", "Ondulés"], ["longs", "Longs à raie"], ["mulet", "Mulet"], ["iroquoise", "Iroquoise"]];
  var SANS_BR = ["carre", "mi-longs", "longs", "boucles", "afro"];                      // coiffures qui couvrent les tempes : lunettes sans branches
  var CHAP = [["aucun", "Aucun"], ["casquette", "Casquette"], ["bonnet", "Bonnet"]];
  var BARBE = [["aucune", "Aucune"], ["moustache", "Moustache"], ["guidon", "Moustache à guidon"], ["bouc", "Bouc"], ["bouc-complet", "Bouc complet"], ["favoris", "Favoris"], ["collier", "Collier"], ["courte", "Barbe courte"], ["pleine", "Barbe pleine"], ["longue", "Barbe longue"]];
  var POUR = [["homme", "Homme"], ["femme", "Femme"]];                  // première question : elle trie les coiffures et décide s'il y a des barbes
  var COIFF_POUR = { homme: ["aucun", "courts", "pics", "mulet", "iroquoise", "afro", "boucles", "chignon", "queue", "mi-longs"],
                     femme: ["aucun", "courts", "carre", "mi-longs", "longs", "queue", "chignon", "boucles", "afro"] };
  var cur = null;
  var DEF = { pour: "homme", peau: "peau-sable", yeux: "croix", bouche: "oui", cheveux: "courts", cheveux_c: "brun", chapeau: "aucun", chapeau_c: "rouge", pompon_c: "blanc", barbe: "aucune", lunettes: "aucune", acc: "aucun", acc_c: "rose" };
  var G = {                                                                          // g : groupes de choix ; chaque onglet en réunit un ou deux
    pour: { t: "Pour qui ?", ch: POUR, n: "On vous montre ensuite les coiffures qui vont avec." },
    peau: { t: "Peau", sw: Object.keys(PEAU) },
    yeux: { t: "Yeux", duo: true, ch: [["croix", "En croix"], ["ovales", "Ovales"]] },
    bouche: { t: "Bouche", duo: true, ch: [["oui", "Avec"], ["non", "Sans"]] },
    coiff_c: { t: "", txt: "Le chapeau reste, les cheveux dépassent dessous.", si: function (s) { return s.chapeau !== "aucun"; } },
    cheveux: { t: "Coiffure", ch: COIFF },
    cheveux_c: { t: "Couleur", sw: COUL, si: function (s) { return s.cheveux !== "aucun"; } },
    chapeau: { t: "Chapeau", ch: CHAP },
    chapeau_c: { t: "Couleur du chapeau", sw: COUL, si: function (s) { return s.chapeau !== "aucun"; } },
    pompon_c: { t: "Couleur du pompon", sw: COUL, n: function (s) { return serre4(s) ? "4 couleurs au maximum par tête : le pompon reprend une couleur déjà choisie." : ""; }, si: function (s) { return s.chapeau === "bonnet"; } },
    barbe: { t: "Barbe", ch: BARBE },
    barbe_c: { t: "Couleur", key: "cheveux_c", sw: COUL, si: function (s) { return s.barbe !== "aucune"; } },
    lunettes: { t: "Lunettes", ch: [["aucune", "Aucune"], ["rondes", "Rondes"], ["carrees", "Carrées"], ["soleil", "De soleil"]] },
    acc_x: { t: "Accessoire", txt: "Pas d’accessoire avec un chapeau : il passerait à travers. Enlevez le chapeau pour en choisir un.", si: function (s) { return s.chapeau !== "aucun"; } },
    acc: { t: "Accessoire", ch: [["aucun", "Aucun"], ["noeud", "Nœud"], ["oreilles-chat", "Oreilles de chat"], ["couronne", "Couronne"]], si: function (s) { return s.chapeau === "aucun"; } },
    acc_c: { t: "Couleur", sw: COUL, si: function (s) { return s.acc !== "aucun" && s.acc !== "couronne" && s.chapeau === "aucun"; } }
  };
  Object.defineProperty(G.cheveux, "ch", { enumerable: true, get: function () { var p = (cur || st || DEF).pour || "homme", ok = COIFF_POUR[p] || COIFF_POUR.homme; return COIFF.filter(function (c) { return ok.indexOf(c[0]) >= 0; }); } });
  var SV = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS = {                                                                      // icônes fixes des onglets (aucune donnée du visiteur)
    pour: SV + '<circle cx="9" cy="8" r="3"/><path d="M3.500 20c0-3.500 2.500-6 5.500-6s5.500 2.500 5.500 6"/><circle cx="17.500" cy="10" r="2.300"/><path d="M14.500 20c.3-2.500 1.500-4 3-4s2.700 1.500 3 4"/></svg>',
    visage: SV + '<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="11" r=".9" fill="currentColor"/><circle cx="15" cy="11" r=".9" fill="currentColor"/><path d="M9 15c1.6 1.4 4.4 1.4 6 0"/></svg>',
    coiffure: SV + '<path d="M5 14c0-5.500 3-9 7-9s7 3.500 7 9"/><path d="M5.500 12c3 0 5-2 6-4 1 2.500 3.500 4 7 4"/><path d="M6 14v4m12-4v4"/></svg>',
    chapeau: SV + '<path d="M5 15c0-5 3-8 7-8s7 3 7 8"/><path d="M3.500 15h17M16 15c1.500 0 4 .8 4.500 2"/><circle cx="12" cy="5.500" r="1.300"/></svg>',
    lunettes: SV + '<circle cx="7" cy="13.500" r="3.500"/><circle cx="17" cy="13.500" r="3.500"/><path d="M10.500 13c1-.8 2-.8 3 0M3.500 12.500 2 9.500m18.500 3L22 9.500"/></svg>',
    acc: SV + '<path d="M4 18V8l4.500 4L12 5l3.500 7L20 8v10z"/><path d="M4 21h16"/></svg>',
    barbe: SV + '<path d="M5 8c0 7 1.500 12 7 12s7-5 7-12"/><path d="M8.500 13c2 1.200 5 1.200 7 0"/><path d="M9.500 16.500c1.500.8 3.500.8 5 0"/></svg>',
    fin: SV + '<path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'
  };
  // cadrages (unités de l'aperçu : base plate à 0, tête haute d'environ 32) : p = caméra, t = point visé, yaw = rotation de la tête ; tp/tt/ty = mêmes réglages pour les petites images des choix
  var FOC = { face: { p: [0, 28, 92], t: [0, 19, 0], yaw: -.3, tp: [0, 24, 98], tt: [0, 18.7, 0], ty: -.3 }, haut: { p: [0, 56, 96], t: [0, 26, 0], yaw: -.9, tp: [0, 64, 111], tt: [0, 25.7, 0], ty: -.95 },
    chap: { p: [0, 39, 108], t: [0, 21.4, 0], yaw: -.6, tp: [0, 50, 152], tt: [0, 24, 0], ty: -.62 },
    visage: { p: [0, 31, 108], t: [0, 22, 0], yaw: -.3 }, sous: { p: [0, 33, 108], t: [0, 20, 0], yaw: -.95 },
    bas: { p: [0, 26, 100], t: [0, 13.5, 0], yaw: -.3, tp: [0, 17, 87], tt: [0, 10.9, 0], ty: -.3 }, tout: { p: [0, 32, 102], t: [0, 21.5, 0], yaw: -.55, tp: [0, 24, 134], tt: [0, 19.5, 0], ty: -.5 } };
  var FOC_TAB = { pour: "tout", visage: "face", coiffure: "haut", chapeau: "chap", barbe: "bas", lunettes: "face", acc: "haut", fin: "tout" };
  var TABS_ALL = [                                                                       // étapes du parcours : [id, nom court, groupes, question]
    ["pour", "Pour qui ?", ["pour"], "Pour qui est cette tête ?"],
    ["visage", "Visage", ["peau", "yeux", "bouche"], "Quel visage ?"],
    ["coiffure", "Coiffure", ["coiff_c", "cheveux_c", "cheveux"], "Quelle coiffure ?"],
    ["chapeau", "Chapeau", ["chapeau", "chapeau_c", "pompon_c"], "Un chapeau ?"],
    ["barbe", "Barbe", ["barbe_c", "barbe"], "Une barbe ?"],
    ["lunettes", "Lunettes", ["lunettes"], "Des lunettes ?"],
    ["acc", "Accessoire", ["acc_x", "acc_c", "acc"], "Un accessoire ?"],
    ["fin", "Résumé", [], "Votre tête est prête"]
  ];
  function valeurs(k) { var g = G[k]; if (g.txt) return []; return g.ch ? g.ch.map(function (c) { return c[0]; }) : Array.isArray(g.sw) ? g.sw : Object.keys(g.sw); }
  var st = load(), tab = "pour", view = document.getElementById("th-view"), canvas = document.getElementById("th-canvas"), optsEl = document.getElementById("th-opts"), tabsEl = document.getElementById("th-tabs"),
      note = document.getElementById("th-note"), addBtn = document.getElementById("th-add"), nextBtn = document.getElementById("th-next"), prevBtn = document.getElementById("th-prev"), randBtn = document.getElementById("th-rand");
  var pend = [], tiles = [], sw = [], colH = {}, lastSig = "", vgo = false, tren = null, tsc = null, tcam = null, tqid = 0;
  var three = null, parts = {}, complet = false, lance = false, meshes = {}, gcache = {}, pivot, ren, cam, scn, raf = 0, drag = null, idleAt = 0, vis = true, ready = false;

  function load() { var s = Object.assign({}, DEF); try { var j = JSON.parse(localStorage.getItem(KEY) || "{}"); Object.keys(DEF).forEach(function (k) { if (typeof j[k] === "string") s[k] = j[k]; }); if (j.cheveux === "casquette" || j.cheveux === "bonnet") { s.chapeau = j.cheveux; s.chapeau_c = j.cheveux_c || s.chapeau_c; s.cheveux = DEF.cheveux; } } catch (e) {} return valid(s); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function valid(s) {
    cur = s; if (s.pour !== "homme") s.barbe = "aucune";                               // les barbes sont réservées aux hommes
    Object.keys(G).forEach(function (k) {
      if (G[k].txt || G[k].key) return; var ok = valeurs(k);
      if (ok.indexOf(s[k]) < 0) s[k] = DEF[k];
    });
    if (s.acc === "couronne") s.acc_c = "jaune";                                      // la couronne n'existe qu'en jaune
    if (s.chapeau !== "aucun") s.acc = "aucun";                                      // un accessoire traverserait le chapeau : impossible
    if (nbCouleurs(s) > 4 && s.chapeau === "bonnet") s.pompon_c = s.chapeau_c;       // l'imprimante a 4 filaments : peau, noir, bonnet et cheveux laissent le pompon de la couleur du bonnet, ou d'une couleur déjà utilisée
    return s;
  }
  function nbCouleurs(s) {                                                           // filaments utilisés (l'imprimante en a 4) : peau, noir (sourcils), cheveux ou chapeau, accessoire ou pompon, barbe
    var c = {}; c[s.peau] = 1; c.noir = 1;
    if (s.chapeau !== "aucun") { c[s.chapeau_c] = 1; if (s.chapeau === "bonnet") c[s.pompon_c] = 1; if (s.cheveux !== "aucun") c[s.cheveux_c] = 1; } else { if (s.cheveux !== "aucun") c[s.cheveux_c] = 1; if (s.acc !== "aucun") c[s.acc_c] = 1; }
    if (s.barbe && s.barbe !== "aucune") c[s.cheveux_c] = 1;
    return Object.keys(c).length;
  }
  function serre4(s) { return s.chapeau === "bonnet" && nbCouleurs(Object.assign({}, s, { pompon_c: s.chapeau_c })) >= 4; }      // le pompon n'a plus droit à une couleur à lui
  function refuse(k, v) { if (k !== "pompon_c") return false;                        // seul le pompon peut dépasser 4 couleurs : changer une autre couleur le ramène (voir valid)
    var s = Object.assign({}, st); s[k] = v; return nbCouleurs(s) > 4; }
  function hex(k) { return (COL[k] || PEAU[k] || ["", "#888888"])[1]; }
  function nom(k) { return (COL[k] || PEAU[k] || [k])[0]; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lib(k, v) { var c = (G[k].ch || []).filter(function (x) { return x[0] === v; })[0]; return c ? c[1] : v; }

  var PHRASE = { courts: "cheveux courts", pics: "coupe fluffy", chignon: "chignon", queue: "queue de cheval", afro: "coupe afro", boucles: "cheveux bouclés", carre: "carré", "mi-longs": "cheveux ondulés", longs: "cheveux longs à raie", mulet: "coupe mulet", iroquoise: "crête iroquoise" };
  function resume() {
    var p = [lib("pour", st.pour).toLowerCase(), "peau " + nom(st.peau).toLowerCase(), "yeux " + (st.yeux === "ovales" ? "ovales" : "en croix") + " (peints à la main)", st.bouche === "non" ? "sans bouche" : "avec bouche"];
    if (st.chapeau !== "aucun") p.push(lib("chapeau", st.chapeau).toLowerCase() + " (" + nom(st.chapeau_c).toLowerCase() + (st.chapeau === "bonnet" ? ", pompon " + nom(st.pompon_c).toLowerCase() : "") + ")");
    p.push(st.cheveux === "aucun" ? "sans cheveux" : PHRASE[st.cheveux] + " (" + nom(st.cheveux_c).toLowerCase() + ")");
    if (st.barbe !== "aucune") p.push(lib("barbe", st.barbe).toLowerCase() + " (" + nom(st.cheveux_c).toLowerCase() + ")");
    if (st.lunettes !== "aucune") p.push("lunettes " + lib("lunettes", st.lunettes).toLowerCase());
    if (st.acc !== "aucun") p.push(lib("acc", st.acc).toLowerCase() + " (" + nom(st.acc_c).toLowerCase() + ")");
    return "Porte-clés tête : " + p.join(", ");
  }

  // ---------- interface : parcours guidé. Une question à la fois (grosses images), l'aperçu reste visible, « Suivant » avance, la dernière étape ajoute au panier
  function TL() { return TABS_ALL.filter(function (t) { return t[0] !== "barbe" || st.pour === "homme"; }); }   // pas d'étape Barbe pour une femme ou un enfant
  function tabDef() { return TABS_ALL.filter(function (t) { return t[0] === tab; })[0]; }
  function tabIdx() { return TL().map(function (t) { return t[0]; }).indexOf(tab); }
  function sig() { return tab + "|" + tabDef()[2].filter(function (k) { return !G[k].si || G[k].si(st); }).join(",") + (serre4(st) ? "|4" : ""); }
  var menuOuvert = false;
  function aller(id) { tab = id; menuOuvert = false; renderTabs(); renderOpts(); majNext(); cadre(true); }
  function majNext() {
    var i = tabIdx(), fin = i >= TL().length - 1;
    if (nextBtn) { nextBtn.hidden = fin; nextBtn.textContent = i === TL().length - 2 ? "Voir le résumé" : "Suivant"; }
    if (addBtn) addBtn.hidden = !fin;
    if (prevBtn) prevBtn.hidden = i === 0;
  }
  function resumeEtape(id) {                                                         // une ligne qui dit ce qui est choisi dans cette étape
    var c = st.chapeau !== "aucun";
    if (id === "pour") return lib("pour", st.pour);
    if (id === "visage") return "Peau " + nom(st.peau).toLowerCase() + ", yeux " + (st.yeux === "ovales" ? "ovales" : "en croix") + (st.bouche === "non" ? ", sans bouche" : "");
    if (id === "coiffure") return st.cheveux === "aucun" ? "Aucune" : lib("cheveux", st.cheveux) + " · " + nom(st.cheveux_c).toLowerCase();
    if (id === "chapeau") return st.chapeau === "aucun" ? "Aucun" : lib("chapeau", st.chapeau) + " · " + nom(st.chapeau_c).toLowerCase();
    if (id === "barbe") return st.barbe === "aucune" ? "Aucune" : lib("barbe", st.barbe);
    if (id === "lunettes") return lib("lunettes", st.lunettes);
    if (id === "acc") return c ? "Impossible avec un chapeau" : st.acc === "aucun" ? "Aucun" : lib("acc", st.acc) + (st.acc === "couronne" ? "" : " · " + nom(st.acc_c).toLowerCase());
    return "Tout vérifier";
  }
  function renderTabs() {                                                            // un bandeau (comme sur le personnaliseur Funko) : on touche le nom de l'étape pour changer de catégorie
    tabsEl.textContent = "";
    var i = tabIdx(), t = tabDef();
    var ban = el("button", "th-cat"); ban.type = "button"; ban.id = "th-cat"; ban.setAttribute("aria-expanded", String(menuOuvert)); ban.setAttribute("aria-controls", "th-menu");
    ban.appendChild(el("span", "th-cat-n", (i + 1) + " sur " + TL().length)); ban.appendChild(el("span", "th-cat-t", t[1]));
    var ch = document.createElementNS("http://www.w3.org/2000/svg", "svg"); ch.setAttribute("viewBox", "0 0 24 24"); ch.setAttribute("aria-hidden", "true"); ch.setAttribute("class", "th-cat-c");
    var pa = document.createElementNS("http://www.w3.org/2000/svg", "path"); pa.setAttribute("d", "M6 9l6 6 6-6"); pa.setAttribute("fill", "none"); pa.setAttribute("stroke", "currentColor"); pa.setAttribute("stroke-width", "2.6"); pa.setAttribute("stroke-linecap", "round"); pa.setAttribute("stroke-linejoin", "round"); ch.appendChild(pa); ban.appendChild(ch);
    ban.addEventListener("click", function () { menuOuvert = !menuOuvert; renderTabs(); });
    tabsEl.appendChild(ban);
    var m = el("div", "th-menu"); m.id = "th-menu"; m.hidden = !menuOuvert;
    TL().forEach(function (x, k) {
      var b = el("button", "th-mi"); b.type = "button"; b.id = "th-tab-" + x[0]; b.setAttribute("aria-current", tab === x[0] ? "step" : "false");
      var ic = el("span", "th-mi-i"); ic.innerHTML = ICONS[x[0]] || ""; b.appendChild(ic);
      var tx = el("span", "th-mi-t"); tx.appendChild(el("b", "", x[1])); tx.appendChild(el("small", "", resumeEtape(x[0]))); b.appendChild(tx);
      b.addEventListener("click", function () { aller(x[0]); }); m.appendChild(b);
    });
    tabsEl.appendChild(m);
  }
  function recap() {
    var d = el("div", "th-recap"), rows = [["pour", "Pour", lib("pour", st.pour)], ["visage", "Peau", nom(st.peau)], ["visage", "Yeux", lib("yeux", st.yeux)], ["visage", "Bouche", st.bouche === "non" ? "Sans" : "Avec"],
      ["coiffure", "Coiffure", st.cheveux === "aucun" ? "Aucune" : lib("cheveux", st.cheveux) + " · " + nom(st.cheveux_c)],
      ["chapeau", "Chapeau", st.chapeau === "aucun" ? "Aucun" : lib("chapeau", st.chapeau) + " · " + nom(st.chapeau_c) + (st.chapeau === "bonnet" ? " · pompon " + nom(st.pompon_c).toLowerCase() : "")],
      ["barbe", "Barbe", st.barbe === "aucune" ? "Aucune" : lib("barbe", st.barbe) + " · " + nom(st.cheveux_c)], ["lunettes", "Lunettes", lib("lunettes", st.lunettes)],
      ["acc", "Accessoire", st.acc === "aucun" ? "Aucun" : lib("acc", st.acc) + " · " + nom(st.acc_c)]];
    rows.forEach(function (r) {
      var b = el("button", "th-rr"); b.type = "button"; b.appendChild(el("span", "th-rk", r[1])); b.appendChild(el("span", "th-rv", r[2])); b.appendChild(el("span", "th-rm", "Modifier"));
      b.addEventListener("click", function () { aller(r[0]); }); d.appendChild(b);
    });
    d.appendChild(el("p", "th-rp", "14,99 € la pièce, moins cher dès 10. Les yeux sont peints à la main. On vous envoie l’aperçu avant l’impression."));
    return d;
  }
  function renderOpts() {
    optsEl.textContent = ""; optsEl.scrollTop = 0;
    tiles = []; sw = []; colH = {}; lastSig = sig();
    optsEl.appendChild(el("h2", "sr", tabDef()[3]));                                 // la question reste lue par les lecteurs d'écran
    if (tab === "fin") { optsEl.appendChild(recap()); majUI(); return; }
    var vus = tabDef()[2].filter(function (k) { return !G[k].si || G[k].si(st); }), nbGrilles = vus.filter(function (k) { return G[k].ch; }).length;
    vus.forEach(function (k) {
      var g = G[k], K = g.key || k;
      if (g.txt) { var dx = el("div", "th-g"); if (g.t) dx.appendChild(el("h3", "", g.t)); dx.appendChild(el("p", "th-aide", g.txt)); optsEl.appendChild(dx); return; }
      var d = el("div", "th-g" + (g.sw ? " th-col" : "") + (g.duo ? " th-moitie" : "")), h = el("h3", g.ch && nbGrilles === 1 ? "sr" : "", g.t); d.appendChild(h);
      var aide = typeof g.n === "function" ? g.n(st) : g.n; if (aide) d.appendChild(el("p", "th-aide", aide));
      if (g.ch) {
        var grid = el("div", "th-grid" + (g.duo ? " th-duo" : g.ch.length === 2 || g.ch.length === 4 ? " th-big" : "")); d.appendChild(grid);
        g.ch.forEach(function (c) {
          var b = el("button", "th-tile"); b.type = "button";
          var cv = document.createElement("canvas"); cv.width = cv.height = 224; cv.setAttribute("aria-hidden", "true"); b.appendChild(cv); b.appendChild(el("span", "th-tl", c[1]));
          b.addEventListener("click", function () { choisir(k, c[0]); }); grid.appendChild(b); tiles.push({ b: b, k: k, v: c[0], cv: cv });
        });
      } else {
        colH[k] = h; var row = el("div", "th-row"), L = valeurs(k), top = TOP[k], court = top && !toutes[k] && !matchMedia("(min-width:900px)").matches; d.appendChild(row);
        if (court) { L = top.slice(); if (L.indexOf(st[K]) < 0) L[L.length - 1] = st[K]; }
        L.forEach(function (v) {
          var b = el("button", "th-sw"); b.type = "button"; b.style.background = hex(v); b.title = nom(v); b.setAttribute("aria-label", nom(v));
          if (K === "peau") b.classList.add("th-peau");
          b.addEventListener("click", function () { choisir(K, v); }); row.appendChild(b); sw.push({ b: b, k: K, v: v, g: k });
        });
        if (top && !matchMedia("(min-width:900px)").matches) {
          var pl = el("button", "th-plus", court ? "+" : "−"); pl.type = "button"; pl.setAttribute("aria-label", court ? "Voir toutes les couleurs" : "Voir moins de couleurs"); pl.setAttribute("aria-expanded", String(!court));
          pl.addEventListener("click", function () { toutes[k] = court; var y = optsEl.scrollTop; renderOpts(); optsEl.scrollTop = y; var n = optsEl.querySelector(".th-plus"); if (n) n.focus({ preventScroll: true }); }); row.appendChild(pl);
        }
      }
      optsEl.appendChild(d);
    });
    majUI(); vignettes();
  }
  function majUI() {
    tiles.forEach(function (t) { t.b.setAttribute("aria-pressed", String(st[t.k] === t.v)); });
    sw.forEach(function (t) { var no = st[t.k] !== t.v && refuse(t.k, t.v); t.b.setAttribute("aria-pressed", String(st[t.k] === t.v)); t.b.setAttribute("aria-disabled", String(no)); t.b.title = no ? nom(t.v) + " : 4 couleurs au maximum sur l’imprimante" : nom(t.v); });
    Object.keys(colH).forEach(function (k) { colH[k].textContent = G[k].t + " · " + nom(st[G[k].key || k]) + (k === "barbe_c" && st.cheveux !== "aucun" ? ", comme les cheveux" : ""); });
  }
  function choisir(k, v) {
    if (refuse(k, v) && st[k] !== v) { if (note) note.classList.add("est-alerte"), note.textContent = "L’imprimante utilise 4 couleurs au maximum : cette couleur en ferait 5. Gardez une couleur déjà choisie."; return; }
    st[k] = v; if (k === "cheveux") coiffee = true; if (k === "pour" && !coiffee) st.cheveux = TYPE[v]; valid(st); save();
    if (sig() !== lastSig) renderOpts(); else { majUI(); if (G[k].sw) vignettes(); }   // choisir dans une grille ne change pas ses propres images ; changer une couleur, si
    if (k === "chapeau") cadre(true);
    majScene(); if (note) note.classList.remove("est-alerte"), note.textContent = "Imprimée en 3D, yeux peints à la main. Prix confirmé avant l’impression.";
  }
  var TYPE = { homme: "courts", femme: "longs" }, coiffee = (function () { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } })();
  function appliquer(cfg) { coiffee = true; st = valid(Object.assign({}, cfg)); save(); renderOpts(); cadre(true); majScene(); if (note) note.classList.remove("est-alerte"), note.textContent = "Imprimée en 3D, yeux peints à la main. Prix confirmé avant l’impression."; }
  function auHasard() {
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    var po = pick(["homme", "femme"]), coul = pick(COUL), cfg = { pour: po, peau: pick(Object.keys(PEAU)), yeux: pick(["croix", "ovales"]), bouche: Math.random() < .6 ? "oui" : "non", cheveux: pick(COIFF_POUR[po].map(function (c) { return [c]; }))[0], cheveux_c: coul, chapeau: "aucun", chapeau_c: pick(COUL), pompon_c: pick(["blanc", "blanc", "jaune", "rouge", "rose"]),
      lunettes: Math.random() < .55 ? "aucune" : pick(["rondes", "carrees", "soleil"]), acc: Math.random() < .5 ? "aucun" : pick(["noeud", "oreilles-chat", "couronne"]), acc_c: pick(COUL), barbe: po === "homme" && Math.random() < .4 ? pick(BARBE.slice(1))[0] : "aucune" };
    if (Math.random() < .12) cfg.cheveux = "aucun";
    if (Math.random() < .2) { cfg.chapeau = pick(["casquette", "bonnet"]); cfg.acc = "aucun"; }
    appliquer(cfg); idleAt = 0;
  }

  // ---------- 3D
  function car(t, i) { var c = t.charCodeAt(i); return c > 92 ? c - 36 : c - 35; }      // « # » vaut 0 ; la barre oblique inverse est sautée
  function sommets(p) {
    var n = p.n, f = new Float32Array(n * 3), k, i, x, z, j = 0;
    for (k = 0; k < 3; k++) for (i = 0, x = 0; i < n; i++, j++) { z = car(p.v, j); x += z & 1 ? -(z + 1) / 2 : z / 2; f[i * 3 + k] = x * p.s + p.o[k]; }
    return f;
  }
  function triangles(p) { var n = p.t.length, r = new Uint16Array(n), haut = 0, i, v; for (i = 0; i < n; i++) { v = haut - car(p.t, i); if (v === haut) haut++; r[i] = v; } return r; }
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
    var p = parts[name]; if (!p) return complet ? (gcache[name] = null) : null;      // barbes, lunettes, accessoires et casquette arrivent juste après la tête
    if (p.r) return (gcache[name] = geo(p.r));                                        // alias : même pièce que pour une autre coiffure
    var r = plis(sommets(p), triangles(p), 38), g = new three.BufferGeometry();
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
    if (h === "bonnet") L.push(["pompon-bonnet-lisse", hex(s.pompon_c || "blanc")]);
    if (cp !== "aucun" && s.cheveux !== "aucun") L.push(["sous-" + s.cheveux + "-lisse", hex(s.cheveux_c)]);              // la coiffure choisie dépasse sous le chapeau
    if (s.barbe && s.barbe !== "aucune") L.push(["beard-" + s.barbe + "-lisse", hex(s.cheveux_c)]);      // l'anneau fait partie de la coiffure
    if (s.lunettes !== "aucune") { L.push(["lun-" + s.lunettes + (SANS_BR.indexOf(s.cheveux) >= 0 ? "-sb" : "") + "-lisse", hex("noir")]); if (s.lunettes === "soleil") L.push(["verres-lisse", hex("noir")]); }
    if (ac !== "aucun") L.push(["acc-" + ac + "-" + h + "-lisse", hex(s.acc_c)]);
    return L;
  }
  function mesh(name) {
    if (meshes[name] !== undefined) return meshes[name];
    var g = geo(name); if (!g) return complet ? (meshes[name] = null) : null;
    var o = new three.Mesh(g, material(name)); o.name = name; projette(o); o.visible = false; pivot.children[0].add(o); return (meshes[name] = o);
  }
  function majScene() {
    if (!ready) return; var want = {};
    liste(st).forEach(function (e) { var m = mesh(e[0]); if (!m) return; m.material.color.set(e[1]); m.visible = true; want[e[0]] = 1; });
    Object.keys(meshes).forEach(function (n) { if (meshes[n] && !want[n]) meshes[n].visible = false; });
  }
  function ombres(r) { r.shadowMap.enabled = true; r.shadowMap.type = three.PCFShadowMap; }
  function projette(o) { o.receiveShadow = true; o.castShadow = !/^(sourcils|bouche|yeux-)/.test(o.name); return o; }      // les motifs du visage sont collés à la peau : ils reçoivent l'ombre sans en faire
  function lumieres(sc) {
    sc.add(new three.HemisphereLight(0xffffff, 0x4a4a52, .6)); var d1 = new three.DirectionalLight(0xffffff, .54); d1.position.set(90, 160, 220); sc.add(d1);
    var o = new three.DirectionalLight(0xffffff, .3), c = o.shadow.camera; o.position.set(75, 165, 225); o.target.position.set(0, 20, 0); sc.add(o); sc.add(o.target);      // un tiers de la lumière porte des ombres douces : visière sur le front, mèches, lunettes
    o.castShadow = true; o.shadow.mapSize.set(768, 768); c.left = c.bottom = -34; c.right = c.top = 34; c.near = 120; c.far = 420; o.shadow.bias = -.0008; o.shadow.normalBias = .3; o.shadow.radius = 3.5;
    var d2 = new three.DirectionalLight(0xffe2b8, .25); d2.position.set(-160, 60, -100); sc.add(d2);
  }
  function initScene() {
    ren = new three.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); ombres(ren);
    scn = new three.Scene(); cam = new three.PerspectiveCamera(26, 1, 10, 1000); lumieres(scn);
    pivot = new three.Group(); var model = new three.Group(); model.rotation.x = -Math.PI / 2; pivot.add(model); scn.add(pivot);
    pivot.rotation.y = -.55; ready = true; fit(); majScene();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(view); window.addEventListener("resize", fit);
    canvas.addEventListener("pointerdown", function (e) { yawTo = null; view.classList.add("est-touche"); drag = { x: e.clientX, r: pivot.rotation.y, id: e.pointerId }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
    canvas.addEventListener("pointermove", function (e) { if (drag && e.pointerId === drag.id) { pivot.rotation.y = drag.r + (e.clientX - drag.x) * .012; idleAt = Date.now() + 3500; } });
    var fin = function (e) { if (drag && e.pointerId === drag.id) { drag = null; idleAt = Date.now() + 3500; } }; canvas.addEventListener("pointerup", fin); canvas.addEventListener("pointercancel", fin);
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(view);
    canvas.hidden = false; view.classList.add("is-3d"); tick();
    setTimeout(function () { vgo = true; vignettes(); }, 120);
  }
  function fit() {
    if (!ren) return; var w = view.clientWidth || 300, h = view.clientHeight || 300; ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .85 ? 36 : 33; cam.updateProjectionMatrix();
    poseCam();
  }
  var camCur = { p: FOC.tout.p.slice(), t: FOC.tout.t.slice() }, camTo = { p: FOC.tout.p.slice(), t: FOC.tout.t.slice() }, yawTo = null;
  function recule(F, oui, k) {                                                          // bonnet : le pompon et l'anneau montent plus haut, la caméra recule et vise plus haut
    if (!oui) return F; function v(a, b) { return a.map(function (x, i) { return b[i] + (x - b[i]) * (k || 1.17) + (i === 1 ? 4.2 : 0); }); } function h(b) { return [b[0], b[1] + 4.2, b[2]]; }
    return { p: v(F.p, F.t), t: h(F.t), yaw: F.yaw, tp: F.tp && v(F.tp, F.tt), tt: F.tt && h(F.tt), ty: F.ty };
  }
  function cadre(anime) {                                                            // chaque étape recadre l'aperçu sur la zone qu'on règle (cheveux vus d'en haut, visage de près, menton pour la barbe)
    var z = FOC_TAB[tab] || "tout"; if (tab === "coiffure" && st.chapeau !== "aucun") z = "sous"; if (z === "face" && st.chapeau !== "aucun") z = "visage";      // avec un chapeau, la caméra recule : l'anneau reste dans le cadre
    var F = recule(FOC[z], z !== "bas" && st.chapeau === "bonnet"); camTo = { p: F.p.slice(), t: F.t.slice() };
    if (anime) { yawTo = F.yaw; idleAt = Date.now() + 5000; } else camCur = { p: F.p.slice(), t: F.t.slice() };
    if (ready) poseCam();
  }
  function poseCam() {                                                               // sur un aperçu en hauteur (ordinateur) la caméra recule pour que la tête reste entière
    var k = Math.max(1, 1.2 / (cam.aspect || 1)), t = camCur.t, p = camCur.p;
    cam.position.set(t[0] + (p[0] - t[0]) * k, t[1] + (p[1] - t[1]) * k, t[2] + (p[2] - t[2]) * k); cam.lookAt(t[0], t[1], t[2]);
  }
  function tick() {
    raf = requestAnimationFrame(tick); if (!vis || document.hidden) return;
    var i, reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (i = 0; i < 3; i++) { camCur.p[i] += (camTo.p[i] - camCur.p[i]) * (reduit ? 1 : .14); camCur.t[i] += (camTo.t[i] - camCur.t[i]) * (reduit ? 1 : .14); }
    poseCam();
    if (yawTo !== null && !drag) { var d = Math.atan2(Math.sin(yawTo - pivot.rotation.y), Math.cos(yawTo - pivot.rotation.y)); if (reduit || Math.abs(d) < .02) { pivot.rotation.y = yawTo; yawTo = null; } else pivot.rotation.y += d * .12; }
    else if (!drag && Date.now() > idleAt && !reduit) pivot.rotation.y += .0055;
    ren.render(scn, cam);
  }

  function fail() {
    attente(false); lance = false; if (view.querySelector(".th-fail")) return;
    var f = el("div", "th-fail"); f.setAttribute("role", "alert"); f.appendChild(el("p", "", ready ? "Les barbes, lunettes et accessoires n’ont pas pu se charger." : "L’aperçu 3D n’a pas pu se charger. Vos choix sont gardés."));
    var b = el("button", "th-re", "Réessayer"); b.type = "button"; b.addEventListener("click", start); f.appendChild(b); view.appendChild(f);
  }
  // ---------- vignettes : chaque choix est dessiné sur la tête actuelle (hors écran, une image par image d'écran pour ne pas figer la page)
  function vignetteInit() {
    if (tren) return true;
    try {
      tren = new three.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); tren.setPixelRatio(1); tren.setSize(224, 224, false); tren.setClearColor(0x000000, 0); ombres(tren);
      tsc = new three.Scene(); lumieres(tsc); tcam = new three.PerspectiveCamera(22, 1, 10, 1000);
    } catch (e) { tren = null; return false; }
    return true;
  }
  function dessine(t, foc) {
    var cfg = Object.assign({}, st); cfg[t.k] = t.v; if (t.k === "cheveux") cfg.chapeau = "aucun";
    if (t.k === "pour" && !(coiffee && t.v === st.pour)) Object.assign(cfg, { chapeau: "aucun", acc: "aucun", lunettes: "aucune", cheveux: TYPE[t.v], barbe: "aucune" }); cfg = valid(cfg); cur = st; var F = foc ? recule(foc, cfg.chapeau === "bonnet", 1.3) : FOC[FOC_TAB[tab] || "face"];
    var g = new three.Group(), md = new three.Group(), mats = []; md.rotation.x = -Math.PI / 2; g.add(md); g.rotation.y = F.ty; tsc.add(g);
    liste(cfg).forEach(function (e) { var ge = geo(e[0]); if (!ge) return; var m = material(e[0]); m.color.set(e[1]); mats.push(m); var o = new three.Mesh(ge, m); o.name = e[0]; md.add(projette(o)); });
    tcam.position.set(F.tp[0], F.tp[1], F.tp[2]); tcam.lookAt(F.tt[0], F.tt[1], F.tt[2]);
    tren.render(tsc, tcam);
    var cx = t.cv.getContext("2d"); if (cx) { cx.clearRect(0, 0, 224, 224); cx.drawImage(tren.domElement, 0, 0, 224, 224); t.cv.classList.add("is-on"); }
    tsc.remove(g); mats.forEach(function (m) { m.dispose(); });
  }
  function vignettes() {
    if (!ready || !vgo || !tiles.length || !vignetteInit()) return;
    var id = ++tqid, q = tiles.slice();
    (function suite() { if (id !== tqid) return; var t = q.shift(); if (!t) return; try { dessine(t); } catch (e) {} requestAnimationFrame(suite); })();
  }
  function lire(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { for (var k in j.p) parts[k] = j.p[k]; }); }
  function attente(on) { view.classList.toggle("th-attend", on); }
  function start() {                                                                 // une seule fois, à la première ouverture
    if (lance) return; lance = true; attente(true); var f = view.querySelector(".th-fail"); if (f) f.remove();
    var t0 = Date.now(), wait = function () {
      if (window.THREE) {
        three = window.THREE;
        var suite = st.chapeau !== "aucun" ? [PARTS_3, PARTS_2] : [PARTS_2, PARTS_3];
        (ready ? Promise.resolve() : lire(PARTS_1).then(initScene)).then(function () { attente(false); return lire(suite[0]); }).then(function () { majScene(); return lire(suite[1]); }).then(function () { complet = true; majScene(); vignettes(); }).catch(fail);
      } else if (Date.now() - t0 > 15000) fail(); else setTimeout(wait, 120);
    };
    wait();
  }

  // ---------- panier
  function photo() {                                                                  // petite image de la tête composée, montrée dans le panier
    try {
      if (!ready || !vignetteInit()) return ""; var c = document.createElement("canvas"), t = { k: "peau", v: st.peau, cv: document.createElement("canvas") }; t.cv.width = t.cv.height = 224; dessine(t, FOC.tout);
      c.width = c.height = 168; var x = c.getContext("2d"), g = x.createRadialGradient(84, 72, 8, 84, 84, 120); g.addColorStop(0, "#3a352c"); g.addColorStop(1, "#171512"); x.fillStyle = g; x.fillRect(0, 0, 168, 168); x.drawImage(t.cv, 6, 6, 156, 156);
      return c.toDataURL("image/jpeg", .84);
    } catch (e) { return ""; }
  }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function ajouter() {
    var api = window.A77; if (!api || !api.addCustom) { if (note) note.textContent = "Le panier n’est pas encore prêt, réessayez dans un instant."; return; }
    var o = Object.assign({}, st); if (o.chapeau !== "aucun" && o.cheveux !== "aucun") { o.sous = o.cheveux; o.sous_c = o.cheveux_c; } if (o.chapeau !== "aucun") { o.cheveux = o.chapeau; o.cheveux_c = o.chapeau_c; o.acc = "aucun"; } else o.pompon_c = "blanc"; if (o.barbe !== "aucune") o.barbe_c = st.cheveux_c; else delete o.barbe; delete o.chapeau; delete o.chapeau_c;
    var code = JSON.stringify(o);
    api.addCustom({ key: "t" + hash(code), label: "Porte-clés tête", desc: resume().slice(0, 300), combo: "jaune-noir", qty: 1, tiers: PRIX, code: "tete:" + code, img: photo() });
    if (note) note.textContent = "Ajouté à votre panier. Vous pouvez en composer un autre.";
    fermer(); var c = document.getElementById("cart"), cb = document.getElementById("cart-open"); if (cb && c && !c.open) setTimeout(function () { if (!c.open) cb.click(); }, 60);
  }

  if (addBtn) addBtn.addEventListener("click", ajouter);
  if (randBtn) randBtn.addEventListener("click", auHasard);
  if (nextBtn) nextBtn.addEventListener("click", function () { var i = tabIdx() + 1; if (i < TL().length) aller(TL()[i][0]); });
  if (prevBtn) prevBtn.addEventListener("click", function () { var i = tabIdx() - 1; if (i >= 0) aller(TL()[i][0]); });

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
    start();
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
  document.addEventListener("keydown", function (e) { if (ouvert && e.key === "Escape") { e.preventDefault(); if (menuOuvert) { menuOuvert = false; renderTabs(); } else fermer(); } });
  document.addEventListener("click", function (e) { var ch = e.composedPath ? e.composedPath() : []; if (menuOuvert && ch.indexOf(tabsEl) < 0) { menuOuvert = false; renderTabs(); } });   // (le chemin du clic est pris avant que le bandeau soit redessiné)
  function surHistorique() { if (location.hash === "#tete") ouvrir(); else fermer(true); }
  window.addEventListener("popstate", surHistorique); window.addEventListener("hashchange", surHistorique);
  renderTabs(); renderOpts(); majNext(); cadre(false);
  if (location.hash === "#tete") ouvrir();
  window.A77 = window.A77 || {}; window.A77.tete = { state: function () { return JSON.parse(JSON.stringify(st)); } };
})();
