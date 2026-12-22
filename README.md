# nomeo-site

Site de Noméo (https://nomeo-atelier.com), publié par GitHub Pages : tout ce qui est poussé sur `main` est en ligne en une à deux minutes.

## Modifier le site
- Le code principal s'écrit dans `sources/ui.js` et les feuilles `css/*.css` (sauf `css/site.css`, fabriquée).
- Puis, depuis la racine : `node sources/construire.mjs` (réduit `js/ui.js`, assemble `css/site.css`, met à jour les numéros de version et les empreintes de sécurité des pages).
- Après un changement de produit, de prix ou de description : `node sources/pages.mjs` (pages partageables `p/<produit>/`, images de partage, `sitemap.xml`).

## Où se trouve quoi
- `sources/ui.js` : produits, prix, boutique, fiches, panier, conditions de vente. En haut du fichier : coordonnées, médiateur (`mediateur`, `mediateurSite`) et délai annoncé (`delai`).
- `js/tete.js`, `js/tete-1.json`, `js/tete-2.json`, `js/tete-3.json` (casquette) : « Créer ma tête ». Les formes viennent du dépôt privé (porte-cle-tete/sources/v2/apercu_compresser.mjs).
- `js/pays.js` : porte-clés pays. `js/litho.js` : portrait lumineux. `js/creator.js` : dessin d'un modèle. `js/pay.js` : paiement. `js/renonce.js` : « Renoncer au contrat ici ». `js/pro.js` : espace professionnels.
- `livraison.json` : prix de la livraison et seuil de gratuité (lus aussi par le serveur de paiement).
- Le serveur de paiement n'est pas ici : il est dans le dépôt privé. Ne jamais écrire de clé secrète dans ce dépôt, il est public.
