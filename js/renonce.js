/* Noméo : « Renoncer au contrat ici » (articles L221-21 et D221-5 du Code de la consommation, depuis le 19 juin 2026).
   Deux étapes : la déclaration, puis « Confirmer la rétractation ». La demande part par e-mail à l'atelier et le client garde aussitôt un accusé avec la date et l'heure. */
(function () {
  "use strict";
  var KEY = "027d9344-9e05-43ea-8a2f-2f5c3c5cd6e5", MAIL = "nomeo.atelier@gmail.com", d = document.getElementById("renonce"); if (!d) return;
  var $ = function (i) { return document.getElementById(i); }, A = {};
  function etape(n) { [1, 2, 3].forEach(function (k) { $("rn-" + k).hidden = k !== n; }); d.scrollTop = 0; var t = $("rn-" + n).querySelector("input,button"); if (t && n > 1) t.focus({ preventScroll: true }); }
  function erreur(id, m) { var e = $(id), s = e.parentNode.querySelector(".ferr"); if (!s) { s = document.createElement("span"); s.className = "ferr"; e.parentNode.appendChild(s); } s.textContent = m; s.hidden = !m; if (m) e.setAttribute("aria-invalid", "true"); else e.removeAttribute("aria-invalid"); return m ? e : null; }
  function texte() { return "Je vous notifie ma rétractation du contrat portant sur " + (A.objets ? "les objets suivants de la commande " + A.no + " : " + A.objets : "la commande " + A.no + ", en entier") + ".\nNom : " + A.nom + "\nE-mail : " + A.mail; }
  $("rn-suite").addEventListener("click", function () {
    A = { nom: $("rn-nom").value.trim(), no: $("rn-no").value.trim(), mail: $("rn-mail").value.trim(), objets: $("rn-obj").value.replace(/\s+/g, " ").trim() };
    var a = erreur("rn-nom", A.nom ? "" : "Écrivez votre prénom et votre nom."), b = erreur("rn-no", A.no ? "" : "Il est dans votre e-mail de confirmation. À défaut, écrivez la date de la commande."), c = erreur("rn-mail", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(A.mail) ? "" : "Cet e-mail semble incomplet. Exemple : nom@mail.fr");
    if (a || b || c) { (a || b || c).focus(); return; }
    $("rn-texte").textContent = texte(); $("rn-etat").textContent = ""; etape(2);
  });
  $("rn-retour").addEventListener("click", function () { etape(1); });
  $("rn-ok").addEventListener("click", function () {
    var b = $("rn-ok"); if (b.disabled || $("rn-bot").value) return; b.disabled = true; $("rn-etat").textContent = "Envoi en cours…";
    var q = new Date(), quand = q.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) + " à " + q.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    A.accuse = "NOMÉO · ACCUSÉ DE RÉCEPTION D'UNE RÉTRACTATION\n\nDéclaration envoyée le " + quand + ".\n\n" + texte() + "\n\nÀ : Noméo, Mathéo BEUGNON EI, 18 rue Maurice Ravel, 77870 Vulaines-sur-Seine, " + MAIL + "\n";
    fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: KEY, subject: "Rétractation, commande " + A.no + " : " + A.nom, from_name: "Site Noméo", name: A.nom, email: A.mail,
      message: "RÉTRACTATION reçue le " + quand + "\n\n" + texte() + "\n\n--- À faire ---\n1. Répondre tout de suite à ce client pour accuser réception : renvoyez-lui ce message, avec la date et l'heure ci-dessus.\n2. Vérifier si l'objet est personnalisé (prénom, texte, logo, photo, visage, dessin). Si oui, la rétractation ne s'applique pas : expliquez-le-lui.\n3. Sinon, rembourser l'objet et la livraison sous 14 jours, dès que l'objet est revenu ou que le client prouve l'envoi." }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw 0; }); })
      .then(function () { $("rn-quand").textContent = quand; $("rn-a").textContent = A.mail; etape(3); })
      .catch(function () { $("rn-etat").textContent = "L’envoi n’a pas marché. Réessayez, ou écrivez-nous à " + MAIL + " : votre demande compte de la même façon."; })
      .then(function () { b.disabled = false; });
  });
  $("rn-garde").addEventListener("click", function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + A.accuse], { type: "text/plain;charset=utf-8" })); a.download = "Nomeo-retractation-" + A.no.replace(/[^\w-]+/g, "").slice(0, 30) + ".txt"; document.body.appendChild(a); a.click(); a.remove(); });
  function fermer() { if (d.open) d.close(); }
  [].forEach.call(d.querySelectorAll("[data-rn-x]"), function (b) { b.addEventListener("click", fermer); });
  d.addEventListener("click", function (e) { if (e.target === d) fermer(); });
  // « Retour » du téléphone ferme la fenêtre au lieu de quitter le site
  var pousse = false;
  d.addEventListener("close", function () { try { if (pousse) { pousse = false; history.back(); } else if (location.hash === "#renoncer") history.replaceState(null, "", location.pathname + location.search); } catch (e) {} });
  window.addEventListener("popstate", function () { if (d.open && location.hash !== "#renoncer") { pousse = false; d.close(); } });
  window.A77 = window.A77 || {}; window.A77.renoncer = function () { if (d.open) return; etape(1); if (location.hash !== "#renoncer") try { history.pushState({ rn: 1 }, "", "#renoncer"); pousse = true; } catch (e) {} d.showModal ? d.showModal() : d.setAttribute("open", ""); };
})();
