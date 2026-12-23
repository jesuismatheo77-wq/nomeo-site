/* Noméo : code principal du site (boutique, panier, fiches, devis). Fichier lisible, à modifier ICI.
   js/ui.js est fabriqué à partir de lui : node sources/construire.mjs */
((function () {
  "use strict";
  document.documentElement.setAttribute("lang", "fr");
  var w = "027d9344-9e05-43ea-8a2f-2f5c3c5cd6e5",
    b = { email: "nomeo.atelier@gmail.com", tel: "", whatsapp: "", instagram: "nomeo.atelier", tiktok: "nomeo.atelier" },
    y = {
      nom: "Mathéo BEUGNON",
      siret: "13243745000019",
      adresse: "18 rue Maurice Ravel, 77870 Vulaines-sur-Seine",
      mediateur: "",
      mediateurSite: "",
      paiement: "",
      // délai annoncé avant le paiement (fabrication + livraison), obligatoire. À remplacer par le vrai délai, par exemple "5 à 8 jours" ; 30 jours est le maximum déjà promis dans les conditions de vente
      delai: "30 jours maximum",
    },
    N = !1;
  document.documentElement.classList.toggle("pay-on", N);
  var C = {
      jaune: { n: "jaune tournesol", hex: "#FFC61A" },
      noir: { n: "noir", hex: "#25282E" },
      blanc: { n: "blanc", hex: "#EFEFEA" },
      rouge: { n: "rouge", hex: "#D7332A" },
      bleu: { n: "bleu", hex: "#2552D6" },
      sapin: { n: "vert bambou", hex: "#12B04A" },
      orange: { n: "orange", hex: "#FF7A1F" },
      gris: { n: "gris", hex: "#8C929A" },
      rose: { n: "rose", hex: "#F28BB5" },
      violet: { n: "violet", hex: "#7A3FB5" },
      turquoise: { n: "turquoise", hex: "#1FB5B0" },
      marron: { n: "marron", hex: "#7A4A2A" },
      bordeaux: { n: "bordeaux", hex: "#7B1E2B" },
      beige: { n: "beige", hex: "#D9C3A0" },
      dore: { n: "doré", hex: "#C9A227" },
      argent: { n: "argent", hex: "#B8BCC4" },
      vertclair: { n: "vert clair", hex: "#7BC043" },
      marine: { n: "bleu marine", hex: "#16285C" },
    },
    G = ["blanc", "noir", "gris", "rouge", "jaune", "sapin", "bleu"];
  function ne(e) {
    return !!C[e] || /^[0-9a-fA-F]{6}$/.test(e);
  }
  function j(e) {
    if (C[e]) return C[e];
    if (/^[0-9a-fA-F]{6}$/.test(e)) {
      var t = "#" + e.toUpperCase();
      for (var n in C) if (C[n].hex.toUpperCase() === t) return C[n];
      return { n: "couleur " + t, hex: t };
    }
    return C.noir;
  }
  var tn = ["jaune-noir", "bleu-jaune", "sapin-blanc", "blanc-bleu", "rouge-blanc", "noir-jaune", "gris-jaune", "blanc-rouge", "sapin-jaune"],
    h = {
      litho: {
        t: "Portrait lumineux",
        s: "Portrait lumineux",
        one: "portrait lumineux",
        many: "portraits lumineux",
        ref: "L1",
        dims: "10 × 8, 15 × 10 ou 20 × 15 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-litho",
        who: "familles, couples, souvenirs, cadeaux",
        d: "Votre photo imprimée en relief dans une plaque blanche très fine. Éteinte, on voit un relief blanc ; devant une lumière, votre photo apparaît. Livrée sur un petit pied, à poser devant une fenêtre ou une lampe.",
      },
      "litho-lampe": {
        t: "Portrait lumineux avec boîte noire",
        s: "Portrait lumineux avec boîte noire",
        one: "portrait lumineux avec boîte noire",
        many: "portraits lumineux avec boîte noire",
        ref: "L2",
        dims: "10 × 8, 15 × 10 ou 20 × 15 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-litho",
        who: "familles, couples, souvenirs, cadeaux",
        d: "La même plaque photo, dans une boîte noire (la lumière ressort mieux) avec une bougie LED à piles fournie. La plaque se glisse par le haut, comme une cartouche : changer de photo prend dix secondes. Un petit bouchon la retient si la boîte tombe.",
      },
      "porte-cles": {
        t: "Porte-clés à votre texte",
        s: "Porte-clés",
        one: "porte-clés",
        many: "porte-clés",
        ref: "01",
        dims: "130 × 26 mm",
        max: "jusqu’à 170 × 40 mm",
        q: 50,
        ico: "i-porte-cles",
        who: "clubs, commerces, événements, cadeaux d’entreprise",
        d: "Votre prénom ou vos mots en relief, en deux couleurs. Livré avec son anneau métallique. Un objet qu’on garde sur soi toute l’année. La longueur suit le texte.",
      },
      medaille: {
        t: "Médaille",
        s: "Médaille",
        one: "médaille",
        many: "médailles",
        ref: "02",
        dims: "Ø 70 mm",
        max: "de Ø 40 à Ø 150 mm",
        q: 20,
        ico: "i-medaille",
        who: "clubs et associations, événements",
        d: "Étoile et texte en relief, avec une attache pour le ruban. Pour les tournois, les courses et les fins de saison.",
      },
      badge: {
        t: "Porte-badge",
        s: "Porte-badge",
        one: "porte-badge",
        many: "porte-badges",
        ref: "04",
        dims: "48 × 76 mm",
        max: "jusqu’à 100 × 140 mm",
        q: 20,
        ico: "i-badge",
        who: "bureaux, événements, clubs",
        d: "Pour les salons, les séminaires et les bénévoles, avec une fente pour le cordon.",
      },
      chevalet: {
        t: "Chevalet de table",
        s: "Chevalet",
        one: "chevalet de table",
        many: "chevalets de table",
        ref: "05",
        dims: "70 × 50 mm",
        max: "jusqu’à 150 × 100 mm",
        q: 10,
        ico: "i-chevalet",
        who: "restaurants, commerces, bureaux, événements",
        d: "Numéros de table, marque-places, réservations ou menu du jour.",
      },
      qr: {
        t: "Présentoir QR code",
        s: "Présentoir QR",
        one: "présentoir QR code",
        many: "présentoirs QR code",
        ref: "06",
        dims: "90 × 110 mm",
        max: "jusqu’à 150 × 170 mm",
        q: 2,
        ico: "i-qr",
        who: "restaurants, commerces",
        d: "Votre menu, vos avis ou votre Instagram, posé sur le comptoir ou sur la table.",
      },
      plaque: {
        t: "Plaque de porte",
        s: "Plaque",
        one: "plaque de porte",
        many: "plaques de porte",
        ref: "07",
        dims: "130 × 42 mm",
        max: "jusqu’à 170 × 80 mm",
        q: 5,
        ico: "i-plaque",
        who: "bureaux, restaurants, clubs",
        d: "Pour une salle, un bureau ou un vestiaire, avec deux trous de fixation.",
      },
      pot: {
        t: "Pot à stylos",
        s: "Pot à stylos",
        one: "pot à stylos",
        many: "pots à stylos",
        ref: "08",
        dims: "Ø 70 × 100 mm",
        max: "jusqu’à Ø 120 × 170 mm",
        q: 20,
        ico: "i-pot",
        who: "bureaux, cadeaux d’entreprise, commerces",
        d: "Le cadeau client qui reste sur le bureau toute l’année.",
      },
      "sous-verre": {
        t: "Sous-verres",
        s: "Sous-verres",
        one: "sous-verre",
        many: "sous-verres",
        ref: "03",
        dims: "Ø 90 mm",
        max: "de Ø 80 à Ø 110 mm",
        q: 50,
        ico: "i-sous-verre",
        who: "restaurants, bars, commerces",
        d: "Votre nom gravé en creux sur un sous-verre, avec de la feutrine collée dessous, pour le bar ou la terrasse.",
      },
      "porte-cartes": {
        t: "Porte-cartes de visite",
        s: "Porte-cartes",
        one: "porte-cartes",
        many: "porte-cartes",
        ref: "",
        dims: "sur demande",
        q: 3,
        ico: "i-porte-cartes",
        who: "bureaux, commerces",
        d: "Vos cartes de visite sur le comptoir ou à l’accueil, votre nom sur le devant.",
      },
      "support-tel": {
        t: "Support de téléphone",
        s: "Support téléphone",
        one: "support de téléphone",
        many: "supports de téléphone",
        ref: "",
        dims: "sur demande",
        q: 20,
        ico: "i-support",
        who: "cadeaux d’entreprise, bureaux",
        d: "Un support de bureau à votre logo, un cadeau utile pour vos clients ou votre équipe.",
      },
      "mascotte-mesure": {
        t: "Mascotte sur mesure",
        s: "Mascotte sur mesure",
        one: "mascotte sur mesure",
        many: "mascottes sur mesure",
        ref: "",
        dims: "de 20 cm à taille humaine",
        q: 1,
        ico: "i-mascotte",
        who: "restaurants, commerces, clubs, événements, marques",
        d: "Envoyez-nous des photos de référence et dites-nous ce que vous imaginez : nous dessinons votre propre mascotte, puis nous la fabriquons en 3D et la peignons. De la figurine de comptoir jusqu’à la taille humaine ; les grandes sont faites en plusieurs morceaux assemblés. Le prix dépend de la taille : il vous est donné dans le devis.",
      },
      "logo-relief": {
        t: "Logo en relief",
        s: "Logo en relief",
        one: "logo en relief",
        many: "logos en relief",
        ref: "",
        dims: "sur demande",
        q: 1,
        ico: "i-logo",
        who: "commerces, bureaux, restaurants",
        d: "Votre logo imprimé en volume, debout sur son socle, pour l’accueil ou la vitrine.",
      },
      "sep-taille": {
        t: "Séparateurs de taille",
        s: "Séparateurs de taille",
        one: "séparateur de taille",
        many: "séparateurs de taille",
        ref: "",
        dims: "sur demande",
        q: 10,
        ico: "i-sep",
        who: "boutiques de mode, prêt-à-porter",
        d: "Des séparateurs qui se clipsent sur la tringle (S, M, L, XL ou 36, 38, 40…), à vos couleurs et à votre logo.",
      },
      "clip-cintre": {
        t: "Clips et médaillons de cintre",
        s: "Clips de cintre",
        one: "clip de cintre",
        many: "clips de cintre",
        ref: "",
        dims: "sur demande",
        q: 50,
        ico: "i-clip",
        who: "boutiques de mode, prêt-à-porter",
        d: "Un clip ou un médaillon à votre nom qui s’accroche au cintre : nouveauté, collection, taille, promotion.",
      },
      "porte-prix": {
        t: "Porte-étiquettes de prix",
        s: "Porte-prix",
        one: "porte-étiquette de prix",
        many: "porte-étiquettes de prix",
        ref: "",
        dims: "sur demande",
        q: 10,
        ico: "i-prix",
        who: "boutiques de mode, commerces",
        d: "Des supports pour les prix et les infos de collection, à poser sur les étagères, les tables ou les piles de pulls.",
      },
      "enseigne-cabine": {
        t: "Enseigne de cabine ou de caisse",
        s: "Enseigne",
        one: "enseigne",
        many: "enseignes",
        ref: "",
        dims: "sur demande",
        q: 3,
        ico: "i-enseigne",
        who: "boutiques de mode, commerces",
        d: "Cabine 1, cabine 2, caisse, retours : des plaquettes en relief à votre style, à poser ou à coller.",
      },
      "noel-boule": {
        t: "Boule de Noël",
        s: "Boule de Noël",
        one: "boule de Noël",
        many: "boules de Noël",
        ref: "N1",
        dims: "Ø 30, 45 ou 60 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-boule",
        who: "particuliers, familles, restaurants, commerces",
        d: "Une vraie boule creuse en 3D, avec le texte de votre choix en relief. Livrée avec son fil doré, prête à accrocher au sapin.",
      },
      "noel-boule-logo": {
        t: "Boule de Noël à votre logo",
        s: "Boule à votre logo",
        one: "boule de Noël à votre logo",
        many: "boules de Noël à votre logo",
        ref: "N5",
        dims: "Ø 30, 45 ou 60 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-boule",
        who: "particuliers, associations, commerces",
        logo: 1,
        d: "Une vraie boule creuse avec votre logo en relief sur le devant, et une boucle pour l’accrocher. Une photo de votre logo suffit, on le redessine.",
      },
      "logo-pc": {
        t: "Votre logo en porte-clés",
        s: "Logo en porte-clés",
        one: "porte-clés à votre logo",
        many: "porte-clés à votre logo",
        ref: "L1",
        dims: "18, 27 ou 40 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-porte-cles",
        who: "particuliers, clubs, marques, commerces",
        logo: 1,
        d: "Votre logo en relief, avec un anneau pour le porte-clés ou le collier. Une photo de votre logo suffit, on le redessine.",
      },
      "logo-simple": {
        t: "Logo en volume",
        s: "Logo en volume",
        one: "logo en volume",
        many: "logos en volume",
        ref: "L2",
        dims: "30, 50 ou 80 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-logo",
        who: "particuliers, clubs, marques, commerces",
        logo: 1,
        d: "Votre logo découpé en volume, sans anneau : à poser, coller ou offrir. Une photo de votre logo suffit, on le redessine.",
      },
      "logo-resine": {
        t: "Logo flottant en résine",
        s: "Logo flottant",
        one: "logo flottant en résine",
        many: "logos flottants en résine",
        ref: "L3",
        dims: "cube de 4, 6 ou 8 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-logo",
        who: "particuliers, marques, commerces, cadeaux",
        logo: 1,
        d: "Votre logo en volume qui flotte au cœur d’un cube de résine transparente : une pièce à poser sur un bureau ou une étagère. Une photo de votre logo suffit, on le redessine.",
      },
      "noel-etoile": {
        t: "Étoile de Noël",
        s: "Étoile de Noël",
        one: "étoile de Noël",
        many: "étoiles de Noël",
        ref: "N2",
        dims: "76, 100 ou 130 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-etoile",
        who: "particuliers, familles, restaurants, commerces",
        d: "Une étoile avec le texte de votre choix, livrée avec son fil doré, pour une branche du sapin ou une fenêtre.",
      },
      "noel-sapin": {
        t: "Sapin de Noël",
        s: "Sapin de Noël",
        one: "sapin de Noël",
        many: "sapins de Noël",
        ref: "N3",
        dims: "79, 105 ou 135 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-sapin",
        who: "particuliers, familles, restaurants, commerces",
        d: "Un petit sapin avec le texte de votre choix, livré avec son fil doré, à suspendre ou à offrir.",
      },
      creation: {
        t: "Création sur mesure",
        s: "Création sur mesure",
        one: "création sur mesure",
        many: "créations sur mesure",
        ref: "C1",
        dims: "jusqu’à 150 × 150 mm",
        max: "",
        q: 1,
        ico: "i-autre",
        who: "",
        d: "Votre propre modèle, dessiné avec l’outil de création.",
      },
      "noel-bonhomme": {
        t: "Bonhomme de neige 3D",
        s: "Bonhomme de neige",
        one: "bonhomme de neige",
        many: "bonhommes de neige",
        ref: "N6",
        dims: "6,5, 9 ou 12,5 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-bonhomme",
        who: "particuliers, familles, restaurants, commerces",
        d: "Un vrai bonhomme de neige en volume, avec chapeau, écharpe et nez, et votre prénom sur le ventre. Il se pose sur une étagère ou sous le sapin.",
      },
      "noel-calendrier": {
        t: "Calendrier de l’Avent",
        s: "Calendrier de l’Avent",
        one: "calendrier de l’Avent",
        many: "calendriers de l’Avent",
        ref: "N7",
        dims: "17,5 cm de large, 18 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-calendrier",
        who: "familles, couples, enfants, bureaux",
        d: "Une maison de village de 24 petites portes numérotées de 1 à 24, avec son toit enneigé, sa cheminée et son étoile. Votre prénom est écrit sur la plinthe, devant. Chaque porte se retire à la main pour glisser derrière un petit mot, un jeton « bon pour » ou un mini-objet. Livré vide, sans friandises.",
      },
      "noel-bonhomme-art": {
        t: "Bonhomme de neige articulé",
        s: "Bonhomme de neige articulé",
        one: "bonhomme de neige articulé",
        many: "bonhommes de neige articulés",
        ref: "N8",
        dims: "10 cm de haut, 16 cm de large bras ouverts",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-bonhomme",
        who: "enfants, familles, cadeaux",
        d: "Un bonhomme de neige à bonnet et écharpe : trois boules séparées, reliées par des rotules visibles, et des bras à épaule et coude articulés, avec un balai. Vos prénoms sont écrits sur le socle, devant. Imprimé en pièces qui s’emboîtent à la main.",
      },
      "noel-lutin": {
        t: "Gnome de Noël",
        s: "Gnome de Noël",
        one: "gnome de Noël",
        many: "gnomes de Noël",
        ref: "N11",
        dims: "10 cm de haut, socle de 6 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "enfants, familles, cadeaux, boutiques",
        d: "Un petit gnome de Noël façon peluche nordique : grand bonnet pointu penché, barbe blanche en pointe, nez rond, ventre rouge bien visible, bras rayés rouge et blanc avec leurs moufles, et deux pieds ovales. Il se tient sur un socle rond de neige où votre prénom est écrit en relief, devant.",
      },
      "noel-boule-bonhomme": {
        t: "Boule de Noël, bonhomme de neige",
        s: "Boule bonhomme de neige",
        one: "boule de Noël bonhomme de neige",
        many: "boules de Noël bonhomme de neige",
        ref: "N13",
        dims: "6 cm de large, 7 cm de haut avec l’anneau",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Une boule de Noël ajourée : un cadre rond avec, à l’intérieur, un petit bonhomme de neige en relief (bonnet, écharpe, boutons). Une plaquette sous le cadre porte votre prénom. Livrée avec un cordon rouge pour l’accrocher au sapin.",
      },
      "noel-boule-pere-noel": {
        t: "Boule de Noël, Père Noël",
        s: "Boule Père Noël",
        one: "boule de Noël Père Noël",
        many: "boules de Noël Père Noël",
        ref: "N14",
        dims: "6 cm de large, 7 cm de haut avec l’anneau",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Une boule de Noël ajourée : un cadre rond avec, à l’intérieur, un petit Père Noël en relief (barbe, ceinture, bottes). Une plaquette sous le cadre porte votre prénom. Livrée avec un cordon rouge pour l’accrocher au sapin.",
      },
      "noel-cheminee": {
        t: "Boîte cheminée du Père Noël",
        s: "Boîte cheminée",
        one: "boîte cheminée",
        many: "boîtes cheminée",
        ref: "N12",
        dims: "8 cm de haut, 7 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, enfants, cadeaux, boutiques",
        d: "Une petite boîte de rangement en forme de cheminée ronde en briques. Le Père Noël est resté coincé la tête en bas : ses jambes en l’air, avec leurs bottes noires, sont le couvercle, posé sur un petit nuage de neige qui goutte. Idéale pour les bonbons, les petits cadeaux ou les clés. Votre prénom est écrit en relief sur le plateau, devant.",
      },
      "noel-orn-bonhomme": {
        t: "Ornement bonhomme de neige",
        s: "Ornement bonhomme",
        one: "ornement bonhomme de neige",
        many: "ornements bonhomme de neige",
        ref: "N13",
        dims: "8 cm de haut, 7 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, enfants, cadeaux, boutiques",
        d: "Un ornement de sapin : un petit bonhomme de neige en volume, avec son bonnet de Père Noël, son écharpe rouge et ses boutons, debout dans un cadre rond. Votre prénom est écrit en relief sur la base du cadre, et il est livré avec son cordon rouge pour l’accrocher.",
      },
      "noel-orn-pere-noel": {
        t: "Ornement Père Noël",
        s: "Ornement Père Noël",
        one: "ornement Père Noël",
        many: "ornements Père Noël",
        ref: "N14",
        dims: "8 cm de haut, 7 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, enfants, cadeaux, boutiques",
        d: "Un ornement de sapin : un petit Père Noël en volume, avec sa barbe en boules, sa ceinture à boucle dorée et ses bottes noires, debout dans un cadre rond. Votre prénom est écrit en relief sur la base du cadre, et il est livré avec son cordon rouge pour l’accrocher.",
      },
      "noel-mini-bonnets": {
        t: "Mini bonnets de Père Noël",
        s: "Mini bonnets de Père Noël",
        one: "mini bonnet de Père Noël",
        many: "mini bonnets",
        ref: "N15",
        dims: "3 cm de haut chacun, à partir de 4",
        max: "sur mesure sur demande",
        q: 4,
        qmin: 4,
        qmax: 20,
        ico: "i-noel-perenoel",
        who: "familles, enfants, cadeaux, boutiques",
        d: "De petits bonnets de Père Noël, avec leur bord de fourrure blanche et leur pompon, à poser sur un cadeau, une bouteille, un verre ou une table de fête. Chaque bonnet porte une lettre en relief : écrivez votre mot (NOËL, LÉA, JOYEUX NOËL…), une lettre par bonnet. On les prend par 4 au minimum, jusqu’à 20, et le prix de chaque bonnet baisse avec la quantité.",
      },
      "noel-bougeoir": {
        t: "Bougeoir Père Noël et sapin",
        s: "Bougeoir de Noël",
        one: "bougeoir de Noël",
        many: "bougeoirs de Noël",
        ref: "N16",
        dims: "8 cm de haut, 9 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, tables de fête, cadeaux, boutiques",
        d: "Un petit bougeoir de Noël : un Père Noël qui salue à côté d’un sapin décoré (guirlandes, boules et étoile), debout sur un socle rond. Devant, un logement accueille la bougie LED à piles, fournie, dont la lumière douce éclaire la scène sans aucune vraie flamme. Votre prénom est écrit en relief sur le socle, devant la bougie.",
      },
      "noel-orn-sapin": {
        t: "Ornement sapin",
        s: "Ornement sapin",
        one: "ornement sapin",
        many: "ornements sapin",
        ref: "N18",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : un petit sapin décoré de boules, avec une étoile, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-orn-flocon": {
        t: "Ornement flocon",
        s: "Ornement flocon",
        one: "ornement flocon",
        many: "ornements flocon",
        ref: "N19",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : un joli flocon de neige à six branches, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-orn-cloche": {
        t: "Ornement cloche",
        s: "Ornement cloche",
        one: "ornement cloche",
        many: "ornements cloche",
        ref: "N20",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : une cloche de Noël avec son bandeau et son battant, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-orn-canne": {
        t: "Ornement canne à sucre",
        s: "Ornement canne à sucre",
        one: "ornement canne à sucre",
        many: "ornements canne à sucre",
        ref: "N21",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : une canne à sucre rayée, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-orn-houx": {
        t: "Ornement houx",
        s: "Ornement houx",
        one: "ornement houx",
        many: "ornements houx",
        ref: "N22",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : une branche de houx avec ses trois baies, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-orn-renne": {
        t: "Ornement renne",
        s: "Ornement renne",
        one: "ornement renne",
        many: "ornements renne",
        ref: "N23",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : une tête de renne avec ses bois et son nez rond, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-orn-comete": {
        t: "Ornement étoile filante",
        s: "Ornement étoile filante",
        one: "ornement étoile filante",
        many: "ornements étoile filante",
        ref: "N24",
        dims: "7 cm de haut, 4 à 6 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "sapin, familles, cadeaux, boutiques",
        d: "Un ornement de sapin plat et léger : une étoile filante avec sa longue queue, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.",
      },
      "noel-cadeau": {
        t: "Grosse boîte cadeau",
        s: "Boîte cadeau",
        one: "boîte cadeau",
        many: "boîtes cadeau",
        ref: "N25",
        dims: "3 tailles : 10, 14 ou 18 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, enfants, cadeaux, boutiques",
        d: "Une grosse boîte cadeau vide, avec son couvercle qui s’emboîte : un ruban dans la deuxième couleur et un gros nœud sur le dessus. Votre prénom est écrit en relief sur les deux côtés. On y glisse un petit cadeau, des bonbons ou un mot, et elle se range ensuite d’une année sur l’autre.",
      },
      "noel-essuie-tout": {
        t: "Porte-essuie-tout bonnet de Père Noël",
        s: "Porte-essuie-tout Noël",
        one: "porte-essuie-tout de Noël",
        many: "porte-essuie-tout de Noël",
        ref: "N26",
        dims: "37 cm de haut, base de 17 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, cuisines, cadeaux, boutiques",
        d: "Un porte-essuie-tout pour la cuisine de Noël : une base ronde bordée de boules de neige, un grand mât avec trois anneaux, et un gros bonnet de Père Noël penché au sommet, avec sa collerette de boules et son pompon. On enfile le rouleau sur le mât et on pose le bonnet dessus. Votre nom est écrit en relief sur la base. Il s’imprime en trois pièces (base, mât, bonnet) qui s’emboîtent.",
      },
      "noel-cheminee-deco": {
        t: "Cheminée de Noël lumineuse",
        s: "Cheminée lumineuse",
        one: "cheminée de Noël lumineuse",
        many: "cheminées de Noël lumineuses",
        ref: "N27",
        dims: "15 cm de large, 11 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, salons, cadeaux, boutiques",
        d: "Une cheminée de Noël en briques en relief, avec sa grande arche et ses bûches noires. Le fond est fermé pour que la lumière reste dans l’âtre : la bougie LED, fournie, se glisse par l’avant, au-dessus des bûches, et se pose derrière elles. Elle fait le feu qui danse. Sur le manteau, une guirlande, une bougie rouge et de petits cadeaux, et votre nom écrit devant.",
      },
      "noel-sous-verres": {
        t: "Sous-verres de Noël avec support",
        s: "Sous-verres de Noël",
        one: "lot de 6 sous-verres de Noël",
        many: "lots de 6 sous-verres de Noël",
        ref: "N28",
        dims: "6 sous-verres de 9,3 cm, support de 10,4 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, tables de fête, cadeaux, boutiques",
        d: "Un lot de 6 sous-verres de Noël rangés dans leur support rond. Chaque sous-verre est bien plat et a son liseré, un sapin avec son étoile, des petits flocons de neige et votre prénom. Le support a une encoche devant pour attraper les sous-verres du bout des doigts.",
      },
      "noel-boule-neige": {
        t: "Boule à neige lumineuse",
        s: "Boule à neige lumineuse",
        one: "boule à neige lumineuse",
        many: "boules à neige lumineuses",
        ref: "N17",
        dims: "6,5 cm de haut, 9 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-perenoel",
        who: "familles, chambres, tables de fête, cadeaux",
        d: "Une boule à neige qui s’allume : sous un dôme transparent, une petite scène d’hiver avec un bonhomme de neige, une maison à la fenêtre allumée et des sapins. La bougie LED à piles, fournie, se glisse dans le socle creux par derrière et éclaire la scène par en dessous. Votre prénom est écrit en relief sur le socle, devant. Aucune vraie flamme.",
      },
      "c-coeurduo": {
        t: "Collier cœur en deux morceaux",
        s: "Collier cœur duo",
        one: "collier cœur en deux morceaux",
        many: "colliers cœur en deux morceaux",
        ref: "D1",
        dims: "5, 6,5 ou 8 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-coeurduo",
        who: "couples, amis, famille",
        d: "Un cœur coupé en deux moitiés qui s’emboîtent, un prénom sur chacune et une chaîne pour chaque morceau : un collier pour vous, un pour l’autre. Vendu par paire, avec les deux chaînes argentées.",
      },
      "c-coeur": {
        t: "Cœur gravé",
        s: "Cœur gravé",
        one: "cœur gravé",
        many: "cœurs gravés",
        ref: "D2",
        dims: "7, 9 ou 11 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-coeur",
        who: "couples, mariages, anniversaires",
        d: "Un vrai cœur bombé, arrondi de tous les côtés, avec vos prénoms et une date en relief sur le dessus, dans une autre couleur. Livré avec sa chaîne argentée, à porter ou à offrir.",
      },
      "c-duo": {
        t: "Sous-verres d’amoureux",
        s: "Sous-verres duo",
        one: "duo de sous-verres",
        many: "duos de sous-verres",
        ref: "D3",
        dims: "2 sous-verres Ø 78 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-duo",
        who: "couples, pendaison de crémaillère, mariages",
        d: "Deux sous-verres d’amoureux qui vont ensemble : un cœur plein sur l’un, un cœur en contour sur l’autre, et un prénom sur chacun. Vendu par paire.",
      },
      "c-lampe": {
        t: "Veilleuse cœur",
        s: "Veilleuse cœur",
        one: "veilleuse cœur",
        many: "veilleuses cœur",
        ref: "D4",
        dims: "8, 10 ou 12 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-lampe",
        who: "couples, chambres, cadeaux",
        d: "Un vrai cœur bombé, à parois fines qui laissent passer la lumière, avec vos prénoms en relief. Il se tient debout sur un socle. Une bougie LED à piles (fournie) se place derrière, dans l’anneau du socle : lumière douce, aucun risque.",
      },
      "c-magnet": {
        t: "Magnet à votre texte",
        s: "Magnet",
        one: "magnet",
        many: "magnets",
        ref: "D5",
        dims: "5,5, 7 ou 9 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-magnet",
        who: "particuliers, couples, commerces, mariages",
        d: "Une plaque avec votre texte en relief et un aimant collé au dos, pour le frigo ou un tableau. Idéal en lot pour un mariage ou un événement.",
      },
      "c-magnetcoeur": {
        t: "Magnet cœur",
        s: "Magnet cœur",
        one: "magnet cœur",
        many: "magnets cœur",
        ref: "D6",
        dims: "5, 6,5 ou 8 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-magnetcoeur",
        who: "particuliers, couples, mariages",
        d: "Un cœur avec votre texte en relief et un aimant collé au dos. Parfait pour un petit mot sur le frigo.",
      },
      "j-puzzle": {
        t: "Puzzle prénom",
        s: "Puzzle prénom",
        one: "puzzle prénom",
        many: "puzzles prénom",
        ref: "J1",
        dims: "environ 13 × 5 cm, 5 lettres max.",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-j-puzzle",
        who: "enfants dès 3 ans, naissances, cadeaux",
        d: "Une plaque creusée et une pièce par lettre de son prénom (5 lettres au maximum), à remettre à sa place. La plaque et ses pièces sont livrées ensemble.",
      },
      "j-laby": {
        t: "Labyrinthe à bille",
        s: "Labyrinthe",
        one: "labyrinthe à bille",
        many: "labyrinthes à bille",
        ref: "J2",
        dims: "8,4 × 10 cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-j-laby",
        who: "enfants dès 6 ans, familles, cadeaux",
        d: "Un labyrinthe différent pour chaque prénom (le tracé est tiré de votre texte), avec départ, arrivée et une bille à guider en inclinant la plaque. Prénom en relief.",
      },
      "j-animal": {
        t: "Serpent articulé",
        s: "Serpent articulé",
        one: "serpent articulé",
        many: "serpents articulés",
        ref: "J3",
        dims: "13 cm de long",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-j-animal",
        who: "enfants dès 4 ans, anniversaires, cadeaux",
        d: "Un serpent qui ondule dans la main, imprimé d’un seul bloc avec ses articulations déjà en place. Son prénom sur l’étiquette de la queue.",
      },
      "j-toupie": {
        t: "Toupie prénom",
        s: "Toupie",
        one: "toupie",
        many: "toupies",
        ref: "J4",
        dims: "4,4 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-j-toupie",
        who: "enfants dès 5 ans, cadeaux, goûters",
        d: "Une toupie qu’on lance avec les doigts, avec son prénom écrit deux fois sur le plateau pour rester bien équilibrée.",
      },
      "noel-etiquette": {
        t: "Étiquette cadeau",
        s: "Étiquette cadeau",
        one: "étiquette cadeau",
        many: "étiquettes cadeau",
        ref: "N4",
        dims: "72, 95 ou 120 mm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-noel-etiquette",
        who: "particuliers, familles, commerces",
        d: "Le texte de votre choix en relief, livrée avec son fil doré pour l’attacher au cadeau.",
      },
      "noel-cimier": {
        t: "Étoile de cimier",
        s: "Étoile de cimier",
        one: "étoile de cimier",
        many: "étoiles de cimier",
        ref: "N7",
        dims: "12 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-cimier",
        who: "particuliers, familles, restaurants, commerces",
        d: "Une grande étoile pour le haut du sapin, avec le texte de votre choix en relief. Une douille dessous s’enfile sur la pointe de l’arbre.",
      },
      "g-casque": {
        t: "Support de casque gamer",
        s: "Support de casque",
        one: "support de casque",
        many: "supports de casque",
        ref: "G1",
        dims: "15 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-casque",
        who: "joueurs, ados, cadeaux",
        d: "Un socle stable et un mât qui s’évase en un bras : l’arceau du casque se pose en travers, les écouteurs pendent de chaque côté. Votre pseudo est écrit sur le socle. Le casque de la photo n’est pas fourni.",
      },
      "g-manette": {
        t: "Support de manette",
        s: "Support de manette",
        one: "support de manette",
        many: "supports de manette",
        ref: "G2",
        dims: "15 × 11 cm, 12 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-manette",
        who: "joueurs, ados, cadeaux",
        d: "Un mur incliné et deux gros bras qui tiennent la manette par-dessous, comme on porte un enfant sous les aisselles : elle reste penchée en arrière, bien calée et stable. Votre pseudo est écrit à plat devant. La manette de la photo n’est pas fournie.",
      },
      "marque-page": {
        t: "Marque-page à son prénom",
        s: "Marque-page",
        one: "marque-page",
        many: "marque-pages",
        ref: "B1",
        dims: "14 cm de long",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-marque-page",
        who: "lecteurs, enfants, classes, cadeaux",
        d: "Un marque-page fin avec son prénom sur la tête large et une petite étoile. La languette se glisse entre les pages.",
      },
      "prenom-volume": {
        t: "Prénom en volume",
        s: "Prénom en volume",
        one: "prénom en volume",
        many: "prénoms en volume",
        ref: "B2",
        dims: "10, 14 ou 17 cm de large",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-prenom",
        who: "chambres d’enfant, naissances, mariages, cadeaux",
        d: "Les lettres de son prénom, épaisses, qui tiennent debout sur un petit socle : à poser sur une étagère ou une commode. La hauteur des lettres dépend de la longueur du prénom.",
      },
      "c-nounours-ballon": {
        t: "Nounours au ballon cœur",
        s: "Nounours au ballon cœur",
        one: "nounours au ballon cœur",
        many: "nounours au ballon cœur",
        ref: "D6",
        dims: "10 cm de large, 16 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-nounours",
        who: "couples, cadeaux, Saint-Valentin",
        d: "Un nounours assis, détaillé, avec son écharpe, un cœur sur le ventre et des plantes de pieds, qui tient un grand ballon cœur par un cordon épais. Vos prénoms sont écrits sur le ballon. Imprimé d’un seul bloc sur un socle : yeux, nez et bouche en noir, le reste en deux couleurs au choix.",
      },
      "c-nounours": {
        t: "Nounours à bougie LED",
        s: "Nounours à bougie LED",
        one: "nounours à bougie LED",
        many: "nounours à bougie LED",
        ref: "D5",
        dims: "7,4 cm de large, 9 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-nounours",
        who: "couples, chambres, cadeaux",
        d: "Un nounours aux yeux ronds, les bras levés et un grand cœur découpé sur le ventre. Son corps est creux et ouvert dessous : on le pose sur sa petite bougie LED, fournie, et la lumière douce passe par le cœur. Pas de plateau dessous : l'ours se pose directement sur la bougie. Vos prénoms sont écrits en relief sur le ventre, sous le cœur. Bougie LED à piles livrée avec l'ours, jamais de vraie flamme sous le plastique.",
      },
      "lampe-moire": {
        opt: 1,
        t: "Lampe moirée",
        s: "Lampe moirée",
        one: "lampe moirée",
        many: "lampes moirées",
        ref: "B5",
        dims: "flamme\u00A020\u00A0cm de haut, droite\u00A015\u00A0cm",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-c-lampe",
        who: "chambres, bureaux, cadeaux, décoration",
        d: "Un cône lumineux sous un abat-jour à lamelles que l’on fait tourner à la main : le motif change comme une vague. Deux formes au choix, la flamme arrondie ou la droite en cylindre. Avec ou sans prénom sur le socle. Livrée avec sa LED et son câble de 1,5 m. Imprimée et montée à la main.",
      },
      vase: {
        t: "Vase à son prénom",
        s: "Vase",
        one: "vase à son prénom",
        many: "vases à leur prénom",
        ref: "B4",
        dims: "12, 18 ou 24 cm de haut",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-vase",
        who: "maisons, cadeaux, mariages, fêtes des mères, remerciements",
        d: "Un vase en forme de poire, aux cannelures tordues, avec ou sans prénom en relief devant. Pour des fleurs séchées ou artificielles ; pour des fleurs fraîches, glissez un petit verre ou un tube d’eau à l’intérieur, car le vase n’est pas étanche.",
      },
      tirelire: {
        t: "Tirelire cochon",
        s: "Tirelire cochon",
        one: "tirelire cochon",
        many: "tirelires cochon",
        ref: "B3",
        dims: "13 cm de long",
        max: "sur mesure sur demande",
        q: 1,
        ico: "i-tirelire",
        who: "enfants, naissances, cadeaux",
        d: "Un cochon avec son prénom sur le flanc et une fente pour les pièces sur le dos. Imprimé d’un seul bloc : un bouchon rond sous le ventre se retire pour sortir l’argent, sans rien casser.",
      },
      reserve: {
        t: "Panneau Réservé",
        s: "Panneau Réservé",
        one: "panneau Réservé",
        many: "panneaux Réservé",
        ref: "R1",
        dims: "112 × 54 mm",
        max: "jusqu’à 170 mm de large",
        q: 6,
        ico: "i-reserve",
        who: "restaurants, bars, hôtels, salles de réception",
        d: "Un panneau debout pour les tables réservées, avec le mot de votre choix ou le nom du client. Il tient tout seul sur son socle.",
      },
      wifi: {
        t: "Présentoir Wi-Fi",
        s: "Présentoir Wi-Fi",
        one: "présentoir Wi-Fi",
        many: "présentoirs Wi-Fi",
        ref: "R2",
        dims: "90 × 110 mm",
        max: "jusqu’à 150 × 170 mm",
        q: 2,
        ico: "i-wifi",
        who: "restaurants, bars, hôtels, commerces",
        d: "Le QR code de votre Wi-Fi en relief : vos clients se connectent d’un scan, sans taper le mot de passe. On le fabrique à partir du nom de votre réseau et de son mot de passe.",
      },
      "badge-nom": {
        t: "Badge prénom",
        s: "Badge prénom",
        one: "badge prénom",
        many: "badges prénom",
        ref: "R3",
        dims: "74 × 26 mm",
        max: "jusqu’à 100 × 35 mm",
        q: 8,
        ico: "i-badge-nom",
        who: "restaurants, bars, hôtels, commerces",
        d: "Le prénom de chaque serveur ou membre de l’équipe en relief, avec un aimant ou une épingle au dos (à préciser dans votre devis).",
      },
      "porte-menu": {
        t: "Porte-menu de table",
        s: "Porte-menu",
        one: "porte-menu",
        many: "porte-menus",
        ref: "R4",
        dims: "110 × 60 × 128 mm",
        max: "sur mesure sur demande",
        q: 10,
        ico: "i-menu-table",
        who: "restaurants, bars, brasseries",
        d: "Un support incliné avec une rainure pour glisser la carte, et votre nom ou celui du restaurant sur le devant. Pour une carte jusqu’à 10 cm de large.",
      },
      "ouvert-ferme": {
        t: "Panneau Ouvert / Fermé",
        s: "Ouvert / Fermé",
        one: "panneau Ouvert / Fermé",
        many: "panneaux Ouvert / Fermé",
        ref: "R5",
        dims: "128 × 58 mm",
        max: "jusqu’à 170 mm de large",
        q: 1,
        ico: "i-ouvert",
        who: "commerces, restaurants, bars, hôtels",
        d: "Un panneau réversible : OUVERT d’un côté, FERMÉ de l’autre. Un anneau pour l’accrocher à la porte.",
      },
      "hotel-chambre": {
        t: "Plaque de numéro de chambre",
        s: "Numéro de chambre",
        one: "plaque de numéro de chambre",
        many: "plaques de numéro de chambre",
        ref: "H1",
        dims: "120 × 78 mm",
        max: "jusqu’à 170 × 110 mm",
        q: 20,
        ico: "i-hotel-chambre",
        who: "hôtels, chambres d’hôtes, gîtes, résidences",
        d: "Le numéro en grand et en relief, avec quatre trous pour la visser sur la porte. Toute la série aux couleurs de l’établissement.",
      },
      "hotel-dnd": {
        t: "Accroche-poignée Ne pas déranger",
        s: "Ne pas déranger",
        one: "accroche-poignée",
        many: "accroche-poignées",
        ref: "H2",
        dims: "78 × 165 mm",
        max: "sur mesure sur demande",
        q: 20,
        ico: "i-dnd",
        who: "hôtels, chambres d’hôtes, gîtes",
        d: "Il se glisse sur la poignée de la porte : « Ne pas déranger » d’un côté, « Faites la chambre » de l’autre.",
      },
      "hotel-signal": {
        t: "Plaque de signalétique",
        s: "Signalétique",
        one: "plaque de signalétique",
        many: "plaques de signalétique",
        ref: "H3",
        dims: "150 × 46 mm",
        max: "jusqu’à 170 × 60 mm",
        q: 5,
        ico: "i-signal",
        who: "hôtels, restaurants, bureaux, clubs",
        d: "Réception, Spa, Sortie, Toilettes, Petit-déjeuner… un texte et une flèche en relief, à visser ou à coller.",
      },
      autre: {
        t: "Autre idée",
        s: "Autre idée",
        one: "objet sur mesure",
        many: "objets sur mesure",
        ref: "",
        dims: "",
        q: 1,
        ico: "i-autre",
        who: "",
        d: "Décrivez votre idée dans les précisions.",
      },
    },
    no = {
      tournoi: {
        n: "Pack Tournoi",
        items: [
          ["porte-cles", 48],
          ["sous-verre", 48],
          ["badge", 12],
        ],
      },
      comptoir: {
        n: "Pack Comptoir",
        items: [
          ["qr", 1],
          ["porte-cles", 50],
          ["sous-verre", 50],
        ],
      },
      salon: {
        n: "Pack Salon",
        items: [
          ["badge", 30],
          ["porte-cles", 50],
          ["chevalet", 4],
        ],
      },
      table: {
        n: "Pack Table",
        items: [
          ["chevalet", 12],
          ["sous-verre", 100],
          ["qr", 2],
        ],
      },
      accueil: {
        n: "Pack Accueil",
        items: [
          ["plaque", 8],
          ["badge", 10],
          ["pot", 4],
        ],
      },
      "noel-pro": {
        n: "Pack Noël d’entreprise",
        items: [
          ["noel-boule-logo", 50],
          ["noel-etiquette", 50],
          ["noel-sapin", 10],
        ],
      },
    },
    ye = [1, 10, 25, 50, 100],
    B = {
      litho: [14.9, 14.9, 14.9, 14.9, 14.9],
      "litho:m": [19.9, 19.9, 19.9, 19.9, 19.9],
      "litho:l": [29.9, 29.9, 29.9, 29.9, 29.9],
      "litho-lampe": [19.9, 19.9, 19.9, 19.9, 19.9],
      "litho-lampe:m": [26.9, 26.9, 26.9, 26.9, 26.9],
      "litho-lampe:l": [39.9, 39.9, 39.9, 39.9, 39.9],
      "sous-verre": [5.99, 4.99, 4.99, 4.99, 4.99],
      "porte-cles": [3.99, 2.39, 2.19, 2.19, 1.99],
      medaille: [4.99, 3.99, 3.99, 2.99, 2.99],
      plaque: [5.99, 4.99, 3.99, 3.99, 3.99],
      "noel-boule": [4.99, 3.99, 3.99, 2.99, 2.99],
      "noel-boule:m": [6.99, 5.99, 4.99, 4.99, 4.99],
      "noel-boule:l": [10.99, 9.99, 7.99, 7.99, 6.99],
      "noel-boule-logo": [5.99, 4.99, 4.99, 4.99, 3.99],
      "noel-boule-logo:m": [8.99, 7.99, 5.99, 5.99, 4.99],
      "noel-boule-logo:l": [10.99, 9.99, 9.99, 8.99, 7.99],
      "logo-pc": [3.99, 2.99, 2.39, 2.29, 2.19],
      "logo-pc:m": [4.99, 3.99, 2.99, 2.99, 2.99],
      "logo-pc:l": [5.99, 4.99, 4.99, 3.99, 3.99],
      "logo-resine": [14.99, 12.99, 11.99, 10.99, 10.99],
      "logo-resine:m": [29.99, 26.99, 24.99, 22.99, 21.99],
      "logo-resine:l": [59.99, 54.99, 49.99, 46.99, 44.99],
      "logo-simple": [3.99, 2.99, 2.99, 2.39, 2.39],
      "logo-simple:m": [5.99, 4.99, 4.99, 3.99, 3.99],
      "logo-simple:l": [10.99, 9.99, 7.99, 7.99, 7.99],
      "noel-etoile": [3.99, 2.99, 2.99, 2.39, 2.39],
      "noel-etoile:m": [5.99, 4.99, 4.99, 3.99, 3.99],
      "noel-etoile:l": [7.99, 6.99, 5.99, 4.99, 4.99],
      "noel-sapin": [3.99, 2.99, 2.99, 2.39, 2.39],
      "noel-sapin:m": [5.99, 4.99, 4.99, 3.99, 3.99],
      "noel-sapin:l": [7.99, 6.99, 5.99, 4.99, 4.99],
      "noel-calendrier": [30.99, 29.99, 28.99, 26.99, 25.99],
      "noel-bonhomme-art": [13.99, 12.99, 10.99, 10.99, 10.99],
      "noel-lutin": [13.99, 12.99, 10.99, 10.99, 10.99],
      "noel-boule-bonhomme": [9.99, 8.99, 8.99, 7.99, 6.99],
      "noel-boule-pere-noel": [9.99, 8.99, 8.99, 7.99, 6.99],
      "noel-cheminee": [15.99, 14.99, 13.99, 13.99, 12.99],
      "noel-orn-sapin": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-orn-flocon": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-orn-cloche": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-orn-canne": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-orn-houx": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-orn-renne": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-orn-comete": [4.99, 3.99, 3.99, 3.99, 2.99],
      "noel-cadeau": [13.99, 12.99, 12.99, 11.99, 10.99],
      "noel-cadeau:m": [23.99, 22.99, 21.99, 20.99, 19.99],
      "noel-cadeau:l": [35.99, 34.99, 33.99, 32.99, 31.99],
      "noel-essuie-tout": [25.99, 24.99, 24.99, 24.99, 23.99],
      "noel-cheminee-deco": [18.99, 17.99, 16.99, 16.99, 15.99],
      "noel-sous-verres": [18.99, 17.99, 16.99, 16.99, 15.99],
      "noel-boule-neige": [15.99, 14.99, 13.99, 13.99, 12.99],
      "noel-bougeoir": [13.99, 12.99, 10.99, 10.99, 10.99],
      "noel-mini-bonnets": [3.49, 2.99, 2.99, 2.79, 2.59],
      "noel-orn-bonhomme": [10.99, 9.99, 9.99, 9.99, 8.99],
      "noel-orn-pere-noel": [10.99, 9.99, 9.99, 9.99, 8.99],
      "noel-bonhomme": [5.99, 4.99, 4.99, 4.99, 4.99],
      "noel-bonhomme:m": [9.99, 8.99, 7.99, 6.99, 6.99],
      "noel-bonhomme:l": [11.99, 9.99, 8.99, 8.99, 8.99],
      "c-coeurduo": [6.49, 4.99, 4.99, 4.99, 4.99],
      "c-coeurduo:m": [6.99, 5.49, 4.99, 4.99, 4.99],
      "c-coeurduo:l": [7.99, 6.49, 5.49, 5.49, 5.49],
      "c-coeur": [5.99, 4.49, 4.49, 4.49, 4.49],
      "c-coeur:m": [5.99, 4.99, 4.49, 4.49, 4.49],
      "c-coeur:l": [8.49, 6.99, 6.99, 6.99, 6.99],
      "c-duo": [7.99, 6.99, 5.99, 5.99, 5.99],
      "c-lampe": [12.99, 11.49, 11.49, 11.49, 9.49],
      "c-lampe:m": [15.49, 13.99, 12.49, 12.49, 12.49],
      "c-lampe:l": [18.49, 14.99, 13.49, 13.49, 13.49],
      "c-magnet": [3.99, 2.99, 2.99, 2.39, 2.39],
      "c-magnet:m": [4.99, 3.99, 3.99, 2.99, 2.99],
      "c-magnet:l": [5.99, 4.99, 4.99, 4.99, 3.99],
      "c-magnetcoeur": [3.99, 2.39, 2.39, 2.39, 2.09],
      "c-magnetcoeur:m": [5.99, 4.49, 4.49, 4.49, 4.49],
      "c-magnetcoeur:l": [5.99, 4.99, 4.49, 4.49, 4.49],
      "j-puzzle": [6.99, 5.99, 5.99, 5.99, 5.99],
      "j-laby": [8.99, 7.99, 7.99, 7.99, 7.99],
      "j-animal": [6.99, 5.99, 5.99, 5.99, 5.99],
      "j-toupie": [5.99, 4.99, 4.99, 4.99, 4.99],
      "noel-etiquette": [3.99, 2.39, 2.29, 2.19, 2.19],
      "noel-etiquette:m": [4.99, 3.99, 3.99, 2.99, 2.99],
      "noel-etiquette:l": [6.99, 5.99, 4.99, 4.99, 4.99],
      "noel-cimier": [11.99, 10.99, 9.99, 9.99, 8.99],
      "g-casque": [13.99, 12.99, 10.99, 10.99, 9.99],
      "g-manette": [10.99, 9.99, 9.99, 8.99, 8.99],
      "marque-page": [3.99, 2.99, 2.99, 2.39, 2.39],
      "prenom-volume": [8.99, 7.99, 6.99, 5.99, 5.99],
      "prenom-volume:m": [10.99, 9.99, 9.99, 8.99, 8.99],
      "prenom-volume:l": [11.99, 10.99, 9.99, 9.99, 8.99],
      tirelire: [13.99, 12.99, 10.99, 10.99, 9.99],
      "lampe-moire": [29.99, 28.99, 27.99, 26.99, 25.99],
      "lampe-moire:d": [39.99, 38.99, 37.99, 36.99, 35.99],
      vase: [11.99, 10.99, 9.99, 9.99, 8.99],
      "vase:m": [16.99, 15.99, 14.99, 13.99, 12.99],
      "vase:l": [22.99, 21.99, 19.99, 18.99, 17.99],
      "c-nounours": [15.99, 14.99, 13.99, 12.99, 12.99],
      "c-nounours-ballon": [17.99, 16.99, 15.99, 15.99, 14.99],
    };
  function oo(e) {
    return e < 3 ? Math.max(0.49, +(Math.round(e * 10) / 10 - 0.01).toFixed(2)) : +(Math.round(e + 0.01) - 0.01).toFixed(2);
  }
  function ro(e, t) {
    if (e < 3) return oo(e);
    var n = Math.floor(e + 0.01) - 0.01,
      o = Math.ceil(e + 0.01) - 0.01,
      r = [n, o].filter(function (u) {
        return u > 0.5;
      }),
      a;
    return (
      r.sort(function (u, s) {
        return Math.abs(u - e) - Math.abs(s - e);
      }),
      (a = r[0]),
      t && (a > t * 1.2 && (a = n), a < t * 0.92 && o <= t * 1.2 && (a = o)),
      +a.toFixed(2)
    );
  }
  function ao(e) {
    var t = e[0],
      n = e[1],
      o = t - n,
      r = t,
      a = n;
    o > 0.6 && ((r = t - o * 0.06), (a = n + o * 0.15));
    var u = a - n,
      s = [0.5, 0.35, 0.25],
      l = [r, a],
      m;
    for (m = 2; m < e.length; m++) l.push(e[m] + u * s[Math.min(m - 2, 2)]);
    var p = l.map(function (d, c) {
      return ro(d, e[c]);
    });
    for (m = 1; m < p.length; m++) p[m] = Math.min(p[m], p[m - 1]);
    return p;
  }
  var Y = {
    litho: [
      { k: "s", l: "Petit", d: "10 × 8 cm" },
      { k: "m", l: "Moyen", d: "15 × 10 cm" },
      { k: "l", l: "Grand", d: "20 × 15 cm" },
    ],
    "litho-lampe": [
      { k: "s", l: "Petit", d: "10 × 8 cm" },
      { k: "m", l: "Moyen", d: "15 × 10 cm" },
      { k: "l", l: "Grand", d: "20 × 15 cm" },
    ],
    "noel-boule": [
      { k: "s", l: "Petite", d: "Ø 30 mm" },
      { k: "m", l: "Moyenne", d: "Ø 45 mm" },
      { k: "l", l: "Grande", d: "Ø 60 mm" },
    ],
    "noel-etoile": [
      { k: "s", l: "Petite", d: "76 mm" },
      { k: "m", l: "Moyenne", d: "10 cm" },
      { k: "l", l: "Grande", d: "13 cm" },
    ],
    "noel-sapin": [
      { k: "s", l: "Petit", d: "79 mm" },
      { k: "m", l: "Moyen", d: "10 cm" },
      { k: "l", l: "Grand", d: "13 cm" },
    ],
    "noel-bonhomme": [
      { k: "s", l: "Petit", d: "6,5 cm" },
      { k: "m", l: "Moyen", d: "9 cm" },
      { k: "l", l: "Grand", d: "12,5 cm" },
    ],
    "c-coeurduo": [
      { k: "s", l: "Petit", d: "5 cm" },
      { k: "m", l: "Moyen", d: "6,5 cm" },
      { k: "l", l: "Grand", d: "8 cm" },
    ],
    "c-coeur": [
      { k: "s", l: "Petit", d: "7 cm" },
      { k: "m", l: "Moyen", d: "9 cm" },
      { k: "l", l: "Grand", d: "11 cm" },
    ],
    "c-lampe": [
      { k: "s", l: "Petite", d: "8 cm" },
      { k: "m", l: "Moyenne", d: "10 cm" },
      { k: "l", l: "Grande", d: "12 cm" },
    ],
    "c-magnet": [
      { k: "s", l: "Petit", d: "5,5 cm" },
      { k: "m", l: "Moyen", d: "7 cm" },
      { k: "l", l: "Grand", d: "9 cm" },
    ],
    "c-magnetcoeur": [
      { k: "s", l: "Petit", d: "5 cm" },
      { k: "m", l: "Moyen", d: "6,5 cm" },
      { k: "l", l: "Grand", d: "8 cm" },
    ],
    "noel-etiquette": [
      { k: "s", l: "Petite", d: "72 mm" },
      { k: "m", l: "Moyenne", d: "9,5 cm" },
      { k: "l", l: "Grande", d: "12 cm" },
    ],
    "noel-cadeau": [
      { k: "s", l: "Petite", d: "10 cm" },
      { k: "m", l: "Moyenne", d: "14 cm" },
      { k: "l", l: "Grande", d: "18 cm" },
    ],
    "noel-boule-logo": [
      { k: "s", l: "Petite", d: "Ø 30 mm" },
      { k: "m", l: "Moyenne", d: "Ø 45 mm" },
      { k: "l", l: "Grande", d: "Ø 60 mm" },
    ],
    "logo-pc": [
      { k: "s", l: "Petit", d: "18 mm" },
      { k: "m", l: "Moyen", d: "27 mm" },
      { k: "l", l: "Grand", d: "40 mm" },
    ],
    "logo-resine": [
      { k: "s", l: "Petit", d: "cube 4 cm" },
      { k: "m", l: "Moyen", d: "cube 6 cm" },
      { k: "l", l: "Grand", d: "cube 8 cm" },
    ],
    "logo-simple": [
      { k: "s", l: "Petit", d: "30 mm" },
      { k: "m", l: "Moyen", d: "50 mm" },
      { k: "l", l: "Grand", d: "80 mm" },
    ],
    "prenom-volume": [
      { k: "s", l: "Petit", d: "10 cm de large" },
      { k: "m", l: "Moyen", d: "14 cm" },
      { k: "l", l: "Grand", d: "17 cm" },
    ],
    "lampe-moire": [
      { k: "f", l: "Flamme", d: "arrondie" },
      { k: "d", l: "Droite", d: "en cylindre" },
    ],
    vase: [
      { k: "s", l: "Petit", d: "12 cm de haut" },
      { k: "m", l: "Moyen", d: "18 cm" },
      { k: "l", l: "Grand", d: "24 cm" },
    ],
  };
  function nn(e, t) {
    if (e === "creation") return String(t || "");
    var n = Y[e];
    if (!n) return "";
    for (var o = 0; o < n.length; o++) if (n[o].k === t) return t;
    return n[0].k;
  }
  function O(e, t) {
    if (e === "creation") return "creation:" + t;
    var n = Y[e];
    return n && t && t !== n[0].k ? e + ":" + t : e;
  }
  function so(e) {
    var t = /([0-9]+(?:,[0-9]+)?)\s*(mm|cm)/.exec(e || "");
    if (!t) return 0;
    var n = parseFloat(t[1].replace(",", "."));
    return t[2] === "cm" ? n * 10 : n;
  }
  function io(e, t) {
    var n = Y[e];
    if (!n || !t) return 1;
    var o = 0,
      r = 0;
    return (
      n.forEach(function (a) {
        var u = so(a.d);
        (u > o && (o = u), a.k === t && (r = u));
      }),
      o && r ? 0.7 + 0.3 * Math.max(0.3, Math.min(1, r / o)) : 1
    );
  }
  function kt(e, t) {
    var n = Y[e];
    if (!n) return "";
    for (var o = 0; o < n.length; o++) if (n[o].k === t) return n[o].l + " (" + n[o].d + ")";
    return "";
  }
  function L(e) {
    return e.toFixed(2).replace(".", ",") + " €";
  }
  function Lt(e) {
    var t = 0;
    return (
      ye.forEach(function (n, o) {
        e >= n && (t = o);
      }),
      t
    );
  }
  function Q(e, t) {
    var n = B[e];
    return n ? n[Lt(t)] : null;
  }
  var $e = {
      restaurant: {
        n: "un restaurant",
        say: "C’est pour un restaurant.",
        prep: [
          ["chevalet", 12],
          ["sous-verre", 100],
        ],
      },
      bureau: {
        n: "des bureaux",
        say: "C’est pour nos bureaux.",
        prep: [
          ["plaque", 8],
          ["badge", 20],
        ],
      },
      club: {
        n: "un club",
        say: "C’est pour un club ou une association.",
        prep: [
          ["porte-cles", 48],
          ["plaque", 4],
        ],
      },
      commerce: {
        n: "un commerce",
        say: "C’est pour un commerce.",
        prep: [
          ["qr", 1],
          ["porte-cles", 50],
        ],
      },
      evenement: {
        n: "un événement",
        say: "C’est pour un événement.",
        prep: [
          ["badge", 30],
          ["porte-cles", 50],
        ],
      },
      cadeaux: {
        n: "des cadeaux d’entreprise",
        say: "C’est pour des cadeaux d’entreprise.",
        prep: [
          ["porte-cles", 50],
          ["pot", 20],
        ],
      },
      hotel: {
        n: "un hôtel",
        say: "C’est pour un hôtel ou des chambres d’hôtes.",
        prep: [
          ["hotel-chambre", 20],
          ["hotel-dnd", 20],
          ["hotel-signal", 4],
        ],
      },
      mode: {
        n: "une boutique de mode",
        say: "C’est pour une boutique de vêtements (prêt-à-porter).",
        prep: [
          ["sep-taille", 10],
          ["clip-cintre", 50],
        ],
      },
      autre: { n: "", say: "", prep: [] },
    },
    g = (window.A77 = { FIL: C, col: j, CAT: h, stills: {}, modal: !1 });
  g.tidy = ao;
  var et = [
      { k: "moderne", n: "Moderne", css: '"Schibsted Grotesk", system-ui, sans-serif' },
      { k: "arrondie", n: "Arrondie", css: 'Fredoka, "Schibsted Grotesk", sans-serif' },
      { k: "classique", n: "Classique", css: '"Roboto Slab", Georgia, serif' },
      { k: "manuscrite", n: "Manuscrite", css: "Pacifico, cursive" },
      { k: "enseigne", n: "Enseigne", css: "Bungee, Impact, sans-serif" },
    ],
    tt = {};
  et.forEach(function (e) {
    tt[e.k] = e;
  });
  function qe(e) {
    return tt[e] && e !== "moderne" ? e : "";
  }
  var on = { 1: "étoile et houx", 2: "flocons", 3: "sapin" };
  function Ue(e, t) {
    return e === "noel-boule" && on[t] ? String(t) : "";
  }
  function nt(e, t) {
    return e === "noel-boule" ? ", design " + on[Ue(e, t) || "1"] : "";
  }
  function ot(e) {
    return tt[e] ? tt[e].n.toLowerCase() : "";
  }
  g.FONTS = et;
  var uo = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    lo = window.matchMedia("(max-width: 759px)"),
    q = "\xA0";
  function i(e) {
    return document.getElementById(e);
  }
  function E(e, t) {
    return Array.prototype.slice.call((t || document).querySelectorAll(e));
  }
  function rt(e) {
    return e.charAt(0).toUpperCase() + e.slice(1);
  }
  function ie(e) {
    var t = e.split("-");
    return rt(j(t[0]).n) + " et " + j(t[1]).n;
  }
  function de(e) {
    var t = e.split("-");
    return j(t[0]).n + " et " + j(t[1]).n;
  }
  function K(e) {
    if (typeof e != "string") return !1;
    var t = e.split("-");
    return t.length === 2 && ne(t[0]) && ne(t[1]);
  }
  function D(e, t, n) {
    return e + " " + (e > 1 ? n : t);
  }
  function xe(e, t) {
    var n = z(t),
      o = h[e] || {};
    return (o.qmin && (n = Math.max(o.qmin, n)), o.qmax && (n = Math.min(o.qmax, n)), n);
  }
  function z(e) {
    var t = parseInt(e, 10);
    return isNaN(t) ? 1 : Math.max(1, Math.min(9999, t));
  }
  function oe(e) {
    var t = i(e);
    return t ? t.value.trim() : "";
  }
  function f(e, t, n) {
    var o = document.createElement(e);
    return (
      t &&
        Object.keys(t).forEach(function (r) {
          var a = t[r];
          a == null || a === !1 || (r === "text" ? (o.textContent = a) : r === "html" ? (o.innerHTML = a) : o.setAttribute(r, a === !0 ? "" : a));
        }),
      (n || []).forEach(function (r) {
        r && o.appendChild(typeof r == "string" ? document.createTextNode(r) : r);
      }),
      o
    );
  }
  function Ae(e, t) {
    return '<svg class="' + (t || "i") + '" aria-hidden="true"><use href="#' + e + '"/></svg>';
  }
  function co(e) {
    return f("span", { class: "todo", text: e });
  }
  function mo(e) {
    if (e)
      try {
        e.focus({ preventScroll: !0 });
      } catch (t) {
        e.focus();
      }
  }
  ((g.setImg = function (e, t) {
    var n = e.querySelector("img.still");
    if ((n || ((n = new Image()), (n.className = "still"), (n.alt = ""), (n.decoding = "async"), e.appendChild(n)), n.getAttribute("src") === t)) {
      e.classList.add("has-img");
      return;
    }
    ((n.onload = function () {
      e.classList.add("has-img");
    }),
      (n.src = t));
  }),
    (g.applyStills = function (e) {
      E("[data-still]", e).forEach(function (t) {
        var n = g.stills[t.getAttribute("data-still")];
        n && g.setImg(t, n);
      });
    }));
  var at = i("toast"),
    po = i("toast-t"),
    rn = i("toast-a"),
    Et = i("toast-b"),
    an = 0,
    st = null,
    Ct = !1;
  function R(e, t) {
    po.textContent = e;
    var n = t && typeof t == "object";
    ((st = n ? t.fn : null),
      (Et.hidden = !n),
      n && (Et.textContent = t.label),
      (rn.hidden = n || t === !1 || Ct),
      at.classList.remove("off"),
      clearTimeout(an),
      (an = setTimeout(
        function () {
          (at.classList.add("off"), (st = null));
        },
        n ? 5200 : 3600,
      )));
  }
  (rn.addEventListener("click", function () {
    at.classList.add("off");
  }),
    Et.addEventListener("click", function () {
      var e = st;
      ((st = null), at.classList.add("off"), e && e());
    }));
  function wt() {
    var e = !!document.querySelector("dialog[open]");
    if (e !== g.modal) {
      g.modal = e;
      try {
        document.dispatchEvent(new CustomEvent("a77:modal"));
      } catch (t) {}
    }
  }
  var Ie = 0,
    it = 0,
    or = !1,
    sn = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Oe(e) {
    if ((e._ct && (clearTimeout(e._ct), (e._ct = 0), e.classList.remove("closing", "closing-up")), !e.open)) {
      typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", "");
      try {
        (history.pushState({ a77d: 1 }, "", location.href), Ie++);
      } catch (t) {}
      wt();
    }
  }
  function un(e) {
    ((e._ct = 0), e.classList.remove("closing", "closing-up"), typeof e.close == "function" ? e.open && e.close() : e.removeAttribute("open"), wt());
  }
  function Z(e) {
    if (!(!e.open || e._ct)) {
      if (sn) {
        un(e);
        return;
      }
      var t = getComputedStyle(e),
        n = /(^|,\s*)up(,|$)/.test(t.animationName);
      (e.classList.add(n ? "closing-up" : "closing"),
        (e._ct = setTimeout(function () {
          un(e);
        }, 190)));
    }
  }
  function fo(e) {
    var t = e && e.target;
    if ((wt(), t && t._pop)) {
      t._pop = !1;
      return;
    }
    if (Ie > 0) {
      (Ie--, it++);
      try {
        history.back();
      } catch (n) {
        it = 0;
      }
    }
  }
  (window.addEventListener("popstate", function () {
    if (it > 0) {
      it--;
      return;
    }
    var e = E("dialog[open]"),
      t = e[e.length - 1];
    t && (Ie > 0 && Ie--, (t._pop = !0), Z(t));
  }),
    E("dialog").forEach(function (e) {
      (e.addEventListener("close", fo),
        e.addEventListener("cancel", function (t) {
          sn || (t.preventDefault(), Z(e));
        }),
        e.addEventListener("click", function (t) {
          t.target === e && !e.classList.contains("menu") && Z(e);
        }));
    }));
  function re(e, t) {
    var n = e.closest(".fld, .f") || e.parentNode,
      o = e.id + "-err",
      r = document.getElementById(o);
    if (!t) {
      (r && (r.hidden = !0), e.removeAttribute("aria-invalid"), e.removeAttribute("aria-describedby"));
      return;
    }
    (r || ((r = document.createElement("span")), (r.id = o), (r.className = "ferr"), r.setAttribute("role", "alert"), n.appendChild(r)),
      (r.textContent = t),
      (r.hidden = !1),
      e.setAttribute("aria-invalid", "true"),
      e.setAttribute("aria-describedby", o));
  }
  function ut(e, t) {
    var n = f("div", { class: "cpick", hidden: !0 }),
      o = { a: "jaune", b: "noir" },
      r = f("button", { type: "button", class: "cmore", text: "Autres couleurs" });
    r.setAttribute("aria-expanded", "false");
    function a(m, p) {
      var d = f("div", { class: "cp-row", role: "group", "aria-label": p }),
        c = [];
      d.appendChild(f("span", { class: "cp-t", text: p }));
      var v = f("div", { class: "cp-sw" });
      G.forEach(function (A) {
        var M = f("button", { type: "button", class: "cp-b", title: C[A].n, style: "background:" + C[A].hex, "data-k": A, "aria-pressed": "false" }, [
          f("span", { class: "sr", text: C[A].n }),
        ]);
        (M.addEventListener("click", function () {
          l(m, A);
        }),
          v.appendChild(M),
          c.push(M));
      });
      var k = f("input", { type: "color", "aria-label": "Autre couleur pour : " + p, value: "#ff4d6d" });
      return (
        k.addEventListener("input", function () {
          l(m, k.value.slice(1).toLowerCase());
        }),
        v.appendChild(f("label", { class: "cp-b cp-c", title: "Autre couleur…" }, [f("span", { text: "+" }), k])),
        d.appendChild(v),
        (d._sw = c),
        d
      );
    }
    var u = { a: a("a", "Fond"), b: a("b", "Texte et relief") };
    (n.appendChild(u.a), n.appendChild(u.b));
    function s() {
      ["a", "b"].forEach(function (m) {
        u[m]._sw.forEach(function (p) {
          p.setAttribute("aria-pressed", String(p.getAttribute("data-k") === o[m]));
        });
      });
    }
    function l(m, p) {
      ((o[m] = p), s());
      var d = o.a + "-" + o.b,
        c = e.querySelector(".cust");
      c && c.remove();
      var v = t.mk(d);
      (v.classList.add("cust"), e.insertBefore(v, r));
      var k = v.querySelector("input");
      ((k.checked = !0), k.dispatchEvent(new Event("change", { bubbles: !0 })));
    }
    ((e._setCombo = function (m) {
      var p = m.split("-");
      ((o.a = p[0]), (o.b = p[1]), l("b", p[1]));
    }),
      r.addEventListener("click", function () {
        var m = n.hidden;
        if (m) {
          var p = e.querySelector("input[type=radio]:checked");
          if (p && K(p.value)) {
            var d = p.value.split("-");
            ((o.a = d[0]), (o.b = d[1]));
          }
          s();
        }
        ((n.hidden = !m), r.setAttribute("aria-expanded", String(m)));
      }),
      e.appendChild(f("span", { class: "cbr", "aria-hidden": "true" })),
      e.appendChild(r),
      e.parentNode.insertBefore(n, e.nextSibling));
  }
  var ke,
    P = i("maker"),
    W = i("hero-text"),
    vo = i("hero-count"),
    bo = i("combo-name"),
    Le = i("hero-text2"),
    Re = i("hero-field2"),
    ln = /^(coeurduo|duo)$/;
  function F(e) {
    return String(e || "")
      .replace(/&/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function cn() {
    return Re && !Re.hidden ? (F(W.value) || "LÉA") + " & " + (F(Le.value) || "NOÉ") : W.value;
  }
  g.heroFull = cn;
  var lt = i("mk-sz"),
    St = i("mk-sz-seg"),
    Pt = "";
  function ho() {
    if (!(!lt || !ke)) {
      var e = P.querySelector('input[name="obj"]:checked'),
        t = e ? ke[e.value] : "",
        n = t && Y[t];
      if (!n) {
        ((lt.hidden = !0), (Pt = ""));
        return;
      }
      (Pt !== t &&
        ((Pt = t),
        Array.prototype.slice.call(St.querySelectorAll("input,label")).forEach(function (o) {
          o.remove();
        }),
        n.forEach(function (o, r) {
          var a = document.createElement("input");
          ((a.type = "radio"), (a.name = "msz"), (a.id = "msz-" + r), (a.value = o.k), r || (a.checked = !0));
          var u = document.createElement("label");
          (u.setAttribute("for", "msz-" + r), (u.innerHTML = "<b>" + o.l + "</b><small>" + o.d + "</small>"), St.appendChild(a), St.appendChild(u));
        })),
        (lt.hidden = !1));
    }
  }
  var jt = i("mk-fo");
  jt &&
    et.forEach(function (e, t) {
      var n = document.createElement("input");
      ((n.type = "radio"), (n.name = "mfo"), (n.id = "mfo-" + e.k), (n.value = e.k), t || (n.checked = !0));
      var o = document.createElement("label");
      (o.setAttribute("for", n.id), (o.textContent = e.n), (o.style.fontFamily = e.css), jt.appendChild(n), jt.appendChild(o));
    });
  function dn() {
    var e = P.querySelector('input[name="mfo"]:checked');
    return e ? qe(e.value) : "";
  }
  var ct = i("mk-dg-row");
  function mn() {
    var e = P.querySelector('input[name="mdg"]:checked');
    return e && ct && !ct.hidden ? e.value : "";
  }
  function pn() {
    var e = P.querySelector('input[name="msz"]:checked');
    return e && !lt.hidden ? e.value : "";
  }
  ((g.syncMaker = function () {
    ho();
    var e = P.querySelector('input[name="obj"]:checked');
    ct && (ct.hidden = !(e && e.value === "boule"));
    var t = !!(e && ln.test(e.value));
    if (Re && Re.hidden === t) {
      Re.hidden = !t;
      var n = document.querySelector('label[for="hero-text"] .fl');
      n && t && (n.textContent = "Prénom 1");
    }
    if (e) {
      var o = e.closest(".cat-noel, .cat-couple, .cat-jouet, .cat-objet"),
        r = o ? (o.className.match(/cat-(noel|couple|jouet|objet)/) || [])[1] : "";
      if (r && P.getAttribute("data-cat") !== r) {
        P.setAttribute("data-cat", r);
        var a = i("c-" + r);
        a && (a.checked = !0);
      }
    }
    (e && ((W.maxLength = t ? (e.value === "duo" ? 10 : 8) : (g.TEXTML || {})[e.value] || 18), Le && (Le.maxLength = W.maxLength)),
      typeof pe == "function" && pe(),
      (vo.textContent = W.value.length + "/" + W.maxLength));
    var u = P.querySelector('input[name="combo"]:checked');
    u && (bo.textContent = ie(u.value));
  }),
    P.addEventListener("change", function (e) {
      var t = e.target;
      if (!(!t || t.name !== "cat")) {
        var n = P.querySelector(".cat-" + t.value + ' input[name="obj"]');
        (P.setAttribute("data-cat", t.value), n && ((n.checked = !0), n.dispatchEvent(new Event("change", { bubbles: !0 }))));
      }
    }),
    P.addEventListener("input", g.syncMaker),
    P.addEventListener("change", g.syncMaker),
    P.addEventListener("submit", function (e) {
      (e.preventDefault(), W.blur());
    }),
    (function () {
      var e = P.querySelector('input[name="combo"]').closest(".chips");
      ut(e, {
        mk: function (t) {
          var n = t.split("-"),
            o = document.createElement("span");
          return (
            (o.className = "sw"),
            (o.innerHTML =
              '<input type="radio" name="combo" id="c-cust" value="' +
              t +
              '"><label for="c-cust" style="--a:' +
              j(n[0]).hex +
              ";--b:" +
              j(n[1]).hex +
              '" title="' +
              ie(t) +
              '"><span class="sr">' +
              ie(t) +
              "</span></label>"),
            o
          );
        },
      });
    })(),
    g.syncMaker(),
    (g.setSpec = function (e, t, n) {
      ((i("spec-dims").textContent = e),
        (i("spec-fit-t").textContent = t
          ? /^(coeurduo|coeur|duo|lampe|magnet|magnetcoeur|jpuzzle|jlaby|janimal|jtoupie)$/.test(n)
            ? "texte réduit pour tenir sur l’objet"
            : n === "boule" || n === "bonhomme" || n === "etoile" || n === "sapin" || n === "etiquette"
              ? "texte réduit pour tenir sur la déco"
              : n === "coaster"
                ? "texte réduit pour tenir sur le sous-verre"
                : "texte réduit pour rester à 13" + q + "cm de long"
          : "prêt à imprimer"));
    }),
    (ke = {
      keychain: "porte-cles",
      medal: "medaille",
      plaque: "plaque",
      coaster: "sous-verre",
      boule: "noel-boule",
      bonhomme: "noel-bonhomme",
      etoile: "noel-etoile",
      sapin: "noel-sapin",
      etiquette: "noel-etiquette",
      coeurduo: "c-coeurduo",
      coeur: "c-coeur",
      duo: "c-duo",
      lampe: "c-lampe",
      magnet: "c-magnet",
      magnetcoeur: "c-magnetcoeur",
      jpuzzle: "j-puzzle",
      jlaby: "j-laby",
      janimal: "j-animal",
      jtoupie: "j-toupie",
    }));
  var me = i("want"),
    Nt = i("want-t"),
    dt = 0;
  function go() {
    var e = P.querySelector('input[name="obj"]:checked');
    return e ? e.value : "keychain";
  }
  function pe() {
    if (!(!me || !ke || !U || me.classList.contains("ok"))) {
      var e = ke[go()],
        t = O(e, pn());
      Nt.textContent = U[e] && Se === "part" && B[t] ? "Ajouter au panier · " + L(B[t][0]) : "Ajouter à mon devis";
    }
  }
  (P.addEventListener("change", pe),
    me.addEventListener("click", function () {
      var e = P.querySelector('input[name="obj"]:checked'),
        t = P.querySelector('input[name="combo"]:checked'),
        n = ke[e ? e.value : "keychain"],
        o = cn().trim();
      if (U[n] && Se === "part") {
        (Kt(n, { text: o || "LÉA", combo: t ? t.value : "", qty: 1, sz: pn(), fo: dn(), dg: mn() }),
          R("Dans votre panier" + q + ": " + h[n].one + (o ? " «" + q + o + q + "»" : ""), {
            label: "Voir le panier",
            fn: function () {
              Oe(i("cart"));
            },
          }),
          me.classList.add("ok"),
          (Nt.textContent = "Ajouté au panier"),
          clearTimeout(dt),
          (dt = setTimeout(function () {
            (me.classList.remove("ok"), pe());
          }, 1800)));
        return;
      }
      var r = Je(n, { text: o, combo: t ? t.value : "", fo: dn(), dg: mn() });
      (R("Dans votre devis" + q + ": " + D(r.qty, h[n].one, h[n].many) + (r.text ? " «" + q + r.text + q + "»" : "")),
        me.classList.add("ok"),
        (Nt.textContent = "Ajouté à votre devis"),
        clearTimeout(dt),
        (dt = setTimeout(function () {
          (me.classList.remove("ok"), pe());
        }, 1800)));
    }));
  var x = [],
    ue = !0;
  function J(e) {
    for (var t = 0; t < x.length; t++) if (x[t].id === e) return x[t];
    return null;
  }
  function Je(e, t, n) {
    t = t || {};
    var o = J(e);
    return (
      o
        ? (t.qty && (o.qty = Math.max(o.qty, z(t.qty))),
          t.text && ((o.text = t.text), (o.fo = qe(t.fo)), (o.dg = Ue(e, t.dg))),
          K(t.combo) && (o.combo = t.combo))
        : (x.length || (ue = !!t.fromPicks),
          (o = { id: e, qty: z(t.qty || h[e].q), text: t.text || "", combo: K(t.combo) ? t.combo : "libre", fo: qe(t.fo), dg: Ue(e, t.dg) }),
          x.push(o)),
      n || H(!0),
      o
    );
  }
  function yo(e) {
    ((x = x.filter(function (t) {
      return t.id !== e;
    })),
      H(!0));
  }
  function zt(e) {
    for (var t = -1, n = 0; n < x.length; n++) x[n].id === e && (t = n);
    if (!(t < 0)) {
      var o = x[t],
        r = h[e];
      (yo(e),
        R("Retiré du devis" + q + ": " + r.many, {
          label: "Annuler",
          fn: function () {
            J(e) || (x.length || (ue = !1), x.splice(Math.min(t, x.length), 0, o), H(!0), R("Remis dans votre devis" + q + ": " + D(o.qty, r.one, r.many), !1));
          },
        }));
    }
  }
  function H(e) {
    (e && An(), Cn(), Mt());
  }
  var fn = "nomeo-devis-v1",
    vn = ["q-name", "q-org", "q-city", "q-date", "q-tel", "q-email", "q-more"],
    bn = 0;
  function Mt() {
    (clearTimeout(bn),
      (bn = setTimeout(function () {
        try {
          var e = {};
          (vn.forEach(function (t) {
            e[t] = i(t).value;
          }),
            (e.logo = i("q-logo").checked),
            (e.aud = mt()),
            localStorage.setItem(fn, JSON.stringify({ sel: x, f: e })));
        } catch (t) {}
      }, 250)));
  }
  function qo() {
    try {
      var e = JSON.parse(localStorage.getItem(fn) || "null");
      if (!e) return;
      (Array.isArray(e.sel) &&
        e.sel.forEach(function (t) {
          !t ||
            !h[t.id] ||
            J(t.id) ||
            x.push({ id: t.id, qty: z(t.qty), text: typeof t.text == "string" ? t.text.slice(0, 60) : "", combo: K(t.combo) ? t.combo : "libre" });
        }),
        e.f &&
          (vn.forEach(function (t) {
            typeof e.f[t] == "string" && !i(t).value && (i(t).value = e.f[t]);
          }),
          e.f.logo && (i("q-logo").checked = !0),
          typeof e.f.aud == "string" && $e[e.f.aud] && hn(e.f.aud)));
    } catch (t) {}
  }
  function mt() {
    var e = document.querySelector('input[name="q-aud"]:checked');
    return e ? e.value : "";
  }
  function hn(e) {
    var t = i("qa-" + e);
    t && (t.checked = !0);
  }
  function Dt(e) {
    return e
      .map(function (t) {
        return D(t[1], h[t[0]].one, h[t[0]].many);
      })
      .join(" et ");
  }
  var gn = i("aud-tip"),
    xo = i("aud-tip-t"),
    Ao = i("aud-tip-b");
  function yn() {
    var e = $e[mt()],
      t = e
        ? e.prep.filter(function (n) {
            return !J(n[0]);
          })
        : [];
    ((gn.hidden = !e || !e.prep.length || !t.length || x.length >= 3),
      gn.hidden || (xo.textContent = "Pour " + e.n + ", on conseille souvent " + Dt(e.prep) + "."));
  }
  function qn(e) {
    var t = $e[e];
    if (t)
      return (
        hn(e),
        t.prep.forEach(function (n) {
          Je(n[0], { qty: n[1] }, !0);
        }),
        H(!0),
        t
      );
  }
  Ao.addEventListener("click", function () {
    var e = qn(mt());
    e && R("Dans votre devis" + q + ": " + Dt(e.prep), !1);
  });
  var X = i("sel"),
    ko = i("sel-empty"),
    Tt = i("add-more"),
    Be = i("picks");
  function Vt(e) {
    if (e.id === "autre") return "À décrire dans les précisions";
    var t = e.combo && e.combo !== "libre";
    return e.text && t
      ? "«" + q + e.text + q + "» · " + de(e.combo)
      : e.text
        ? "«" + q + e.text + q + "» · couleurs à voir ensemble"
        : t
          ? ie(e.combo) + " · texte à préciser"
          : "Texte et couleurs à voir ensemble";
  }
  (function () {
    var e = i("tarifs-body");
    e &&
      ["porte-cles", "sous-verre", "plaque"].forEach(function (t) {
        var n = f("tr", {}, [f("th", { scope: "row", text: h[t].s })]);
        (B[t].forEach(function (o) {
          n.appendChild(f("td", { text: o.toFixed(2).replace(".", ",") }));
        }),
          e.appendChild(n));
      });
  })();
  function Lo(e, t) {
    var n = e.id,
      o = h[n],
      r = f("li", { class: "line", "data-id": n });
    (r.appendChild(f("span", { class: "th", "aria-hidden": "true", "data-still": n === "autre" ? null : n, html: Ae(o.ico, "ico") })),
      r.appendChild(
        f("div", { class: "line-main" }, [
          f("b", { class: "line-t", text: o.s }),
          f("span", { class: "line-sum", text: Vt(e) }),
          f("span", { class: "line-price" }),
        ]),
      ));
    var a = f("input", { type: "number", id: "q-qty-" + n, inputmode: "numeric", min: "1", max: "9999", "aria-label": "Quantité, " + o.many });
    a.value = String(e.qty);
    var u = f("div", { class: "line-ctl" }, [
      f("div", { class: "stepper sm", role: "group", "aria-label": "Quantité, " + o.many }, [
        f("button", { type: "button", "data-d": "-1", "aria-label": "Une de moins", text: "−" }),
        a,
        f("button", { type: "button", "data-d": "1", "aria-label": "Une de plus", text: "+" }),
      ]),
    ]);
    if (
      (n !== "autre" &&
        u.appendChild(f("button", { type: "button", class: "line-edit", "aria-expanded": String(!!t), "aria-controls": "ed-" + n, text: "Personnaliser" })),
      r.appendChild(u),
      r.appendChild(f("button", { type: "button", class: "line-del", "aria-label": "Retirer du devis" + q + ": " + o.many, html: Ae("i-x") })),
      n !== "autre")
    ) {
      var s = f("div", { class: "line-ed", id: "ed-" + n, hidden: !t }),
        l = f("input", {
          type: "text",
          id: "q-text-" + n,
          maxlength: "60",
          autocomplete: "off",
          enterkeyhint: "done",
          placeholder: n === "medaille" ? "Ex. Tournoi de printemps 2026" : "Ex. le nom de votre club ou de votre commerce",
        });
      ((l.value = e.text),
        s.appendChild(f("div", { class: "f" }, [f("label", { for: "q-text-" + n, html: 'Texte à imprimer <span class="opt">(facultatif)</span>' }), l])));
      var m = f("div", { class: "chips many", role: "radiogroup", "aria-labelledby": "qc-t-" + n });
      ["libre"].concat(tn).forEach(function (c) {
        var v = "qc-" + n + "-" + c,
          k = f("input", { type: "radio", name: "q-combo-" + n, id: v, value: c });
        k.checked = (e.combo || "libre") === c;
        var A;
        if (c === "libre") A = f("label", { for: v }, [f("span", { text: "À voir ensemble" })]);
        else {
          var M = c.split("-");
          A = f("label", { for: v, title: ie(c), style: "--a:" + j(M[0]).hex + ";--b:" + j(M[1]).hex }, [f("span", { class: "sr", text: ie(c) })]);
        }
        m.appendChild(f("span", { class: "sw" + (c === "libre" ? " free" : "") }, [k, A]));
      });
      var p = function (c) {
        var v = c.split("-"),
          k = "qc-" + n + "-cust",
          A = f("span", { class: "sw" });
        return (
          (A.innerHTML =
            '<input type="radio" name="q-combo-' +
            n +
            '" id="' +
            k +
            '" value="' +
            c +
            '"><label for="' +
            k +
            '" title="' +
            ie(c) +
            '" style="--a:' +
            j(v[0]).hex +
            ";--b:" +
            j(v[1]).hex +
            '"><span class="sr">' +
            ie(c) +
            "</span></label>"),
          A
        );
      };
      if (
        (s.appendChild(f("div", { class: "f" }, [f("span", { class: "fl2", id: "qc-t-" + n, text: "Couleurs" }), m])), K(e.combo) && tn.indexOf(e.combo) < 0)
      ) {
        var d = p(e.combo);
        (d.classList.add("cust"), (d.querySelector("input").checked = !0), m.appendChild(d));
      }
      (ut(m, { mk: p }), r.appendChild(s));
    }
    return r;
  }
  function xn() {
    var e = 0,
      t = !1,
      n = i("sel-total");
    (x.forEach(function (o) {
      var r = X.querySelector('.line[data-id="' + o.id + '"]'),
        a = r && r.querySelector(".line-price"),
        u = Q(o.id, o.qty);
      if (u === null) {
        ((t = !0), a && (a.textContent = "Prix sur devis"));
        return;
      }
      if (((e += u * o.qty), a)) {
        var s = Lt(o.qty),
          l = s < ye.length - 1 ? " · dès " + ye[s + 1] + q + ": " + L(B[o.id][s + 1]) : "";
        a.textContent = L(u) + " la pièce · " + L(u * o.qty) + l;
      }
    }),
      n &&
        ((n.hidden = !x.length),
        (n.textContent = x.length
          ? "Estimation" + q + ": " + L(e) + " TTC" + (t ? " + les objets sur devis" : "") + ". Le prix définitif est confirmé avant toute impression."
          : "")));
  }
  function An() {
    var e = {};
    (E('.line-edit[aria-expanded="true"]', X).forEach(function (n) {
      e[n.closest(".line").getAttribute("data-id")] = !0;
    }),
      (X.textContent = ""),
      x.forEach(function (n) {
        X.appendChild(Lo(n, e[n.id]));
      }),
      g.applyStills(X),
      xn());
    var t = x.length > 0;
    ((ko.hidden = t), (X.hidden = !t), (Tt.hidden = !t), t || (ue = !0), (Be.hidden = t && !ue), kn());
  }
  function kn() {
    var e = !Be.hidden;
    (Tt.setAttribute("aria-expanded", String(e)), (i("add-more-t").textContent = e ? "Masquer la liste" : "Ajouter un objet"));
  }
  (Tt.addEventListener("click", function () {
    ((ue = Be.hidden), (Be.hidden = !ue), kn());
  }),
    X.addEventListener("click", function (e) {
      var t = e.target.closest(".line");
      if (t) {
        var n = t.getAttribute("data-id"),
          o = J(n),
          r;
        if (o) {
          if ((r = e.target.closest("[data-d]")))
            ((o.qty = z(o.qty + parseInt(r.getAttribute("data-d"), 10))), (t.querySelector('input[type="number"]').value = o.qty), H(!1));
          else if ((r = e.target.closest(".line-edit"))) {
            var a = i("ed-" + n),
              u = a.hidden;
            ((a.hidden = !u), r.setAttribute("aria-expanded", String(u)));
          } else if (e.target.closest(".line-del")) {
            var s = t.nextElementSibling || t.previousElementSibling,
              l = s ? s.getAttribute("data-id") : null;
            (zt(n), mo(l ? X.querySelector('.line[data-id="' + l + '"] .line-del') : Be.querySelector(".pk")));
          }
        }
      }
    }),
    X.addEventListener("input", function (e) {
      var t = e.target.closest(".line");
      if (t) {
        var n = J(t.getAttribute("data-id"));
        if (n)
          if (e.target.type === "number") {
            var o = parseInt(e.target.value, 10);
            isNaN(o) || ((n.qty = z(o)), H(!1));
          } else e.target.type === "text" && ((n.text = e.target.value.trim()), (t.querySelector(".line-sum").textContent = Vt(n)), H(!1));
      }
    }),
    X.addEventListener("change", function (e) {
      var t = e.target.closest(".line");
      if (t) {
        var n = J(t.getAttribute("data-id"));
        n &&
          (e.target.type === "radio"
            ? ((n.combo = e.target.value), (t.querySelector(".line-sum").textContent = Vt(n)), H(!1))
            : e.target.type === "number" && ((n.qty = z(e.target.value)), (e.target.value = n.qty), H(!1)));
      }
    }));
  var Eo = i("top-lbl"),
    Ln = i("top-n"),
    En = i("dock-n"),
    Co = i("dock-sub"),
    wo = i("dock-go");
  function Cn() {
    var e = x.length,
      t = 0;
    (x.forEach(function (n) {
      t += n.qty;
    }),
      E("[data-add]").forEach(function (n) {
        var o = !!J(n.getAttribute("data-add"));
        if ((n.setAttribute("aria-pressed", String(o)), n.classList.contains("add-btn"))) {
          var r = n.querySelector("span");
          (n.hasAttribute("data-label") || n.setAttribute("data-label", r.textContent), (r.textContent = o ? "Ajouté" : n.getAttribute("data-label")));
        }
      }),
      (Eo.textContent = "Nous écrire"),
      (Ln.hidden = !0),
      (Ln.textContent = e),
      (En.textContent = e ? D(e, "objet", "objets") : "Devis gratuit"),
      (Co.textContent = e ? D(t, "pièce", "pièces") + " au total" : "sans engagement"),
      (wo.textContent = e ? "Voir mon devis" : "Demander un devis"),
      yn(),
      It());
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add]");
    if (t) {
      var n = t.getAttribute("data-add");
      if (J(n)) zt(n);
      else {
        var o = t.classList.contains("pk");
        o && (ue = !0);
        var r = Je(n, { fromPicks: o });
        R("Dans votre devis" + q + ": " + D(r.qty, h[n].one, h[n].many));
      }
      return;
    }
    var a = e.target.closest("[data-pack]");
    if (a) {
      var u = no[a.getAttribute("data-pack")];
      (u.items.forEach(function (V) {
        Je(V[0], { qty: V[1] }, !0);
      }),
        H(!0),
        R(
          u.n +
            " ajouté" +
            q +
            ": " +
            u.items
              .map(function (V) {
                var At = J(V[0]);
                return D(At.qty, h[V[0]].one, h[V[0]].many);
              })
              .join(", "),
        ));
      var s = a.querySelector("span");
      ((s.textContent = "Pack ajouté"),
        a.setAttribute("aria-pressed", "true"),
        setTimeout(function () {
          ((s.textContent = "Ajouter le pack"), a.removeAttribute("aria-pressed"));
        }, 1800));
      return;
    }
    var l = e.target.closest("[data-prep]");
    if (l) {
      var m = qn(l.getAttribute("data-prep"));
      m && (R("Demande préparée" + q + ": " + Dt(m.prep)), vt("devis"));
      return;
    }
    var p = e.target.closest("[data-show]");
    if (p) {
      (Rt(p.getAttribute("data-show")), vt("objets"));
      return;
    }
    var d = e.target.closest("[data-open]");
    if (d) {
      Ro(d.getAttribute("data-open"));
      return;
    }
    var c = e.target.closest("[data-legal]");
    if (c) {
      Oe(i("legal"));
      var v = c.getAttribute("data-legal"),
        k = v ? i("l-" + v) : null,
        A = i("legal");
      k
        ? setTimeout(function () {
            A.scrollTop = k.offsetTop - 12;
          }, 30)
        : (A.scrollTop = 0);
      return;
    }
    var M = e.target.closest("[data-close]");
    if (M) {
      Z(M.closest("dialog"));
      return;
    }
    var T = e.target.closest("[data-copy]");
    T &&
      Ot(T.getAttribute("data-copy"), function (V) {
        V &&
          (T.classList.add("ok"),
          (T.textContent = "Copié"),
          setTimeout(function () {
            (T.classList.remove("ok"), (T.textContent = "Copier"));
          }, 1600));
      });
  });
  var Ut = i("qform"),
    ae = i("q-msg"),
    So = i("q-subject"),
    Ee = i("send-wa"),
    Fe = i("send-mail"),
    Ce = i("q-copy"),
    wn = Ce.querySelector("span"),
    pt = i("q-state");
  function Sn(e) {
    var t = h[e.id],
      n = D(e.qty, t.one, t.many);
    return e.id === "autre"
      ? n + " (voir les précisions)"
      : (e.text && (n += ", texte «" + q + e.text + q + "»" + (e.fo ? ", police " + ot(e.fo) : "") + nt(e.id, e.dg)),
        e.combo && e.combo !== "libre" && (n += ", en " + de(e.combo)),
        n);
  }
  function Po() {
    return x.length
      ? x.length <= 2
        ? x
            .map(function (e) {
              return D(e.qty, h[e.id].one, h[e.id].many);
            })
            .join(" et ")
        : x.length + " objets personnalisés"
      : "objets personnalisés";
  }
  function jo() {
    var e = oe("q-name"),
      t = oe("q-org"),
      n = oe("q-city"),
      o = ["Bonjour,", ""];
    e && t
      ? o.push("Je suis " + e + " (" + t + (n ? ", " + n : "") + ").")
      : e
        ? o.push("Je suis " + e + (n ? " (" + n + ")" : "") + ".")
        : t && o.push("Je vous écris pour " + t + (n ? " (" + n + ")" : "") + ".");
    var r = $e[mt()];
    if (
      (r && r.say && o.push(r.say),
      x.length
        ? x.length === 1
          ? o.push("Je souhaiterais un devis pour " + Sn(x[0]) + ".")
          : (o.push("Je souhaiterais un devis pour" + q + ":"),
            x.forEach(function (c) {
              o.push("- " + Sn(c));
            }))
        : o.push("Je souhaiterais un devis pour des objets personnalisés."),
      x.length)
    ) {
      (o.push("", "Références pour le fichier 3D" + q + ":"),
        x.forEach(function (c) {
          var v = h[c.id],
            k = c.combo && c.combo !== "libre" && K(c.combo) ? de(c.combo) : "couleurs au choix",
            A = Q(c.id, c.qty);
          o.push(
            "· " +
              (v.ref ? "réf. " + v.ref + " " : "") +
              v.one +
              (v.dims && v.dims !== "sur demande" ? " " + v.dims : "") +
              " · " +
              (c.text ? "texte «" + q + c.text + q + "»" + (c.fo ? " (police " + ot(c.fo) + ")" : "") : "sans texte") +
              nt(c.id, c.dg).replace(", ", " · ") +
              " · " +
              k +
              " · ×" +
              c.qty +
              (A !== null ? " · " + L(A) + " la pièce" : " · sur devis"),
          );
        }));
      var a = 0,
        u = !1;
      (x.forEach(function (c) {
        var v = Q(c.id, c.qty);
        v === null ? (u = !0) : (a += v * c.qty);
      }),
        a && o.push("Estimation" + q + ": " + L(a) + " TTC" + (u ? " + objets sur devis" : "") + "."));
    }
    var s = oe("q-date");
    if (s) {
      var l = s.split("-");
      l.length === 3 && o.push("C’est pour le " + l[2] + "/" + l[1] + "/" + l[0] + ".");
    }
    i("q-logo").checked && o.push("J’ai un logo à vous envoyer.");
    var m = oe("q-more");
    (m && o.push("", m), o.push(""));
    var p = oe("q-tel"),
      d = oe("q-email");
    return (
      p && d
        ? o.push("Vous pouvez me joindre au " + p + " ou à " + d + ".")
        : p
          ? o.push("Vous pouvez me joindre au " + p + ".")
          : d && o.push("Vous pouvez me répondre à " + d + "."),
      o.push("Merci et à bientôt" + q + "!"),
      o.join(`
`)
    );
  }
  function Pn() {
    ((ae.style.height = "auto"), (ae.style.height = ae.scrollHeight + "px"));
  }
  function No() {
    (Ce.classList.remove("ok"), (wn.textContent = "Copier le message"), (pt.textContent = ""));
  }
  function It() {
    xn();
    var e = jo(),
      t = "Demande de devis" + q + ": " + Po();
    ((ae.value = e),
      (So.textContent = t),
      Pn(),
      (i("q-hint").hidden = !!(oe("q-tel") || oe("q-email"))),
      b.whatsapp && (Ee.href = "https://wa.me/" + b.whatsapp + "?text=" + encodeURIComponent(e)),
      b.email &&
        (Fe.href =
          "mailto:" +
          b.email +
          "?subject=" +
          encodeURIComponent(t) +
          "&body=" +
          encodeURIComponent(
            e.replace(
              /\n/g,
              `\r
`,
            ),
          )),
      No());
  }
  function Ot(e, t) {
    try {
      navigator.clipboard && navigator.clipboard.writeText
        ? navigator.clipboard.writeText(e).then(
            function () {
              t(!0);
            },
            function () {
              t(!1);
            },
          )
        : t(!1);
    } catch (n) {
      t(!1);
    }
  }
  (Ce.addEventListener("click", function () {
    Ot(ae.value, function (e) {
      if (e) (Ce.classList.add("ok"), (wn.textContent = "Message copié"), (pt.textContent = "Collez-le dans un e-mail ou un message privé."));
      else {
        (ae.focus(), ae.select());
        try {
          ae.setSelectionRange(0, ae.value.length);
        } catch (t) {}
        pt.textContent = "Texte sélectionné, copiez-le avec Ctrl+C ou un appui long.";
      }
    });
  }),
    Fe.addEventListener("click", function (e) {
      if (!b.email) {
        e.preventDefault();
        return;
      }
      setTimeout(function () {
        pt.textContent = "Si votre messagerie ne s’ouvre pas, copiez le message et écrivez-nous à " + b.email + ".";
      }, 50);
    }),
    Ee.addEventListener("click", function (e) {
      b.whatsapp || e.preventDefault();
    }));
  function jn(e, t, n) {
    (e.classList.toggle("off", t),
      t
        ? (e.setAttribute("aria-disabled", "true"), e.removeAttribute("href"), e.removeAttribute("target"), (e.querySelector("span").textContent = n))
        : e.removeAttribute("aria-disabled"));
  }
  function zo() {
    var e = !!b.whatsapp,
      t = !!b.email;
    (jn(Ee, !e, "WhatsApp, numéro à compléter"),
      (Ee.hidden = !e),
      jn(Fe, !t, "E-mail, adresse à compléter"),
      Ee.classList.toggle("btn-y", e),
      Ee.classList.toggle("btn-line", !e),
      Fe.classList.toggle("btn-y", !e && t),
      Fe.classList.toggle("btn-line", e || !t),
      Ce.classList.toggle("btn-y", !e && !t),
      Ce.classList.toggle("btn-line", e || t));
    var n = i("q-to");
    ((n.textContent = ""), t ? (n.textContent = b.email) : n.appendChild(co("adresse à compléter")));
  }
  var He = { y: 2026, m: 11, d: 10, txt: "10 décembre" };
  function Mo() {
    var e = new Date(He.y, He.m, He.d, 23, 59, 59),
      t = new Date(),
      n = Math.ceil((e - t) / 864e5),
      o = i("deadline"),
      r = i("cart-deadline");
    if (t - e > 60 * 864e5) {
      (o && (o.hidden = !0), r && (r.hidden = !0));
      return;
    }
    var a = n < 0,
      u = a
        ? "Les commandes de Noël sont closes : on peut encore fabriquer vos objets, mais pas avant le 25 décembre."
        : "Pour Noël, commandez avant le <b>" +
          He.txt +
          "</b> pour être livré à temps" +
          (n <= 30 ? " <span>(plus que " + (n <= 1 ? "aujourd’hui" : n + " jours") + ")</span>" : "") +
          ".";
    (o && ((o.innerHTML = "<span>" + u + "</span>"), o.classList.toggle("late", a), (o.hidden = !1)),
      r && ((r.innerHTML = a ? "" : "Commandes de Noël avant le " + He.txt + "."), (r.hidden = a)));
  }
  function ft(e, t, n, o, r) {
    var a = f("dd");
    n &&
      (e.appendChild(f("dt", { text: t })),
      a.appendChild(r ? f("a", { href: r, target: "_blank", rel: "noopener", class: "link", text: n }) : f("span", { text: n })),
      o && a.appendChild(f("button", { type: "button", class: "copy-mini", "data-copy": n, text: "Copier" })),
      e.appendChild(a));
  }
  Mo();
  function Do() {
    var e = i("legal-body");
    if (!e) return;
    var t = !!y.siret,
      n = " ",
      o = y.nom ? y.nom + " EI" : "le fondateur de Noméo",
      r = y.adresse || "communiquée dès l’immatriculation de l’entreprise",
      a = b.email ? '<a href="mailto:' + b.email + '">' + b.email + "</a>" : "par message",
      u = t
        ? "<p>" +
          (y.nom ? y.nom + ", entrepreneur individuel (EI)" : "Entrepreneur individuel (EI)") +
          ", exerçant sous le nom commercial Noméo, immatriculé au Registre national des entreprises.</p><p>SIRET" +
          n +
          ": " +
          y.siret +
          ". Adresse" +
          n +
          ": " +
          r +
          ".</p><p>Directeur de la publication" +
          n +
          ": " +
          (y.nom || "le fondateur de Noméo") +
          ".</p>"
        : "<p>Noméo, micro-entreprise (entrepreneur individuel) en cours d’immatriculation.</p><p>SIRET" +
          n +
          ": en cours d’obtention. Adresse" +
          n +
          ": " +
          r +
          ".</p><p>Directeur de la publication" +
          n +
          ": le fondateur de Noméo.</p>",
      s = y.paiement
        ? y.paiement + ", selon ce qui est convenu dans notre message de confirmation."
        : "le moyen de paiement est convenu dans notre message de confirmation. Le paiement en ligne sur le site arrivera plus tard.",
      l = y.mediateur
        ? "Si une réclamation écrite adressée à Noméo n’a pas abouti, vous pouvez saisir gratuitement le médiateur de la consommation" +
          n +
          ": " +
          y.mediateur +
          (y.mediateurSite
            ? ' (<a href="' + y.mediateurSite + '" target="_blank" rel="noopener">' + y.mediateurSite.replace(/^https?:\/\//, "") + "</a>)"
            : "") +
          ", dans un délai d’un an à compter de votre réclamation (articles L611-1 et suivants du Code de la consommation)."
        : "Le médiateur de la consommation auquel Noméo adhère sera indiqué ici avant la première vente. En attendant, écrivez-nous&nbsp;: nous cherchons toujours une solution à l’amiable.",
      m = [
        "Le consommateur dispose d’un délai de deux ans à compter de la délivrance du bien pour obtenir la mise en œuvre de la garantie légale de conformité en cas d’apparition d’un défaut de conformité. Durant ce délai, le consommateur n’est tenu d’établir que l’existence du défaut de conformité et non la date d’apparition de celui-ci.",
        "Lorsque le contrat de vente du bien prévoit la fourniture d’un contenu numérique ou d’un service numérique de manière continue pendant une durée supérieure à deux ans, la garantie légale est applicable à ce contenu numérique ou ce service numérique tout au long de la période de fourniture prévue. Durant ce délai, le consommateur n’est tenu d’établir que l’existence du défaut de conformité affectant le contenu numérique ou le service numérique et non la date d’apparition de celui-ci.",
        "La garantie légale de conformité emporte obligation pour le professionnel, le cas échéant, de fournir toutes les mises à jour nécessaires au maintien de la conformité du bien.",
        "La garantie légale de conformité donne au consommateur droit à la réparation ou au remplacement du bien dans un délai de trente jours suivant sa demande, sans frais et sans inconvénient majeur pour lui.",
        "Si le bien est réparé dans le cadre de la garantie légale de conformité, le consommateur bénéficie d’une extension de six mois de la garantie initiale.",
        "Si le consommateur demande la réparation du bien, mais que le vendeur impose le remplacement, la garantie légale de conformité est renouvelée pour une période de deux ans à compter de la date de remplacement du bien.",
        "Le consommateur peut obtenir une réduction du prix d’achat en conservant le bien ou mettre fin au contrat en se faisant rembourser intégralement contre restitution du bien, si&nbsp;: 1° le professionnel refuse de réparer ou de remplacer le bien&nbsp;; 2° la réparation ou le remplacement du bien intervient après un délai de trente jours&nbsp;; 3° la réparation ou le remplacement du bien occasionne un inconvénient majeur pour le consommateur, notamment lorsque le consommateur supporte définitivement les frais de reprise ou d’enlèvement du bien non conforme, ou s’il supporte les frais d’installation du bien réparé ou de remplacement&nbsp;; 4° la non-conformité du bien persiste en dépit de la tentative de mise en conformité du vendeur restée infructueuse.",
        "Le consommateur a également droit à une réduction du prix du bien ou à la résolution du contrat lorsque le défaut de conformité est si grave qu’il justifie que la réduction du prix ou la résolution du contrat soit immédiate. Le consommateur n’est alors pas tenu de demander la réparation ou le remplacement du bien au préalable.",
        "Le consommateur n’a pas droit à la résolution de la vente si le défaut de conformité est mineur.",
        "Toute période d’immobilisation du bien en vue de sa réparation ou de son remplacement suspend la garantie qui restait à courir jusqu’à la délivrance du bien remis en état.",
        "Les droits mentionnés ci-dessus résultent de l’application des articles L.&nbsp;217-1 à L.&nbsp;217-32 du code de la consommation.",
        "Le vendeur qui fait obstacle de mauvaise foi à la mise en œuvre de la garantie légale de conformité encourt une amende civile d’un montant maximal de 300&nbsp;000 euros, qui peut être porté jusqu’à 10&nbsp;% du chiffre d’affaires moyen annuel (article L.&nbsp;241-5 du code de la consommation).",
        "Le consommateur bénéficie également de la garantie légale des vices cachés en application des articles 1641 à 1649 du code civil, pendant une durée de deux ans à compter de la découverte du défaut. Cette garantie donne droit à une réduction de prix si le bien est conservé ou à un remboursement intégral contre restitution du bien.",
      ];
    function p(d, c) {
      return "<li><b>" + d + "</b> " + c + "</li>";
    }
    ((e.innerHTML =
      '<h2 id="t-legal">Mentions légales</h2><section id="l-mentions"><h3>Éditeur du site</h3>' +
      u +
      '<p>TVA non applicable, article 293 B du CGI.</p></section><section><h3>Contact</h3><dl class="contacts" data-contacts></dl></section><section><h3>Hébergement</h3><p>Le site est hébergé par GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, téléphone +1 877 448 4820, github.com. Le nom de domaine est enregistré chez Hostinger.</p></section><section id="l-cgv"><h3>Conditions générales de vente</h3><p>Version du 22 décembre 2026. Ces conditions s’appliquent à toutes les commandes passées auprès de Noméo, sur le site, par e-mail ou par message. Elles sont consultables à tout moment en bas de chaque page.</p><ul class="legal-list">' +
      p(
        "Vendeur.",
        "Noméo, " +
          (t ? "entrepreneur individuel, SIRET " + y.siret + ", " + r : "micro-entreprise en cours d’immatriculation") +
          ". Contact" +
          n +
          ": " +
          a +
          ".",
      ) +
      p(
        "Produits.",
        "Noméo conçoit et fabrique par impression 3D des objets personnalisés (texte, prénoms, couleurs, logo) pour les particuliers et les professionnels. Chaque fiche indique les dimensions et les couleurs proposées. L’aperçu 3D et les images sont des représentations&nbsp;: la teinte réelle du filament peut différer légèrement de l’écran, et de fines lignes d’impression restent visibles, c’est normal pour cette technique.",
      ) +
      p(
        "Commande.",
        "Vous composez votre panier, indiquez vos coordonnées et payez en ligne. La vente est conclue lorsque votre paiement est validé : vous recevez alors un e-mail de confirmation avec le récapitulatif de votre commande. Pour une demande hors catalogue (sur mesure, logo, grande quantité), un devis vous est envoyé par message avant tout paiement. Nous pouvons refuser ou annuler une commande, par exemple si le contenu demandé est illicite ou techniquement impossible à imprimer ; vous êtes alors remboursé intégralement.",
      ) +
      p(
        "Prix.",
        "Les prix sont en euros, toutes taxes comprises&nbsp;: TVA non applicable, article 293 B du CGI. Les prix affichés sur le site sont ceux de l’objet tel que décrit&nbsp;; une demande hors catalogue (sur mesure, taille ou logo particulier) fait l’objet d’un prix confirmé avant la commande. Le prix applicable est celui affiché au moment du paiement, frais de livraison compris.",
      ) +
      p(
        "Codes promo.",
        "Un code promo se saisit à l’étape du paiement. Il s’applique selon les conditions annoncées avec lui (durée, montant minimum, objets concernés), un seul code par commande. Il ne peut pas être échangé contre de l’argent.",
      ) +
      p(
        "Paiement.",
        "Le paiement se fait en ligne, à la commande, par carte bancaire, Apple Pay ou Google Pay (ou un autre moyen affiché au moment du paiement) via notre prestataire sécurisé Stripe : Noméo ne voit ni ne conserve les données de votre carte. L’impression commence une fois le paiement validé.",
      ) +
      p(
        "Délais.",
        "Délai de fabrication et de livraison : " + y.delai + " après le paiement, confirmé par e-mail. Dans tous les cas, la livraison intervient au plus tard 30 jours après la conclusion de la vente. En cas de retard, vous pouvez nous demander par écrit de livrer dans un délai raisonnable supplémentaire, puis, si ce n’est pas fait, annuler la commande et être remboursé sous 14 jours (articles L216-1 à L216-7 du Code de la consommation).",
      ) +
      p(
        "Livraison.",
        "Les frais de livraison sont de 3,99 €, offerts dès 50 € d’achat. Les objets sont expédiés en point relais Mondial Relay (le point relais le plus proche de l’adresse que vous indiquez au paiement, vous êtes prévenu par e-mail) ou livrés à cette adresse. Les objets voyagent à nos risques jusqu’à leur réception. Vérifiez le colis à la réception et signalez-nous tout dommage avec une photo dès que possible.",
      ) +
      p(
        "Droit de rétractation.",
        "<u>Objets faits à votre demande</u> (texte, prénom, date, logo, photo, visage, dessin ou fichier fourni par vous) : ils sont confectionnés selon vos spécifications ou nettement personnalisés, le droit de rétractation de 14 jours ne s’applique pas (article L221-28, 3° du Code de la consommation). Tant que l’impression n’a pas commencé, vous pouvez toutefois modifier ou annuler votre commande sur simple message, sans frais.<br><br><u>Objets sans personnalisation</u> (par exemple un vase ou une lampe sans prénom, un porte-clés pays) : vous disposez de 14 jours après réception pour vous rétracter, sans donner de motif. Utilisez <button type=\"button\" class=\"text-btn\" data-renonce>Renoncer au contrat ici</button>, toujours accessible en bas du site, ou le formulaire ci-dessous, ou écrivez-nous. Renvoyez l’objet, non utilisé, dans les 14 jours qui suivent votre décision ; les frais de retour sont à votre charge. Nous remboursons l’objet et la livraison standard au plus tard 14 jours après avoir reçu votre décision, ou dès que l’objet est revenu ou que vous prouvez son envoi (articles L221-18 à L221-25 du Code de la consommation).<br><br><u>Formulaire type.</u> « À l’attention de Noméo, 18 rue Maurice Ravel, 77870 Vulaines-sur-Seine, nomeo.atelier@gmail.com. Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous : … Commandé le … / reçu le … Nom du consommateur : … Adresse du consommateur : … Date : … Signature (seulement en cas d’envoi sur papier). »",
      ) +
      p(
        "Fichier ou photo fournis par vous.",
        "Vous pouvez nous envoyer votre propre fichier 3D ou une photo. Vous confirmez avoir le droit de les utiliser (pas de modèle protégé copié sans autorisation). Nous vérifions que le fichier est imprimable avant de fabriquer et pouvons le refuser. Un défaut qui vient du fichier lui-même (partie trop fine, erreur de conception) n’est pas un défaut de conformité.",
      ) +
      p(
        "Réclamations.",
        "Pour tout problème (objet cassé, non conforme, erreur de texte de notre part), écrivez à " +
          a +
          " avec votre numéro de commande et une photo. Nous répondons sous 7 jours et proposons la réparation, le remplacement ou le remboursement selon vos droits ci-dessous.",
      ) +
      '</ul></section><section id="l-garanties"><h3>Garanties légales</h3><p>Noméo est tenu de la garantie légale de conformité et de la garantie des vices cachés. Texte officiel&nbsp;:</p><div class="legal-box">' +
      m
        .map(function (d) {
          return "<p>" + d + "</p>";
        })
        .join("") +
      '</div><p>Une erreur de texte qui figure déjà dans la commande que vous avez validée (faute de frappe dans un prénom, par exemple) n’est pas un défaut de conformité. Relisez bien votre récapitulatif.</p></section><section id="l-securite"><h3>Sécurité des produits</h3><p>Fabricant' +
      n +
      ": Noméo" +
      (y.nom ? " (" + y.nom + " EI)" : "") +
      (y.adresse ? ", " + y.adresse + ", France" : ", France (adresse publiée dès l’immatriculation)") +
      ". Contact" +
      n +
      ": " +
      a +
      '. Chaque objet est identifié par son nom et sa référence (par exemple «&nbsp;Réf. D5&nbsp;»), indiqués sur sa fiche et sur votre commande.</p><ul class="legal-list">' +
      p(
        "Matière.",
        "PLA, un plastique d’origine végétale (ou PETG si c’est précisé). Usage intérieur. Le PLA ramollit dès 50 à 60&nbsp;°C&nbsp;: éloignez-le des radiateurs, des fours, des plaques de cuisson et du soleil derrière une vitre ou dans une voiture.",
      ) +
      p(
        "Enfants.",
        "Les objets décoratifs ne sont pas des jouets. Beaucoup sont petits ou contiennent de petites pièces&nbsp;: ne les laissez pas à la portée des enfants de moins de 3 ans (risque d’étouffement).",
      ) +
      p(
        "Aimants.",
        "Les magnets contiennent un aimant collé au dos. Gardez-les hors de portée des jeunes enfants et des animaux&nbsp;: un aimant avalé est dangereux. En cas d’ingestion, consultez immédiatement un médecin.",
      ) +
      p(
        "Bougies.",
        "Les bougeoirs, photophores et nounours à bougie s’utilisent uniquement avec une bougie LED. Jamais de bougie à flamme&nbsp;: le plastique peut fondre ou prendre feu.",
      ) +
      p(
        "Aliments.",
        "Les objets ne sont pas prévus pour le contact direct avec les aliments ou la bouche. Les sous-verres reçoivent un verre ou une tasse, pas de la nourriture.",
      ) +
      p("Entretien.", "Un chiffon doux légèrement humide suffit. Pas de lave-vaisselle, pas d’eau chaude, pas de solvant.") +
      p(
        "Signaler un problème.",
        "Si un objet se casse en laissant une arête coupante, ou si vous constatez un risque, arrêtez de l’utiliser et écrivez-nous à " +
          a +
          ".",
      ) +
      '</ul></section><section id="l-pro"><h3>Clients professionnels</h3><p>Pour les commandes passées par un professionnel pour son activité, les règles ci-dessus réservées aux consommateurs (garantie légale de conformité, médiation) ne s’appliquent pas, et la garantie des vices cachés reste due. Facture à régler à la date indiquée, au plus tard 30 jours après la livraison. En cas de retard de paiement&nbsp;: pénalités au taux de trois fois le taux d’intérêt légal, et indemnité forfaitaire de 40&nbsp;€ pour frais de recouvrement (articles L441-10 et D441-5 du Code de commerce). Pas d’escompte pour paiement anticipé.</p></section><section id="l-mediation"><h3>Médiation et litiges</h3><p>' +
      l +
      '</p><p>Les présentes conditions sont soumises au droit français. En cas de litige, nous privilégions toujours une solution amiable. À défaut, le tribunal compétent est déterminé selon les règles légales&nbsp;; un consommateur peut saisir le tribunal de son domicile.</p></section><section id="l-privacy"><h3>Données personnelles</h3><p>Responsable du traitement' +
      n +
      ": Noméo" +
      (y.nom ? " (" + o + ")" : "") +
      ", contact" +
      n +
      ": " +
      a +
      ".</p><p>Tant que vous ne validez pas une commande, le site n’envoie rien à un serveur&nbsp;: votre panier et votre brouillon sont gardés dans votre navigateur, sur votre appareil, pour ne pas les perdre. Seule exception : la photo d’un portrait lumineux, ou l’image de votre logo, est envoyée sur notre serveur (Cloudflare) quand vous la joignez, pour que nous puissions l’imprimer ; elle est supprimée automatiquement au bout de 90 jours. Le site n’utilise ni cookie publicitaire, ni outil de statistiques, ni traceur&nbsp;: aucun bandeau de consentement n’est donc nécessaire.</p><p>Quand vous nous écrivez (e-mail, WhatsApp, Instagram, TikTok), nous utilisons votre nom, vos coordonnées, votre adresse de livraison et le contenu de votre commande uniquement pour vous répondre, fabriquer, livrer et facturer votre commande. Base légale&nbsp;: l’exécution de votre commande et nos obligations comptables. Durée&nbsp;: le temps de la commande et du suivi, puis 10 ans pour les pièces comptables (factures, livre des recettes)&nbsp;; les simples demandes sans suite sont supprimées au bout de 3 ans. Vos données ne sont ni vendues ni cédées. Quand vous utilisez le bouton « Envoyer ma commande », votre message passe par le service d’envoi de formulaires Web3Forms, qui le transmet à notre boîte e-mail. Il transite aussi par les services de messagerie que vous choisissez (Google pour Gmail, Meta pour WhatsApp et Instagram, TikTok). Ces services peuvent traiter les données hors de l’Union européenne selon leurs propres règles. L’hébergeur GitHub peut enregistrer des données techniques de connexion (adresse IP) pour la sécurité du site.</p><p>Paiement en ligne&nbsp;: il est traité par Stripe, qui reçoit directement les données de votre carte ou de votre portefeuille (Apple Pay, Google Pay)&nbsp;; Noméo ne voit ni ne conserve votre numéro de carte. Stripe peut vous envoyer un reçu par e-mail. Politique complète&nbsp;: nomeo-atelier.com/confidentialite.html.</p><p>Vous pouvez demander l’accès, la rectification, l’effacement ou la limitation de vos données, ou vous opposer à leur utilisation, en écrivant à " +
      a +
      '. Vous pouvez aussi déposer une réclamation auprès de la CNIL (cnil.fr).</p></section><section id="l-propriete"><h3>Propriété</h3><p>Le nom Noméo, le logo, les modèles 3D, les visuels et les textes de ce site appartiennent à Noméo et ne peuvent pas être réutilisés sans accord. Si vous nous fournissez un logo, un texte ou une image, vous confirmez avoir le droit de l’utiliser&nbsp;; nous l’utilisons uniquement pour fabriquer votre commande.</p></section>'),
      E(".foot-legal").forEach(function (d) {
        d.textContent = t
          ? "\xA9 Noméo · " + (y.nom ? y.nom + " EI" : "EI") + " · SIRET " + y.siret
          : "\xA9 Noméo · Micro-entreprise, SIRET en cours d’obtention";
      }));
  }
  Do();
  function To() {
    E("[data-contacts]").forEach(function (e) {
      ((e.textContent = ""),
        ft(e, "E-mail", b.email, !0),
        ft(e, "Téléphone", b.tel, !0),
        ft(e, "Instagram", b.instagram ? "@" + b.instagram : "", !1, b.instagram ? "https://www.instagram.com/" + encodeURIComponent(b.instagram) + "/" : ""),
        ft(e, "TikTok", b.tiktok ? "@" + b.tiktok : "", !1, b.tiktok ? "https://www.tiktok.com/@" + encodeURIComponent(b.tiktok) : ""));
    });
  }
  (Ut.addEventListener("input", function (e) {
    e.target.closest(".line") || (It(), Mt());
  }),
    Ut.addEventListener("change", function (e) {
      e.target.closest(".line") || (e.target.name === "q-aud" && yn(), It(), Mt());
    }),
    Ut.addEventListener("submit", function (e) {
      e.preventDefault();
    }));
  var Vo = i("cat"),
    Nn = E(".filters button[data-filter]");
  function Rt(e) {
    (Vo.setAttribute("data-f", e),
      Nn.forEach(function (t) {
        t.setAttribute("aria-pressed", String(t.getAttribute("data-filter") === e));
      }));
  }
  (Nn.forEach(function (e) {
    e.addEventListener("click", function () {
      Rt(e.getAttribute("data-filter"));
    });
  }),
    E("[data-mail-special]").forEach(function (e) {
      b.email &&
        (e.href =
          "mailto:" +
          b.email +
          "?subject=" +
          encodeURIComponent("Demande spéciale Noméo") +
          "&body=" +
          encodeURIComponent(`Bonjour,\r
\r
Je voudrais : \r
\r
Texte à écrire : \r
Quantité : \r
Pour le : \r
\r
Merci`));
    }),
    E("[data-go-filter]").forEach(function (e) {
      e.addEventListener("click", function () {
        Rt(e.getAttribute("data-go-filter"));
      });
    }));
  function vt(e) {
    var t = i(e);
    if (t)
      try {
        t.scrollIntoView({ behavior: uo ? "auto" : "smooth", block: "start" });
      } catch (n) {
        t.scrollIntoView();
      }
  }
  var se = i("sheet"),
    zn = i("sh-view"),
    Jt = i("sh-th"),
    Uo = i("sh-ico"),
    _ = i("sh-qty"),
    Io = i("sh-add"),
    Oo = i("sh-add-t"),
    Mn = i("sh-del"),
    fe = null;
  function Ge() {
    var e = String(z(_.value));
    E("[data-sh-qty]").forEach(function (t) {
      t.setAttribute("aria-pressed", String(t.getAttribute("data-sh-qty") === e));
    });
  }
  function Dn() {
    if (!(!fe || !se.open || !g.studio || !g.studioReady)) {
      var e = fe;
      requestAnimationFrame(function () {
        se.open && fe === e && g.studio.mount(e, zn);
      });
    }
  }
  function Ro(e) {
    var t = h[e === "lampe-moire-d" ? "lampe-moire" : e];
    if (t) {
      ((fe = e),
        (i("sh-title").textContent = t.t),
        (i("sh-ref").textContent = t.ref ? "Réf. " + t.ref : ""),
        (i("sh-dims").textContent = t.max ? t.dims + " · " + (/^sur mesure/.test(t.max) ? "" : "sur mesure ") + t.max : t.dims),
        (i("sh-desc").textContent = t.d),
        (i("sh-for").textContent = t.who ? "Pour les " + t.who.replace(/, /g, ", les ").replace(/, les ([^,]+)$/, " et les $1") : ""),
        Uo.setAttribute("href", "#" + t.ico),
        Jt.setAttribute("data-still", e),
        Jt.classList.remove("has-img"));
      var n = Jt.querySelector("img.still");
      (n && n.parentNode.removeChild(n), g.applyStills(zn));
      var o = J(e);
      ((_.value = o ? o.qty : t.q), Ge());
      var r = !!U[e] && Se === "part";
      (E(".sh-qty", se).forEach(function (a) {
        a.hidden = r;
      }),
        (Oo.textContent = r ? "Personnaliser avec mon texte" : o ? "Mettre à jour mon devis" : "Ajouter à mon devis"),
        (Mn.hidden = r || !o),
        Oe(se),
        (se.scrollTop = 0),
        Dn());
    }
  }
  (document.addEventListener("a77:studio", Dn),
    se.addEventListener("close", function () {
      (g.studio && g.studio.unmount(), (fe = null));
    }),
    E("[data-sh-step]").forEach(function (e) {
      e.addEventListener("click", function () {
        ((_.value = z(z(_.value) + parseInt(e.getAttribute("data-sh-step"), 10))), Ge());
      });
    }),
    E("[data-sh-qty]").forEach(function (e) {
      e.addEventListener("click", function () {
        ((_.value = e.getAttribute("data-sh-qty")), Ge());
      });
    }),
    _.addEventListener("input", Ge),
    _.addEventListener("change", function () {
      ((_.value = z(_.value)), Ge());
    }),
    Io.addEventListener("click", function () {
      var e = fe === "lampe-moire-d" ? "lampe-moire" : fe,
        t = h[e],
        n = z(_.value),
        o = J(e);
      if (t) {
        if (U[e] && Se === "part") {
          Z(se);
          var r = CARTES[e];
          r && r !== ce && Qn(r);
          return;
        }
        (o ? ((o.qty = n), H(!0)) : (o = Je(e, { qty: n })), Z(se), R("Dans votre devis" + q + ": " + D(o.qty, t.one, t.many)));
      }
    }),
    Mn.addEventListener("click", function () {
      var e = fe;
      h[e] && (Z(se), zt(e));
    }));
  var we = i("menu");
  (i("menu-open").addEventListener("click", function () {
    Oe(we);
  }),
    i("menu-close").addEventListener("click", function () {
      Z(we);
    }),
    we.addEventListener("click", function (e) {
      // « Créer ma tête » : le menu se ferme d'abord (il rend sa page à l'historique), puis l'outil s'ouvre
      if (e.target.closest("[data-tete-open]")) {
        e.stopPropagation();
        Z(we);
        setTimeout(function () {
          var t = document.querySelector("main [data-tete-open]");
          t && t.click();
        }, 340);
        return;
      }
      e.target.closest('a[href^="#"]') && Z(we);
    }),
    window.addEventListener("resize", function () {
      we.open && window.innerWidth >= 1100 && Z(we);
    }));
  var Jo = i("dock"),
    Bt = !1;
  function Tn(e) {
    return !!e && (e.tagName === "TEXTAREA" || (e.tagName === "INPUT" && /^(text|tel|email|number|date|search)$/.test(e.type)));
  }
  var Ft = !0;
  function bt() {
    Jo.classList.toggle("away", Ct || Bt || (Ft && En.textContent === "Devis gratuit"));
  }
  (window.addEventListener(
    "scroll",
    function () {
      var e = window.pageYOffset > window.innerHeight * 0.6;
      e === Ft && ((Ft = !e), bt());
    },
    { passive: !0 },
  ),
    "IntersectionObserver" in window &&
      new IntersectionObserver(
        function (e) {
          ((Ct = e[0].isIntersecting), bt());
        },
        { rootMargin: "0px 0px -30% 0px" },
      ).observe(i("devis")),
    document.addEventListener("focusin", function (e) {
      ((Bt = Tn(e.target)), bt());
    }),
    document.addEventListener("focusout", function () {
      setTimeout(function () {
        ((Bt = Tn(document.activeElement)), bt());
      }, 80);
    }),
    lo.matches &&
      E(".faq details").forEach(function (e) {
        e.open = !1;
      }));
  var Se = "part",
    Vn = "nomeo-mode",
    Un = !0;
  function Ht(e) {
    ((Se = e),
      document.body.setAttribute("data-mode", e),
      E(".modefix [data-mode-go],.modeswitch [data-mode-go]").forEach(function (s) {
        s.setAttribute("aria-pressed", String(s.getAttribute("data-mode-go") === e));
      }));
    try {
      localStorage.setItem(Vn, e);
    } catch (s) {}
    (pe(), g.setDemoMode && g.setDemoMode(e));
    var t = P.querySelector('input[name="obj"]:checked'),
      n = !!t && /^(boule|etoile|sapin|etiquette)$/.test(t.value),
      o = null;
    (e === "pro" && n && (o = i("o-keychain")), o && !Un && ((o.checked = !0), o.dispatchEvent(new Event("change", { bubbles: !0 }))));
    var r = i("titre"),
      a = document.querySelector(".hero-text .lead");
    (r && (r.textContent = e === "pro" ? "Votre logo, sur des objets que vos clients gardent." : "Noméo, du nom à l’objet."),
      a && (a.hidden = e !== "pro"));
    var u = i("lead-part");
    u && (u.hidden = e === "pro");
  }
  function In(e) {
    return e && e.closest ? (e.closest(".only-pro") ? "pro" : e.closest(".only-part") ? "part" : null) : null;
  }
  (document.addEventListener(
    "click",
    function (e) {
      var t = e.target.closest("[data-mode-go]");
      if (t) {
        e.preventDefault();
        var n = t.getAttribute("data-mode-go");
        Ht(n);
        var o = t.getAttribute("href");
        vt(o && o.charAt(0) === "#" ? o.slice(1) : n === "pro" ? "pro" : "boutique");
        return;
      }
      var r = e.target.closest('a[href^="#"]');
      if (r) {
        var a = r.getAttribute("href").slice(1),
          u = a && i(a),
          s = In(u);
        s && s !== Se && Ht(s);
      }
    },
    !0,
  ),
    (function () {
      var e = "",
        t = (location.hash || "").slice(1);
      if ((t && (e = i(t) ? In(i(t)) || "" : "part"), !e))
        try {
          e = localStorage.getItem(Vn) || "";
        } catch (n) {
          e = "";
        }
      (Ht(e === "pro" ? "pro" : "part"), (Un = !1));
    })(),
    (g.TEXTML = {
      boule: 9,
      bonhomme: 8,
      etoile: 9,
      sapin: 10,
      etiquette: 16,
      coeur: 16,
      lampe: 12,
      magnet: 10,
      magnetcoeur: 8,
      jpuzzle: 5,
      jlaby: 8,
      janimal: 10,
      jtoupie: 8,
      keychain: 20,
      coaster: 16,
      plaque: 22,
    }));
  var Ye = [
      { id: "noel-boule", hero: "boule", ph: "Emma", combos: ["rouge-blanc", "sapin-blanc", "blanc-rouge", "jaune-noir"] },
      { id: "noel-etoile", hero: "etoile", ph: "Maman", combos: ["jaune-noir", "rouge-blanc", "blanc-bleu", "sapin-jaune"] },
      { id: "noel-calendrier", v3: 1, ml: 10, ph: "Hugo", combos: ["sapin-blanc", "rouge-blanc", "sapin-jaune", "blanc-rouge"] },
      { id: "noel-orn-bonhomme", v3: 1, ml: 9, ph: "Théo", combos: ["rouge-blanc", "bleu-blanc", "sapin-blanc", "blanc-rouge"] },
      { id: "noel-mini-bonnets", v3: 1, ml: 20, ph: "NOËL", combos: ["rouge-blanc", "blanc-rouge", "sapin-blanc", "bleu-blanc"] },
      { id: "noel-bougeoir", v3: 1, ml: 12, ph: "Famille", combos: ["rouge-blanc", "blanc-rouge", "sapin-blanc", "bleu-blanc"] },
      { id: "noel-orn-flocon", v3: 1, ml: 9, ph: "Manon", combos: ["bleu-blanc", "rouge-blanc", "sapin-blanc", "blanc-rouge"] },
      { id: "noel-orn-cloche", v3: 1, ml: 9, ph: "Tom", combos: ["jaune-rouge", "rouge-blanc", "sapin-blanc", "blanc-rouge"] },
      { id: "noel-orn-canne", v3: 1, ml: 9, ph: "Clara", combos: ["blanc-rouge", "rouge-blanc", "sapin-blanc", "bleu-blanc"] },
      { id: "noel-orn-houx", v3: 1, ml: 9, ph: "Noa", combos: ["sapin-rouge", "rouge-blanc", "sapin-blanc", "blanc-rouge"] },
      { id: "noel-cadeau", v3: 1, ml: 9, ph: "Adam", combos: ["rouge-blanc", "blanc-rouge", "sapin-rouge", "bleu-jaune"] },
      { id: "noel-essuie-tout", v3: 1, ml: 10, ph: "Famille", combos: ["rouge-blanc", "blanc-rouge", "sapin-blanc", "bleu-blanc"] },
      { id: "noel-cheminee-deco", v3: 1, ml: 12, ph: "Famille", combos: ["rouge-blanc", "blanc-rouge", "sapin-blanc", "bleu-blanc"] },
      { id: "noel-sous-verres", v3: 1, ml: 9, ph: "Sara", combos: ["rouge-blanc", "sapin-blanc", "blanc-rouge", "bleu-blanc"] },
      { id: "noel-boule-neige", v3: 1, ml: 12, ph: "Famille", combos: ["bleu-blanc", "sapin-blanc", "rouge-blanc", "blanc-rouge"] },
      { id: "noel-cheminee", v3: 1, ml: 12, ph: "Famille", combos: ["rouge-blanc", "rouge-jaune", "blanc-rouge", "bleu-blanc"] },
      { id: "noel-lutin", v3: 1, ml: 10, ph: "Théo", combos: ["rouge-blanc", "sapin-blanc", "blanc-rouge", "bleu-blanc"] },
      { id: "noel-bonhomme", hero: "bonhomme", ph: "Zoé", combos: ["blanc-rouge", "blanc-sapin", "blanc-bleu", "blanc-noir"] },
      { id: "noel-sapin", hero: "sapin", ph: "Noël 2026", combos: ["sapin-blanc", "sapin-jaune", "rouge-blanc", "blanc-rouge"] },
      { id: "noel-boule-logo", logo: 1, ph: "Noméo", combos: ["blanc-rouge", "sapin-blanc", "rouge-blanc", "jaune-noir"] },
      { id: "noel-etiquette", hero: "etiquette", ph: "Pour Papi", combos: ["blanc-sapin", "blanc-rouge", "sapin-blanc", "rouge-blanc"] },
      { id: "c-coeurduo", hero: "coeurduo", cp: 1, two: 1, ph: "Emma & Hugo", combos: ["rouge-blanc", "blanc-rouge", "noir-jaune", "blanc-bleu"] },
      { id: "c-coeur", hero: "coeur", cp: 1, ph: "Emma & Hugo 2026", combos: ["rouge-blanc", "blanc-rouge", "sapin-blanc", "noir-jaune"] },
      { id: "c-duo", hero: "duo", cp: 1, two: 1, ph: "Jade & Tom", combos: ["blanc-bleu", "sapin-blanc", "noir-jaune", "rouge-blanc"] },
      { id: "c-magnet", hero: "magnet", cp: 1, ph: "Nino", combos: ["rouge-blanc", "blanc-bleu", "sapin-blanc", "jaune-noir"] },
      { id: "j-puzzle", hero: "jpuzzle", toy: 1, ml: 5, ph: "Louis", combos: ["bleu-jaune", "rouge-blanc", "jaune-bleu", "sapin-blanc"] },
      { id: "j-laby", hero: "jlaby", toy: 1, ml: 8, ph: "Emma", combos: ["bleu-jaune", "gris-jaune", "rouge-blanc", "sapin-jaune"] },
      { id: "c-magnetcoeur", hero: "magnetcoeur", cp: 1, ph: "Hugo", combos: ["rouge-blanc", "blanc-rouge", "blanc-bleu", "noir-jaune"] },
      { id: "porte-cles", hero: "keychain", ph: "Papa", obj: 1, combos: ["sapin-blanc", "jaune-noir", "bleu-jaune", "rouge-blanc"] },
      { id: "sous-verre", hero: "coaster", ph: "Chez Manon", obj: 1, combos: ["blanc-bleu", "sapin-blanc", "jaune-noir", "rouge-blanc"] },
      { id: "logo-pc", logo: 1, obj: 1, ph: "Noméo", combos: ["jaune-noir", "blanc-rouge", "blanc-bleu", "sapin-blanc"] },
      { id: "logo-resine", logo: 1, obj: 1, ph: "Noméo", combos: ["jaune-noir", "blanc-rouge", "blanc-bleu", "sapin-blanc"] },
      { id: "logo-simple", logo: 1, obj: 1, ph: "Noméo", combos: ["jaune-noir", "blanc-rouge", "blanc-bleu", "sapin-blanc"] },
      { id: "plaque", hero: "plaque", ph: "Chambre d’Emma", obj: 1, combos: ["blanc-bleu", "noir-jaune", "sapin-blanc", "rouge-blanc"] },
      { id: "noel-cimier", v3: 1, ml: 10, ph: "Noël 2026", combos: ["jaune-noir", "rouge-blanc", "blanc-bleu", "sapin-jaune"] },
      { id: "g-casque", v3: 1, obj: 1, ml: 12, ph: "Léo", combos: ["noir-jaune", "blanc-bleu", "bleu-jaune", "noir-rouge"] },
      { id: "g-manette", v3: 1, obj: 1, ml: 12, ph: "Léo", combos: ["noir-jaune", "blanc-bleu", "bleu-jaune", "noir-rouge"] },
      { id: "marque-page", v3: 1, obj: 1, ml: 12, ph: "Chloé", combos: ["sapin-blanc", "rouge-blanc", "bleu-jaune", "noir-jaune"] },
      { id: "prenom-volume", v3: 1, obj: 1, ml: 9, ph: "Inès", combos: ["noir-jaune", "blanc-rouge", "bleu-jaune", "sapin-blanc"] },
      { id: "tirelire", v3: 1, obj: 1, ml: 10, ph: "Jade", combos: ["blanc-rouge", "rouge-blanc", "jaune-noir", "gris-noir"] },
      { id: "lampe-moire", v3: 1, obj: 1, opt: 1, ml: 10, ph: "Emma", combos: ["blanc-noir", "blanc-rouge", "blanc-jaune", "blanc-bleu"] },
      { id: "vase", v3: 1, obj: 1, opt: 1, ml: 12, ph: "Emma", combos: ["blanc-rouge", "jaune-noir", "noir-jaune", "sapin-blanc"] },
      { id: "c-nounours-ballon", v3: 1, cp: 1, ml: 12, ph: "Manon & Nino", combos: ["blanc-rouge", "rouge-blanc", "gris-rouge", "jaune-rouge"] },
      { id: "c-nounours", v3: 1, cp: 1, ml: 12, ph: "Clara & Adam", combos: ["blanc-rouge", "rouge-blanc", "jaune-noir", "gris-rouge"] },
      { id: "litho", lit: 1, ml: 60, ph: "", combos: ["blanc-blanc"] },
      { id: "litho-lampe", lit: 1, ml: 60, ph: "", combos: ["blanc-noir"] },
    ],
    Bo = !0;
  Bo &&
    (Ye = Ye.filter(function (e) {
      return !e.toy;
    }));
  var U = {};
  (Ye.forEach(function (e) {
    U[e.id] = e;
  }),
    (U.creation = { id: "creation", combos: ["jaune-noir"] }));
  var S = [],
    On = "nomeo-panier-v1";
  function Fo() {
    try {
      var e = JSON.parse(localStorage.getItem(On) || "[]");
      Array.isArray(e) &&
        e.forEach(function (t) {
          t &&
            U[t.id] &&
            S.push({
              id: t.id,
              text: String(t.text || "").slice(0, 60),
              combo: K(t.combo) ? t.combo : U[t.id].combos[0],
              qty: z(t.qty),
              sz: nn(t.id, t.sz),
              fo: qe(t.fo),
              dg: Ue(t.id, t.dg),
              cu: t.id === "creation" ? String(t.cu || "").slice(0, 6e3) : void 0,
              cp: t.id === "creation" && Array.isArray(t.cp) && t.cp.length === ye.length ? t.cp.map(Number) : void 0,
              cd: t.id === "creation" ? String(t.cd || "").slice(0, 300) : void 0,
              im: imageOk(t.im),
              lo: logoOk(t.lo),
              pda: t.pda > 0 && t.pda < 1e3 ? Math.round(Number(t.pda) * 100) / 100 : void 0,
              pq: t.pda > 0 && t.pda < 1e3 ? z(t.pq) : void 0,
              pn: t.pda > 0 && t.pda < 1e3 ? String(t.pn || "").slice(0, 40) : void 0,
            });
          var n = S[S.length - 1];
          n && n.id === "creation" && (n.cp && n.cu ? (B[O("creation", n.sz)] = n.cp) : S.pop());
        });
    } catch (t) {
      S = [];
    }
  }
  // petite image d'une création ou d'une photo, gardée avec l'article ; lien du logo déposé
  function imageOk(e) {
    return typeof e == "string" && e.length < 40000 && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(e) ? e : void 0;
  }
  // l'aperçu personnalisé (texte et couleurs choisis) devient l'image de l'article dans le panier
  function photoFiche(e) {
    try {
      var m = e.querySelector(".obj-fig img.still");
      if (!m || !m.complete || !m.naturalWidth || !/^(blob|data):/.test(m.src)) return;
      var c = document.createElement("canvas"),
        x = c.getContext("2d"),
        r = 200 / Math.max(m.naturalWidth, m.naturalHeight),
        w = m.naturalWidth * r,
        k = m.naturalHeight * r;
      c.width = c.height = 160;
      var d = x.createRadialGradient(80, 56, 4, 80, 80, 116);
      d.addColorStop(0, "#322D26");
      d.addColorStop(1, "#191714");
      x.fillStyle = d;
      x.fillRect(0, 0, 160, 160);
      x.drawImage(m, 80 - w / 2, 80 - k / 2, w, k);
      return c.toDataURL("image/jpeg", 0.84);
    } catch (r) {}
  }
  function logoOk(e) {
    return typeof e == "string" && /^[0-9a-f]{40}$/.test(e) ? e : void 0;
  }
  function ht() {
    try {
      localStorage.setItem(On, JSON.stringify(S));
    } catch (e) {}
  }
  function Qe(e) {
    var t = 0;
    return (
      S.forEach(function (n) {
        O(n.id, n.sz) === e && (t += n.qty);
      }),
      t
    );
  }
  function pkOk(e) {
    var p = null,
      a = {},
      b = {},
      m = 0,
      ok = !0;
    Ko.forEach(function (x) {
      x.t === e && (p = x);
    });
    if (!p) return !1;
    p.items.forEach(function (n) {
      var k = O(n[0], n[1]);
      a[k] = (a[k] || 0) + n[2];
    });
    S.forEach(function (l) {
      if (!(l.pda > 0) || l.pn !== e) return;
      var k = O(l.id, l.sz);
      (!a[k] || l.qty < l.pq) && (ok = !1);
      b[k] = (b[k] || 0) + l.pq;
    });
    Object.keys(a).forEach(function (k) {
      var x = (b[k] || 0) / a[k];
      (!(x >= 1) || x !== Math.floor(x) || (m && x !== m)) && (ok = !1);
      m = x;
    });
    return ok;
  }
  function gt(e, t) {
    return e.pda && e.pq && pkOk(e.pn) ? Math.min(Math.round(((e.pda * Math.min(e.qty, e.pq)) / e.pq) * 100) / 100, t * e.qty) : 0;
  }
  function Gt(e, t) {
    return t * e.qty - gt(e, t);
  }
  function Yt() {
    var e = 0;
    return (
      S.forEach(function (t) {
        var n = O(t.id, t.sz);
        e += Gt(t, Q(n, Qe(n)));
      }),
      e
    );
  }
  function Qt() {
    var e = 0;
    return (
      S.forEach(function (t) {
        e += t.qty;
      }),
      e
    );
  }
  g.majPanier = function () {
    Pe();
  };
  g.addCustom = function (e) {
    var t = String(e.key),
      n = null;
    ((B[O("creation", t)] = e.tiers.map(Number)),
      S.forEach(function (r) {
        r.id === "creation" && r.sz === t && (n = r);
      }));
    var o = z(e.qty || 1);
    (n
      ? (n.qty = Math.min(999, n.qty + o))
      : S.push({
          id: "creation",
          text: String(e.label || "").slice(0, 60),
          combo: K(e.combo) ? e.combo : "jaune-noir",
          qty: o,
          sz: t,
          cu: String(e.code || ""),
          cp: e.tiers.map(Number),
          cd: String(e.desc || "").slice(0, 300),
          im: imageOk(e.img),
        }),
      ht(),
      Pe(),
      R("Dans votre panier" + q + ": " + (e.label ? rt(String(e.label)).replace(/^./, function (x) { return x.toLowerCase(); }) : "votre création sur mesure"), { label: "Voir le panier", fn: Ze }));
  };
  function Kt(e, t) {
    var n = U[e];
    if (n) {
      var o = String(t.text || "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, n.ml || g.TEXTML[n.hero] || 40),
        r = K(t.combo) ? t.combo : n.combos[0],
        a = xe(e, t.qty || h[e].q || 1),
        u = null,
        s = nn(e, t.sz),
        l = o && !h[e].logo ? qe(t.fo) : "",
        m = Ue(e, t.dg),
        p = t.pda > 0 ? Math.round(t.pda * 100) / 100 : 0;
      (S.forEach(function (d) {
        d.id === e && d.text === o && d.combo === r && d.sz === s && (d.fo || "") === l && (d.dg || "") === m && (d.lo || "") === (t.lo || "") && (u = d);
      }),
        u
          ? ((u.qty = xe(e, Math.min(999, u.qty + a))),
            (u.im = imageOk(t.im) || u.im),
            p && ((u.pda = Math.round(((u.pda || 0) + p) * 100) / 100), (u.pq = Math.min(u.qty, (u.pq || 0) + a)), (u.pn = String(t.pn || u.pn || ""))))
          : S.push({ id: e, text: o, combo: r, qty: a, sz: s, fo: l, dg: m, im: imageOk(t.im), lo: logoOk(t.lo), pda: p || void 0, pq: p ? a : void 0, pn: p ? String(t.pn || "") : void 0 }),
        ht(),
        Pe());
    }
  }
  g.addItem = function (e, t) {
    U[e] && (Kt(e, t), R("Dans votre panier" + q + ": " + h[e].one, { label: "Voir le panier", fn: Ze }));
  };
  var Zt = i("cart"),
    Ke = i("cart-list"),
    Wt = i("cart-form");
  function Ho() {
    var e = null,
      t = {};
    return (
      S.forEach(function (n) {
        var o = O(n.id, n.sz);
        if (!t[o]) {
          t[o] = 1;
          var r = Qe(o),
            a = Lt(r);
          if (!(a >= ye.length - 1) && B[o][a + 1] < B[o][a]) {
            var u = ye[a + 1] - r;
            r >= 4 && (!e || u < e.need) && (e = { need: u, id: n.id, sz: n.sz, p: B[o][a + 1] });
          }
        }
      }),
      e
        ? "Encore " +
          D(e.need, "pièce", "pièces") +
          " du même modèle (" +
          h[e.id].one +
          (Y[e.id] ? ", " + kt(e.id, e.sz).toLowerCase() : "") +
          ") et la pièce passe à " +
          L(e.p) +
          "."
        : ""
    );
  }
  function vignetteDe(e) {
    return e.id === "lampe-moire" && e.sz === "d" ? "lampe-moire-d" : e.id;
  }
  // livraison : mêmes réglages que le serveur de paiement (livraison.json)
  var PORT = { cents: 399, gratuitDes: 5000 };
  try {
    fetch("livraison.json").then(function (e) { return e.ok ? e.json() : null; }).then(function (e) {
      e && e.cents >= 0 && ((PORT.cents = +e.cents), (PORT.gratuitDes = +e.gratuitDes || 0), S.length && Pe());
      document.querySelectorAll("[data-liv]").forEach(function (t) { t.textContent = texteLiv(); });
    }).catch(function () {});
  } catch (e) {}
  g.livraison = PORT;
  // prix de la livraison et délai, rappelés en bas de chaque fiche
  function texteLiv() {
    return (PORT.cents ? L(PORT.cents / 100) + (PORT.gratuitDes ? ", offerte dès " + PORT.gratuitDes / 100 + " € d’achat" : "") : "Offerte") + ". Chez vous en " + y.delai + ".";
  }
  function blocLiv() {
    return '<p class="sp-l sp-dl">Livraison</p><p class="sp-d" data-liv>' + texteLiv() + "</p>";
  }
  function port() {
    var e = Math.round(Yt() * 100);
    return !e || (PORT.gratuitDes && e >= PORT.gratuitDes) ? 0 : PORT.cents;
  }
  function surDevis() {
    // les têtes et les pays se paient en ligne quand le serveur le permet (pay.js met g.paieCrea) ; les autres créations restent sur devis
    return S.some(function (e) { return e.id === "creation" && !(g.paieCrea && /^(tete|pays):/.test(e.cu || "")); });
  }
  E("[data-delai]").forEach(function (e) {
    e.textContent = e.getAttribute("data-delai") === "panier"
      ? "Chez vous en " + y.delai + ". On vous confirme la date par e-mail."
      : "En " + y.delai + ", fabrication et livraison comprises. On vous confirme la date par e-mail, avec l’aperçu de votre pièce. Une date à respecter ? Écrivez-la dans le message du panier, on vous répond avant d’imprimer.";
  });
  function totaux() {
    var e = port();
    i("cart-ship").textContent = e ? L(e / 100) : "Offerte";
    i("cart-grand").textContent = L(Yt() + e / 100);
    Wt.classList.toggle("cart-devis", surDevis());
    i("cart-promo").hidden = surDevis() || !document.documentElement.classList.contains("pay-on");
  }
  function Pe() {
    var e = Qt(),
      t = i("cart-n"),
      n = +t.textContent || 0;
    ((t.hidden = !e),
      (t.textContent = e),
      e > n &&
        t.animate &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        t.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)", offset: 0.4 }, { transform: "scale(1)" }], {
          duration: 320,
          easing: "cubic-bezier(.23,1,.32,1)",
        }),
      (i("cart-empty").hidden = e > 0),
      (Ke.hidden = !e),
      (i("cart-sum").hidden = !e),
      (Wt.hidden = !e),
      (Ke.textContent = ""),
      S.forEach(function (r, a) {
        var u = h[r.id],
          s = O(r.id, r.sz),
          l = Q(s, Qe(s)),
          m = f("li", { class: "cl", "data-i": a });
        var photo = r.im ? f("div", { class: "obj-fig has-img cl-im" }, [f("img", { class: "still", src: r.im, alt: "" })]) : f("div", { class: "obj-fig", "data-still": vignetteDe(r), html: Ae(u.ico, "ico") });
        (m.appendChild(photo),
          m.appendChild(
            f("div", {}, [
              f("b", { text: r.id === "creation" ? r.text || u.t : u.t }),
              f("small", {
                text:
                  r.id === "creation"
                    ? rt(r.cd.replace(/^Porte-clés tête : /, ""))
                    : /^litho/.test(r.id)
                    ? kt(r.id, r.sz) + " · votre photo"
                    : (Y[r.id] ? kt(r.id, r.sz) + " · " : "") +
                      rt(de(r.combo)) +
                      (r.text ? " · «\xA0" + r.text + "\xA0»" + (r.fo ? " (" + ot(r.fo) + ")" : "") : "") +
                      nt(r.id, r.dg).replace(", ", " · ") +
                      (r.lo ? " · logo joint" : ""),
              }),
              f("small", { text: L(l) + " la pièce" + (r.pda && gt(r, l) ? " · " + r.pn + ", remise incluse" : "") }),
            ]),
          ),
          m.appendChild(
            f("div", { class: "cl-r" }, [
              f("b", { text: L(Gt(r, l)) }),
              f("span", { class: "cl-q" }, [
                f("button", { type: "button", "data-d": "-1", "aria-label": "Une pièce de moins", text: "−" }),
                f("span", { text: r.qty }),
                f("button", { type: "button", "data-d": "1", "aria-label": "Une pièce de plus", text: "+" }),
              ]),
              f("button", { type: "button", class: "cl-x", "data-d": "x", text: "Retirer" }),
            ]),
          ),
          Ke.appendChild(m));
      }),
      g.applyStills(Ke),
      (i("cart-total").textContent = L(Yt())),
      totaux(),
      (i("cart-tip").textContent = Ho()));
    var o = i("cdock");
    (o.classList.toggle("away", !e),
      (i("cdock-n").textContent = e ? D(e, "article", "articles") : "Mon panier"),
      (i("cdock-sub").textContent = e ? L(Yt()) + " · livraison " + (port() ? L(port() / 100) : "offerte") : ""),
      be(),
      eo());
  }
  Ke.addEventListener("click", function (e) {
    var t = e.target.closest("[data-d]"),
      n = e.target.closest(".cl");
    if (!(!t || !n)) {
      var o = S[parseInt(n.getAttribute("data-i"), 10)],
        r = t.getAttribute("data-d");
      o && (r === "x" ? S.splice(S.indexOf(o), 1) : (o.qty = xe(o.id, o.qty + parseInt(r, 10))), ht(), Pe());
    }
  });
  function Ze() {
    (Pe(), Oe(Zt));
  }
  (i("cart-open").addEventListener("click", Ze), i("cdock-go").addEventListener("click", Ze));
  var je = i("shop-tout"),
    horsNoel = document.documentElement.classList.contains("no-noel");
  function yt(e, t, n) {
    var o = e.split("-");
    return (
      '<label title="' +
      rt(de(e)) +
      '"><input type="radio" name="' +
      n +
      '" value="' +
      e +
      '"' +
      (t ? " checked" : "") +
      '><i style="background:linear-gradient(135deg,' +
      j(o[0]).hex +
      " 50%," +
      j(o[1]).hex +
      ' 50%)"></i><span class="sr">' +
      rt(de(e)) +
      "</span></label>"
    );
  }
  function Rn(e) {
    var t = h[e],
      n = B[e];
    return t.qmin > 1 ? L(n[0] * t.qmin) + "<small>les " + t.qmin + "</small>" : (Y[e] ? "dès " : "") + L(n[0]).replace(",00", "");
  }
  function Go(e) {
    return /^(c-magnet|c-magnetcoeur|badge)/.test(e)
      ? "Contient un aimant : hors de portée des enfants."
      : /bougeoir|c-nounours$|photophore|c-lampe|litho-lampe/.test(e)
        ? "Uniquement avec une bougie LED, jamais de flamme."
        : /^j-/.test(e)
          ? "Dès 3 ans, sous la surveillance d’un adulte."
          : "Objet décoratif, pas un jouet. Petites pièces : pas avant 3 ans.";
  }
  function Yo(e) {
    var t = h[e] || {};
    return (
      '<p class="sp-safe">Fabriqué par Noméo, France' +
      (t.ref ? " · Réf. " + t.ref : "") +
      ". " +
      Go(e) +
      ' <button type="button" class="text-btn" data-legal="securite">Sécurité et entretien</button></p>'
    );
  }
  var NOEL_CACHES = /^(noel-boule|noel-cadeau|noel-boule-neige|noel-lutin|noel-etiquette|noel-etoile|noel-orn-canne|noel-cheminee-deco|noel-bonhomme|noel-cimier|noel-calendrier|noel-orn-houx|noel-sapin|noel-orn-cloche|noel-boule-logo|marque-page|g-casque|tirelire|g-manette)$/;
  var CARTES = {}; // toutes les cartes de la boutique, rangées plus bas dans une seule grille
  // quantité proposée dans la boutique : 1 pièce, sauf les lots (les grandes quantités de h[id].q servent aux devis pros)
  var DEPOT = "https://nomeo-pay.jesuismatheo77.workers.dev/upload";
  function depotLogo(e) {
    var t = e.querySelector("[data-logo]"),
      n = f("input", { type: "file", accept: "image/*", "aria-label": "Joindre votre logo" }),
      o = f("span", { class: "sp-dep-i", html: Ae("i-plus") }),
      r = f("b", { text: "Joindre votre logo" }),
      a = f("small", { text: "Une photo ou une capture d’écran suffit" });
    t.appendChild(f("label", { class: "sp-dep" }, [n, o, f("span", {}, [r, a])]));
    function dit(u, s, l) {
      r.textContent = u;
      a.textContent = s;
      t.setAttribute("data-etat", l || "");
    }
    e._videLogo = function () {
      e._logo = null;
      n.value = "";
      o.innerHTML = Ae("i-plus");
      dit("Joindre votre logo", "Une photo ou une capture d’écran suffit");
    };
    n.addEventListener("change", function () {
      var u = n.files && n.files[0];
      if (!u) return;
      e._logo = null;
      if (!/^image\/(png|jpe?g|webp|heic|heif)$/i.test(u.type) && !/\.(jpe?g|png|webp|heic)$/i.test(u.name)) return dit("Ce format ne passe pas", "Choisissez une image JPG ou PNG", "erreur");
      if (u.size > 24e6) return dit("Image trop lourde", "25 Mo maximum", "erreur");
      dit("Envoi du logo…", u.name.slice(0, 40), "envoi");
      // le fichier est d'abord lu en mémoire : une image choisie dans un drive ou la galerie peut changer pendant l'envoi
      (u.arrayBuffer ? u.arrayBuffer() : Promise.resolve(u))
        .then(function (l) {
          var s = new FormData();
          s.append("file", new Blob([l], { type: u.type || "image/jpeg" }), u.name);
          return fetch(DEPOT, { method: "POST", body: s });
        })
        .then(function (l) {
          return l.json().then(function (m) {
            if (!l.ok || !m.url) throw new Error();
            return m;
          });
        })
        .then(function (l) {
          e._logo = logoOk(String(l.url).split("/f/")[1]) || null;
          var m = new Image();
          m.alt = "";
          m.onerror = function () {
            m.remove();
          };
          m.src = URL.createObjectURL(u);
          o.textContent = "";
          o.appendChild(m);
          dit("Logo reçu", "Touchez pour en choisir un autre", "ok");
          var p = e.querySelector(".sp-t");
          if (!p.value.trim()) {
            var v = u.name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim();
            p.value = (/^(img|image|photo|capture|screenshot|scan|dsc|pxl|whatsapp|download|\d)/i.test(v) || !v ? "Mon logo" : v).slice(0, p.maxLength > 0 ? p.maxLength : 18);
          }
        })
        .catch(function () {
          dit("L’envoi n’a pas marché", "Réessayez, ou envoyez-le par e-mail après la commande", "erreur");
        });
    });
  }
  function qd(e) {
    var t = h[e] || {};
    return t.qmin > 1 ? t.q || t.qmin : 1;
  }
  function facultatif(e) {
    return !!((U[e] && U[e].opt) || (h[e] && h[e].opt));
  }
  Ye.forEach(function (e) {
    if (e.lit) return;
    var t = h[e.id],
      n = B[e.id],
      o = Y[e.id],
      opt = facultatif(e.id),
      r = f("article", { class: "sp", "data-id": e.id });
    r.style.setProperty("--tone", j(e.combos[0].split("-")[0]).hex);
    r.innerHTML =
      '<div class="obj-fig" data-still="' + e.id + '">' + Ae(t.ico, "ico") + "</div>" +
      (e.hero || e.v3 ? '<button type="button" class="sp-3d" aria-pressed="false">' + Ae("i-cube") + "<span>Tourner en 3D</span></button>" : "") +
      '<button type="button" class="sp-x" aria-label="Fermer"><svg class="i" aria-hidden="true"><use href="#i-x"/></svg></button><button type="button" class="sp-part" aria-label="Partager cet objet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500 12 3.500l4 4M6 11v8.500h12V11"/></svg></button><div class="sp-corps"><h3>' +
      t.t +
      (t.qmin > 1 ? ' <span class="sp-x4">×' + t.qmin + "</span>" : "") +
      '</h3><p class="sp-p">' +
      Rn(e.id) +
      '</p><button type="button" class="btn btn-y sp-open" aria-haspopup="dialog">Personnaliser</button>' +
      '<p class="sp-l">' + (e.logo ? "Nom du logo" : t.qmax ? "Vos lettres" : e.two ? "Vos deux prénoms" : opt ? "Prénom <small>facultatif</small>" : "Votre texte") + "</p>" +
      (t.qmax
        ? '<input class="sp-t" type="hidden" value="' + e.ph + '"><div class="sp-lw2" role="group" aria-label="Une lettre par bonnet"></div><p class="sp-n">Une case par bonnet : choisissez la lettre de chacun.</p>'
        : e.two
          ? '<div class="sp-duo"><input class="sp-t" type="text" maxlength="' + (e.hero === "duo" ? 10 : 8) + '" placeholder="Emma" aria-label="Premier prénom pour ' + t.one +
            '" spellcheck="false" autocomplete="off"><input class="sp-t sp-t2" type="text" maxlength="' + (e.hero === "duo" ? 10 : 8) + '" placeholder="Noé" aria-label="Second prénom pour ' + t.one + '" spellcheck="false" autocomplete="off"></div>'
          : '<input class="sp-t" type="text" maxlength="' + (e.ml || g.TEXTML[e.hero] || (e.obj ? 18 : 40)) + '" placeholder="Ex. ' + e.ph + '" aria-label="' + (e.logo ? "Nom de votre logo pour " : "Texte à écrire sur ") + t.one + '" spellcheck="false" autocomplete="off">') +
      '<p class="sp-err" role="alert" hidden></p>' +
      (opt ? '<p class="sp-n">Laissez vide pour la version sans prénom.</p>' : "") +
      (e.logo ? '<div class="sp-logo" data-logo></div>' : "") +
      '<p class="sp-l">Couleurs <span class="sp-cn"></span></p><div class="sp-c" role="radiogroup" aria-label="Couleurs">' +
      e.combos
        .map(function (s, l) {
          return yt(s, l === 0, "sc-" + e.id);
        })
        .join("") +
      "</div>" +
      (o
        ? '<p class="sp-l">' + (e.id === "lampe-moire" ? "Forme" : "Taille") + '</p><div class="sp-s" role="radiogroup" aria-label="' + (e.id === "lampe-moire" ? "Forme" : "Taille") + '">' +
          o
            .map(function (s, l) {
              return (
                '<label><input type="radio" name="sz-' + e.id + '" value="' + s.k + '"' + (l === 0 ? " checked" : "") + "><span><b>" + s.l + "</b><small>" + s.d + "</small><em>" + L(B[O(e.id, s.k)][0]) + "</em></span></label>"
              );
            })
            .join("") +
          "</div>"
        : "") +
      (e.logo
        ? ""
        : '<label class="sp-fw"><span class="sp-l">Police</span><select class="sp-f" aria-label="Police d’écriture">' +
          et
            .map(function (s) {
              return '<option value="' + s.k + '">' + s.n + "</option>";
            })
            .join("") +
          "</select></label>") +
      (t.qmax
        ? '<label class="sp-rw"><span>Nombre de ' + t.many.replace(/^lots? de [0-9]+ /, "") + '</span><input type="range" class="sp-r" min="' + t.qmin + '" max="' + t.qmax + '" step="1" value="' + t.q + '" aria-label="Nombre de pièces"><output class="sp-ro">' + t.q + "</output></label>"
        : "") +
      '<p class="sp-l sp-dl">Description</p><p class="sp-d">' + t.d + "</p>" +
      blocLiv() +
      Yo(e.id) +
      '</div><div class="sp-b"><div class="stepper" role="group" aria-label="Quantité"><button type="button" data-st="-1" aria-label="Une pièce de moins">−</button><input type="number" class="sp-q" value="' + qd(e.id) + '" min="' + (t.qmin || 1) + '" max="' + (t.qmax || 999) +
      '" inputmode="numeric" aria-label="Quantité"><button type="button" data-st="1" aria-label="Une pièce de plus">+</button></div><button type="button" class="btn btn-y sp-add">Ajouter</button></div>';
    var a = r.querySelector(".sp-c");
    ut(a, {
      mk: function (s) {
        var l = document.createElement("span");
        return ((l.className = "cchip"), (l.style.display = "contents"), (l.innerHTML = yt(s, !1, "sc-" + e.id)), l);
      },
    });
    e.logo && depotLogo(r);
    CARTES[e.id] = r;
    Jn(r);
  });
  try {
    var Qo = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: Ye.filter(function (e) {
          return !NOEL_CACHES.test(e.id) && !(horsNoel && /^noel-/.test(e.id));
        }).map(function (e, t) {
          var n = h[e.id],
            o = B[e.id];
          return {
            "@type": "ListItem",
            position: t + 1,
            item: {
              "@type": "Product",
              name: n.t,
              description: n.d,
              brand: { "@type": "Brand", name: "Noméo" },
              offers: { "@type": "Offer", priceCurrency: "EUR", price: o[0].toFixed(2), url: "#boutique" },
            },
          };
        }),
      },
      Xt = document.createElement("script");
    ((Xt.type = "application/ld+json"), (Xt.textContent = JSON.stringify(Qo)), document.head.appendChild(Xt));
  } catch (e) {}
  function Jn(e) {
    E(".sp-s label", e).forEach(function (t) {
      var n = t.querySelector("input");
      t.classList.toggle("sel", !!(n && n.checked));
    });
  }
  var Ko = [
      {
        k: "amoureux",
        t: "Pack Amoureux",
        two: 1,
        ph: ["Emma", "Hugo"],
        combos: ["rouge-blanc", "blanc-rouge", "noir-jaune", "blanc-bleu"],
        d: "Un cadeau complet pour deux : le collier en deux morceaux, les sous-verres d’amoureux, le nounours qui tient un ballon cœur et un magnet cœur chacun, tout à vos deux prénoms.",
        items: [
          ["c-coeurduo", "s", 1, "ab"],
          ["c-duo", "", 1, "ab"],
          ["c-nounours-ballon", "", 1, "ab"],
          ["c-magnetcoeur", "s", 1, "a"],
          ["c-magnetcoeur", "s", 1, "b"],
        ],
      },
      {
        k: "mariage",
        t: "Pack Mariage",
        two: 1,
        date: 1,
        ph: ["Jade", "Tom"],
        combos: ["blanc-rouge", "rouge-blanc", "blanc-bleu", "sapin-blanc"],
        d: "30 magnets aux prénoms et à la date des mariés pour les invités, un cœur gravé pour le livre d’or, les sous-verres des mariés et un nounours à bougie LED pour la table d’honneur. La quantité de magnets se règle dans le panier.",
        items: [
          ["c-magnet", "s", 30, "abd", "c-magnet2"],
          ["c-coeur", "m", 1, "abd"],
          ["c-duo", "", 1, "ab"],
        ],
      },
      {
        k: "chambre",
        t: "Pack Ma chambre",
        ph: ["Manon"],
        combos: ["blanc-bleu", "sapin-blanc", "noir-jaune", "rouge-blanc"],
        d: "De quoi marquer sa chambre à son prénom : une plaque pour la porte, son prénom en volume, un porte-clés et un magnet, tous assortis.",
        items: [
          ["plaque", "", 1, "s"],
          ["prenom-volume", "m", 1, "s"],
          ["porte-cles", "", 1, "s"],
          ["c-magnet", "s", 1, "s"],
        ],
      },
    ],
    ve = null;
  function Fn(e, t, n, o) {
    var r = F(t) || e.ph[0],
      a = e.two ? F(n) || e.ph[1] : "",
      u = F(o),
      s = r + (e.two ? " & " + a : "");
    return { a: r, b: a, ab: s, abd: s + (u ? " " + u : ""), s: r, n: "NOËL" };
  }
  var Zo = 0.3;
  function De(e) {
    var t = 0;
    return (
      e.items.forEach(function (n) {
        t += Q(O(n[0], n[1]), n[2]) * n[2];
      }),
      t
    );
  }
  function Hn(e) {
    if (e.fix) return e.fix;
    var t = 0;
    return (
      e.items.forEach(function (n) {
        var o = Q(O(n[0], n[1]), n[2]);
        t += o * n[2] - Math.round(o * n[2] * Zo * 100) / 100;
      }),
      Math.round((Math.floor(t + 1e-9) - 0.01) * 100) / 100
    );
  }
  function We(e) {
    return Hn(e);
  }
  function Wo(e) {
    var t = De(e),
      n = Math.round((t - Hn(e)) * 100) / 100,
      o = n,
      r = [];
    return (
      e.items.forEach(function (a, u) {
        var s = Q(O(a[0], a[1]), a[2]),
          l = s * a[2],
          m = u === e.items.length - 1 ? o : Math.round(((n * l) / t) * 100) / 100;
        ((o = Math.round((o - m) * 100) / 100), r.push(m));
      }),
      r
    );
  }
  function Xo(e) {
    var t = {},
      n = {};
    return (
      e.items.forEach(function (o) {
        var r = o[0] + o[3];
        t[r] = (t[r] || 0) + 1;
      }),
      e.items.map(function (o, r) {
        var a = o[0] + o[3];
        n[a] = (n[a] || 0) + 1;
        var u = h[o[0]].s || h[o[0]].t;
        return (
          o[3] === "a" ? (u += " (prénom 1)") : o[3] === "b" && (u += " (prénom 2)"),
          t[a] > 1 && (u += " n°" + n[a]),
          {
            i: r,
            label: (o[2] > 1 ? "×" + o[2] + " " : "") + u,
            note: o[2] > 1 && o[3] !== "n" ? "le même texte sur les " + o[2] : o[3] === "n" ? "une lettre par bonnet" : "",
          }
        );
      })
    );
  }
  function Gn(e) {
    return "Ajouter le pack · <s>" + L(De(e)) + "</s> " + L(We(e));
  }
  function _o(e) {
    var t = 0;
    return (
      e.items.forEach(function (n) {
        t += n[2];
      }),
      t
    );
  }
  Ko.forEach(function (e) {
      var t = f("article", { class: "sp pkc", "data-pk": e.k }),
        n = [];
      e.items.forEach(function (s) {
        var l = null;
        (n.forEach(function (m) {
          m.id === s[0] && (l = m);
        }),
          l ? (l.n += s[2]) : n.push({ id: s[0], n: s[2], st: s[4] || s[0] }));
      });
      var o = n
        .map(function (s) {
          return (
            '<figure class="pk-it"><span class="th" data-still="' +
            s.st +
            '">' +
            Ae(h[s.id].ico, "ico") +
            "</span><figcaption>" +
            (s.n > 1 ? '<b class="mult">×' + s.n + "</b> " : "") +
            '<span class="pk-nm">' + (h[s.id].s || h[s.id].t) + "</span>" +
            "</figcaption></figure>"
          );
        })
        .join("");
      t.innerHTML =
        '<div class="pack-fig" aria-hidden="true">' + o + '</div><button type="button" class="sp-x" aria-label="Fermer"><svg class="i" aria-hidden="true"><use href="#i-x"/></svg></button><button type="button" class="sp-part" aria-label="Partager cet objet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500 12 3.500l4 4M6 11v8.500h12V11"/></svg></button><div class="sp-corps"><h3>' + e.t +
        '</h3><p class="sp-p">' + L(We(e)) + " <small><s>" + L(De(e)) + "</s> −" + Math.round((1 - We(e) / De(e)) * 100) +
        ' %</small></p><button type="button" class="btn btn-y sp-open" aria-haspopup="dialog">Personnaliser le pack</button><p class="sp-l">' + (e.two ? "Vos deux prénoms" + (e.date ? " et la date" : "") : "Votre texte") + '</p><div class="pk-in">' +
        (e.two
          ? '<input class="sp-t pk-a" type="text" maxlength="14" placeholder="' + e.ph[0] + '" aria-label="Premier prénom" spellcheck="false" autocomplete="off"><input class="sp-t pk-b" type="text" maxlength="14" placeholder="' + e.ph[1] +
            '" aria-label="Second prénom" spellcheck="false" autocomplete="off">' +
            (e.date ? '<input class="sp-t pk-d" type="text" maxlength="12" placeholder="Date, ex. 12.06.2027 (facultatif)" aria-label="Date du mariage, facultatif" spellcheck="false" autocomplete="off">' : "")
          : '<input class="sp-t pk-a" type="text" maxlength="30" placeholder="Ex. ' + e.ph[0] + '" aria-label="Texte du pack" spellcheck="false" autocomplete="off">') +
        '</div><p class="sp-err" role="alert" hidden></p><p class="sp-l">Couleurs <span class="sp-cn"></span></p><div class="sp-c" role="radiogroup" aria-label="Couleurs du pack">' +
        e.combos
          .map(function (s, l) {
            return yt(s, l === 0, "pc-" + e.k);
          })
          .join("") +
        '</div><details class="pk-more"><summary>Un texte différent sur chaque pièce</summary><div class="pk-rows">' +
        Xo(e)
          .map(function (s) {
            return (
              '<label class="pk-row"><span>' + s.label + (s.note ? "<small>" + s.note + "</small>" : "") + '</span><input class="sp-t pk-i" data-i="' + s.i + '" type="text" maxlength="' + (U[e.items[s.i][0]].obj ? 18 : 40) + '" spellcheck="false" autocomplete="off"></label>'
            );
          })
          .join("") +
        '</div></details><p class="sp-l">Dans le pack</p><ul class="pk-list">' +
        n
          .map(function (s) {
            var l = e.items.some(function (m) {
              return m[0] === s.id && (m[3] === "a" || m[3] === "b");
            });
            return "<li><b>" + s.n + "</b><span>" + (s.n > 1 ? h[s.id].many : h[s.id].one) + (l ? " (un par prénom)" : "") + "</span></li>";
          })
          .join("") +
        '</ul><p class="pk-save">Vous économisez ' + L(De(e) - We(e)) + ' par rapport aux pièces à l’unité.</p><p class="sp-l sp-dl">Description</p><p class="sp-d">' + e.d + "</p>" + blocLiv() + '<p class="sp-safe">Fabriqué par Noméo, France. ' +
        (e.items.some(function (s) {
          return /magnet/.test(s[0]);
        })
          ? "Contient des aimants : hors de portée des enfants. "
          : "") +
        'Petites pièces : pas avant 3 ans. <button type="button" class="text-btn" data-legal="securite">Sécurité et entretien</button></p></div><div class="sp-b"><button type="button" class="btn btn-y pk-add"></button></div>';
      var r = t.querySelector(".sp-c");
      ut(r, {
        mk: function (s) {
          var l = document.createElement("span");
          return ((l.className = "cchip"), (l.style.display = "contents"), (l.innerHTML = yt(s, !1, "pc-" + e.k)), l);
        },
      });
      var a = t.querySelector(".pk-add");
      a.innerHTML = Gn(e);
      function u() {
        var s = Fn(e, t.querySelector(".pk-a").value, (t.querySelector(".pk-b") || {}).value, (t.querySelector(".pk-d") || {}).value);
        t.querySelectorAll(".pk-i").forEach(function (l) {
          l.placeholder = s[e.items[+l.getAttribute("data-i")][3]];
        });
      }
      (u(),
        t.querySelector(".pk-in").addEventListener("input", u),
        nomCouleurs(t),
        t.addEventListener("change", function () {
          nomCouleurs(t);
        }),
        a.addEventListener("click", function (ev) {
          t.classList.contains("is-open") && ev.stopPropagation(); // sinon le même clic rouvrirait la fiche qu'on vient de fermer
          var s = t.querySelector(".pk-a"),
            l = t.querySelector(".pk-b");
          if (!F(s.value) || (l && !F(l.value))) {
            erreur(t, F(s.value) ? l : s, e.two ? "Écrivez les deux prénoms." : "Écrivez votre texte pour continuer.");
            return;
          }
          erreur(t, s, "");
          l && erreur(t, l, "");
          var m = t.querySelector(".sp-c input:checked"),
            p = Fn(e, s.value, l && l.value, (t.querySelector(".pk-d") || {}).value),
            d = Wo(e),
            c = t.querySelectorAll(".pk-i");
          (e.items.forEach(function (v, k) {
            var A = String(c[k].value || "")
              .replace(/\s+/g, " ")
              .trim();
            Kt(v[0], { text: A || p[v[3]], combo: m ? m.value : "", qty: v[2], sz: v[1], pda: d[k], pn: e.t });
          }),
            R(e.t + " ajouté" + q + ": " + D(_o(e), "pièce", "pièces"), { label: "Voir le panier", fn: Ze }),
            t.classList.contains("is-open") && he(),
            (a.textContent = "Pack ajouté"),
            setTimeout(function () {
              a.innerHTML = Gn(e);
            }, 1800));
        }),
        (CARTES["pack-" + e.k] = t));
    });
  // ---------- boutique : toutes les cartes dans une seule grille, une barre de filtres et un champ de recherche ----------
  // Produits qui ont leur propre outil (tête, pays, portrait, création) : une carte aussi, pour qu'on les trouve par la recherche et les filtres.
  var VITRINE = [
    { k: "tete", t: "Porte-clés tête", p: "dès 14,99 €", b: "Créer ma tête", at: "data-tete-open", tags: "cles", m: "tete visage portrait personnage figurine bonhomme moi couple ami maman papa enfant avatar" },
    { k: "portrait", t: "Portrait lumineux", p: "dès 14,90 €", b: "Choisir ma photo", href: "#portrait", tags: "maison couples", m: "photo lithophane lumiere lampe cadre relief naissance bebe mariage famille animal chien chat souvenir" },
    { k: "pays", t: "Porte-clés pays", p: "7,99 €", b: "Choisir mon pays", at: "data-pays", tags: "cles petit", m: "pays carte ile voyage origine nation drapeau afghanistan afrique sud south africa albanie albania algerie algeria allemagne germany andorre andorra angola anguilla antigua barbuda and barb arabie saoudite saudi arabia argentine argentina armenie armenia aruba australie australia autriche austria azerbaidjan azerbaijan bahamas bahrein bahrain bangladesh barbade barbados belgique belgium belize benin bermudes bermuda bhoutan bhutan bielorussie belarus birmanie myanmar bolivie bolivia bosnie herzegovine bosnia herz botswana bresil brazil brunei bulgarie bulgaria burkina faso burundi cambodge cambodia cameroun cameroon canada cap vert cabo verde chili chile chine china chypre cyprus nord colombie colombia comores comoros congo republique democratique dem rep coree north korea costa rica cote ivoire croatie croatia cuba curacao danemark denmark djibouti dominique dominica egypte egypt emirats arabes unis united arab emirates equateur ecuador erythree eritrea espagne spain estonie estonia eswatini etats states america ethiopie ethiopia fidji fiji finlande finland france gabon gambie gambia georgie iles sandwich geo the georgia ghana gibraltar grece greece grenade grenada groenland greenland guam guatemala guernesey guernsey guinee bissau guinea equatoriale guyana haiti honduras hong kong hongrie hungary ile man isle norfolk island aland caimans cayman cook feroe faeroe heard mcdonald malouines falkland mariannes mariana pitcairn salomon solomon vierges americaines virgin britanniques british inde india indonesie indonesia irak iraq iran irlande ireland islande iceland israel italie italy jamaique jamaica japon japan jersey jordanie jordan kazakhstan kenya kirghizistan kyrgyzstan kiribati kosovo koweit kuwait laos lesotho lettonie latvia liban lebanon liberia libye libya liechtenstein lituanie lithuania luxembourg macao macedoine macedonia madagascar malaisie malaysia malawi mali malte malta maroc morocco maurice mauritius mauritanie mauritania mexique mexico moldavie moldova monaco mongolie mongolia montenegro montserrat mozambique namibie namibia nauru nepal nicaragua niger nigeria niue norvege norway nouvelle caledonie new caledonia zelande zealand oman ouganda uganda ouzbekistan uzbekistan pakistan palaos palau palestine panama papouasie papua paraguay pays bas netherlands perou peru philippines pologne poland porto rico puerto portugal qatar centrafricaine central african dominicaine dominican roumanie romania royaume uni kingdom russie russia rwanda sahara occidental saint barthelemy christophe nieves kitts nevis marin san marino martin partie francaise neerlandaise sint maarten pierre miquelon vincent les grenadines vin gren sainte helene helena lucie lucia salvador samoa american sao tome principe senegal serbie serbia sierra leone singapour singapore slovaquie slovakia slovenie slovenia somalie somalia somaliland soudan sudan sri lanka suede sweden suisse switzerland surinam suriname syrie syria tadjikistan tajikistan taiwan tanzanie tanzania tchad chad tchequie czechia terres australes antarctiques francaises antarctic lands territoire britannique ocean indien indian ter thailande thailand timor oriental leste togo tonga trinite tobago trinidad tunisie tunisia turkmenistan turquie turkey tuvalu ukraine uruguay vanuatu venezuela vietnam wallis futuna yemen zambie zambia zimbabwe" },
    { k: "creation", t: "Votre propre modèle", p: "dès 4,99 €", b: "Dessiner", at: "data-cr-open", tags: "cles petit pro", m: "dessin dessiner creer creation forme sur mesure unique plaque" },
  ];
  // mots que les clients tapent et qui ne sont pas dans les fiches
  var MOTS = {
    "prenom-volume": "naissance bebe enfant chambre anniversaire fille garcon maman papa mamie papi nom lettre",
    vase: "maman mamie fete des meres fleur mariage deco",
    "lampe-moire": "lampe veilleuse lumiere luminaire chambre bureau anniversaire deco led",
    "c-coeurduo": "saint valentin amour amoureux bijou pendentif couple",
    "c-coeur": "saint valentin amour amoureux bijou pendentif collier couple anniversaire",
    "c-duo": "saint valentin amour couple verre",
    "c-magnet": "aimant frigo mariage invite faire part",
    "c-magnetcoeur": "aimant frigo amour couple saint valentin",
    "c-nounours": "ours ourson peluche bebe naissance veilleuse amour saint valentin",
    "c-nounours-ballon": "ours ourson bebe naissance amour saint valentin",
    "porte-cles": "papa maman papi mamie prenom cle voiture maison chien chat fete des peres",
    "sous-verre": "bar apero verre cafe restaurant prenom",
    plaque: "chambre enfant bebe porte bureau prenom maison",
    "logo-pc": "entreprise marque association club collier",
    "logo-simple": "entreprise marque association club vitrine",
    "logo-resine": "entreprise marque association club cube bureau",
    "pack-amoureux": "coffret couple saint valentin amour",
    "pack-mariage": "coffret couple invites",
    "pack-chambre": "coffret enfant bebe naissance",
  };
  var NEUTRES = /^(cadeau|cadeaux|idee|idees|personnalise|personnalisee|personnalises|pour|avec|un|une|des|les|le|la|de|du|son|sa|mon|ma|3d|impression)$/;
  var ORDRE = ["c-coeurduo", "portrait", "c-coeur", "porte-cles", "c-nounours", "plaque", "c-duo", "c-magnet", "tete", "lampe-moire", "prenom-volume", "vase", "pays", "c-nounours-ballon", "c-magnetcoeur", "sous-verre", "pack-amoureux", "pack-chambre", "pack-mariage", "logo-pc", "logo-simple", "logo-resine", "creation"];
  function carteVitrine(v) {
    var c = f("article", { class: "sp sp-v", "data-vit": v.k });
    c.innerHTML =
      '<div class="obj-fig has-img"><img class="still" src="img/stills/v-' + v.k + '.webp" alt="" loading="lazy" decoding="async"></div><h3>' + v.t + '</h3><p class="sp-p">' + v.p + "</p>" +
      (v.href ? '<a class="btn btn-y sp-open" href="' + v.href + '">' + v.b + "</a>" : '<button type="button" class="btn btn-y sp-open" ' + v.at + ">" + v.b + "</button>");
    return c;
  }
  function sansAccent(e) {
    return String(e || "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function boutique() {
    var q0 = i("shop-q"),
      fl = i("shop-filters"),
      plus = i("shop-plus"),
      vide = i("shop-none"),
      nb = i("shop-n"),
      filtre = "tout",
      tout = !1,
      L0 = [];
    if (!je || !q0 || !fl) return;
    function tagsDe(id) {
      var a = [],
        px = (B[id] || [99])[0];
      if (/^noel-/.test(id)) a.push("noel", /^noel-(cheminee|essuie|sous-verres|bougeoir|boule-neige|calendrier|cadeau|mini-bonnets)/.test(id) ? "maison" : "ornement");
      /^c-/.test(id) && a.push("couples");
      /^(porte-cles|logo-pc)$/.test(id) && a.push("cles");
      /^(c-nounours$|c-duo|vase|lampe-moire|prenom-volume|plaque|sous-verre)/.test(id) && a.push("maison");
      ((h[id] && h[id].logo) || /^(porte-cles|sous-verre|plaque)$/.test(id)) && a.push("pro");
      px < 10 && a.push("petit");
      return a;
    }
    function ajoute(id, el, tags, mots) {
      var t = sansAccent([el.querySelector("h3").textContent, mots, MOTS[id] || ""].join(" "));
      L0.push({ el: el, id: id, tags: tags, mots: t, colle: t.replace(/ /g, "") });
    }
    Object.keys(CARTES).forEach(function (id) {
      if (NOEL_CACHES.test(id) || (horsNoel && /^noel-/.test(id))) return;
      var c = CARTES[id],
        x = h[id] || {};
      if (/^pack-/.test(id)) ajoute(id, c, ["packs"].concat(id === "pack-chambre" ? ["maison"] : ["couples"]), c.querySelector(".sp-d").textContent + " pack");
      else ajoute(id, c, tagsDe(id), [x.d, x.one, x.many, x.who, id.replace(/-/g, " ")].join(" "));
    });
    VITRINE.forEach(function (v) {
      ajoute(v.k, carteVitrine(v), v.tags.split(" "), v.m);
    });
    function rang(x) {
      var r = ORDRE.indexOf(x.id);
      return /^noel-/.test(x.id) ? -1 : r < 0 ? 99 : r;
    }
    L0.sort(function (a, b) {
      return rang(a) - rang(b);
    });
    je.textContent = "";
    L0.forEach(function (x) {
      je.appendChild(x.el);
    });
    E("button[data-f]", fl).forEach(function (b) {
      var k = b.getAttribute("data-f");
      b.hidden = k !== "tout" && !L0.some(function (x) { return x.tags.indexOf(k) >= 0; });
    });
    function premiers() {
      return window.innerWidth >= 760 && window.innerWidth < 1100 ? 9 : 8;
    }
    function range() {
      var w = sansAccent(q0.value).split(" ").filter(function (x) {
          return x && !NEUTRES.test(x) && !(horsNoel && /^(noel|fetes?|offrir)$/.test(x));
        }),
        n = 0,
        libre = filtre === "tout" && !sansAccent(q0.value),
        max = libre && !tout ? premiers() : 999;
      L0.forEach(function (x) {
        var ok =
          (filtre === "tout" || x.tags.indexOf(filtre) >= 0) &&
          w.every(function (m) {
            var r = m.length > 3 ? m.replace(/[sx]$/, "") : m;
            return x.mots.indexOf(r) >= 0 || (r.length > 3 && x.colle.indexOf(r) >= 0);
          });
        ok && n++;
        x.el.hidden = !ok;
        x.el.classList.toggle("sp-apres", ok && n > max);
      });
      vide.hidden = n > 0;
      nb.textContent = libre ? "" : n ? D(n, "objet", "objets") : "";
      nb.hidden = libre || !n;
      plus.hidden = !libre || tout || n <= max;
      plus.textContent = "Voir les " + L0.length + " objets";
      document.body.classList.toggle("shop-filtering", !libre);
      i("shop-efface").hidden = !q0.value;
    }
    function filtrer(k) {
      filtre = k;
      E("button[data-f]", fl).forEach(function (v) {
        var on = v.getAttribute("data-f") === k;
        v.setAttribute("aria-pressed", String(on));
        on && fl.scrollWidth > fl.clientWidth && fl.scrollTo({ left: v.offsetLeft - 60, behavior: uo ? "auto" : "smooth" });
      });
      range();
    }
    fl.addEventListener("click", function (d) {
      var c = d.target.closest("button[data-f]");
      c && filtrer(c.getAttribute("data-f"));
    });
    var p = 0;
    q0.addEventListener("input", function () {
      clearTimeout(p);
      p = setTimeout(function () {
        filtre !== "tout" && q0.value.trim() ? filtrer("tout") : range();
      }, 90);
    });
    q0.addEventListener("keydown", function (d) {
      d.key === "Enter" && (d.preventDefault(), clearTimeout(p), range(), q0.blur());
    });
    function vider(focus) {
      q0.value = "";
      filtrer("tout");
      focus && q0.focus({ preventScroll: !0 });
    }
    i("shop-efface").addEventListener("click", function () {
      vider(!0);
    });
    vide.addEventListener("click", function (d) {
      var c = d.target.closest("button");
      if (!c) return;
      q0.value = "";
      filtrer(c.getAttribute("data-sug") || "tout");
    });
    plus.addEventListener("click", function () {
      var a = je.querySelector(".sp-apres");
      tout = !0;
      range();
      var b = a && a.querySelector(".sp-open");
      b && b.focus({ preventScroll: !0 });
    });
    window.addEventListener("resize", range);
    // anciennes adresses de rayons : #b-couples, #b-packs… ouvrent le bon filtre
    function rayon() {
      var k = { "#b-noel": "noel", "#b-couples": "couples", "#b-packs": "packs", "#b-annee": "tout" }[location.hash];
      if (!k) return;
      filtrer(k);
      vt("boutique");
    }
    window.addEventListener("hashchange", rayon);
    range();
    rayon();
    g.filtrer = filtrer;
  }
  function Xe(e) {
    var t = e.getAttribute("data-id"),
      n = xe(t, e.querySelector(".sp-q").value),
      o = e.querySelector(".sp-c input[type=radio]:checked"),
      r = e.querySelector(".sp-s input:checked"),
      a = e.querySelector(".sp-f"),
      u = e.querySelector(".sp-t2"),
      s = e.querySelector(".sp-t").value,
      l = u ? (F(s) || F(u.value) ? (F(s) || "LÉA") + " & " + (F(u.value) || "NOÉ") : "") : s;
    return { id: t, q: n, text: l, combo: o ? o.value : "", sz: r ? r.value : "", fo: a ? qe(a.value) : "" };
  }
  function _t(e) {
    var t = e.querySelector(".sp-r"),
      n = e.querySelector(".sp-q");
    if (t && n) {
      t.value = n.value;
      var o = e.querySelector(".sp-ro");
      o && (o.textContent = n.value);
    }
  }
  function Yn(e) {
    var t = e.querySelector(".sp-t"),
      n = e.querySelector(".sp-lw2");
    if (!(!t || !n)) {
      var o = Array.from(n.querySelectorAll(".sp-ca"))
        .map(function (r) {
          return r.value || "_";
        })
        .join("");
      t.value = o;
    }
  }
  function $o(e) {
    var t = e.querySelector(".sp-lw2"),
      n = e.querySelector(".sp-t");
    if (!(!t || !n)) {
      var o = xe(e.getAttribute("data-id"), e.querySelector(".sp-q").value),
        r = t.querySelectorAll(".sp-ca").length;
      if (r !== o) {
        var a = r
          ? Array.from(t.querySelectorAll(".sp-ca")).map(function (l) {
              return l.value;
            })
          : Array.from(n.value).map(function (l) {
              return l === "_" ? "" : l;
            });
        t.innerHTML = "";
        for (var u = 0; u < o; u++) {
          var s = document.createElement("input");
          ((s.type = "text"),
            (s.className = "sp-ca"),
            (s.maxLength = 1),
            (s.value = a[u] || ""),
            (s.autocomplete = "off"),
            (s.spellcheck = !1),
            s.setAttribute("aria-label", "Lettre du bonnet " + (u + 1)),
            s.setAttribute("autocapitalize", "characters"),
            t.appendChild(s));
        }
        Yn(e);
      }
    }
  }
  function be() {
    E(".sp[data-id]").forEach($o);
    E(".sp[data-id]").forEach(function (e) {
      var t = Xe(e),
        n = O(t.id, t.sz),
        o = Q(n, Qe(n) + t.q),
        r = e.querySelector(".sp-cn");
      e.querySelector(".sp-p").innerHTML = e.classList.contains("is-open") && !(h[t.id].qmin > 1) ? L(o) + (t.q > 1 ? "<small>la pièce</small>" : "") : Rn(t.id);
      e.querySelector(".sp-add").textContent = "Ajouter · " + L(o * t.q);
      r && t.combo && (r.textContent = rt(de(t.combo)));
    });
  }
  var le = f("div", { class: "sp-host", role: "dialog", "aria-modal": "true", "aria-label": "Personnaliser votre objet", tabindex: "-1", hidden: "" });
  document.body.appendChild(le);
  var ce = null,
    $ = null,
    qt = null;
  // adresses courtes : nomeo-atelier.com/#vase ouvre directement la fiche du vase
  var ADRESSES = {
    "lampe-moire": "lampe", vase: "vase", "prenom-volume": "prenom", "c-coeur": "coeur", "c-coeurduo": "collier", "c-duo": "sous-verres-couple", "c-magnet": "magnet", "c-magnetcoeur": "magnet-coeur",
    "c-nounours": "nounours", "c-nounours-ballon": "nounours-ballon", "porte-cles": "porte-cles", "sous-verre": "sous-verres", plaque: "plaque", "logo-pc": "logo-porte-cles", "logo-simple": "logo", "logo-resine": "logo-resine",
    "pack-amoureux": "pack-amoureux", "pack-mariage": "pack-mariage", "pack-chambre": "pack-chambre",
  };
  function ficheDe(e) {
    e = String(e || "").replace(/^#/, "");
    for (var k in ADRESSES) if (e && ADRESSES[k] === e) return CARTES[k] || null;
    return null;
  }
  function adresseDe(e) {
    var k = e.getAttribute("data-pk");
    return ADRESSES[k ? "pack-" + k : e.getAttribute("data-id")] || "";
  }
  // Outils lourds (moteur 3D, configurateur de tête, outil de dessin) : téléchargés seulement quand on s'en sert.
  g.moteur3d = function () {
    return window.A77charge ? window.A77charge("3d") : Promise.reject();
  };
  var OUTILS = { "data-tete-open": "tete", "data-cr-open": "creer" },
    outilPret = {};
  function outil(e, t) {
    if (!window.A77charge) return Promise.reject();
    var n = t && t.textContent;
    t && !t.classList.contains("en-charge") && (t.classList.add("en-charge"), t.setAttribute("aria-busy", "true"));
    return window.A77charge(e).then(
      function () {
        outilPret[e] = 1;
        t && (t.classList.remove("en-charge"), t.removeAttribute("aria-busy"));
      },
      function () {
        t && (t.classList.remove("en-charge"), t.removeAttribute("aria-busy"));
        R("Le chargement n’a pas marché. Vérifiez votre connexion et réessayez.", !1);
        throw new Error(e);
      },
    );
  }
  function outilDe(e) {
    var t = e.target && e.target.closest && e.target.closest("[data-tete-open],[data-cr-open]");
    return t ? { b: t, k: OUTILS[t.hasAttribute("data-tete-open") ? "data-tete-open" : "data-cr-open"] } : null;
  }
  document.addEventListener(
    "click",
    function (e) {
      var t = outilDe(e);
      if (!t || outilPret[t.k]) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      outil(t.k, t.b).then(function () {
        t.b.click();
      }, function () {});
    },
    !0,
  );
  // dès que le doigt ou la souris arrive sur le bouton, le téléchargement commence
  ["pointerdown", "pointerover", "focusin"].forEach(function (n) {
    document.addEventListener(
      n,
      function (e) {
        var t = outilDe(e);
        t && window.A77charge && window.A77charge(t.k).catch(function () {});
      },
      { passive: !0 },
    );
  });
  function outilAdresse() {
    location.hash === "#tete" && !outilPret.tete && outil("tete").catch(function () {});
  }
  window.addEventListener("hashchange", outilAdresse);
  outilAdresse();
  var retourFiche = 0,
    doigt = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  function Qn(e, t) {
    ce && he();
    qt = document.activeElement;
    $ = f("div", { class: "sp-ph" });
    $.style.height = e.offsetHeight + "px";
    e.parentNode.insertBefore($, e);
    ce = e;
    e.classList.remove("rv", "rv-in");
    e.classList.add("is-open");
    le.appendChild(e);
    le.setAttribute("aria-label", "Personnaliser : " + e.querySelector("h3").textContent);
    le.hidden = !1;
    e.querySelector(".sp-corps").scrollTop = 0;
    document.documentElement.classList.add("sp-lock");
    var n = adresseDe(e);
    if (n && t !== "adresse")
      try {
        history.pushState({ a77f: 1 }, "", "#" + n);
      } catch (r) {}
    g.moteur3d && g.moteur3d();
    be();
    e.hasAttribute("data-id") && perso(e) && _e(e);
    // au clavier : le champ de texte est prêt ; au doigt : pas de clavier qui s'ouvre tout seul
    setTimeout(function () {
      var r = doigt ? le : e.querySelector(".sp-t:not([type=hidden])") || e.querySelector(".sp-x");
      try {
        ce === e && r.focus({ preventScroll: !0 });
      } catch (a) {}
    }, 60);
  }
  // vrai si le client a déjà changé quelque chose (texte, couleurs, taille) : l'image doit alors suivre
  function perso(e) {
    var t = Xe(e),
      n = U[t.id];
    return !!(t.text.trim() || (n && t.combo && t.combo !== n.combos[0]) || (Y[t.id] && t.sz && t.sz !== Y[t.id][0].k) || (t.fo && t.fo !== et[0].k));
  }
  function arreter3d(e) {
    var t = e.querySelector(".sp-3d");
    if (t && t.getAttribute("aria-pressed") === "true") {
      t.setAttribute("aria-pressed", "false");
      t.querySelector("span").textContent = "Tourner en 3D";
      e.classList.remove("en-3d");
      g.studio && g.studio.unmount();
    }
  }
  function he(t) {
    if (!ce) return;
    var e = ce;
    arreter3d(e);
    e.classList.remove("is-open");
    E(".cpick", e).forEach(function (r) {
      r.hidden = !0;
    });
    E(".cmore", e).forEach(function (r) {
      r.setAttribute("aria-expanded", "false");
    });
    $ && $.parentNode && ($.parentNode.insertBefore(e, $), $.parentNode.removeChild($));
    ce = null;
    $ = null;
    le.hidden = !0;
    document.documentElement.classList.remove("sp-lock");
    // la boutique garde ses photos : l'image d'origine revient sur la carte
    var n = e.querySelector(".obj-fig[data-still]"),
      o = n && g.stills[n.getAttribute("data-still")];
    o && g.setImg(n, o);
    be();
    if (t !== "retour")
      try {
        if (history.state && history.state.a77f) {
          retourFiche = 1;
          history.back();
        } else ficheDe(location.hash) && history.replaceState(null, "", location.pathname + location.search);
      } catch (r) {}
    if (qt && qt.focus)
      try {
        qt.focus({ preventScroll: !0 });
      } catch (r) {}
  }
  window.addEventListener("popstate", function () {
    if (retourFiche) {
      retourFiche = 0;
      return;
    }
    var e = history.state && history.state.a77f,
      t = ficheDe(location.hash);
    ce && !(e && t === ce) ? he("retour") : !ce && t && Qn(t, "adresse");
  });
  window.addEventListener("hashchange", function () {
    var e = ficheDe(location.hash);
    e && ce !== e && Qn(e, "adresse");
  });
  (le.addEventListener("click", function (e) {
    e.target === le && he();
  }),
    document.addEventListener("keydown", function (e) {
      if (ce) {
        if (e.key === "Escape") {
          (e.preventDefault(), he());
          return;
        }
        if (e.key === "Tab") {
          var t = E("a[href],button:not([disabled]),input:not([type=hidden]):not([disabled]),select", ce).filter(function (r) {
            return r.offsetParent !== null || r === document.activeElement;
          });
          if (!t.length) return;
          var n = t[0],
            o = t[t.length - 1];
          e.shiftKey && document.activeElement === n
            ? (e.preventDefault(), o.focus())
            : !e.shiftKey && document.activeElement === o && (e.preventDefault(), n.focus());
        }
      }
    }));
  function nomCouleurs(e) {
    var t = e.querySelector(".sp-c input[type=radio]:checked"),
      n = e.querySelector(".sp-cn");
    n && t && (n.textContent = rt(de(t.value)));
  }
  function erreur(e, t, n) {
    var o = e.querySelector(".sp-err");
    o && ((o.textContent = n || ""), (o.hidden = !n));
    t && (n ? (t.setAttribute("aria-invalid", "true"), t.focus()) : t.removeAttribute("aria-invalid"));
  }
  // partage : chaque produit a sa page (nomeo-atelier.com/p/vase/) avec sa photo, son nom et son prix
  function partager(e) {
    var u = "https://nomeo-atelier.com/p/" + adresseDe(e) + "/",
      t = e.querySelector("h3").textContent;
    if (navigator.share) navigator.share({ title: t + " · Noméo", url: u }).catch(function () {});
    else
      Ot(u, function (n) {
        R(n ? "Lien copié : collez-le dans un message." : u, !1);
      });
  }
  function Kn(e) {
    var t = e.target.closest(".sp");
    if (!t) return;
    if (!t.classList.contains("is-open")) {
      // dans la boutique, toute la carte se touche
      var b = t.querySelector(".sp-open");
      if (t.classList.contains("sp-v")) {
        e.target.closest(".sp-open") || (b && b.click());
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      Qn(t);
      return;
    }
    if (e.target.closest(".sp-part")) {
      partager(t);
      return;
    }
    if (e.target.closest(".sp-x")) {
      he();
      return;
    }
    var n = e.target.closest(".sp-s label");
    if (n) {
      setTimeout(function () {
        (Jn(t), be(), _e(t));
      }, 0);
      return;
    }
    var r = e.target.closest("[data-st]");
    if (r) {
      var a = t.querySelector(".sp-q");
      ((a.value = xe(t.getAttribute("data-id"), z(a.value) + parseInt(r.getAttribute("data-st"), 10))), _t(t), be());
      return;
    }
    var v = e.target.closest(".sp-3d");
    if (v) {
      if (v.getAttribute("aria-pressed") === "true") {
        arreter3d(t);
        _e(t);
        return;
      }
      var y3 = v.querySelector("span");
      v.setAttribute("aria-pressed", "true");
      y3.textContent = "Chargement…";
      var monte = function () {
        if (ce !== t || v.getAttribute("aria-pressed") !== "true") return;
        var w = t.querySelector(".obj-fig");
        (perso(t) || facultatif(t.getAttribute("data-id"))) && _e(t);
        if (g.studio && g.studio.mount(w.getAttribute("data-still"), w)) ((y3.textContent = "Glissez pour tourner"), t.classList.add("en-3d"));
        else ((y3.textContent = "3D indisponible"), v.setAttribute("aria-pressed", "false"));
      };
      g.studioReady ? monte() : (document.addEventListener("a77:studio", monte, { once: !0 }), g.moteur3d && g.moteur3d());
      return;
    }
    if (e.target.closest(".sp-add")) {
      var s = Xe(t),
        l = t.querySelector(".sp-t"),
        x = h[s.id],
        c = t.querySelector(".sp-lw2 .sp-ca");
      var l2 = t.querySelector(".sp-t2");
      if (l2 && !(F(l.value) && F(l2.value))) {
        erreur(t, F(l.value) ? l2 : l, "Écrivez les deux prénoms.");
        return;
      }
      if (!s.text.replace(/_/g, "").trim() && !facultatif(s.id)) {
        erreur(t, c || l, x.logo ? "Indiquez le nom de votre logo." : x.qmax ? "Choisissez au moins une lettre." : "Écrivez votre texte pour continuer.");
        return;
      }
      erreur(t, l, "");
      l2 && erreur(t, l2, "");
      Kt(s.id, { text: s.text, combo: s.combo, qty: s.q, sz: s.sz, fo: s.fo, lo: t._logo, im: photoFiche(t) });
      t.querySelector(".sp-q").value = qd(s.id);
      _t(t);
      R("Dans votre panier" + q + ": " + x.one + (s.text.trim() ? " «" + q + s.text.trim() + q + "»" : ""), { label: "Voir le panier", fn: Ze });
      l.value = "";
      t._videLogo && t._videLogo();
      var p = t.querySelector(".sp-t2");
      p && (p.value = "");
      he();
    }
  }
  function _e(e) {
    if (!(!g.stillCombo || !e || !e.hasAttribute("data-id"))) {
      var t = Xe(e),
        n = e.querySelector(".obj-fig[data-still]");
      if (!(!n || !t.combo)) {
        e.style.setProperty("--tone", j(t.combo.split("-")[0]).hex);
        if (h[t.id] && h[t.id].logo) {
          g.stillLogo &&
            g.stillLogo(t.id, t.combo, function (a) {
              Xe(e).combo === t.combo && g.setImg(n, a);
            });
          return;
        }
        var o = !1,
          r = io(t.id, t.sz);
        // vase et lampe : sans prénom, l'aperçu montre l'objet sans prénom (« \xa0 » = rien d'écrit)
        (g.stillText && (t.text.trim() || facultatif(t.id))
          ? (o = g.stillText(
              t.id,
              t.combo,
              t.text.trim().slice(0, 40) || "\xa0",
              t.fo,
              function (a) {
                g.setImg(n, a);
              },
              r,
            ))
          : g.stillText && g.stillText(t.id, t.combo, "", "", function () {}),
          o ||
            g.stillCombo(
              t.id,
              t.combo,
              function (a) {
                g.setImg(n, a);
              },
              r,
            ));
      }
    }
  }
  var Zn = 0;
  function Wn(e) {
    (clearTimeout(Zn),
      (Zn = setTimeout(function () {
        _e(e);
      }, 380)));
  }
  ([je, le].forEach(function (e) {
    (e.addEventListener("keydown", function (t) {
      var n = t.target;
      n.classList && n.classList.contains("sp-ca") && t.key === "Backspace" && !n.value && n.previousElementSibling && n.previousElementSibling.focus();
    }),
      e.addEventListener("change", function (t) {
        var n = t.target;
        n.closest && (n.closest(".sp-c") || n.closest(".sp-f") || n.classList.contains("sp-f")) && _e(n.closest(".sp"));
      }),
      e.addEventListener("input", function (t) {
        var n = t.target;
        if (n.classList && n.classList.contains("sp-ca")) {
          n.value = n.value.replace(/\s/g, "").toUpperCase().slice(0, 1);
          var o = n.closest(".sp");
          (Yn(o), n.value && n.nextElementSibling && n.nextElementSibling.focus(), Wn(o));
          return;
        }
        if (n.classList && n.classList.contains("sp-r")) {
          var r = n.closest(".sp");
          ((r.querySelector(".sp-q").value = n.value), _t(r), be());
          return;
        }
        if (n.classList && n.classList.contains("sp-q")) {
          var a = n.closest(".sp");
          if (a) {
            var u = parseInt(n.value, 10);
            if (!isNaN(u)) {
              var s = a.querySelector(".sp-r");
              if (s) {
                s.value = Math.max(+s.min, Math.min(+s.max, u));
                var l = a.querySelector(".sp-ro");
                l && (l.textContent = s.value);
              }
              be();
            }
          }
          return;
        }
        n.classList && (n.classList.contains("sp-t") || n.classList.contains("sp-t2")) && (erreur(n.closest(".sp"), n, ""), Wn(n.closest(".sp")));
      }));
  }),
    document.addEventListener("a77:studio", function () {
      ce && ce.hasAttribute("data-id") && perso(ce) && _e(ce);
    }),
    boutique(),
    [je, le].forEach(function (e) {
      (e.addEventListener("click", Kn), e.addEventListener("input", be), e.addEventListener("change", be));
    }));
  function Xn(e, t, n, o, r) {
    var a = U[e];
    if (a) {
      var u = i("o-" + a.hero);
      if ((u && ((u.checked = !0), u.dispatchEvent(new Event("change", { bubbles: !0 }))), o)) {
        var s = P.querySelector('input[name="msz"][value="' + o + '"]');
        s && ((s.checked = !0), s.dispatchEvent(new Event("change", { bubbles: !0 })));
      }
      if (r) {
        var l = i("mfo-" + r);
        l && ((l.checked = !0), l.dispatchEvent(new Event("change", { bubbles: !0 })));
      }
      if (t) {
        var m = String(t).split(/\s*&\s*/);
        (ln.test(a.hero) && Le ? ((W.value = m[0]), (Le.value = m[1] || ""), Le.dispatchEvent(new Event("input", { bubbles: !0 }))) : (W.value = t),
          W.dispatchEvent(new Event("input", { bubbles: !0 })));
      }
      if (n) {
        var p = i("c-" + n);
        if (p && p.name === "combo") ((p.checked = !0), p.dispatchEvent(new Event("change", { bubbles: !0 })));
        else if (K(n)) {
          var d = P.querySelector('input[name="combo"]').closest(".chips");
          d && d._setCombo && d._setCombo(n);
        }
      }
      vt("essayer");
    }
  }
  var ee = i("c-name"),
    I = i("c-email"),
    ge = i("c-tel"),
    _n = i("c-more"),
    $n = i("c-mail"),
    xt = i("c-wa"),
    er = i("c-copy"),
    Te = i("c-state");
  var FICHIERS = "https://nomeo-pay.jesuismatheo77.workers.dev/f/";
  function $t() {
    var e = ["Bonjour,", "", "Je souhaite commander :"];
    S.forEach(function (n) {
      var o = O(n.id, n.sz),
        r = Q(o, Qe(o));
      if (n.id === "creation") {
        e.push("- " + n.qty + " × " + (n.text || "Création sur mesure") + " : " + n.cd + " : " + L(r) + " la pièce, " + L(r * n.qty), "  Code de ma création : " + n.cu);
        return;
      }
      e.push(
        "- " +
          n.qty +
          " × " +
          h[n.id].t +
          (Y[n.id] ? ", " + kt(n.id, n.sz).toLowerCase() : "") +
          " (" +
          de(n.combo) +
          ")" +
          (/^litho/.test(n.id) && /^Photo réf\. [0-9a-f]{40}$/.test(n.text)
            ? ", photo à télécharger : " + FICHIERS + n.text.slice(11)
            : n.text ? (h[n.id].logo ? ", logo « " + n.text + " »" + (n.lo ? " à télécharger : " + FICHIERS + n.lo : "") : ", texte « " + n.text + " »" + (n.fo ? ", police " + ot(n.fo) : "")) : "") +
          nt(n.id, n.dg) +
          " : " +
          L(r) +
          " la pièce, " +
          L(r * n.qty) +
          (n.pda && gt(n, r) ? ", remise " + n.pn + " (−" + L(gt(n, r)) + ") : " + L(Gt(n, r)) : ""),
      );
    });
    var t = S.some(function (n) {
      return h[n.id] && h[n.id].logo && !n.lo;
    });
    return (
      t && e.push("", "Je vous envoie mon logo en pièce jointe (PNG, SVG ou PDF) par e-mail."),
      e.push("", "Articles : " + L(Yt()), "Livraison : " + (port() ? L(port() / 100) : "offerte"), "Total : " + L(Yt() + port() / 100), ""),
      ee.value.trim() && e.push("Nom : " + ee.value.trim()),
      I.value.trim() && e.push("E-mail : " + I.value.trim()),
      ge.value.trim() && e.push("Téléphone : " + ge.value.trim()),
      _n.value.trim() && e.push("Message : " + _n.value.trim()),
      e.push("", "Merci !"),
      e.join(`
`)
    );
  }
  function eo() {
    if (S.length) {
      var e = $t(),
        t = "Commande Noméo, " + D(Qt(), "article", "articles");
      (b.email &&
        ($n.href =
          "mailto:" +
          b.email +
          "?subject=" +
          encodeURIComponent(t) +
          "&body=" +
          encodeURIComponent(
            e.replace(
              /\n/g,
              `\r
`,
            ),
          )),
        b.whatsapp ? ((xt.hidden = !1), (xt.href = "https://wa.me/" + b.whatsapp + "?text=" + encodeURIComponent(e))) : (xt.hidden = !0));
    }
  }
  Wt.addEventListener("input", eo);
  function en() {
    var e = ee.value.trim(),
      t = I.value.trim(),
      n = ge.value.trim(),
      o = null;
    return (
      re(ee, ""),
      re(I, ""),
      re(ge, ""),
      e || (re(ee, "Écrivez votre prénom et votre nom."), (o = ee)),
      !t && !n
        ? (re(I, "Ajoutez un e-mail ou un téléphone pour qu’on puisse vous répondre."), (o = o || I))
        : t && !I.validity.valid && (re(I, "Cet e-mail semble incomplet. Exemple : nom@mail.fr"), (o = o || I)),
      o ? ((Te.textContent = "Il manque une information pour envoyer la commande."), o.focus(), !1) : !0
    );
  }
  ([ee, I, ge].forEach(function (e) {
    e.addEventListener("input", function () {
      (re(ee, ""), re(I, ""), re(ge, ""));
    });
  }),
    $n.addEventListener("click", function (e) {
      if (!en() || !b.email) {
        e.preventDefault();
        return;
      }
      Te.textContent = "Si votre messagerie ne s’ouvre pas, copiez la commande et écrivez-nous à " + b.email + ".";
    }),
    xt.addEventListener("click", function (e) {
      en() || e.preventDefault();
    }));
  var te = i("c-send"),
    tr = i("c-bot"),
    Ve = !1;
  function envoyee(e) {
    i("c-done").hidden = !e;
    i("t-cart").textContent = e ? "Commande envoyée" : "Mon panier";
    Zt.classList.toggle("cart-envoye", e);
    Ve = !1;
    te.disabled = !1;
    e && Zt.querySelector(".cart-in").scrollTo && ((Zt.scrollTop = 0), (Zt.querySelector(".cart-in").scrollTop = 0));
  }
  (te.addEventListener("click", function () {
    if (!(Ve || !S.length || !en()) && !tr.value) {
      ((Ve = !0), (te.disabled = !0), (Te.textContent = "Envoi en cours…"));
      var e = new Date(),
        t =
          "NM-" +
          String(e.getFullYear()).slice(2) +
          ("0" + (e.getMonth() + 1)).slice(-2) +
          ("0" + e.getDate()).slice(-2) +
          "-" +
          Math.random().toString(36).slice(2, 5).toUpperCase(),
        n = {
          access_key: w,
          subject: "Commande Noméo " + t + ", " + D(Qt(), "article", "articles") + " : " + ee.value.trim(),
          from_name: "Site Noméo",
          name: ee.value.trim(),
          phone: ge.value.trim(),
          message:
            "Commande n° " +
            t +
            `

` +
            $t(),
        };
      (I.value.trim() && (n.email = I.value.trim()),
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(n),
        })
          .then(function (o) {
            return o.json().then(function (r) {
              return { ok: o.ok && r.success, j: r };
            });
          })
          .then(function (o) {
            if (o.ok)
              // la commande est partie : le panier est vidé, seul le récapitulatif reste affiché
              ((Te.textContent = ""), (i("c-no").textContent = t), (S = []), ht(), Pe(), envoyee(!0));
            else throw new Error("fail");
          })
          .catch(function () {
            ((Ve = !1),
              (te.disabled = !1),
              (Te.textContent = "L’envoi n’a pas marché. Réessayez, ou écrivez-nous par e-mail avec le lien ci-dessous."));
          }));
    }
  }),
    i("c-done-ok").addEventListener("click", function () {
      Zt.close && Zt.close();
    }),
    Zt.addEventListener("close", function () {
      envoyee(!1);
    }),
    er.addEventListener("click", function () {
      Ot($t(), function (e) {
        Te.textContent = e ? "Commande copiée : collez-la dans un message." : "Copie impossible, sélectionnez le texte à la main.";
      });
    }));
  var to = { "logo-pc": "v-logo-pc", "logo-simple": "v-logo-simple", "logo-resine": "v-logo-resine", "noel-boule-logo": "noel-boule-logo" };
  (Object.keys(to).forEach(function (e) {
    (g.stills || (g.stills = {}), (g.stills[e] = "img/stills/" + to[e] + ".webp"));
  }),
    E(".sp[data-id]").forEach(function (e) {
      g.applyStills(e);
    }),
    Fo(),
    Pe(),
    (function () {
      var e = ficheDe(location.hash);
      e && Qn(e, "adresse");
    })(),
    pe(),
    qo(),
    x.length && (ue = !1),
    To(),
    zo(),
    An(),
    Cn(),
    window.addEventListener("resize", Pn));
})(),
  (function () {
    if (!(!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var w = [0, 60, 130, 190, 260, 320],
        b = "#comment .steps-h, #comment .steps-list li, .sec-shop .shop-sub, .sec-shop .sp, .pkc",
        y = new IntersectionObserver(
          function (C) {
            var G = 0;
            C.forEach(function (ne) {
              if (ne.isIntersecting) {
                var j = ne.target;
                (y.unobserve(j),
                  (j.style.transitionDelay = w[Math.min(G++, w.length - 1)] + "ms"),
                  j.classList.add("rv-in"),
                  setTimeout(function () {
                    (j.classList.remove("rv", "rv-in"), (j.style.transitionDelay = ""));
                  }, 1100));
              }
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
        ),
        N = document.querySelectorAll(b);
      (N.forEach(function (C) {
        var G = C.getBoundingClientRect();
        (G.top < window.innerHeight * 0.94 && G.bottom > 0) || (C.classList.add("rv"), y.observe(C));
      }),
        setTimeout(function () {
          document.querySelectorAll(".rv:not(.rv-in)").forEach(function (C) {
            var G = C.getBoundingClientRect();
            G.top < window.innerHeight && C.classList.add("rv-in");
          });
        }, 2500));
    }
  })(),
  (function () {
    var w = document.getElementById("o-boule");
    if (w) {
      var b = function () {
        w.checked || ((w.checked = !0), w.dispatchEvent(new Event("change", { bubbles: !0 })));
      };
      (b(),
        window.addEventListener("pageshow", function (y) {
          y.persisted && b();
        }));
    }
  })(),
  (function () {
    var w = document.getElementById("liquid-logo");
    if (!(!w || !("IntersectionObserver" in window)) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var b = !1;
      new IntersectionObserver(
        function (y) {
          var N = y[0].isIntersecting;
          if (N) {
            b || ((b = !0), (w.src = "img/logo-liquid.mp4"));
            var C = w.play();
            C && C.catch && C.catch(function () {});
          } else b && w.pause();
        },
        { threshold: 0.2 },
      ).observe(w);
    }
  })(),
  (function () {
    var w = [].slice.call(document.querySelectorAll("#mode .auds, #resto .auds"));
    w.forEach(function (b) {
      var y = b.querySelectorAll(":scope > .aud").length;
      if (!(y <= 3)) {
        b.classList.add("fold");
        var N = document.createElement("button");
        ((N.type = "button"),
          (N.className = "btn btn-glass fold-btn"),
          (N.textContent = "Voir les " + (y - 3) + " autres"),
          N.addEventListener("click", function () {
            (b.classList.add("open"), (N.style.display = "none"));
          }),
          b.parentNode.insertBefore(N, b.nextSibling));
      }
    });
  })(),
  (function () {
    var w = document.getElementById("scene-bg");
    if (!w || !window.matchMedia("(max-width: 759px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var b = navigator.connection;
    if (b && b.saveData) return;
    function y() {
      if (((w.src = "img/scene-bg.mp4"), "IntersectionObserver" in window))
        new IntersectionObserver(
          function (C) {
            C.forEach(function (G) {
              if (G.isIntersecting) {
                var ne = w.play();
                ne && ne.catch && ne.catch(function () {});
              } else w.pause();
            });
          },
          { threshold: 0.1 },
        ).observe(w);
      else {
        var N = w.play();
        N && N.catch && N.catch(function () {});
      }
    }
    document.readyState === "complete"
      ? setTimeout(y, 400)
      : window.addEventListener("load", function () {
          setTimeout(y, 400);
        });
  })());
// Lien direct vers une partie de la page (#questions, #boutique…) : la page s'allonge pendant le chargement ; la partie visée reste en place jusqu'au premier geste.
(function () {
  var vise = null, minuterie = 0, tours = 0;
  function stop() {
    vise = null;
  }
  function cale() {
    if (!vise || document.documentElement.classList.contains("sp-lock")) return;
    var y = vise.getBoundingClientRect().top - (parseFloat(getComputedStyle(vise).scrollMarginTop) || 0);
    Math.abs(y) > 2 && window.scrollBy({ top: y, behavior: "instant" });
  }
  var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0], id = "";
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch (e) {}
  var cible = id && !(nav && /reload|back_forward/.test(nav.type)) && document.getElementById(id);
  if (!cible || !cible.offsetHeight || getComputedStyle(cible).position === "fixed") return;
  vise = cible;
  ["touchstart", "wheel", "keydown", "mousedown"].forEach(function (e) {
    window.addEventListener(e, stop, { once: !0, passive: !0 });
  });
  minuterie = setInterval(function () {
    cale();
    ++tours > 24 && stop();
    vise || clearInterval(minuterie);
  }, 250);
  cale();
  window.ResizeObserver && new ResizeObserver(cale).observe(document.body);
})();
// Délai annoncé avant le paiement, et « Renoncer au contrat ici » (chargé au premier clic, ou par l'adresse #renoncer).
(function () {
  function ouvrir() {
    document.querySelectorAll("dialog[open]").forEach(function (d) {
      d.id !== "renonce" && d.close();
    });
    window.A77charge("renonce").then(function () {
      window.A77.renoncer();
    }).catch(function () {
      location.href = "mailto:nomeo.atelier@gmail.com?subject=" + encodeURIComponent("Rétractation");
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-renonce]");
    b && (e.preventDefault(), ouvrir());
  });
  function adresse() {
    location.hash === "#renoncer" && ouvrir();
  }
  window.addEventListener("hashchange", adresse);
  adresse();
  // la barre du panier laisse la place aux boutons principaux de l'accueil et au bas de page
  var d = document.getElementById("cdock"), vus = [];
  if (d && window.IntersectionObserver) {
    var o = new IntersectionObserver(function (l) {
      l.forEach(function (x) {
        var k = vus.indexOf(x.target);
        x.isIntersecting ? k < 0 && vus.push(x.target) : k >= 0 && vus.splice(k, 1);
      });
      d.classList.toggle("dock-cache", vus.length > 0);
    }, { threshold: 0.4 });
    document.querySelectorAll(".hs-cta,.foot-base").forEach(function (x) {
      o.observe(x);
    });
  }
})();
