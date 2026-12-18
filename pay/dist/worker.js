// Noméo – serveur de paiement (Cloudflare Worker + Stripe Embedded Checkout)
// Le navigateur envoie seulement : quoi, combien, options. Les PRIX sont recalculés ici.
// Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
//   STRIPE_SECRET_KEY  (secret)   sk_test_... puis sk_live_...
//   STRIPE_PUBLISHABLE_KEY        pk_test_... puis pk_live_...
//   (les frais de livraison se règlent dans livraison.json sur le site)
//   ALLOWED_ORIGINS    (optionnel) origines autorisées, séparées par des virgules
const CATALOG = {"B":{"litho":[14.9,14.9,14.9,14.9,14.9],"litho:m":[19.9,19.9,19.9,19.9,19.9],"litho:l":[29.9,29.9,29.9,29.9,29.9],"litho-lampe":[19.9,19.9,19.9,19.9,19.9],"litho-lampe:m":[26.9,26.9,26.9,26.9,26.9],"litho-lampe:l":[39.9,39.9,39.9,39.9,39.9],"sous-verre":[5.99,4.99,4.99,4.99,4.99],"porte-cles":[3.99,2.39,2.19,2.19,1.99],"medaille":[4.99,3.99,3.99,2.99,2.99],"plaque":[5.99,4.99,3.99,3.99,3.99],"noel-boule":[4.99,3.99,3.99,2.99,2.99],"noel-boule:m":[6.99,5.99,4.99,4.99,4.99],"noel-boule:l":[10.99,9.99,7.99,7.99,6.99],"noel-boule-logo":[5.99,4.99,4.99,4.99,3.99],"noel-boule-logo:m":[8.99,7.99,5.99,5.99,4.99],"noel-boule-logo:l":[10.99,9.99,9.99,8.99,7.99],"logo-pc":[3.99,2.99,2.39,2.29,2.19],"logo-pc:m":[4.99,3.99,2.99,2.99,2.99],"logo-pc:l":[5.99,4.99,4.99,3.99,3.99],"logo-resine":[14.99,12.99,11.99,10.99,10.99],"logo-resine:m":[29.99,26.99,24.99,22.99,21.99],"logo-resine:l":[59.99,54.99,49.99,46.99,44.99],"logo-simple":[3.99,2.99,2.99,2.39,2.39],"logo-simple:m":[5.99,4.99,4.99,3.99,3.99],"logo-simple:l":[10.99,9.99,7.99,7.99,7.99],"noel-etoile":[3.99,2.99,2.99,2.39,2.39],"noel-etoile:m":[5.99,4.99,4.99,3.99,3.99],"noel-etoile:l":[7.99,6.99,5.99,4.99,4.99],"noel-sapin":[3.99,2.99,2.99,2.39,2.39],"noel-sapin:m":[5.99,4.99,4.99,3.99,3.99],"noel-sapin:l":[7.99,6.99,5.99,4.99,4.99],"noel-calendrier":[30.99,29.99,28.99,26.99,25.99],"noel-bonhomme-art":[13.99,12.99,10.99,10.99,10.99],"noel-lutin":[13.99,12.99,10.99,10.99,10.99],"noel-boule-bonhomme":[9.99,8.99,8.99,7.99,6.99],"noel-boule-pere-noel":[9.99,8.99,8.99,7.99,6.99],"noel-cheminee":[15.99,14.99,13.99,13.99,12.99],"noel-orn-sapin":[4.99,3.99,3.99,3.99,2.99],"noel-orn-flocon":[4.99,3.99,3.99,3.99,2.99],"noel-orn-cloche":[4.99,3.99,3.99,3.99,2.99],"noel-orn-canne":[4.99,3.99,3.99,3.99,2.99],"noel-orn-houx":[4.99,3.99,3.99,3.99,2.99],"noel-orn-renne":[4.99,3.99,3.99,3.99,2.99],"noel-orn-comete":[4.99,3.99,3.99,3.99,2.99],"noel-cadeau":[13.99,12.99,12.99,11.99,10.99],"noel-cadeau:m":[23.99,22.99,21.99,20.99,19.99],"noel-cadeau:l":[35.99,34.99,33.99,32.99,31.99],"noel-essuie-tout":[25.99,24.99,24.99,24.99,23.99],"noel-cheminee-deco":[18.99,17.99,16.99,16.99,15.99],"noel-sous-verres":[18.99,17.99,16.99,16.99,15.99],"noel-boule-neige":[15.99,14.99,13.99,13.99,12.99],"noel-bougeoir":[13.99,12.99,10.99,10.99,10.99],"noel-mini-bonnets":[3.49,2.99,2.99,2.79,2.59],"noel-orn-bonhomme":[10.99,9.99,9.99,9.99,8.99],"noel-orn-pere-noel":[10.99,9.99,9.99,9.99,8.99],"noel-bonhomme":[5.99,4.99,4.99,4.99,4.99],"noel-bonhomme:m":[9.99,8.99,7.99,6.99,6.99],"noel-bonhomme:l":[11.99,9.99,8.99,8.99,8.99],"c-coeurduo":[6.49,4.99,4.99,4.99,4.99],"c-coeurduo:m":[6.99,5.49,4.99,4.99,4.99],"c-coeurduo:l":[7.99,6.49,5.49,5.49,5.49],"c-coeur":[5.99,4.49,4.49,4.49,4.49],"c-coeur:m":[5.99,4.99,4.49,4.49,4.49],"c-coeur:l":[8.49,6.99,6.99,6.99,6.99],"c-duo":[7.99,6.99,5.99,5.99,5.99],"c-lampe":[12.99,11.49,11.49,11.49,9.49],"c-lampe:m":[15.49,13.99,12.49,12.49,12.49],"c-lampe:l":[18.49,14.99,13.49,13.49,13.49],"c-magnet":[3.99,2.99,2.99,2.39,2.39],"c-magnet:m":[4.99,3.99,3.99,2.99,2.99],"c-magnet:l":[5.99,4.99,4.99,4.99,3.99],"c-magnetcoeur":[3.99,2.39,2.39,2.39,2.09],"c-magnetcoeur:m":[5.99,4.49,4.49,4.49,4.49],"c-magnetcoeur:l":[5.99,4.99,4.49,4.49,4.49],"j-puzzle":[6.99,5.99,5.99,5.99,5.99],"j-laby":[8.99,7.99,7.99,7.99,7.99],"j-animal":[6.99,5.99,5.99,5.99,5.99],"j-toupie":[5.99,4.99,4.99,4.99,4.99],"noel-etiquette":[3.99,2.39,2.29,2.19,2.19],"noel-etiquette:m":[4.99,3.99,3.99,2.99,2.99],"noel-etiquette:l":[6.99,5.99,4.99,4.99,4.99],"noel-cimier":[11.99,10.99,9.99,9.99,8.99],"g-casque":[13.99,12.99,10.99,10.99,9.99],"g-manette":[10.99,9.99,9.99,8.99,8.99],"marque-page":[3.99,2.99,2.99,2.39,2.39],"prenom-volume":[8.99,7.99,6.99,5.99,5.99],"prenom-volume:m":[10.99,9.99,9.99,8.99,8.99],"prenom-volume:l":[11.99,10.99,9.99,9.99,8.99],"tirelire":[13.99,12.99,10.99,10.99,9.99],"lampe-moire":[29.99,28.99,27.99,26.99,25.99],"lampe-moire:d":[39.99,38.99,37.99,36.99,35.99],"vase":[11.99,10.99,9.99,9.99,8.99],"vase:m":[16.99,15.99,14.99,13.99,12.99],"vase:l":[22.99,21.99,19.99,18.99,17.99],"c-nounours":[15.99,14.99,13.99,12.99,12.99],"c-nounours-ballon":[17.99,16.99,15.99,15.99,14.99]},"Y":{"litho":[{"k":"s","l":"Petit","d":"10 × 8 cm"},{"k":"m","l":"Moyen","d":"15 × 10 cm"},{"k":"l","l":"Grand","d":"20 × 15 cm"}],"litho-lampe":[{"k":"s","l":"Petit","d":"10 × 8 cm"},{"k":"m","l":"Moyen","d":"15 × 10 cm"},{"k":"l","l":"Grand","d":"20 × 15 cm"}],"noel-boule":[{"k":"s","l":"Petite","d":"Ø 30 mm"},{"k":"m","l":"Moyenne","d":"Ø 45 mm"},{"k":"l","l":"Grande","d":"Ø 60 mm"}],"noel-etoile":[{"k":"s","l":"Petite","d":"76 mm"},{"k":"m","l":"Moyenne","d":"10 cm"},{"k":"l","l":"Grande","d":"13 cm"}],"noel-sapin":[{"k":"s","l":"Petit","d":"79 mm"},{"k":"m","l":"Moyen","d":"10 cm"},{"k":"l","l":"Grand","d":"13 cm"}],"noel-bonhomme":[{"k":"s","l":"Petit","d":"6,5 cm"},{"k":"m","l":"Moyen","d":"9 cm"},{"k":"l","l":"Grand","d":"12,5 cm"}],"c-coeurduo":[{"k":"s","l":"Petit","d":"5 cm"},{"k":"m","l":"Moyen","d":"6,5 cm"},{"k":"l","l":"Grand","d":"8 cm"}],"c-coeur":[{"k":"s","l":"Petit","d":"7 cm"},{"k":"m","l":"Moyen","d":"9 cm"},{"k":"l","l":"Grand","d":"11 cm"}],"c-lampe":[{"k":"s","l":"Petite","d":"8 cm"},{"k":"m","l":"Moyenne","d":"10 cm"},{"k":"l","l":"Grande","d":"12 cm"}],"c-magnet":[{"k":"s","l":"Petit","d":"5,5 cm"},{"k":"m","l":"Moyen","d":"7 cm"},{"k":"l","l":"Grand","d":"9 cm"}],"c-magnetcoeur":[{"k":"s","l":"Petit","d":"5 cm"},{"k":"m","l":"Moyen","d":"6,5 cm"},{"k":"l","l":"Grand","d":"8 cm"}],"noel-etiquette":[{"k":"s","l":"Petite","d":"72 mm"},{"k":"m","l":"Moyenne","d":"9,5 cm"},{"k":"l","l":"Grande","d":"12 cm"}],"noel-cadeau":[{"k":"s","l":"Petite","d":"10 cm"},{"k":"m","l":"Moyenne","d":"14 cm"},{"k":"l","l":"Grande","d":"18 cm"}],"noel-boule-logo":[{"k":"s","l":"Petite","d":"Ø 30 mm"},{"k":"m","l":"Moyenne","d":"Ø 45 mm"},{"k":"l","l":"Grande","d":"Ø 60 mm"}],"logo-pc":[{"k":"s","l":"Petit","d":"18 mm"},{"k":"m","l":"Moyen","d":"27 mm"},{"k":"l","l":"Grand","d":"40 mm"}],"logo-resine":[{"k":"s","l":"Petit","d":"cube 4 cm"},{"k":"m","l":"Moyen","d":"cube 6 cm"},{"k":"l","l":"Grand","d":"cube 8 cm"}],"logo-simple":[{"k":"s","l":"Petit","d":"30 mm"},{"k":"m","l":"Moyen","d":"50 mm"},{"k":"l","l":"Grand","d":"80 mm"}],"prenom-volume":[{"k":"s","l":"Petit","d":"10 cm de large"},{"k":"m","l":"Moyen","d":"14 cm"},{"k":"l","l":"Grand","d":"17 cm"}],"lampe-moire":[{"k":"f","l":"Flamme","d":"arrondie"},{"k":"d","l":"Droite","d":"en cylindre"}],"vase":[{"k":"s","l":"Petit","d":"12 cm de haut"},{"k":"m","l":"Moyen","d":"18 cm"},{"k":"l","l":"Grand","d":"24 cm"}]},"H":{"noel-boule":{"t":"Boule de Noël","s":"Boule de Noël","one":"boule de Noël","many":"boules de Noël","ref":"N1","dims":"Ø 30, 45 ou 60 mm","max":"sur mesure sur demande","q":1,"ico":"i-noel-boule","who":"particuliers, familles, restaurants, commerces","d":"Une vraie boule creuse en 3D, avec le texte de votre choix en relief. Livrée avec son fil doré, prête à accrocher au sapin."},"noel-etoile":{"t":"Étoile de Noël","s":"Étoile de Noël","one":"étoile de Noël","many":"étoiles de Noël","ref":"N2","dims":"76, 100 ou 130 mm","max":"sur mesure sur demande","q":1,"ico":"i-noel-etoile","who":"particuliers, familles, restaurants, commerces","d":"Une étoile avec le texte de votre choix, livrée avec son fil doré, pour une branche du sapin ou une fenêtre."},"noel-calendrier":{"t":"Calendrier de l’Avent","s":"Calendrier de l’Avent","one":"calendrier de l’Avent","many":"calendriers de l’Avent","ref":"N7","dims":"17,5 cm de large, 18 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-noel-calendrier","who":"familles, couples, enfants, bureaux","d":"Une maison de village de 24 petites portes numérotées de 1 à 24, avec son toit enneigé, sa cheminée et son étoile. Votre prénom est écrit sur la plinthe, devant. Chaque porte se retire à la main pour glisser derrière un petit mot, un jeton « bon pour » ou un mini-objet. Livré vide, sans friandises.","ml":10},"noel-orn-bonhomme":{"t":"Ornement bonhomme de neige","s":"Ornement bonhomme","one":"ornement bonhomme de neige","many":"ornements bonhomme de neige","ref":"N13","dims":"8 cm de haut, 7 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, enfants, cadeaux, boutiques","d":"Un ornement de sapin : un petit bonhomme de neige en volume, avec son bonnet de Père Noël, son écharpe rouge et ses boutons, debout dans un cadre rond. Votre prénom est écrit en relief sur la base du cadre, et il est livré avec son cordon rouge pour l’accrocher.","ml":9},"noel-mini-bonnets":{"t":"Mini bonnets de Père Noël","s":"Mini bonnets de Père Noël","one":"mini bonnet de Père Noël","many":"mini bonnets","ref":"N15","dims":"3 cm de haut chacun, à partir de 4","max":"sur mesure sur demande","q":4,"qmin":4,"qmax":20,"ico":"i-noel-perenoel","who":"familles, enfants, cadeaux, boutiques","d":"De petits bonnets de Père Noël, avec leur bord de fourrure blanche et leur pompon, à poser sur un cadeau, une bouteille, un verre ou une table de fête. Chaque bonnet porte une lettre en relief : écrivez votre mot (NOËL, LÉA, JOYEUX NOËL…), une lettre par bonnet. On les prend par 4 au minimum, jusqu’à 20, et le prix de chaque bonnet baisse avec la quantité.","ml":20},"noel-bougeoir":{"t":"Bougeoir Père Noël et sapin","s":"Bougeoir de Noël","one":"bougeoir de Noël","many":"bougeoirs de Noël","ref":"N16","dims":"8 cm de haut, 9 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, tables de fête, cadeaux, boutiques","d":"Un petit bougeoir de Noël : un Père Noël qui salue à côté d’un sapin décoré (guirlandes, boules et étoile), debout sur un socle rond. Devant, un logement accueille la bougie LED à piles, fournie, dont la lumière douce éclaire la scène sans aucune vraie flamme. Votre prénom est écrit en relief sur le socle, devant la bougie.","ml":12},"noel-orn-flocon":{"t":"Ornement flocon","s":"Ornement flocon","one":"ornement flocon","many":"ornements flocon","ref":"N19","dims":"7 cm de haut, 4 à 6 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"sapin, familles, cadeaux, boutiques","d":"Un ornement de sapin plat et léger : un joli flocon de neige à six branches, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.","ml":9},"noel-orn-cloche":{"t":"Ornement cloche","s":"Ornement cloche","one":"ornement cloche","many":"ornements cloche","ref":"N20","dims":"7 cm de haut, 4 à 6 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"sapin, familles, cadeaux, boutiques","d":"Un ornement de sapin plat et léger : une cloche de Noël avec son bandeau et son battant, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.","ml":9},"noel-orn-canne":{"t":"Ornement canne à sucre","s":"Ornement canne à sucre","one":"ornement canne à sucre","many":"ornements canne à sucre","ref":"N21","dims":"7 cm de haut, 4 à 6 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"sapin, familles, cadeaux, boutiques","d":"Un ornement de sapin plat et léger : une canne à sucre rayée, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.","ml":9},"noel-orn-houx":{"t":"Ornement houx","s":"Ornement houx","one":"ornement houx","many":"ornements houx","ref":"N22","dims":"7 cm de haut, 4 à 6 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"sapin, familles, cadeaux, boutiques","d":"Un ornement de sapin plat et léger : une branche de houx avec ses trois baies, avec ses détails dans la deuxième couleur. Une petite plaquette en bas porte votre prénom en relief. Livré avec un cordon rouge pour l’accrocher au sapin. Vous pouvez en commander plusieurs, dans des couleurs et avec des prénoms différents.","ml":9},"noel-cadeau":{"t":"Grosse boîte cadeau","s":"Boîte cadeau","one":"boîte cadeau","many":"boîtes cadeau","ref":"N25","dims":"3 tailles : 10, 14 ou 18 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, enfants, cadeaux, boutiques","d":"Une grosse boîte cadeau vide, avec son couvercle qui s’emboîte : un ruban dans la deuxième couleur et un gros nœud sur le dessus. Votre prénom est écrit en relief sur les deux côtés. On y glisse un petit cadeau, des bonbons ou un mot, et elle se range ensuite d’une année sur l’autre.","ml":9},"noel-essuie-tout":{"t":"Porte-essuie-tout bonnet de Père Noël","s":"Porte-essuie-tout Noël","one":"porte-essuie-tout de Noël","many":"porte-essuie-tout de Noël","ref":"N26","dims":"37 cm de haut, base de 17 cm","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, cuisines, cadeaux, boutiques","d":"Un porte-essuie-tout pour la cuisine de Noël : une base ronde bordée de boules de neige, un grand mât avec trois anneaux, et un gros bonnet de Père Noël penché au sommet, avec sa collerette de boules et son pompon. On enfile le rouleau sur le mât et on pose le bonnet dessus. Votre nom est écrit en relief sur la base. Il s’imprime en trois pièces (base, mât, bonnet) qui s’emboîtent.","ml":10},"noel-cheminee-deco":{"t":"Cheminée de Noël lumineuse","s":"Cheminée lumineuse","one":"cheminée de Noël lumineuse","many":"cheminées de Noël lumineuses","ref":"N27","dims":"15 cm de large, 11 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, salons, cadeaux, boutiques","d":"Une cheminée de Noël en briques en relief, avec sa grande arche et ses bûches noires. Le fond est fermé pour que la lumière reste dans l’âtre : la bougie LED, fournie, se glisse par l’avant, au-dessus des bûches, et se pose derrière elles. Elle fait le feu qui danse. Sur le manteau, une guirlande, une bougie rouge et de petits cadeaux, et votre nom écrit devant.","ml":12},"noel-sous-verres":{"t":"Sous-verres de Noël avec support","s":"Sous-verres de Noël","one":"lot de 6 sous-verres de Noël","many":"lots de 6 sous-verres de Noël","ref":"N28","dims":"6 sous-verres de 9,3 cm, support de 10,4 cm","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, tables de fête, cadeaux, boutiques","d":"Un lot de 6 sous-verres de Noël rangés dans leur support rond. Chaque sous-verre est bien plat et a son liseré, un sapin avec son étoile, des petits flocons de neige et votre prénom. Le support a une encoche devant pour attraper les sous-verres du bout des doigts.","ml":9},"noel-boule-neige":{"t":"Boule à neige lumineuse","s":"Boule à neige lumineuse","one":"boule à neige lumineuse","many":"boules à neige lumineuses","ref":"N17","dims":"6,5 cm de haut, 9 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, chambres, tables de fête, cadeaux","d":"Une boule à neige qui s’allume : sous un dôme transparent, une petite scène d’hiver avec un bonhomme de neige, une maison à la fenêtre allumée et des sapins. La bougie LED à piles, fournie, se glisse dans le socle creux par derrière et éclaire la scène par en dessous. Votre prénom est écrit en relief sur le socle, devant. Aucune vraie flamme.","ml":12},"noel-cheminee":{"t":"Boîte cheminée du Père Noël","s":"Boîte cheminée","one":"boîte cheminée","many":"boîtes cheminée","ref":"N12","dims":"8 cm de haut, 7 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"familles, enfants, cadeaux, boutiques","d":"Une petite boîte de rangement en forme de cheminée ronde en briques. Le Père Noël est resté coincé la tête en bas : ses jambes en l’air, avec leurs bottes noires, sont le couvercle, posé sur un petit nuage de neige qui goutte. Idéale pour les bonbons, les petits cadeaux ou les clés. Votre prénom est écrit en relief sur le plateau, devant.","ml":12},"noel-lutin":{"t":"Gnome de Noël","s":"Gnome de Noël","one":"gnome de Noël","many":"gnomes de Noël","ref":"N11","dims":"10 cm de haut, socle de 6 cm","max":"sur mesure sur demande","q":1,"ico":"i-noel-perenoel","who":"enfants, familles, cadeaux, boutiques","d":"Un petit gnome de Noël façon peluche nordique : grand bonnet pointu penché, barbe blanche en pointe, nez rond, ventre rouge bien visible, bras rayés rouge et blanc avec leurs moufles, et deux pieds ovales. Il se tient sur un socle rond de neige où votre prénom est écrit en relief, devant.","ml":10},"noel-bonhomme":{"t":"Bonhomme de neige 3D","s":"Bonhomme de neige","one":"bonhomme de neige","many":"bonhommes de neige","ref":"N6","dims":"6,5, 9 ou 12,5 cm","max":"sur mesure sur demande","q":1,"ico":"i-noel-bonhomme","who":"particuliers, familles, restaurants, commerces","d":"Un vrai bonhomme de neige en volume, avec chapeau, écharpe et nez, et votre prénom sur le ventre. Il se pose sur une étagère ou sous le sapin."},"noel-sapin":{"t":"Sapin de Noël","s":"Sapin de Noël","one":"sapin de Noël","many":"sapins de Noël","ref":"N3","dims":"79, 105 ou 135 mm","max":"sur mesure sur demande","q":1,"ico":"i-noel-sapin","who":"particuliers, familles, restaurants, commerces","d":"Un petit sapin avec le texte de votre choix, livré avec son fil doré, à suspendre ou à offrir."},"noel-boule-logo":{"t":"Boule de Noël à votre logo","s":"Boule à votre logo","one":"boule de Noël à votre logo","many":"boules de Noël à votre logo","ref":"N5","dims":"Ø 30, 45 ou 60 mm","max":"sur mesure sur demande","q":1,"ico":"i-noel-boule","who":"particuliers, associations, commerces","logo":1,"d":"Une vraie boule creuse avec votre logo en relief sur le devant, et une boucle pour l’accrocher. Vous m’envoyez votre logo par e-mail."},"noel-etiquette":{"t":"Étiquette cadeau","s":"Étiquette cadeau","one":"étiquette cadeau","many":"étiquettes cadeau","ref":"N4","dims":"72, 95 ou 120 mm","max":"sur mesure sur demande","q":1,"ico":"i-noel-etiquette","who":"particuliers, familles, commerces","d":"Le texte de votre choix en relief, livrée avec son fil doré pour l’attacher au cadeau."},"c-coeurduo":{"t":"Collier cœur en deux morceaux","s":"Collier cœur duo","one":"collier cœur en deux morceaux","many":"colliers cœur en deux morceaux","ref":"D1","dims":"5, 6,5 ou 8 cm","max":"sur mesure sur demande","q":1,"ico":"i-c-coeurduo","who":"couples, amis, famille","d":"Un cœur coupé en deux moitiés qui s’emboîtent, un prénom sur chacune et une chaîne pour chaque morceau : un collier pour vous, un pour l’autre. Vendu par paire, avec les deux chaînes argentées."},"c-coeur":{"t":"Cœur gravé","s":"Cœur gravé","one":"cœur gravé","many":"cœurs gravés","ref":"D2","dims":"7, 9 ou 11 cm","max":"sur mesure sur demande","q":1,"ico":"i-c-coeur","who":"couples, mariages, anniversaires","d":"Un vrai cœur bombé, arrondi de tous les côtés, avec vos prénoms et une date en relief sur le dessus, dans une autre couleur. Livré avec sa chaîne argentée, à porter ou à offrir."},"c-duo":{"t":"Sous-verres d’amoureux","s":"Sous-verres duo","one":"duo de sous-verres","many":"duos de sous-verres","ref":"D3","dims":"2 sous-verres Ø 78 mm","max":"sur mesure sur demande","q":1,"ico":"i-c-duo","who":"couples, pendaison de crémaillère, mariages","d":"Deux sous-verres d’amoureux qui vont ensemble : un cœur plein sur l’un, un cœur en contour sur l’autre, et un prénom sur chacun. Vendu par paire."},"c-magnet":{"t":"Magnet à votre texte","s":"Magnet","one":"magnet","many":"magnets","ref":"D5","dims":"5,5, 7 ou 9 cm","max":"sur mesure sur demande","q":1,"ico":"i-c-magnet","who":"particuliers, couples, commerces, mariages","d":"Une plaque avec votre texte en relief et un aimant collé au dos, pour le frigo ou un tableau. Idéal en lot pour un mariage ou un événement."},"c-magnetcoeur":{"t":"Magnet cœur","s":"Magnet cœur","one":"magnet cœur","many":"magnets cœur","ref":"D6","dims":"5, 6,5 ou 8 cm","max":"sur mesure sur demande","q":1,"ico":"i-c-magnetcoeur","who":"particuliers, couples, mariages","d":"Un cœur avec votre texte en relief et un aimant collé au dos. Parfait pour un petit mot sur le frigo."},"porte-cles":{"t":"Porte-clés au logo","s":"Porte-clés","one":"porte-clés","many":"porte-clés","ref":"01","dims":"130 × 26 mm","max":"jusqu’à 170 × 40 mm","q":50,"ico":"i-porte-cles","who":"clubs, commerces, événements, cadeaux d’entreprise","d":"Votre nom ou votre logo en relief, en deux couleurs. Livré avec son anneau métallique. Un objet qu’on garde sur soi toute l’année. La longueur suit le texte."},"sous-verre":{"t":"Sous-verres","s":"Sous-verres","one":"sous-verre","many":"sous-verres","ref":"03","dims":"Ø 90 mm","max":"de Ø 80 à Ø 110 mm","q":50,"ico":"i-sous-verre","who":"restaurants, bars, commerces","d":"Votre nom gravé en creux sur un sous-verre, avec de la feutrine collée dessous, pour le bar ou la terrasse."},"logo-pc":{"t":"Votre logo en porte-clés","s":"Logo en porte-clés","one":"porte-clés à votre logo","many":"porte-clés à votre logo","ref":"L1","dims":"18, 27 ou 40 mm","max":"sur mesure sur demande","q":1,"ico":"i-porte-cles","who":"particuliers, clubs, marques, commerces","logo":1,"d":"Votre logo en relief, avec un anneau pour le porte-clés ou le collier. Vous m’envoyez votre logo par e-mail."},"logo-resine":{"t":"Logo flottant en résine","s":"Logo flottant","one":"logo flottant en résine","many":"logos flottants en résine","ref":"L3","dims":"cube de 4, 6 ou 8 cm","max":"sur mesure sur demande","q":1,"ico":"i-logo","who":"particuliers, marques, commerces, cadeaux","logo":1,"d":"Votre logo en volume qui flotte au cœur d’un cube de résine transparente : une pièce à poser sur un bureau ou une étagère. Vous m’envoyez votre logo par e-mail."},"logo-simple":{"t":"Logo en volume","s":"Logo en volume","one":"logo en volume","many":"logos en volume","ref":"L2","dims":"30, 50 ou 80 mm","max":"sur mesure sur demande","q":1,"ico":"i-logo","who":"particuliers, clubs, marques, commerces","logo":1,"d":"Votre logo découpé en volume, sans anneau : à poser, coller ou offrir. Vous m’envoyez votre logo par e-mail."},"plaque":{"t":"Plaque de porte","s":"Plaque","one":"plaque de porte","many":"plaques de porte","ref":"07","dims":"130 × 42 mm","max":"jusqu’à 170 × 80 mm","q":5,"ico":"i-plaque","who":"bureaux, restaurants, clubs","d":"Pour une salle, un bureau ou un vestiaire, avec deux trous de fixation."},"noel-cimier":{"t":"Étoile de cimier","s":"Étoile de cimier","one":"étoile de cimier","many":"étoiles de cimier","ref":"N7","dims":"12 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-cimier","who":"particuliers, familles, restaurants, commerces","d":"Une grande étoile pour le haut du sapin, avec le texte de votre choix en relief. Une douille dessous s’enfile sur la pointe de l’arbre.","ml":10},"g-casque":{"t":"Support de casque gamer","s":"Support de casque","one":"support de casque","many":"supports de casque","ref":"G1","dims":"15 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-casque","who":"joueurs, ados, cadeaux","d":"Un socle stable et un mât qui s’évase en un bras : l’arceau du casque se pose en travers, les écouteurs pendent de chaque côté. Votre pseudo est écrit sur le socle. Le casque de la photo n’est pas fourni.","ml":12},"g-manette":{"t":"Support de manette","s":"Support de manette","one":"support de manette","many":"supports de manette","ref":"G2","dims":"15 × 11 cm, 12 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-manette","who":"joueurs, ados, cadeaux","d":"Un mur incliné et deux gros bras qui tiennent la manette par-dessous, comme on porte un enfant sous les aisselles : elle reste penchée en arrière, bien calée et stable. Votre pseudo est écrit à plat devant. La manette de la photo n’est pas fournie.","ml":12},"marque-page":{"t":"Marque-page à son prénom","s":"Marque-page","one":"marque-page","many":"marque-pages","ref":"B1","dims":"14 cm de long","max":"sur mesure sur demande","q":1,"ico":"i-marque-page","who":"lecteurs, enfants, classes, cadeaux","d":"Un marque-page fin avec son prénom sur la tête large et une petite étoile. La languette se glisse entre les pages.","ml":12},"prenom-volume":{"t":"Prénom en volume","s":"Prénom en volume","one":"prénom en volume","many":"prénoms en volume","ref":"B2","dims":"10, 14 ou 17 cm de large","max":"sur mesure sur demande","q":1,"ico":"i-prenom","who":"chambres d’enfant, naissances, mariages, cadeaux","d":"Les lettres de son prénom, épaisses, qui tiennent debout sur un petit socle : à poser sur une étagère ou une commode. La hauteur des lettres dépend de la longueur du prénom.","ml":9},"tirelire":{"t":"Tirelire cochon","s":"Tirelire cochon","one":"tirelire cochon","many":"tirelires cochon","ref":"B3","dims":"13 cm de long","max":"sur mesure sur demande","q":1,"ico":"i-tirelire","who":"enfants, naissances, cadeaux","d":"Un cochon avec son prénom sur le flanc et une fente pour les pièces sur le dos. Imprimé d’un seul bloc : un bouchon rond sous le ventre se retire pour sortir l’argent, sans rien casser.","ml":10},"lampe-moire":{"opt":1,"t":"Lampe moirée","s":"Lampe moirée","one":"lampe moirée","many":"lampes moirées","ref":"B5","dims":"flamme 20 cm de haut, droite 15 cm","max":"sur mesure sur demande","q":1,"ico":"i-c-lampe","who":"chambres, bureaux, cadeaux, décoration","d":"Un cône lumineux sous un abat-jour à lamelles que l’on fait tourner à la main : le motif change comme une vague. Deux formes au choix, la flamme arrondie (comme sur la vidéo) ou la droite en cylindre. Avec ou sans prénom sur le socle. Livrée avec sa LED et son câble de 1,5 m. Imprimée et montée à la main.","ml":10},"vase":{"t":"Vase à son prénom","s":"Vase","one":"vase à son prénom","many":"vases à leur prénom","ref":"B4","dims":"12, 18 ou 24 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-vase","who":"maisons, cadeaux, mariages, fêtes des mères, remerciements","d":"Un vase en forme de poire, aux cannelures tordues, avec ou sans prénom en relief devant. Pour des fleurs séchées ou artificielles ; pour des fleurs fraîches, glissez un petit verre ou un tube d’eau à l’intérieur, car le vase n’est pas étanche.","ml":12},"c-nounours-ballon":{"t":"Nounours au ballon cœur","s":"Nounours au ballon cœur","one":"nounours au ballon cœur","many":"nounours au ballon cœur","ref":"D6","dims":"10 cm de large, 16 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-c-nounours","who":"couples, cadeaux, Saint-Valentin","d":"Un nounours assis, détaillé, avec son écharpe, un cœur sur le ventre et des plantes de pieds, qui tient un grand ballon cœur par un cordon épais. Vos prénoms sont écrits sur le ballon. Imprimé d’un seul bloc sur un socle : yeux, nez et bouche en noir, le reste en deux couleurs au choix.","ml":12},"c-nounours":{"t":"Nounours à bougie LED","s":"Nounours à bougie LED","one":"nounours à bougie LED","many":"nounours à bougie LED","ref":"D5","dims":"7,4 cm de large, 9 cm de haut","max":"sur mesure sur demande","q":1,"ico":"i-c-nounours","who":"couples, chambres, cadeaux","d":"Un nounours aux yeux ronds, les bras levés et un grand cœur découpé sur le ventre. Son corps est creux et ouvert dessous : on le pose sur sa petite bougie LED, fournie, et la lumière douce passe par le cœur. Pas de plateau dessous : l'ours se pose directement sur la bougie. Vos prénoms sont écrits en relief sur le ventre, sous le cœur. Bougie LED à piles livrée avec l'ours, jamais de vraie flamme sous le plastique.","ml":12},"litho":{"t":"Portrait lumineux","s":"Portrait lumineux","one":"portrait lumineux","many":"portraits lumineux","ref":"L1","dims":"10 × 8, 15 × 10 ou 20 × 15 cm","max":"sur mesure sur demande","q":1,"ico":"i-litho","who":"familles, couples, souvenirs, cadeaux","d":"Votre photo imprimée en relief dans une plaque blanche très fine. Éteinte, on voit un relief blanc ; devant une lumière, votre photo apparaît. Livrée sur un petit pied, à poser devant une fenêtre ou une lampe.","ml":60},"litho-lampe":{"t":"Portrait lumineux avec boîte noire","s":"Portrait lumineux avec boîte noire","one":"portrait lumineux avec boîte noire","many":"portraits lumineux avec boîte noire","ref":"L2","dims":"10 × 8, 15 × 10 ou 20 × 15 cm","max":"sur mesure sur demande","q":1,"ico":"i-litho","who":"familles, couples, souvenirs, cadeaux","d":"La même plaque photo, dans une boîte noire (la lumière ressort mieux) avec une bougie LED à piles fournie. La plaque se glisse par le haut, comme une cartouche : changer de photo prend dix secondes. Un petit bouchon la retient si la boîte tombe.","ml":60}},"PACKS":[{"k":"amoureux","t":"Pack Amoureux","two":1,"ph":["Emma","Hugo"],"combos":["rouge-blanc","blanc-rouge","noir-jaune","blanc-bleu"],"d":"Un cadeau complet pour deux : le collier en deux morceaux, les sous-verres d’amoureux, le nounours qui tient un ballon cœur et un magnet cœur chacun, tout à vos deux prénoms.","items":[["c-coeurduo","s",1,"ab"],["c-duo","",1,"ab"],["c-nounours-ballon","",1,"ab"],["c-magnetcoeur","s",1,"a"],["c-magnetcoeur","s",1,"b"]]},{"k":"mariage","t":"Pack Mariage","two":1,"date":1,"ph":["Jade","Tom"],"combos":["blanc-rouge","rouge-blanc","blanc-bleu","sapin-blanc"],"d":"30 magnets aux prénoms et à la date des mariés pour les invités, un cœur gravé pour le livre d’or, les sous-verres des mariés et un nounours à bougie LED pour la table d’honneur. La quantité de magnets se règle dans le panier.","items":[["c-magnet","s",30,"abd","c-magnet2"],["c-coeur","m",1,"abd"],["c-duo","",1,"ab"]]},{"k":"chambre","t":"Pack Ma chambre","ph":["Manon"],"combos":["blanc-bleu","sapin-blanc","noir-jaune","rouge-blanc"],"d":"De quoi marquer sa chambre à son prénom : une plaque pour la porte, son prénom en volume, un porte-clés et un magnet, tous assortis.","items":[["plaque","",1,"s"],["prenom-volume","m",1,"s"],["porte-cles","",1,"s"],["c-magnet","s",1,"s"]]}],"TIERS":[1,10,25,50,100],"ZO":0.3,"COLORS":{"jaune":"jaune tournesol","noir":"noir","blanc":"blanc","rouge":"rouge","bleu":"bleu","sapin":"vert bambou","orange":"orange","gris":"gris","rose":"rose","violet":"violet","turquoise":"turquoise","marron":"marron","bordeaux":"bordeaux","beige":"beige","dore":"doré","argent":"argent","vertclair":"vert clair","marine":"bleu marine"},"IDS":["noel-boule","noel-etoile","noel-calendrier","noel-orn-bonhomme","noel-mini-bonnets","noel-bougeoir","noel-orn-flocon","noel-orn-cloche","noel-orn-canne","noel-orn-houx","noel-cadeau","noel-essuie-tout","noel-cheminee-deco","noel-sous-verres","noel-boule-neige","noel-cheminee","noel-lutin","noel-bonhomme","noel-sapin","noel-boule-logo","noel-etiquette","c-coeurduo","c-coeur","c-duo","c-magnet","c-magnetcoeur","porte-cles","sous-verre","logo-pc","logo-resine","logo-simple","plaque","noel-cimier","g-casque","g-manette","marque-page","prenom-volume","tirelire","lampe-moire","vase","c-nounours-ballon","c-nounours","litho","litho-lampe"]};
const { B, Y, H, PACKS, TIERS, ZO, COLORS, IDS } = CATALOG;
const DEFAULT_ORIGINS = ['https://nomeo-atelier.com', 'https://www.nomeo-atelier.com'];
const MAX_LINES = 40, MAX_QTY = 999;

// ---------- prix (mêmes règles que le site) ----------
const r2 = x => Math.round(x * 100) / 100;
const key = (id, sz) => { const s = Y[id]; return s && sz && sz !== s[0].k ? id + ':' + sz : id; };
const tierIdx = q => { let t = 0; TIERS.forEach((n, i) => { if (q >= n) t = i; }); return t; };
const unitPrice = (k, q) => { const a = B[k]; return a ? a[tierIdx(q)] : null; };
const clampQty = (id, q) => {
  let n = parseInt(q, 10); if (!(n >= 1)) n = 1; n = Math.min(n, MAX_QTY);
  const h = H[id] || {}; if (h.qmin) n = Math.max(h.qmin, n); if (h.qmax) n = Math.min(h.qmax, n); return n;
};
function packOf(title) { return PACKS.find(p => p.t === title); }
function packFacts(p) { // prix barré et prix du pack, comme sur le site
  let full = 0, sum = 0;
  p.items.forEach(n => { const u = unitPrice(key(n[0], n[1]), n[2]); full += u * n[2]; sum += u * n[2] - r2(u * n[2] * ZO); });
  const price = p.fix || r2((Math.floor(sum + 1e-9) - .01));
  return { full, price, disc: r2(full - price) };
}
function cleanText(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max); }
function colorName(k) { return COLORS[k] || (/^[0-9a-fA-F]{6}$/.test(k) ? '#' + k.toUpperCase() : null); }
function cleanCombo(c) {
  if (typeof c !== 'string') return null; const p = c.split('-');
  if (p.length !== 2 || !colorName(p[0]) || !colorName(p[1])) return null;
  return p[0] + '-' + p[1];
}
function normalize(raw) {
  if (!Array.isArray(raw) || !raw.length) throw new Err('Panier vide.');
  if (raw.length > MAX_LINES) throw new Err('Panier trop grand pour le paiement en ligne. Envoyez-nous la commande par message.');
  const lines = raw.map(it => {
    const id = String(it && it.id || '');
    if (id === 'creation') throw new Err('Les créations sur mesure se commandent sur devis : utilisez « Envoyer ma commande ».');
    if (!IDS.includes(id) || !B[id]) throw new Err('Article inconnu ou sur devis : ' + cleanText(id, 40));
    const sz = Y[id] ? (Y[id].some(s => s.k === it.sz) ? it.sz : Y[id][0].k) : '';
    const k = key(id, sz); if (!B[k]) throw new Err('Article sur devis : ' + id);
    const h = H[id] || {};
    return {
      id, k, sz, qty: clampQty(id, it.qty), text: cleanText(it.text, h.ml || 40), fo: cleanText(it.fo, 20),
      dg: id === 'noel-boule' && ['1', '2', '3'].includes(String(it.dg)) ? String(it.dg) : '',
      combo: cleanCombo(it.combo) || '', pda: it.pda > 0 && it.pda < 1000 ? r2(Number(it.pda)) : 0,
      pq: it.pda > 0 ? Math.max(1, parseInt(it.pq, 10) || 1) : 0, pn: cleanText(it.pn, 40)
    };
  });
  return lines;
}
function priceCart(lines) {
  const kq = {}; lines.forEach(l => { kq[l.k] = (kq[l.k] || 0) + l.qty; });
  // remises de packs : vérifiées contre les définitions
  const groups = {};
  lines.forEach(l => { if (l.pda > 0) (groups[l.pn] = groups[l.pn] || []).push(l); });
  Object.keys(groups).forEach(title => {
    const p = packOf(title); if (!p) throw new Err('Remise de pack inconnue.');
    const need = {}; p.items.forEach(n => { const k = key(n[0], n[1]); need[k] = (need[k] || 0) + n[2]; });
    const got = {}; let disc = 0;
    groups[title].forEach(l => { got[l.k] = (got[l.k] || 0) + l.pq; disc += l.pda; });
    const ks = Object.keys(need), m = got[ks[0]] / need[ks[0]];
    if (!(m >= 1) || m !== Math.floor(m) || ks.some(k => got[k] !== need[k] * m) || Object.keys(got).length !== ks.length)
      throw new Err('Remise de pack non valide : recomposez le pack.');
    if (Math.abs(disc - m * packFacts(p).disc) > 0.05) throw new Err('Remise de pack non valide : recomposez le pack.');
  });
  return lines.map(l => {
    const u = unitPrice(l.k, kq[l.k]);
    const gross = u * l.qty;
    const gt = l.pda && l.pq ? Math.min(r2(l.pda * Math.min(l.qty, l.pq) / l.pq), gross) : 0;
    const cents = Math.round((gross - gt) * 100);
    return { ...l, unit: u, cents, disc: gt };
  });
}
const eur = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
const comboTxt = c => c ? c.split('-').map(colorName).join(' et ') : '';
function lineTitle(l) {
  const h = H[l.id], s = Y[l.id] && Y[l.id].find(x => x.k === l.sz);
  return h.t + (s ? ' (' + s.l.toLowerCase() + ', ' + s.d + ')' : '');
}
function lineDetail(l) {
  return [comboTxt(l.combo), l.text ? '« ' + l.text + ' »' : '', l.fo ? 'police ' + l.fo : '', l.dg ? 'design ' + l.dg : '', l.pn ? 'remise ' + l.pn : ''].filter(Boolean).join(' · ');
}

// ---------- Stripe ----------
function form(o, p = '', out = []) {
  Object.keys(o).forEach(k => { const v = o[k], n = p ? p + '[' + k + ']' : k;
    if (v === undefined || v === null) return;
    if (typeof v === 'object') form(v, n, out); else out.push(encodeURIComponent(n) + '=' + encodeURIComponent(v)); });
  return out;
}
async function stripe(env, method, path, body) {
  const r = await fetch('https://api.stripe.com/v1' + path, {
    method, headers: Object.assign({ Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' },
      method === 'POST' ? { 'Idempotency-Key': crypto.randomUUID() } : {}), body: body ? form(body).join('&') : undefined });
  const j = await r.json();
  if (!r.ok) { console.log('stripe error', JSON.stringify(j.error));
    const e = new Err('Paiement indisponible pour le moment. Réessayez ou envoyez la commande par message.' + (j.error && j.error.message ? ' (détail technique : ' + String(j.error.message).slice(0, 160) + ')' : ''), 502);
    e.stripeMsg = (j.error && j.error.message) || ''; throw e; }
  return j;
}
class Err extends Error { constructor(m, s = 400) { super(m); this.status = s; } }
const chunks = (s, n = 480) => { const a = []; for (let i = 0; i < s.length; i += n) a.push(s.slice(i, i + n)); return a; };
function orderNo() { const d = new Date(); return 'NM-' + String(d.getFullYear()).slice(2) + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '-' + Math.random().toString(36).slice(2, 5).toUpperCase(); }

async function createSession(env, req, origin) {
  const b = await req.json().catch(() => { throw new Err('Requête invalide.'); });
  const lines = priceCart(normalize(b.items));
  const name = cleanText(b.name, 80), email = cleanText(b.email, 120), tel = cleanText(b.tel, 30), more = cleanText(b.more, 400);
  if (!name) throw new Err('Indiquez votre prénom et votre nom.');
  if (!email && !tel) throw new Err('Indiquez un e-mail ou un téléphone.');
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Err('Cet e-mail semble incomplet.');
  const L = await loadShip(env);
  const pieces = lines.reduce((a, l) => a + l.qty, 0);
  const no = orderNo();
  const mode = 'livraison'; // un seul tarif pour tout le monde ; l'adresse est demandée par Stripe
  const colis = true;
  const goods = lines.reduce((a, l) => a + l.cents, 0);
  const free = L.gratuitDes > 0 && goods >= L.gratuitDes;
  const ship = free ? 0 : L.cents;
  const shipName = free ? 'Livraison offerte' : 'Livraison';
  const where = '';
  const compact = lines.map(l => [l.qty, l.id, l.sz, l.combo, l.text, l.fo, l.dg, l.cents, l.pn].join('|')).join('\n');
  const meta = { order_no: no, name, tel, delivery: mode, where, more };
  chunks(compact).slice(0, 45).forEach((c, i) => { meta['l' + i] = c; });
  const params = {
    ui_mode: 'embedded', mode: 'payment', locale: 'fr', redirect_on_completion: 'if_required', allow_promotion_codes: true,
    return_url: origin + '/?paiement=ok&session_id={CHECKOUT_SESSION_ID}',
    client_reference_id: no, customer_email: email || undefined, metadata: meta,
    payment_intent_data: { description: 'Noméo ' + no, metadata: { order_no: no } },
    line_items: lines.map(l => ({ quantity: 1, price_data: { currency: 'eur', unit_amount: l.cents,
      product_data: { name: (l.qty > 1 ? l.qty + ' × ' : '') + lineTitle(l), description: lineDetail(l) || undefined } } })),
    shipping_address_collection: colis ? { allowed_countries: ['FR'] } : undefined,
    shipping_options: [{ shipping_rate_data: { type: 'fixed_amount', display_name: shipName,
      fixed_amount: { amount: ship, currency: 'eur' } } }],
    custom_text: { submit: { message: 'Aucune pièce n’est imprimée avant votre aperçu 3D. Avant l’impression, vous pouvez modifier ou annuler sur simple message.' } },
  };
  // Les versions récentes de l'API Stripe nomment ce mode « embedded_page » : on essaie les deux.
  let s;
  try { s = await stripe(env, 'POST', '/checkout/sessions', params); }
  catch (e) {
    if (e.stripeMsg && /ui_mode/i.test(e.stripeMsg)) s = await stripe(env, 'POST', '/checkout/sessions', { ...params, ui_mode: 'embedded_page' });
    else throw e;
  }
  const total = lines.reduce((a, l) => a + l.cents, 0) + ship;
  return { clientSecret: s.client_secret, orderNo: no, totalCents: total, shipCents: ship, summary: lines.map(l => ({ qty: l.qty, title: lineTitle(l), cents: l.cents })) };
}

async function status(env, sid) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid || '')) throw new Err('Session inconnue.');
  const s = await stripe(env, 'GET', '/checkout/sessions/' + sid);
  const paid = s.status === 'complete' && (s.payment_status === 'paid' || s.payment_status === 'no_payment_required');
  const m = s.metadata || {}; let raw = ''; for (let i = 0; i < 45 && m['l' + i]; i++) raw += m['l' + i];
  const rows = raw ? raw.split('\n').map(r => r.split('|')) : [];
  const msg = rows.map(r => '- ' + r[0] + ' × ' + (H[r[1]] ? H[r[1]].t : r[1]) + (r[2] ? ' (taille ' + r[2] + ')' : '') +
    (r[3] ? ' · ' + comboTxt(r[3]) : '') + (r[4] ? (/^Photo réf\. [0-9a-f]{40}$/.test(r[4]) ? ' · photo à télécharger : https://nomeo-pay.jesuismatheo77.workers.dev/f/' + r[4].slice(11) : ' · texte « ' + r[4] + ' »') : '') + (r[5] ? ' · police ' + r[5] : '') + (r[6] ? ' · design ' + r[6] : '') +
    (r[8] ? ' · remise ' + r[8] : '') + ' : ' + eur(+r[7])).join('\n');
  const sd = s.collected_information && s.collected_information.shipping_details || s.shipping_details;
  const addr = sd && sd.address ? [sd.name, sd.address.line1, sd.address.line2, sd.address.postal_code, sd.address.city].filter(Boolean).join(', ') : '';
  const ship = (s.total_details && s.total_details.amount_shipping) || 0;
  const disc = (s.total_details && s.total_details.amount_discount) || 0;
  return { paid, discountCents: disc, orderNo: m.order_no || '', name: m.name || '', tel: m.tel || '', email: (s.customer_details && s.customer_details.email) || s.customer_email || '',
    delivery: m.delivery || '', where: m.where || '', more: m.more || '', address: addr, totalCents: s.amount_total, message: msg };
}

// ---------- livraison : un seul tarif, offert dès un montant (réglages dans livraison.json) ----------
async function loadShip(env) {
  const d = { cents: 399, gratuitDes: 5000 };
  try {
    const r = await fetch(env.LIVRAISON_URL || 'https://nomeo-atelier.com/livraison.json', { cf: { cacheTtl: 60 } }); if (!r.ok) throw 0;
    const c = await r.json();
    return { cents: Number.isInteger(c.cents) && c.cents >= 0 ? c.cents : d.cents, gratuitDes: Number.isInteger(c.gratuitDes) && c.gratuitDes >= 0 ? c.gratuitDes : d.gratuitDes };
  } catch (e) {}
  return d;
}

// ---------- dépôt de fichiers 3D (Cloudflare KV, variable FILES) ----------
const FILE_MAX = 25 * 1024 * 1024, FILE_TTL = 90 * 86400;
const FILE_EXT = ['stl', '3mf', 'obj', 'step', 'stp', 'ply', 'amf', 'zip', 'jpg', 'jpeg', 'png', 'webp', 'heic'];
async function upload(env, req, base) {
  if (!env.FILES) throw new Err('Le dépôt de fichiers n’est pas encore activé.', 503);
  if (+(req.headers.get('content-length') || 0) > FILE_MAX + 200000) throw new Err('Fichier trop lourd (25 Mo maximum).', 413);
  const fd = await req.formData();
  const f = fd.get('file');
  if (!f || typeof f === 'string') throw new Err('Aucun fichier reçu.');
  const name = cleanText(f.name, 120) || 'fichier';
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (!FILE_EXT.includes(ext)) throw new Err('Format non accepté : envoyez un fichier STL, 3MF, OBJ, STEP, ZIP ou une photo JPG ou PNG.');
  if (!f.size || f.size > FILE_MAX) throw new Err('Fichier vide ou trop lourd (25 Mo maximum).', 413);
  const id = crypto.randomUUID().replace(/-/g, '') + crypto.randomUUID().replace(/-/g, '').slice(0, 8);
  await env.FILES.put(id, await f.arrayBuffer(), { expirationTtl: FILE_TTL, metadata: { name, size: f.size } });
  return { url: base + '/f/' + id, name, size: f.size };
}
async function download(env, id) {
  if (!env.FILES || !/^[0-9a-f]{40}$/.test(id)) return new Response('Fichier introuvable.', { status: 404 });
  const r = await env.FILES.getWithMetadata(id, 'arrayBuffer');
  if (!r || !r.value) return new Response('Fichier introuvable ou expiré.', { status: 404 });
  const name = (r.metadata && r.metadata.name || 'fichier').replace(/["\\]/g, '');
  return new Response(r.value, { headers: { 'Content-Type': 'application/octet-stream', 'Content-Disposition': 'attachment; filename="' + name + '"; filename*=UTF-8\'\'' + encodeURIComponent(name), 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } });
}

// ---------- HTTP ----------
export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(',').map(x => x.trim()) : DEFAULT_ORIGINS);
    const okOrigin = allowed.includes(origin);
    const cors = { 'Access-Control-Allow-Origin': okOrigin ? origin : allowed[0], 'Vary': 'Origin',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Cache-Control': 'no-store' };
    const send = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      if (url.pathname.startsWith('/f/') && req.method === 'GET') return await download(env, url.pathname.slice(3));
      if (url.pathname === '/upload' && req.method === 'POST') {
        if (!okOrigin) throw new Err('Origine non autorisée.', 403);
        return send(await upload(env, req, url.origin));
      }
      if (!env.STRIPE_SECRET_KEY || !env.STRIPE_PUBLISHABLE_KEY) throw new Err('Paiement non configuré.', 503);
      if (!okOrigin) throw new Err('Origine non autorisée.', 403);
      if (url.pathname === '/config' && req.method === 'GET') { const L = await loadShip(env); return send({ pk: env.STRIPE_PUBLISHABLE_KEY, livraison: true, shipCents: L.cents, gratuitDes: L.gratuitDes || 0 }); }
      if (url.pathname === '/session' && req.method === 'POST') {
        if (+(req.headers.get('content-length') || 0) > 30000) throw new Err('Requête trop grande.', 413);
        return send(await createSession(env, req, origin));
      }
      if (url.pathname === '/status' && req.method === 'GET') return send(await status(env, url.searchParams.get('session_id')));
      return send({ error: 'Introuvable.' }, 404);
    } catch (e) {
      return send({ error: e instanceof Err ? e.message : 'Erreur serveur.' }, e instanceof Err ? e.status : 500);
    }
  }
};
export { normalize, priceCart, packFacts };
