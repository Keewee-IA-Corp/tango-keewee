# Tango - Keewee

Projet TKA, créé par le système multi-agents (DeveloppeurIA).

Jeu de logique « Tango » : remplir une grille 6×6 avec des soleils et des lunes.
Le jeu fonctionne entièrement dans le navigateur, sans serveur.

## Ouvrir le jeu

Ouvrir `index.html` directement dans un navigateur (double-clic).

## Pages

- `index.html` : écran du jeu (grille du jour).

## Comment jouer

Les règles sont rappelées dans le panneau dépliable **« How to play »**, sous la grille (cliquez sur le titre pour le déplier ou le replier).

Chaque jour, une nouvelle grille est proposée : elle est générée dans le navigateur à partir de la date du jour (selon le calendrier de l'appareil), donc **la même pour tout le monde le même jour**, et toujours différente de celle de la veille. La date de la grille est affichée au-dessus de celle-ci. Aucune grille n'est enregistrée : actualiser la page relance la grille du jour.
Les cases au fond gris sont les **cases de départ** : elles sont déjà remplies avec un soleil ou une lune.

Règles de la grille :
- chaque ligne et chaque colonne contient 3 soleils et 3 lunes ;
- jamais plus de 2 symboles identiques côte à côte ;
- un signe « = » entre deux cases voisines indique qu'elles portent le même symbole ;
- un signe « × » entre deux cases voisines indique qu'elles portent des symboles différents.

Pour remplir la grille, cliquez (ou touchez sur mobile) une case blanche : elle passe à un soleil, puis à une lune, puis redevient vide.
Au clavier, Tab pour aller d'une case à l'autre, Entrée ou Espace pour changer son contenu.
Les cases de départ ne peuvent pas être modifiées.

En haut de l'écran, l'**en-tête** regroupe : la flèche de retour (page précédente du navigateur) et le titre « Tango » à gauche, le chronomètre au centre, puis **« Reset »**, **« ? »** (déplie le panneau « How to play »), le **bouton de thème** (icône lune) et **« Settings »** (réglages pas encore disponibles : un message l'indique) à droite. Tout tient sur une ligne dès 360 px de large.

Sous la grille, deux boutons arrondis « Undo » et « Hint » ; « Reset » est dans l'en-tête :
- **« Undo »** annule le dernier coup (la case retrouve son contenu précédent) ; cliquez plusieurs fois pour annuler les coups un par un, du plus récent au plus ancien ;
- **« Reset »** vide toutes les cases que vous avez remplies : seules les cases de départ restent. L'historique des coups est alors effacé (un « Reset » ne peut pas être annulé).
- **« Hint »** vous aide sans dévoiler toute la solution :
  - si une case que vous avez remplie est fausse, elle est **signalée comme erronée** (fond rouge, contour épais) ;
  - sinon, une case vide qui se **déduit logiquement** de la grille actuelle est remplie avec le bon symbole (contour violet), et la règle qui la justifie est expliquée ; ce coup peut être annulé avec « Undo » ;
  - s'il n'y a ni erreur ni case déductible, un message l'indique et la grille n'est pas modifiée.
  Le message de l'indice s'affiche sous les boutons et disparaît au coup suivant. Aucune pénalité de temps n'est appliquée.

Chaque grille a **une seule solution**, que l'on peut trouver **par la logique, sans jamais deviner**.
Elle contient toujours au moins une case de départ et au moins un signe « = » ou « × ».

Les règles non respectées sont signalées en direct, **une seconde après leur apparition** (le temps de compléter une séquence, par exemple soleil, soleil, puis lune, sans être signalé à tort) :
- **trois symboles identiques côte à côte** (ligne ou colonne) : les trois cases s'affichent en rouge ;
- **plus de trois soleils ou plus de trois lunes** dans une ligne ou une colonne (même incomplète) : toute la ligne ou colonne est surlignée (fond rosé, bordure rouge en pointillés) ;
- **signe « = » ou « × » non respecté** (les deux cases étant remplies) : le signe passe en rouge et les deux cases aussi.

Une erreur corrigée avant la fin de cette seconde n'est jamais signalée ; si elle réapparaît, le délai repart de zéro. Une erreur déjà signalée disparaît immédiatement dès qu'elle est corrigée. Les lecteurs d'écran annoncent aussi les règles non respectées, au moment où elles s'affichent.

### Jouer sur téléphone

- Dès 360 px de large, la grille, les boutons et le panneau « How to play » tiennent dans la largeur de l'écran, sans défilement horizontal.
- Chaque case offre une zone à toucher d'au moins 40 × 40 px.
- Téléphone tourné en **mode paysage** : la grille, toujours carrée, se place à gauche et s'ajuste à la hauteur de l'écran ; les boutons, les messages et les règles passent à sa droite.

### Thème clair et thème sombre

- À l'ouverture, le jeu suit le thème de l'appareil (clair ou sombre), sans aucun réglage. Si l'appareil change de mode pendant la partie, le jeu suit, tant que le bouton de thème n'a pas été utilisé.
- Après un clic sur le bouton de thème, ce choix reste en vigueur pendant toute la visite, même si le mode de l'appareil change.
- Le bouton à **icône lune** de l'en-tête bascule entre thème clair et thème sombre à chaque clic. Enfoncé (fond coloré, lune pleine), le thème sombre est actif ; une info-bulle rappelle le thème en cours, et les lecteurs d'écran annoncent « Thème sombre, activé / désactivé ».
- Le choix n'est pas conservé : actualiser la page revient au thème de l'appareil.

### Version de Noël (jours pairs de décembre)

- Les jours pairs de décembre (2, 4, 6… 30), selon la date de l'appareil, le jeu prend un habillage de Noël : le **soleil devient un cadeau** et la **lune devient un père Noël**. Une petite note sous la date de la grille le rappelle.
- Seul l'affichage change : les règles, la génération des grilles, « Undo », « Reset », « Hint » et le chronomètre fonctionnent exactement comme d'habitude. Les lecteurs d'écran annoncent « cadeau » et « père Noël » dans les cases.
- Tous les textes de l'interface suivent l'habillage : consigne sous la grille, panneau « How to play », messages d'aide et annonces des règles non respectées parlent de « cadeau » et de « père Noël » (ainsi que le titre de l'onglet). Les libellés anglais des boutons (Undo, Reset, Hint) ne changent pas.
- Les autres jours (jours impairs de décembre et autres mois), le jeu garde ses soleils et ses lunes. L'habillage est choisi à l'ouverture de la page.

### Chronomètre et victoire

- Le **chronomètre** (icône horloge, au centre de l'en-tête, au format m:ss) démarre dès que vous posez votre premier soleil ou votre première lune, et non à l'ouverture de la page. « Undo » et « Reset » ne l'arrêtent pas.
- Quand la dernière case est remplie et que toutes les règles sont respectées, le chronomètre s'arrête, la grille se verrouille et un message de **félicitations** affiche votre temps.
- Le bouton **« Rejouer »** lance une nouvelle grille (« grille bonus » n°1, n°2… du jour, elles aussi identiques pour tout le monde) et remet le chronomètre à 0:00 ; il repart à votre premier coup.
- Les temps ne sont pas enregistrés : il n'y a ni classement ni meilleur temps.

### Grille aléatoire

- Le bouton **« Nouvelle grille aléatoire »**, sous « Undo » et « Hint », est utilisable à tout moment, même une fois la grille résolue. Il affiche une grille tirée au hasard (« Grille aléatoire n°1, n°2… »), différente de la précédente, qui a elle aussi **une seule solution** trouvable par la logique.
- Le chronomètre revient à 0:00 (il repart à votre premier coup), l'historique des coups, les signalements et le message d'indice sont effacés.
- Une grille aléatoire n'est pas la même pour tout le monde ; actualiser la page ramène la grille du jour.

## Organisation du code

- `assets/js/solveur.js` : solveur (résolution logique pas à pas avec la règle qui justifie chaque case, et comptage exhaustif des solutions).
- `assets/js/grille.js` : logique (génération de la grille du jour à partir d'une graine tirée de la date, comparaison avec la grille de la veille, garantie d'unicité et de résolution logique, état de la partie, changement d'une case, historique des coups pour « Undo » et « Reset », recherche des règles non respectées, indice pour « Hint », détection de la grille résolue, grilles bonus pour « Rejouer », grilles aléatoires).
- `assets/js/chrono.js` : logique du chronomètre (démarrage, arrêt, temps écoulé, format m:ss).
- `assets/js/theme.js` : thème clair / sombre (thème du système au chargement et suivi de ses changements tant que le joueur n'a pas choisi, bouton de bascule de l'en-tête).
- `assets/js/main.js` : affichage de la grille, du chronomètre et du message de félicitations, saisie du joueur.
- `assets/css/style.css` : styles.
