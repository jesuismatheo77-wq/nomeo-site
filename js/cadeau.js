/* Livraison offerte : barre de progression dans le panier */
(function () {
  "use strict";
  var tot = document.getElementById("cart-total"), sum = document.getElementById("cart-sum");
  if (!tot || !sum) return;
  var box = document.createElement("div"); box.className = "gift"; box.setAttribute("aria-live", "polite");
  sum.parentNode.insertBefore(box, sum);
  var dyn = document.createElement("div");
  box.appendChild(dyn);
  function eur(n) { return n.toFixed(2).replace(".", ",").replace(",00", "") + " €"; }
  function upd() {
    var t = parseFloat((tot.textContent || "0").replace(/[^\d,]/g, "").replace(",", ".")) || 0;
    if (sum.hidden || t <= 0) { box.hidden = true; return; }
    box.hidden = false;
    var seuil = ((window.A77 && window.A77.livraison && window.A77.livraison.gratuitDes) || 5000) / 100, ok = t >= seuil;
    var msg = ok ? "Livraison offerte pour cette commande" : "Livraison offerte dès " + seuil + "&nbsp;€ d’achat : plus que <b>" + eur(seuil - t) + "</b>";
    dyn.innerHTML = '<p class="gift-h">' + msg + '</p><div class="gift-bar"><i style="width:' + Math.round(Math.min(1, t / seuil) * 100) + '%"></i></div>';
  }
  new MutationObserver(upd).observe(tot, { childList: true, characterData: true, subtree: true });
  new MutationObserver(upd).observe(sum, { attributes: true, attributeFilter: ["hidden"] });
  upd();
})();
