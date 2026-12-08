# Changelog

## TKA-20261207-185933-2 — Choisir le thème du système par défaut

- `assets/js/theme.js` : le thème du système (`prefers-color-scheme`) reste appliqué dès le chargement, avant l'affichage. Nouveau : le jeu écoute les changements de mode du système (`matchMedia(...).addEventListener("change")`, avec repli `addListener` pour les anciens Safari) et suit le système tant que le joueur n'a pas cliqué sur le bouton de thème. Dès le premier clic, l'indicateur `choixDuJoueur` fait primer le choix du bouton jusqu'à la fin de la visite (non sauvegardé, hors périmètre). L'état du bouton (`aria-pressed`, info-bulle) est mis à jour à chaque changement.
- Mise à jour du `README.md`.

## TKA-20261207-191333-2 — Remplacer soleil et lune par père Noël et cadeau dans tous les textes de l'interface

- `index.html` : les mots « soleil » / « lune » de la consigne sous la grille, du panneau « How to play » et du titre de la page sont balisés avec un attribut `data-noel` qui porte leur version de Noël (« cadeau », « un père Noël », « cadeaux », « pères Noël »…, accords compris).
- `assets/js/main.js` (affichage seul) : `appliquerTextesNoel` remplace, en habillage de Noël uniquement, le texte de chaque élément `[data-noel]` ; l'annonce `aria-live` des violations de ligne ou de colonne devient « plus de trois cadeaux ou de trois pères Noël… ». Les libellés des cases et les messages de coup, « Undo » et « Hint » utilisaient déjà `nomSymbole`. Hors habillage de Noël, tous les textes restent identiques.
- Mise à jour du `README.md`.

## TKA-20261207-191333 — Afficher l'habillage de Noël les jours pairs de décembre

- `assets/js/main.js` (affichage seul) : `estHabillageNoel(date)` (mois de décembre et jour pair, date locale de l'appareil) est évaluée une fois au chargement. En habillage de Noël, `creerSymbole` dessine en SVG un cadeau à la place du soleil et un père Noël à la place de la lune, et `nomSymbole` renvoie « cadeau » / « père Noël » (libellés accessibles et annonces). Les valeurs `Grille.SOLEIL` / `Grille.LUNE`, les règles et toute la logique de `grille.js`, `solveur.js` et `chrono.js` sont inchangées.
- `index.html` : note `#note-habillage` sous la date de la grille (« Version de Noël : le cadeau remplace le soleil, le père Noël remplace la lune… »), masquée hors habillage de Noël.
- `assets/css/style.css` : variables `--couleur-noel-*` et styles `.symbole--cadeau`, `.symbole--pere-noel` (contour sombre lisible en thème clair comme sombre) ; style `.note-habillage`, placée sous la date dans la disposition « téléphone en paysage ».
- Mise à jour du `README.md`.

## TKA-20261207-185933 — Basculer entre thème clair et thème sombre

- `assets/js/theme.js` (nouveau, chargé dans le `<head>` en script classique) : applique dès le chargement le thème du système (`prefers-color-scheme`) via l'attribut `data-theme="clair" | "sombre"` de `<html>`, puis branche le bouton de thème qui bascule entre les deux à chaque clic. Le choix n'est pas conservé entre deux visites.
- `index.html` : bouton à icône lune `#bouton-theme` dans l'en-tête, entre « ? » et « Settings ». Nom accessible fixe « Thème sombre » et état porté par `aria-pressed` (`true` = thème sombre), annoncé par les lecteurs d'écran ; info-bulle indiquant le thème actif.
- `assets/css/style.css` : bloc `:root[data-theme="sombre"]` qui redéfinit toutes les variables de couleur (fond, cases, soleil, lune, signes, erreurs, indice, félicitations, focus) avec des contrastes suffisants, et `color-scheme` clair/sombre ; nouvelle variable `--couleur-voile` (survol des cases colorées) à la place d'une valeur en dur. Bouton de thème enfoncé : fond coloré et lune pleine. Boutons à icône un peu plus étroits sur mobile (`--largeur-bouton-icone`, `--largeur-bouton-retour`) pour que l'en-tête tienne toujours sur une ligne à 360 px.
- Mise à jour du `README.md`.

## TKA-20261126-230511-13 — Adapter le jeu au mobile

- `index.html` : les éléments sous la grille (félicitations, boutons, messages, consigne, panneau « How to play ») sont regroupés dans un bloc `.carte__panneau`, sans changement d'`id` ni de comportement.
- `assets/css/style.css` : variable `--largeur-grille-min` (6 cases de 42 px + écarts) appliquée en `min-width` à la grille, pour que chaque case offre une zone tactile d'au moins 40 × 40 px ; à 360 px de large, la grille mesure 312 px (cases d'environ 49 px) et rien ne dépasse horizontalement.
- `assets/css/style.css` : disposition « téléphone en paysage » (`orientation: landscape` et hauteur ≤ 30rem) : grille à gauche, date et panneau à droite, marges réduites ; la largeur de la grille suit la hauteur de l'écran (`100dvh - 6rem`, bornée entre `--largeur-grille-min` et `--largeur-grille-max`) pour qu'elle reste entièrement visible, et ses cases gardent un rapport 1:1 (grille carrée).
- Mise à jour du `README.md`.

## TKA-20261126-230511-12 — Afficher l'en-tête et les boutons de commande

- `index.html` : nouvel en-tête sur une ligne — flèche de retour et titre « Tango » à gauche, chronomètre au centre (déplacé depuis la carte, même `id="chrono"`), boutons « Reset » (déplacé depuis le dessous de la grille, même `id`), « ? » et « Settings » à droite ; sous-titre retiré. Sous la grille ne restent que « Undo » et « Hint », côte à côte. Le panneau des règles reçoit `id="regles"`.
- `assets/js/main.js` : flèche de retour (`history.back()`, ou annonce s'il n'y a pas de page précédente) ; « ? » déplie « How to play », y place le focus et fait défiler jusqu'à lui ; « Settings » affiche ou masque un message provisoire « Les réglages arrivent bientôt. » (annoncé dans la zone `aria-live`). « Reset », « Undo » et « Hint » gardent leur comportement (désactivés une fois la grille résolue).
- `assets/css/style.css` : barre d'en-tête (`.entete__barre`, `.entete__gauche`, `.entete__droite`, `.entete__bouton`), compacte sur mobile pour tenir sans défilement horizontal à 360 px, et en grille 1fr / auto / 1fr à partir de 40rem pour centrer exactement le chronomètre ; variables `--taille-titre`, `--taille-texte-entete`, `--taille-bouton-entete`, `--rayon-pilule` ; modificateur `.commande--arrondie` pour « Undo » et « Hint ».
- Mise à jour du `README.md`.

## TKA-20261127-104636 — Temporiser l'affichage de toutes les violations de règle

- `assets/js/main.js` (affichage seul, la détection de `Grille.trouverViolations` est inchangée) : constante `DELAI_SIGNALEMENT` (1 000 ms) et fonction `temporiserViolations`, qui mémorise l'instant d'apparition de chaque élément en violation (case, ligne, colonne, signe) et ne rend visible que ceux présents depuis au moins une seconde. Une violation qui disparaît est oubliée aussitôt : son signalement s'efface sans délai et, si elle revient, le délai repart de zéro.
- `assets/js/main.js` : `rafraichirSignalements` recalcule les violations à chaque changement et programme une minuterie pour la prochaine violation en attente ; à l'échéance, elle s'affiche (rendu existant : cases en rouge, lignes ou colonnes surlignées, signes en rouge) et est annoncée dans la zone `aria-live`. La minuterie est arrêtée à la victoire et au lancement d'une nouvelle grille. Le libellé accessible de la case marquée par l'indice est conservé lors de ces rafraîchissements.
- Mise à jour du `README.md`.

## TKA-20261126-230511-10 — Générer une grille aléatoire à la demande

- `assets/js/grille.js` (logique seule) : `Grille.creerPartieAleatoire(graine, partieAEviter)` fabrique une grille à partir d'une graine entière, avec la même méthode que la grille du jour (`genererPartie` : solution unique et résoluble sans deviner, contrôlée par `verifierPartie`), différente de la grille affichée. La partie n'a pas de `cle` (aucune date) et porte `aleatoire: true`.
- `assets/js/main.js` : bouton « Nouvelle grille aléatoire » ; la graine est tirée avec `Math.random()`. La grille est lancée par `lancerPartie` : chronomètre à 0:00 (en attente du premier coup), historique des coups, signalements et message d'indice remis à zéro, message de victoire masqué, « Undo », « Reset » et « Hint » réactivés. Le libellé de la grille devient « Grille aléatoire n°… », l'arrivée est annoncée dans la zone `aria-live` et le focus va sur la première case à remplir.
- `index.html` : bouton « Nouvelle grille aléatoire » sur sa propre ligne sous les commandes (toujours actif, même grille résolue), consigne complétée.
- `assets/css/style.css` : modificateur `.commande--large` (bouton pleine largeur).
- Mise à jour du `README.md`.

## TKA-20261126-230511-5 — Donner un indice ou signaler une erreur (bouton « Hint »)

- `assets/js/grille.js` (logique seule) : `Grille.demanderIndice(partie, etat)` renvoie, sans rien modifier, la première case remplie qui ne correspond pas à la solution (`erreur`), sinon la prochaine déduction logique de `Solveur.prochaineDeduction` sur la grille actuelle (`deduction`, avec la règle qui la justifie), sinon `aucun`. `Grille.poserIndice` pose le symbole déduit et l'enregistre dans l'historique (annulable avec « Undo »).
- `assets/js/main.js` : bouton « Hint » branché sur la grille. Case erronée signalée (`case--indice-erreur`), case déduite remplie et mise en évidence (`case--indice`) avec l'explication de la règle (`Solveur.REGLES`), ou message « aucune case ne peut être déduite… » sans modifier la grille. Le message est affiché sous les boutons, annoncé dans la zone `aria-live` et précisé dans l'`aria-label` de la case ; il disparaît au changement suivant. Un indice qui remplit une case démarre le chronomètre comme un coup ; le bouton est désactivé une fois la grille résolue.
- `index.html` : bouton « Hint » à côté de « Undo » et « Reset », zone de message de l'indice, consigne complétée.
- `assets/css/style.css` : variables `--couleur-indice`, `--couleur-indice-fond`, styles des cases marquées par l'indice et du message.
- Mise à jour du `README.md`.

## TKA-20261126-230511-7 — Chronométrer la partie et afficher la victoire

- Nouveau `assets/js/chrono.js` (logique seule, chargé avant `main.js`) : chronomètre `{ debut, fin }` (`Chrono.creer`, `demarrer`, `arreter`, `secondesEcoulees`), format « m:ss » (`Chrono.formater` : 0:07, 1:23, 10:00) et durée en toutes lettres pour les lecteurs d'écran (`Chrono.texteDuree`).
- `assets/js/grille.js` (logique seule) : `Grille.estResolue(partie, etat)` (toutes les cases remplies et aucune règle enfreinte) et `Grille.creerPartieBonus(date, numero, partieAEviter)` (nouvelle grille pour « Rejouer », déterminée par la date et son numéro, différente de la précédente, mêmes garanties d'unicité et de résolution logique).
- `assets/js/main.js` : le chronomètre (icône horloge, 0:00) démarre au premier soleil ou à la première lune posés — pas au chargement — et s'arrête quand la grille est résolue. La grille est alors verrouillée (cases, « Undo » et « Reset » désactivés) et un message « Félicitations ! Grille résolue en m:ss » s'affiche avec un bouton « Rejouer » (qui reçoit le focus) ; la victoire est annoncée dans la zone `aria-live`. « Rejouer » lance une nouvelle grille (« Grille bonus n°1 du … ») et remet le chronomètre à 0:00, en attente du premier coup.
- `index.html` : chronomètre sous la date de la grille, bloc de félicitations (masqué par défaut), chargement de `chrono.js`, consigne complétée.
- `assets/css/style.css` : styles du chronomètre (chiffres à largeur fixe), du message de félicitations (variables `--couleur-succes`, `--couleur-succes-fond`, `--couleur-texte-inverse`), du bouton principal « Rejouer » et des boutons désactivés.
- Mise à jour du `README.md`.

## TKA-20261126-230511-9 — Générer la grille du jour identique pour tous

- `assets/js/grille.js` (logique seule) : la graine de la grille du jour est désormais un hachage FNV-1a 32 bits (calcul entier, identique dans tous les navigateurs) de la date du calendrier « AAAA-MM-JJ » (`Grille.cleDuJour`), au lieu du nombre AAAAMMJJ. Toute la fabrication (`genererPartie`) ne dépend que de cette graine : même jour → exactement la même grille pour tout le monde, sans serveur ni stockage.
- La grille du jour est comparée à celle de la veille (`Grille.partiesIdentiques` : cases de départ et signes) ; si, par un hasard très improbable, elles étaient identiques, la variante suivante de la graine du jour est utilisée. La grille change donc forcément d'un jour à l'autre.
- `partie.cle` contient la date « AAAA-MM-JJ » de la grille.
- `index.html`, `assets/js/main.js`, `assets/css/style.css` : la date de la grille est affichée au-dessus de la grille (« Grille du vendredi 27 novembre 2026 ») pour vérifier facilement qu'on joue la même grille que ses proches.
- La grille d'une date donnée est différente de celle des versions précédentes (nouvelle graine).
- Mise à jour du `README.md`.

## TKA-20261126-230511-6 — Annuler le dernier coup et réinitialiser la grille

- `assets/js/grille.js` (logique seule) : historique des coups (`creerHistorique`, `jouerCoup` qui enregistre la case et sa valeur précédente), `annulerCoup` (rétablit la valeur précédente du dernier coup, coups annulés un par un en ordre inverse) et `reinitialiser` (vide toutes les cases saisies, garde les cases de départ, efface l'historique).
- `assets/js/main.js` : les saisies passent par `Grille.jouerCoup` ; boutons « Undo » et « Reset » branchés sur la grille ; après chaque annulation ou réinitialisation, les cases et les signalements de règles sont redessinés et le changement est annoncé dans la zone `aria-live` (« Coup annulé… », « Aucun coup à annuler. », « Grille réinitialisée… »).
- `index.html` : boutons « Undo » et « Reset » sous la grille, consigne complétée.
- `assets/css/style.css` : style des boutons (`.commandes`, `.commande`), avec survol et contour de focus clavier.
- Mise à jour du `README.md`.

## TKA-20261126-230511-4 — Signaler en direct les violations de règle

- `assets/js/grille.js` : nouvelle fonction `Grille.trouverViolations(partie, etat)` (logique seule) qui repère dans l'état de jeu les trois symboles identiques côte à côte, les lignes et colonnes avec plus de 3 soleils ou plus de 3 lunes, et les signes « = » / « × » non respectés (cases vides ignorées).
- `assets/js/main.js` : après chaque saisie, tous les signalements sont recalculés (`afficherViolations`) : cases en rouge (`case--erreur`), lignes/colonnes en excès surlignées (`case--exces`), signes non respectés en rouge (`signe--erreur`). Une erreur corrigée n'est donc plus signalée. Les cases signalées ont « règle non respectée » dans leur `aria-label`, et la zone `aria-live` annonce les règles non respectées (puis « Plus aucune règle non respectée » une fois corrigées).
- `assets/css/style.css` : variables `--couleur-erreur`, `--couleur-erreur-fond`, `--couleur-exces-fond` et styles des signalements ; survol d'une case signalée en voile léger pour que le rouge reste visible.
- `index.html` : consigne complétée (« Les règles non respectées s'affichent en rouge »).
- Mise à jour du `README.md`.

## TKA-20261126-230511-11 — Afficher le panneau « How to play »

- `index.html` : panneau dépliable « How to play » sous la grille et sa consigne (élément natif `<details>`/`<summary>` : se déplie et se replie au clic, au toucher ou au clavier, état annoncé par les lecteurs d'écran, sans JavaScript). Il rappelle les règles : trois soleils et trois lunes par ligne et colonne, pas plus de deux symboles identiques côte à côte, signification des signes « = » et « × ». Replié par défaut.
- `assets/css/style.css` : style du panneau (titre en gras avec chevron qui pivote selon l'état, survol, contour de focus clavier, signes « = » et « × » en pastille comme sur la grille), réutilisant les variables existantes.
- Mise à jour du `README.md`.

## TKA-20261126-230511-8 — Garantir une solution unique et une logique résoluble

- Nouveau `assets/js/solveur.js` (logique seule, chargé avant `grille.js`) :
  - `resoudreLogiquement` : résolution pas à pas, uniquement par règles logiques sur une ligne ou une colonne (signes « = »/« × » avec une case connue, paire, sandwich, paire « = » qui touche un symbole, comptage tenant compte des paires « × » et « = »), sans supposition ni retour en arrière ; chaque case posée est accompagnée de la règle qui la justifie (`Solveur.REGLES`) ;
  - `compterSolutions` : recherche exhaustive qui compte les solutions respectant toutes les règles (arrêt à 2) ;
  - `prochaineDeduction` : première déduction logique possible (réutilisable pour l'indice).
- `assets/js/grille.js` : la grille du jour n'a plus un nombre fixe de cases de départ et de signes. On part de la solution entièrement révélée et de 12 signes candidats, puis on retire cases et signes un à un tant que la grille reste résoluble par la seule logique ; il reste toujours au moins une case de départ et au moins un signe. La partie est ensuite contrôlée (`Grille.verifierPartie`) : solution unique, résoluble sans deviner, au moins une case de départ et un signe.
- `index.html` : chargement de `solveur.js`.
- La grille d'une date donnée est différente de celle des versions précédentes (nouvelle méthode de fabrication), mais reste la même pour tout le monde le même jour.
- Mise à jour du `README.md`.

## TKA-20261126-230511-3 — Saisir un soleil ou une lune dans une case vide

- `assets/js/grille.js` : état de jeu séparé de la grille de départ (`creerEtatJeu`), cycle d'une case vide → soleil → lune → vide (`valeurSuivante`, `changerCase`) ; les cases de départ ne sont jamais modifiées (`changerCase` renvoie `null`).
- `assets/js/main.js` : chaque case à remplir contient un `<button>` qui occupe toute la case (clic souris, tap mobile, Entrée/Espace au clavier) ; les cases de départ n'ont pas de bouton et ne réagissent pas. L'`aria-label` de la case est mis à jour à chaque changement et le nouveau contenu est annoncé dans une zone `aria-live`.
- `assets/css/style.css` : style du bouton de case (survol, contour de focus clavier, `touch-action: manipulation` pour un tap immédiat sans zoom au double-tap).
- `index.html` : courte consigne sous la grille et zone d'annonce `aria-live`.
- Mise à jour du `README.md`.

## TKA-20261126-230511-2 — Afficher les signes « = » et « × » entre les cases

- `assets/js/grille.js` : génération de 8 signes entre cases voisines (à droite ou en dessous), cohérents avec la solution du jour : « = » si les deux cases portent le même symbole, « × » sinon. Ils sont renvoyés dans `partie.signes`. Les cases de départ restent identiques à la version précédente.
- `assets/js/main.js` : affichage de chaque signe à cheval sur la bordure entre les deux cases, et ajout de sa description (« signe égal / opposé avec la case à droite… ») dans l'`aria-label` des deux cases concernées.
- `assets/css/style.css` : signes petits (pastille de 1rem) en gris foncé (`--couleur-signe`), centrés sur l'écart entre les cases, avec `pointer-events: none` pour ne jamais gêner le clic sur les cases.
- Mise à jour du `README.md`.

## TKA-20261126-230511 — Afficher la grille 6×6 avec ses cases de départ

- Création de la structure du projet (`index.html`, `assets/css/style.css`, `assets/js/`, `assets/img/`).
- `assets/js/grille.js` : génération déterministe de la grille du jour à partir de la date (3 soleils et 3 lunes par ligne et colonne, jamais 3 symboles identiques côte à côte) et choix de 10 cases de départ.
- `assets/js/main.js` : affichage des 36 cases (6 lignes × 6 colonnes) ; cases de départ sur fond gris clair avec un soleil (disque orange #F5A623, contour orange foncé) ou une lune (croissant bleu #2F6FD6, contour bleu foncé) en SVG ; autres cases sur fond blanc.
- Grille centrée dans une carte blanche aux coins arrondis sur fond gris très clair, qui se redimensionne pour tenir sans défilement horizontal dès 360 px de large.
- Mise à jour du `README.md`.
