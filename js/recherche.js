/* Loupe de l'en-tête : elle amène au champ de recherche de la boutique, prêt à écrire. La recherche elle-même est dans sources/ui.js (fonction boutique). */
(function () {
  "use strict";
  var q = document.getElementById("shop-q"), cart = document.querySelector("header.top .cart-btn"), but = document.querySelector("#boutique .shop-tools");
  if (!q || !cart || !but) return;
  var btn = document.createElement("button"); btn.type = "button"; btn.className = "sr-open only-part"; btn.setAttribute("aria-label", "Rechercher un objet");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  cart.parentNode.insertBefore(btn, cart);
  btn.addEventListener("click", function () {
    var y = but.getBoundingClientRect().top + window.scrollY - (document.querySelector("header.top").offsetHeight + 24);
    window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
    q.focus({ preventScroll: true });                                                 // dans le geste du doigt : le clavier du téléphone s'ouvre
  });
})();
