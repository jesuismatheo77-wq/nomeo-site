/* Recherche toujours accessible : un bouton loupe dans l'en-tête ouvre une barre fixe en haut de l'écran.
   Taper dans cette barre filtre toute la boutique d'un coup (le filtre existant, champ #shop-q) et les résultats
   s'affichent à plat, sans les rayons. Les portraits lumineux sont inclus dans la recherche. */
(function () {
  "use strict";
  var q = document.getElementById("shop-q"), head = document.querySelector("header.top"), cart = head && head.querySelector(".cart-btn");
  if (!q || !head || !cart) return;
  var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  var btn = document.createElement("button"); btn.type = "button"; btn.className = "sr-open only-part";
  btn.setAttribute("aria-label", "Rechercher un objet"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "sr-bar"); btn.innerHTML = SVG;
  cart.parentNode.insertBefore(btn, cart);

  var bar = document.createElement("form"); bar.id = "sr-bar"; bar.hidden = true; bar.setAttribute("role", "search");
  bar.innerHTML = SVG + '<input type="search" id="sr-q" placeholder="Rechercher : étoile, prénom, lampe…" autocomplete="off" enterkeyhint="search" aria-label="Rechercher un objet"><button type="button" id="sr-x">Fermer</button>';
  document.body.appendChild(bar);
  var inp = bar.querySelector("input"), x = bar.querySelector("#sr-x");
  var count = document.createElement("div"); count.id = "sr-n"; count.hidden = true; count.setAttribute("role", "status"); document.body.appendChild(count);

  function fire() { q.dispatchEvent(new Event("input", { bubbles: true })); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  // Portraits lumineux : un bloc à part dans la boutique, filtré ici avec des mots-clés
  var litho = document.getElementById("litho"), LI = "portrait portraits lumineux lumineuse photo photos lithophane lumiere plaque relief cadre";
  function sync() {
    var words = norm(inp.value).trim().split(/\s+/).filter(Boolean);
    var liMatch = words.length > 0 && words.every(function (w) { return LI.indexOf(w) >= 0; });
    if (litho) litho.hidden = words.length > 0 && !liMatch;
    document.body.classList.toggle("pl-search", liMatch);   // l'outil photo (masqué dans la boutique) réapparaît pour « portrait », « photo »...
    // nombre de résultats visibles
    setTimeout(function () {
      if (!words.length) { count.hidden = true; return; }
      var n = document.querySelectorAll("#boutique .shop-grid:not([hidden]) > *:not([hidden]), #shop-packs > *:not([hidden])").length + (litho && !litho.hidden ? 1 : 0);
      count.textContent = n ? n + (n > 1 ? " objets trouvés" : " objet trouvé") : "Aucun objet trouvé"; count.hidden = false;
    }, 250);
  }

  var wasEmpty = true;
  function onType() {
    q.value = inp.value; fire(); sync();
    var empty = !inp.value.trim();
    if (!empty && wasEmpty) { var b = document.getElementById("boutique"); if (b) setTimeout(function () { window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + scrollY), behavior: "auto" }); }, 160); }
    wasEmpty = empty;
  }
  function open() { bar.hidden = false; btn.setAttribute("aria-expanded", "true"); inp.value = q.value; wasEmpty = !inp.value.trim(); inp.focus(); }
  function close() { bar.hidden = true; btn.setAttribute("aria-expanded", "false"); count.hidden = true; if (inp.value) { inp.value = ""; onType(); } if (litho) litho.hidden = false; wasEmpty = true; }

  btn.addEventListener("click", function () { bar.hidden ? open() : close(); });
  x.addEventListener("click", close);
  inp.addEventListener("input", onType);
  bar.addEventListener("submit", function (e) { e.preventDefault(); inp.blur(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bar.hidden) close(); });
  // le champ de la boutique reste utilisable : on garde les deux synchronisés
  q.addEventListener("input", function () { if (!bar.hidden && inp.value !== q.value) { inp.value = q.value; sync(); } });
})();
