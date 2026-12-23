/* Noméo – paiement en ligne (Stripe Embedded Checkout).
   Lit le panier du site (localStorage), demande une session de paiement au serveur
   (qui recalcule les prix), affiche le paiement dans la page, puis envoie la commande par e-mail.
   Tant que PAY_API n'est pas renseigné, ce fichier ne fait rien : le site garde son fonctionnement actuel. */
(function () {
  'use strict';
  var PAY_API = 'https://nomeo-pay.jesuismatheo77.workers.dev';                         // ex. https://nomeo-pay.compte.workers.dev (sans « / » final)
  var CART_KEY = 'nomeo-panier-v1', ATTENTE = 'nomeo-paiement-en-cours';
  var MAIL_KEY = '027d9344-9e05-43ea-8a2f-2f5c3c5cd6e5';   // clé publique Web3Forms, la même que dans ui.js
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(PAY_API)) return;

  var $ = function (id) { return document.getElementById(id); };
  var form = $('cart-form'); if (!form) return;
  var cfg = null, stripeP = null, checkout = null;

  function eur(c) { return (c / 100).toFixed(2).replace('.', ',') + ' €'; }
  function readCart() { try { var a = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function pourServeur(cart) {
    return cart.map(function (it) { var o = {}; ['id', 'text', 'combo', 'qty', 'sz', 'fo', 'dg', 'pda', 'pq', 'pn', 'cu'].forEach(function (k) { if (it[k] !== undefined) o[k] = it[k]; }); return o; });
  }
  function messageAvecLogos(cart, more) {
    var l = cart.filter(function (it) { return /^[0-9a-f]{40}$/.test(it.lo || ''); }).map(function (it) { return 'Logo ' + (it.text || '').slice(0, 18) + ' : ' + PAY_API + '/f/' + it.lo; });
    return (more.slice(0, Math.max(0, 390 - l.join(' | ').length)) + (more && l.length ? ' | ' : '') + l.join(' | ')).slice(0, 400);
  }
  function api(path, opt) {
    return fetch(PAY_API + path, opt).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Erreur'); return j; }); });
  }
  function el(t, a, kids) {
    var n = document.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'text') n.textContent = a[k]; else n.setAttribute(k, a[k]); });
    (kids || []).forEach(function (c) { n.appendChild(c); }); return n;
  }

  // ---------- interface dans le panier ----------
  var act = form.querySelector('.cart-act'), send = $('c-send');
  var box = el('div', { class: 'pay-box' });
  var cgvA = el('button', { type: 'button', class: 'text-btn', 'data-legal': 'cgv', text: 'conditions de vente' });
  var lCgv = el('label', {}, [el('input', { type: 'checkbox', id: 'pay-cgv' }), el('span', {}, [document.createTextNode('J’ai lu et j’accepte les '), cgvA])]);
  var go = el('button', { type: 'button', class: 'btn btn-y', id: 'pay-go', text: 'Payer en ligne' });
  var msg = el('p', { class: 'pay-msg', id: 'pay-msg', role: 'status' });
  [lCgv, go, msg].forEach(function (n) { box.appendChild(n); });
  act.parentNode.insertBefore(box, act);
  var fine = form.querySelector('.cart-fine'), fineAvant = fine && fine.textContent;
  if (fine) fine.textContent = 'Paiement sécurisé par Stripe : carte, Apple Pay ou Google Pay. L’adresse de livraison est demandée à l’étape suivante. Avant l’impression, on vous envoie l’aperçu 3D : vous pouvez encore modifier ou annuler. Ensuite, un objet fait à votre demande (prénom, texte, logo, photo) n’est ni repris ni échangé ; un objet sans personnalisation se renvoie sous 14 jours.';
  document.documentElement.classList.add('pay-on');

  // le montant du bouton est le total affiché juste au-dessus (articles + livraison) ; le serveur le recalcule avant de faire payer
  function refreshBtn() { var t = $('cart-grand'); go.textContent = 'Payer en ligne' + (t && t.textContent ? ' · ' + t.textContent : ''); }
  var tot = $('cart-grand'); if (tot && window.MutationObserver) new MutationObserver(refreshBtn).observe(tot, { childList: true, characterData: true, subtree: true });
  refreshBtn();
  api('/config').then(function (c) {
    cfg = c;
    if (c.creations && window.A77 && window.A77.majPanier) { window.A77.paieCrea = true; window.A77.majPanier(); }      // têtes et pays payables
  }).catch(function () { box.hidden = true; if (fine) fine.textContent = fineAvant; document.documentElement.classList.remove('pay-on'); });

  // ---------- fenêtre de paiement ----------
  var dlg = el('dialog', { id: 'pay-dlg', 'aria-label': 'Paiement' });
  var inner = el('div', { class: 'pay-in' });
  dlg.appendChild(inner); document.body.appendChild(dlg);
  function openDlg() { try { if (!dlg.open) dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
  function closeDlg() { try { dlg.close(); } catch (e) { dlg.removeAttribute('open'); } }
  function destroyCheckout() { try { if (checkout) checkout.destroy(); } catch (e) {} checkout = null; }
  dlg.addEventListener('close', destroyCheckout);

  function loadStripe() {
    if (window.Stripe) return Promise.resolve(window.Stripe);
    if (stripeP) return stripeP;
    stripeP = new Promise(function (ok, ko) {
      var s = document.createElement('script'); s.src = 'https://js.stripe.com/v3/'; s.onload = function () { ok(window.Stripe); }; s.onerror = function () { stripeP = null; ko(new Error('Stripe indisponible')); };
      document.head.appendChild(s);
    }); return stripeP;
  }

  function sendMail(info, sid) {
    var mk = 'nomeo-mailed-' + sid; try { if (localStorage.getItem(mk)) return Promise.resolve(true); } catch (e) {}
    var body = ['COMMANDE PAYÉE EN LIGNE n° ' + info.orderNo, '', info.message, '',
      'Total payé : ' + eur(info.totalCents), 'Livraison : ' + 'à livrer ou à expédier en Mondial Relay selon l’adresse' + (info.where ? ' (' + info.where + ')' : ''),
      info.address ? 'Adresse : ' + info.address : '', '', 'Nom : ' + info.name, info.email ? 'E-mail : ' + info.email : '', info.tel ? 'Téléphone : ' + info.tel : '',
      info.more ? 'Remise, remarques : ' + info.more : '', '', 'À VÉRIFIER avant d’imprimer : le paiement doit apparaître dans ton tableau de bord Stripe (cherche ' + info.orderNo + ').', 'Paiement Stripe : ' + sid].filter(function (x, i, a) { return x !== '' || a[i - 1] !== ''; }).join('\n');
    var payload = { access_key: MAIL_KEY, subject: 'Commande payée Noméo ' + info.orderNo + ' : ' + info.name, from_name: 'Site Noméo', name: info.name, phone: info.tel || '', message: body };
    if (info.email) payload.email = info.email;
    return fetch('https://api.web3forms.com/submit', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json().then(function (j) { return r.ok && j.success; }); })
      .then(function (ok) { if (ok) { try { localStorage.setItem(mk, '1'); } catch (e) {} } return ok; }).catch(function () { return false; });
  }

  function showDone(info, mailed) {
    destroyCheckout(); inner.textContent = '';
    var wrap = el('div', { class: 'pay-ok' }, [
      el('b', { text: 'Paiement reçu, merci !' }),
      el('p', { text: 'Commande n° ' + info.orderNo + ' · ' + eur(info.totalCents) + '. Un reçu vous est envoyé par e-mail (pensez à regarder dans vos courriers indésirables).' }),
      el('p', { text: 'On prépare l’aperçu 3D de votre pièce et on vous l’envoie avant de l’imprimer. Pour toute modification, écrivez-nous en indiquant votre numéro de commande.' }),
      mailed ? el('span') : el('p', { class: 'pay-msg', text: 'Votre paiement est bien enregistré. Si vous ne recevez pas de nouvelles sous 24 h, écrivez-nous avec ce numéro de commande.' })
    ]);
    var b = el('button', { type: 'button', class: 'btn btn-y', text: 'Terminer' });
    b.addEventListener('click', function () { closeDlg(); location.reload(); });
    wrap.appendChild(b); inner.appendChild(wrap); openDlg();
  }

  function finalize(sid) {
    inner.textContent = ''; inner.appendChild(el('p', { text: 'Vérification du paiement…' })); openDlg();
    return api('/status?session_id=' + encodeURIComponent(sid)).then(function (info) {
      if (!info.paid) { inner.textContent = ''; inner.appendChild(el('p', { text: 'Le paiement n’est pas terminé. Vous pouvez recommencer depuis votre panier.' })); return; }
      try { localStorage.setItem(CART_KEY, '[]'); localStorage.removeItem(ATTENTE); } catch (e) {}
      return sendMail(info, sid).then(function (ok) { showDone(info, ok); });
    }).catch(function () { inner.textContent = ''; inner.appendChild(el('p', { text: 'Impossible de vérifier le paiement pour l’instant. Si vous avez payé, écrivez-nous avec votre reçu Stripe.' })); });
  }

  go.addEventListener('click', function () {
    msg.textContent = '';
    var name = ($('c-name').value || '').trim(), email = ($('c-email').value || '').trim(), tel = ($('c-tel').value || '').trim();
    if (!name) { msg.textContent = 'Écrivez votre prénom et votre nom.'; $('c-name').focus(); return; }
    if (!email && !tel) { msg.textContent = 'Ajoutez un e-mail ou un téléphone.'; $('c-email').focus(); return; }
    if (!$('pay-cgv').checked) { msg.textContent = 'Cochez la case des conditions de vente pour payer.'; return; }
    var cart = readCart(); if (cart.some(function (it) { return it.id === 'creation' && !(cfg && cfg.creations && /^(tete|pays):/.test(it.cu || '')); })) { msg.textContent = 'Votre panier contient une création sur mesure : envoyez votre commande avec le bouton du bas.'; return; }
    if (!cart.length) { msg.textContent = 'Votre panier est vide.'; return; }
    var delivery = 'livraison';
    go.disabled = true; var old = go.textContent; go.textContent = 'Préparation du paiement…';
    api('/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      items: pourServeur(cart), name: name, email: email, tel: tel, more: messageAvecLogos(cart, ($('c-more').value || '').trim()), delivery: delivery }) })
      .then(function (s) {
        inner.textContent = '';
        var x = el('button', { type: 'button', class: 'icon-btn pay-x', 'aria-label': 'Fermer', text: '×' });
        x.addEventListener('click', closeDlg);
        inner.appendChild(x);
        inner.appendChild(el('h3', { text: 'Paiement sécurisé · ' + eur(s.totalCents) }));
        inner.appendChild(el('div', { id: 'pay-mount' })); openDlg();
        return loadStripe().then(function (S) {
          var sid = s.clientSecret.split('_secret_')[0];
          try { localStorage.setItem(ATTENTE, JSON.stringify({ sid: sid, t: Date.now() })); } catch (e) {}
          return S(cfg.pk).initEmbeddedCheckout({ clientSecret: s.clientSecret, onComplete: function () { finalize(sid); } });
        }).then(function (c) { checkout = c; c.mount('#pay-mount'); });
      })
      .catch(function (e) { closeDlg(); msg.textContent = e.message || 'Paiement indisponible.'; })
      .then(function () { go.disabled = false; go.textContent = old; refreshBtn(); });
  });

  // retour après un paiement qui passe par une autre page (banque, etc.)
  var q = new URLSearchParams(location.search);
  if (q.get('paiement') === 'ok' && /^cs_(test|live)_/.test(q.get('session_id') || '')) {
    var sid = q.get('session_id'); history.replaceState(null, '', location.pathname + location.hash); finalize(sid);
  } else {
    // paiement commencé lors d'une visite précédente : s'il a abouti, la commande part maintenant
    var att = null; try { att = JSON.parse(localStorage.getItem(ATTENTE) || 'null'); } catch (e) {}
    if (att && /^cs_(test|live)_/.test(att.sid || '')) {
      if (Date.now() - att.t > 40 * 3600e3) { try { localStorage.removeItem(ATTENTE); } catch (e) {} }
      else api('/status?session_id=' + encodeURIComponent(att.sid)).then(function (info) { if (info.paid) finalize(att.sid); }).catch(function () {});
    }
  }
})();
