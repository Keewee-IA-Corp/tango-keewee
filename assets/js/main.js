/*
 * main.js — Affichage de la grille et saisie du joueur (aucune règle du jeu ici).
 * Dépend de solveur.js (explication des indices), grille.js et chrono.js, chargés avant ce fichier.
 */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  /*
   * Habillage de Noël : les jours pairs de décembre (date locale de l'appareil),
   * le soleil devient un cadeau et la lune un père Noël. Seul l'affichage change :
   * les valeurs (Grille.SOLEIL, Grille.LUNE), les règles et la logique restent identiques.
   */
  function estHabillageNoel(date) {
    return date.getMonth() === 11 && date.getDate() % 2 === 0;
  }

  /* Choisi une fois au chargement de la page (voir DOMContentLoaded). */
  var habillageNoel = false;

  /* Ajoute à « svg » un élément SVG « nom » avec ses attributs. */
  function ajouterForme(svg, nom, attributs) {
    var el = document.createElementNS(SVG_NS, nom);
    for (var cle in attributs) {
      if (Object.prototype.hasOwnProperty.call(attributs, cle)) el.setAttribute(cle, attributs[cle]);
    }
    svg.appendChild(el);
    return el;
  }

  /* Cadeau (remplace le soleil) : paquet vert, ruban et nœud dorés. */
  function dessinerCadeau(svg) {
    svg.setAttribute("class", "symbole symbole--cadeau");
    ajouterForme(svg, "path", { "class": "cadeau__noeud", d: "M12 7 C9 2.5 5.5 4.5 8 7 Z M12 7 C15 2.5 18.5 4.5 16 7 Z" });
    ajouterForme(svg, "rect", { "class": "cadeau__boite", x: "4.5", y: "10.5", width: "15", height: "10", rx: "1" });
    ajouterForme(svg, "rect", { "class": "cadeau__boite", x: "3.5", y: "7", width: "17", height: "4", rx: "1" });
    ajouterForme(svg, "rect", { "class": "cadeau__ruban", x: "10.75", y: "7", width: "2.5", height: "13.5" });
  }

  /* Père Noël (remplace la lune) : visage, barbe blanche, bonnet rouge à pompon. */
  function dessinerPereNoel(svg) {
    svg.setAttribute("class", "symbole symbole--pere-noel");
    ajouterForme(svg, "circle", { "class": "pere-noel__visage", cx: "12", cy: "14", r: "4.5" });
    ajouterForme(svg, "path", { "class": "pere-noel__blanc", d: "M6.5 13.5 Q6.5 22.5 12 22.5 Q17.5 22.5 17.5 13.5 Q15 17 12 17 Q9 17 6.5 13.5 Z" });
    ajouterForme(svg, "path", { "class": "pere-noel__bonnet", d: "M5.5 10 Q8 3 15 2.5 L18.5 10 Z" });
    ajouterForme(svg, "rect", { "class": "pere-noel__blanc", x: "4.5", y: "9", width: "15", height: "3", rx: "1.5" });
    ajouterForme(svg, "circle", { "class": "pere-noel__blanc", cx: "15.5", cy: "3", r: "1.8" });
    ajouterForme(svg, "circle", { "class": "pere-noel__yeux", cx: "10.3", cy: "14", r: "0.8" });
    ajouterForme(svg, "circle", { "class": "pere-noel__yeux", cx: "13.7", cy: "14", r: "0.8" });
  }

  /* Dessine un soleil (disque) ou une lune (croissant) en SVG — ou, en habillage de Noël, un cadeau ou un père Noël. */
  function creerSymbole(valeur) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    if (habillageNoel) {
      if (valeur === Grille.SOLEIL) {
        dessinerCadeau(svg);
      } else {
        dessinerPereNoel(svg);
      }
      return svg;
    }

    var forme;
    if (valeur === Grille.SOLEIL) {
      svg.setAttribute("class", "symbole symbole--soleil");
      forme = document.createElementNS(SVG_NS, "circle");
      forme.setAttribute("cx", "12");
      forme.setAttribute("cy", "12");
      forme.setAttribute("r", "8");
    } else {
      svg.setAttribute("class", "symbole symbole--lune");
      forme = document.createElementNS(SVG_NS, "path");
      /* Croissant : grand cercle (centre 12,12 ; rayon 8) privé d'un cercle décalé en haut à droite. */
      forme.setAttribute("d", "M11.31 4.03 A8 8 0 1 0 19.77 13.9 A6.5 6.5 0 0 1 11.31 4.03 Z");
    }
    svg.appendChild(forme);
    return svg;
  }

  /*
   * Habillage de Noël des textes de la page : chaque élément porteur de « data-noel »
   * (consigne, panneau « How to play », titre de la page) reçoit ce texte à la place
   * du sien (soleil → cadeau, lune → père Noël). Hors habillage, rien ne change.
   */
  function appliquerTextesNoel(racine) {
    var elements = racine.querySelectorAll("[data-noel]");
    for (var i = 0; i < elements.length; i++) {
      elements[i].textContent = elements[i].getAttribute("data-noel");
    }
  }

  function nomSymbole(valeur) {
    if (valeur === Grille.SOLEIL) return habillageNoel ? "cadeau" : "soleil";
    if (valeur === Grille.LUNE) return habillageNoel ? "père Noël" : "lune";
    return "vide";
  }

  /*
   * Crée le petit signe « = » ou « × » posé à cheval sur la bordure entre
   * une case et sa voisine (à droite ou en dessous). Purement visuel :
   * il est décrit dans l'aria-label des cases et ne capte pas les clics.
   */
  function creerSigne(signe, index) {
    var el = document.createElement("span");
    el.className = "signe signe--" + signe.direction;
    el.dataset.index = String(index);
    el.setAttribute("aria-hidden", "true");
    el.textContent = signe.type === Grille.EGAL ? "=" : "×";
    return el;
  }

  function texteSigne(signe) {
    return signe.type === Grille.EGAL ? "signe égal" : "signe opposé";
  }

  /* Tableau 6×6 de listes vides : les descriptions des signes de chaque case. */
  function creerTextesSignes(taille) {
    var textes = [];
    for (var l = 0; l < taille; l++) {
      var ligne = [];
      for (var c = 0; c < taille; c++) ligne.push([]);
      textes.push(ligne);
    }
    return textes;
  }

  /* Texte lu par les lecteurs d'écran pour une case. */
  function libelleCase(l, c, valeur, depart, textesSignes, enErreur) {
    var texte = "Ligne " + (l + 1) + ", colonne " + (c + 1) + " : " + nomSymbole(valeur);
    if (depart) texte += " (case de départ)";
    var signes = textesSignes[l][c];
    for (var i = 0; i < signes.length; i++) texte += ", " + signes[i];
    if (enErreur) texte += ", règle non respectée";
    return texte;
  }

  function trouverCase(conteneur, l, c) {
    return conteneur.querySelector('.case[data-ligne="' + l + '"][data-colonne="' + c + '"]');
  }

  /* Élément qui porte l'aria-label : le bouton pour une case à remplir, la case elle-même sinon. */
  function elementLibelle(caseEl) {
    return caseEl.querySelector(".case__bouton") || caseEl;
  }

  /* Ajoute un signe à la grille affichée et mémorise sa description pour les deux cases. */
  function afficherSigne(conteneur, signe, index, textesSignes) {
    var l2 = signe.direction === Grille.BAS ? signe.ligne + 1 : signe.ligne;
    var c2 = signe.direction === Grille.DROITE ? signe.colonne + 1 : signe.colonne;
    var caseA = trouverCase(conteneur, signe.ligne, signe.colonne);
    var caseB = trouverCase(conteneur, l2, c2);
    if (!caseA || !caseB) return;

    caseA.appendChild(creerSigne(signe, index));

    var versB = signe.direction === Grille.DROITE ? "la case à droite" : "la case en dessous";
    var versA = signe.direction === Grille.DROITE ? "la case à gauche" : "la case au-dessus";
    textesSignes[signe.ligne][signe.colonne].push(texteSigne(signe) + " avec " + versB);
    textesSignes[l2][c2].push(texteSigne(signe) + " avec " + versA);
  }

  /* Remplace le symbole affiché dans un bouton de case par celui de « valeur ». */
  function afficherValeurBouton(bouton, valeur) {
    var ancien = bouton.querySelector(".symbole");
    if (ancien) bouton.removeChild(ancien);
    if (valeur !== Grille.VIDE) bouton.appendChild(creerSymbole(valeur));
  }

  function annoncer(zone, texte) {
    if (zone) zone.textContent = texte;
  }

  /*
   * Délai avant d'afficher une violation de règle, en millisecondes.
   * Une violation qui disparaît avant ce délai (séquence intermédiaire, par exemple
   * soleil, soleil, puis lune) n'est jamais signalée.
   */
  var DELAI_SIGNALEMENT = 1000;

  /*
   * Temporise l'affichage des violations (la détection, elle, reste celle de grille.js).
   * Chaque élément signalé (une case, une ligne, une colonne, un signe) a une clé ;
   * « depuis » mémorise, pour chaque clé, l'instant où la violation est apparue.
   *   - une violation nouvelle est mémorisée avec l'instant « maintenant » ;
   *   - elle n'est visible qu'une fois DELAI_SIGNALEMENT écoulé ;
   *   - une violation qui a disparu est oubliée : si elle revient, le délai repart de zéro.
   * Renvoie { cases, lignes, colonnes, signes } (vrai = à afficher) et « attente » :
   * millisecondes avant la prochaine violation à afficher (null s'il n'y en a pas en attente).
   */
  function temporiserViolations(violations, depuis, maintenant) {
    var presentes = {};
    var attente = null;

    function visible(cle, presente) {
      if (!presente) return false;
      presentes[cle] = true;
      if (!Object.prototype.hasOwnProperty.call(depuis, cle)) depuis[cle] = maintenant;
      var reste = DELAI_SIGNALEMENT - (maintenant - depuis[cle]);
      if (reste <= 0) return true;
      if (attente === null || reste < attente) attente = reste;
      return false;
    }

    var visibles = { cases: [], lignes: [], colonnes: [], signes: [], attente: null };
    var taille = violations.cases.length;
    for (var l = 0; l < taille; l++) {
      var ligne = [];
      for (var c = 0; c < taille; c++) ligne.push(visible("case:" + l + ":" + c, violations.cases[l][c]));
      visibles.cases.push(ligne);
      visibles.lignes.push(visible("ligne:" + l, violations.lignes[l]));
      visibles.colonnes.push(visible("colonne:" + l, violations.colonnes[l]));
    }
    for (var s = 0; s < violations.signes.length; s++) {
      visibles.signes.push(visible("signe:" + s, violations.signes[s]));
    }

    /* Violations disparues : oubliées, leur signalement s'efface aussitôt. */
    for (var cle in depuis) {
      if (Object.prototype.hasOwnProperty.call(depuis, cle) && !presentes[cle]) delete depuis[cle];
    }

    visibles.attente = attente;
    return visibles;
  }

  /*
   * Affiche les règles non respectées dont le délai est écoulé (« visibles », voir temporiserViolations) :
   *   - case--erreur : case en rouge (trois symboles identiques côte à côte, ou signe non respecté) ;
   *   - case--exces  : case d'une ligne ou d'une colonne qui a plus de 3 soleils ou de 3 lunes (surlignage) ;
   *   - signe--erreur : signe « = » ou « × » non respecté, en rouge.
   * Tous les signalements sont recalculés à chaque fois : une erreur corrigée disparaît.
   * Met aussi à jour les libellés accessibles des cases.
   */
  function afficherViolations(conteneur, partie, etat, textesSignes, visibles) {
    for (var l = 0; l < partie.taille; l++) {
      for (var c = 0; c < partie.taille; c++) {
        var caseEl = trouverCase(conteneur, l, c);
        if (!caseEl) continue;
        var enErreur = visibles.cases[l][c];
        var enExces = visibles.lignes[l] || visibles.colonnes[c];
        caseEl.classList.toggle("case--erreur", enErreur);
        caseEl.classList.toggle("case--exces", enExces);
        elementLibelle(caseEl).setAttribute(
          "aria-label",
          libelleCase(l, c, etat[l][c], Grille.estCaseDepart(partie, l, c), textesSignes, enErreur || enExces)
        );
      }
    }

    var signesEl = conteneur.querySelectorAll(".signe");
    for (var s = 0; s < signesEl.length; s++) {
      var index = Number(signesEl[s].dataset.index);
      signesEl[s].classList.toggle("signe--erreur", visibles.signes[index] === true);
    }
  }

  function contientVrai(tableau) {
    for (var i = 0; i < tableau.length; i++) if (tableau[i]) return true;
    return false;
  }

  /*
   * Phrase qui résume les règles non respectées affichées, pour la zone aria-live.
   * Une case en rouge relève d'un trio de symboles identiques si elle ne touche
   * aucun signe non respecté.
   */
  function texteViolations(partie, violations, visibles) {
    var casesSignes = {};
    var signes = partie.signes || [];
    for (var s = 0; s < signes.length; s++) {
      if (!violations.signes[s]) continue;
      var signe = signes[s];
      var l2 = signe.direction === Grille.BAS ? signe.ligne + 1 : signe.ligne;
      var c2 = signe.direction === Grille.DROITE ? signe.colonne + 1 : signe.colonne;
      casesSignes[signe.ligne + ":" + signe.colonne] = true;
      casesSignes[l2 + ":" + c2] = true;
    }
    var triplet = false;
    for (var l = 0; l < visibles.cases.length && !triplet; l++) {
      for (var c = 0; c < visibles.cases[l].length; c++) {
        if (visibles.cases[l][c] && !casesSignes[l + ":" + c]) {
          triplet = true;
          break;
        }
      }
    }

    var morceaux = [];
    if (triplet && violations.nbTriplets > 0) morceaux.push("trois symboles identiques côte à côte");
    if (contientVrai(visibles.lignes) || contientVrai(visibles.colonnes)) {
      morceaux.push(habillageNoel
        ? "plus de trois cadeaux ou de trois pères Noël dans une ligne ou une colonne"
        : "plus de trois soleils ou de trois lunes dans une ligne ou une colonne");
    }
    if (contientVrai(visibles.signes)) morceaux.push("signe égal ou opposé non respecté");
    if (morceaux.length === 0) return "";
    return "Règle non respectée : " + morceaux.join(" ; ") + ".";
  }

  /*
   * Dessine la grille et gère la saisie. « evenements » (facultatif) :
   *   surCoup()     : appelé à chaque case changée par le joueur (démarre le chronomètre) ;
   *   surVictoire() : appelé une fois, quand la grille est résolue (la grille est alors verrouillée).
   * « messageIndice » (facultatif) : paragraphe visible où s'affiche le résultat du bouton « Hint ».
   */
  function afficherGrille(conteneur, partie, etat, zoneAnnonce, evenements, messageIndice) {
    evenements = evenements || {};
    if (messageIndice) {
      messageIndice.textContent = "";
      messageIndice.hidden = true;
    }
    var textesSignes = creerTextesSignes(partie.taille);
    conteneur.textContent = "";

    for (var l = 0; l < partie.taille; l++) {
      var ligne = document.createElement("div");
      ligne.className = "grille__ligne";
      ligne.setAttribute("role", "row");

      for (var c = 0; c < partie.taille; c++) {
        var caseEl = document.createElement("div");
        caseEl.className = "case";
        caseEl.setAttribute("role", "gridcell");
        caseEl.dataset.ligne = String(l);
        caseEl.dataset.colonne = String(c);

        if (Grille.estCaseDepart(partie, l, c)) {
          /* Case de départ : non modifiable, donc pas de bouton. */
          caseEl.classList.add("case--depart");
          caseEl.appendChild(creerSymbole(partie.depart[l][c]));
        } else {
          /* Case à remplir : un bouton, utilisable à la souris, au doigt et au clavier. */
          var bouton = document.createElement("button");
          bouton.type = "button";
          bouton.className = "case__bouton";
          afficherValeurBouton(bouton, etat[l][c]);
          caseEl.appendChild(bouton);
        }
        ligne.appendChild(caseEl);
      }
      conteneur.appendChild(ligne);
    }

    var signes = partie.signes || [];
    for (var s = 0; s < signes.length; s++) {
      afficherSigne(conteneur, signes[s], s, textesSignes);
    }

    /* Historique des coups, pour « Undo ». */
    var historique = Grille.creerHistorique();

    /* Vrai si des règles non respectées étaient affichées avant la dernière saisie. */
    var avaitErreurs = false;

    /* Vrai une fois la grille résolue : plus aucune saisie n'est possible. */
    var termine = false;

    /* Temporisation des signalements : instant d'apparition de chaque violation, minuterie en cours. */
    var depuisViolations = {};
    var minuterieSignalements = null;

    /* Dernière marque d'indice posée (voir appliquerMarqueIndice), null s'il n'y en a pas. */
    var marqueIndice = null;

    function arreterMinuterieSignalements() {
      if (minuterieSignalements !== null) {
        clearTimeout(minuterieSignalements);
        minuterieSignalements = null;
      }
    }

    /*
     * Recalcule les violations, affiche celles qui persistent depuis au moins
     * DELAI_SIGNALEMENT et programme l'affichage des autres. Renvoie la phrase
     * qui résume les violations affichées ("" s'il n'y en a aucune).
     */
    function rafraichirSignalements() {
      arreterMinuterieSignalements();
      var violations = Grille.trouverViolations(partie, etat);
      var visibles = temporiserViolations(violations, depuisViolations, Date.now());
      afficherViolations(conteneur, partie, etat, textesSignes, visibles);
      if (marqueIndice) ajouterLibelleIndice(marqueIndice);
      if (visibles.attente !== null && !termine) {
        minuterieSignalements = setTimeout(surFinDelaiSignalement, visibles.attente);
      }
      return texteViolations(partie, violations, visibles);
    }

    /* Le délai d'une violation est écoulé : elle s'affiche et elle est annoncée. */
    function surFinDelaiSignalement() {
      minuterieSignalements = null;
      if (termine) return;
      var avant = texteAffiche;
      var erreurs = rafraichirSignalements();
      texteAffiche = erreurs;
      if (erreurs && erreurs !== avant) annoncer(zoneAnnonce, erreurs);
      avaitErreurs = erreurs !== "";
    }

    /* Phrase des violations actuellement affichées (pour n'annoncer que les nouveautés). */
    var texteAffiche = "";

    /* Signalements et libellés accessibles, une fois les signes connus. */
    texteAffiche = rafraichirSignalements();
    avaitErreurs = texteAffiche !== "";

    /* Redessine le symbole d'une case à remplir. */
    function rafraichirCase(l, c) {
      var caseEl = trouverCase(conteneur, l, c);
      var bouton = caseEl ? caseEl.querySelector(".case__bouton") : null;
      if (bouton) afficherValeurBouton(bouton, etat[l][c]);
    }

    /*
     * Marque laissée par le dernier indice (« Hint ») sur une case :
     * case--indice-erreur (case erronée) ou case--indice (case remplie par l'indice).
     * Elle disparaît, avec le message de l'indice, au changement suivant de la grille.
     */
    function effacerMarqueIndice() {
      var marquees = conteneur.querySelectorAll(".case--indice-erreur, .case--indice");
      for (var i = 0; i < marquees.length; i++) {
        marquees[i].classList.remove("case--indice-erreur", "case--indice");
      }
      marqueIndice = null;
      afficherMessageIndice("");
    }

    /* « marque » : { ligne, colonne, type } renvoyé par Grille.demanderIndice. */
    function appliquerMarqueIndice(marque) {
      var caseEl = trouverCase(conteneur, marque.ligne, marque.colonne);
      if (!caseEl) return;
      caseEl.classList.add(marque.type === "erreur" ? "case--indice-erreur" : "case--indice");
      marqueIndice = marque;
      ajouterLibelleIndice(marque);
    }

    /* Complète le libellé accessible de la case marquée par l'indice. */
    function ajouterLibelleIndice(marque) {
      var caseEl = trouverCase(conteneur, marque.ligne, marque.colonne);
      if (!caseEl) return;
      var cible = elementLibelle(caseEl);
      var precision = marque.type === "erreur" ? ", signalée erronée par l'indice" : ", remplie par l'indice";
      cible.setAttribute("aria-label", cible.getAttribute("aria-label") + precision);
    }

    function afficherMessageIndice(texte) {
      if (!messageIndice) return;
      messageIndice.textContent = texte;
      messageIndice.hidden = texte === "";
    }

    /* Recalcule les signalements et annonce le message, complété par l'état des règles. */
    function terminerChangement(message) {
      effacerMarqueIndice();
      var erreurs = rafraichirSignalements();
      texteAffiche = erreurs;
      if (erreurs) {
        message += " " + erreurs;
      } else if (avaitErreurs) {
        message += " Plus aucune règle non respectée.";
      }
      avaitErreurs = erreurs !== "";
      annoncer(zoneAnnonce, message);
      verifierVictoire();
    }

    function verifierVictoire() {
      if (termine || !Grille.estResolue(partie, etat)) return;
      termine = true;
      arreterMinuterieSignalements();
      var boutons = conteneur.querySelectorAll(".case__bouton");
      for (var i = 0; i < boutons.length; i++) boutons[i].disabled = true;
      if (evenements.surVictoire) evenements.surVictoire();
    }

    /* Un seul écouteur pour toute la grille : clic souris, tap mobile ou Entrée/Espace au clavier. */
    function surClic(evenement) {
      if (termine) return;
      var bouton = evenement.target.closest ? evenement.target.closest(".case__bouton") : null;
      if (!bouton || !conteneur.contains(bouton)) return;
      var caseCliquee = bouton.parentNode;
      var lc = Number(caseCliquee.dataset.ligne);
      var cc = Number(caseCliquee.dataset.colonne);

      var nouvelle = Grille.jouerCoup(partie, etat, historique, lc, cc);
      if (nouvelle === null) return; /* case de départ : rien ne change */

      if (evenements.surCoup) evenements.surCoup();
      afficherValeurBouton(bouton, nouvelle);
      terminerChangement("Ligne " + (lc + 1) + ", colonne " + (cc + 1) + " : " + nomSymbole(nouvelle) + ".");
    }
    conteneur.addEventListener("click", surClic);

    return {
      /* Détache la saisie de cette grille (avant d'en afficher une nouvelle dans le même conteneur). */
      arreter: function () {
        conteneur.removeEventListener("click", surClic);
        arreterMinuterieSignalements();
      },
      /* « Undo » : annule le dernier coup joué. */
      annuler: function () {
        if (termine) return;
        var coup = Grille.annulerCoup(etat, historique);
        if (coup === null) {
          annoncer(zoneAnnonce, "Aucun coup à annuler.");
          return;
        }
        rafraichirCase(coup.ligne, coup.colonne);
        terminerChangement(
          "Coup annulé. Ligne " + (coup.ligne + 1) + ", colonne " + (coup.colonne + 1) + " : " + nomSymbole(coup.valeur) + "."
        );
      },
      /*
       * « Hint » : signale une case erronée, sinon remplit une case qui se déduit
       * logiquement, sinon indique qu'il n'y a ni l'un ni l'autre (grille inchangée).
       */
      indice: function () {
        if (termine) return;
        var indice = Grille.demanderIndice(partie, etat);
        var position = "ligne " + (indice.ligne + 1) + ", colonne " + (indice.colonne + 1);
        var message;

        if (indice.type === "erreur") {
          effacerMarqueIndice();
          message = "Indice : la case " + position + " est erronée. Changez son symbole.";
          appliquerMarqueIndice(indice);
        } else if (indice.type === "deduction") {
          Grille.poserIndice(partie, etat, historique, indice.ligne, indice.colonne, indice.valeur);
          if (evenements.surCoup) evenements.surCoup();
          rafraichirCase(indice.ligne, indice.colonne);
          message = "Indice : " + position + " : " + nomSymbole(indice.valeur) + ". " + (Solveur.REGLES[indice.regle] || "");
          terminerChangement(message);
          if (termine) return; /* dernière case : le message de victoire prend le relais */
          appliquerMarqueIndice(indice);
        } else {
          effacerMarqueIndice();
          message = "Indice : aucune case ne peut être déduite pour l'instant, et aucune erreur n'a été trouvée.";
        }

        afficherMessageIndice(message);
        annoncer(zoneAnnonce, message);
      },
      /* « Reset » : vide toutes les cases saisies, seules les cases de départ restent. */
      reinitialiser: function () {
        if (termine) return;
        Grille.reinitialiser(partie, etat, historique);
        for (var l = 0; l < partie.taille; l++) {
          for (var c = 0; c < partie.taille; c++) rafraichirCase(l, c);
        }
        terminerChangement("Grille réinitialisée : seules les cases de départ restent.");
      }
    };
  }

  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août",
    "septembre", "octobre", "novembre", "décembre"];

  /* « vendredi 27 novembre 2026 » (sans dépendre de la langue du navigateur). */
  function texteDate(date) {
    var jour = date.getDate() === 1 ? "1er" : String(date.getDate());
    return JOURS[date.getDay()] + " " + jour + " " + MOIS[date.getMonth()] + " " + date.getFullYear();
  }

  /*
   * Affichage du chronomètre (la logique est dans chrono.js).
   * Il démarre au premier changement de la grille, pas au chargement de la page.
   */
  function creerAffichageChrono(chronoEl) {
    var chrono = Chrono.creer();
    var minuterie = null;

    function rafraichir() {
      if (chronoEl) chronoEl.textContent = Chrono.formater(Chrono.secondesEcoulees(chrono, Date.now()));
    }

    function arreterMinuterie() {
      if (minuterie !== null) {
        clearInterval(minuterie);
        minuterie = null;
      }
    }

    return {
      /* Démarre au premier appel ; les appels suivants sont sans effet. */
      demarrer: function () {
        if (Chrono.estDemarre(chrono)) return;
        Chrono.demarrer(chrono, Date.now());
        rafraichir();
        minuterie = setInterval(rafraichir, 250);
      },
      /* Arrête le chronomètre et renvoie le temps final, en secondes. */
      arreter: function () {
        Chrono.arreter(chrono, Date.now());
        arreterMinuterie();
        rafraichir();
        return Chrono.secondesEcoulees(chrono, Date.now());
      },
      /* Remet le chronomètre à zéro (0:00), arrêté jusqu'au prochain changement de la grille. */
      remettreAZero: function () {
        arreterMinuterie();
        chrono = Chrono.creer();
        rafraichir();
      }
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var conteneur = document.getElementById("grille");
    if (!conteneur) return;
    var aujourdhui = new Date();

    /* Habillage de Noël les jours pairs de décembre : symboles et petite note explicative. */
    habillageNoel = estHabillageNoel(aujourdhui);
    var noteHabillage = document.getElementById("note-habillage");
    if (noteHabillage) noteHabillage.hidden = !habillageNoel;
    if (habillageNoel) appliquerTextesNoel(document);

    var zoneAnnonce = document.getElementById("annonce-grille");
    var dateEl = document.getElementById("date-grille");
    var victoireEl = document.getElementById("victoire");
    var tempsFinalEl = document.getElementById("temps-final");
    var boutonRejouer = document.getElementById("bouton-rejouer");
    var boutonAnnuler = document.getElementById("bouton-annuler");
    var boutonReinitialiser = document.getElementById("bouton-reinitialiser");
    var boutonIndice = document.getElementById("bouton-indice");
    var messageIndice = document.getElementById("message-indice");
    var chrono = creerAffichageChrono(document.getElementById("chrono"));

    var partie = null;
    var jeu = null;
    var numeroBonus = 0;

    function activerCommandes(actives) {
      if (boutonAnnuler) boutonAnnuler.disabled = !actives;
      if (boutonReinitialiser) boutonReinitialiser.disabled = !actives;
      if (boutonIndice) boutonIndice.disabled = !actives;
    }

    /* Grille résolue : chronomètre arrêté, message de félicitations avec le temps final. */
    function afficherVictoire() {
      var secondes = chrono.arreter();
      if (tempsFinalEl) tempsFinalEl.textContent = Chrono.formater(secondes);
      activerCommandes(false);
      if (victoireEl) victoireEl.hidden = false;
      annoncer(
        zoneAnnonce,
        "Félicitations, grille résolue en " + Chrono.texteDuree(secondes) + " ! Bouton « Rejouer » pour lancer une nouvelle grille."
      );
      if (boutonRejouer) boutonRejouer.focus();
    }

    /* Affiche une partie toute neuve : grille vierge, chronomètre à 0:00, message de victoire masqué. */
    function lancerPartie(nouvellePartie, libelleDate) {
      if (jeu) jeu.arreter();
      partie = nouvellePartie;
      chrono.remettreAZero();
      if (victoireEl) victoireEl.hidden = true;
      activerCommandes(true);

      /* Date de la grille affichée : permet de vérifier qu'on joue la même grille que ses proches. */
      if (dateEl) {
        dateEl.textContent = libelleDate;
        if (partie.cle) {
          dateEl.setAttribute("datetime", partie.cle);
        } else {
          dateEl.removeAttribute("datetime"); /* grille aléatoire : liée à aucune date */
        }
      }

      jeu = afficherGrille(conteneur, partie, Grille.creerEtatJeu(partie), zoneAnnonce, {
        surCoup: chrono.demarrer,
        surVictoire: afficherVictoire
      }, messageIndice);
    }

    lancerPartie(Grille.creerPartieDuJour(aujourdhui), "Grille du " + texteDate(aujourdhui));

    if (boutonAnnuler) boutonAnnuler.addEventListener("click", function () { jeu.annuler(); });
    if (boutonReinitialiser) boutonReinitialiser.addEventListener("click", function () { jeu.reinitialiser(); });
    if (boutonIndice) boutonIndice.addEventListener("click", function () { jeu.indice(); });

    /* Après le lancement d'une nouvelle grille : annonce et focus sur la première case à remplir. */
    function signalerNouvelleGrille(texte) {
      annoncer(zoneAnnonce, texte + " Le chronomètre est à zéro et démarrera à votre premier coup.");
      var premiereCase = conteneur.querySelector(".case__bouton");
      if (premiereCase) premiereCase.focus();
    }

    /* « Rejouer » : nouvelle grille (grille bonus suivante du jour) et chronomètre à zéro. */
    if (boutonRejouer) {
      boutonRejouer.addEventListener("click", function () {
        numeroBonus++;
        lancerPartie(
          Grille.creerPartieBonus(aujourdhui, numeroBonus, partie),
          "Grille bonus n°" + numeroBonus + " du " + texteDate(aujourdhui)
        );
        signalerNouvelleGrille("Nouvelle grille lancée.");
      });
    }

    /*
     * « Nouvelle grille aléatoire » : utilisable à tout moment (même grille résolue).
     * La graine est tirée au hasard ; la grille garde les garanties de grille.js
     * (solution unique, résoluble sans deviner). Chronomètre, historique des coups
     * et signalements repartent de zéro (lancerPartie).
     */
    var numeroAleatoire = 0;
    var boutonAleatoire = document.getElementById("bouton-aleatoire");
    if (boutonAleatoire) {
      boutonAleatoire.addEventListener("click", function () {
        numeroAleatoire++;
        var graine = Math.floor(Math.random() * 4294967296);
        lancerPartie(Grille.creerPartieAleatoire(graine, partie), "Grille aléatoire n°" + numeroAleatoire);
        signalerNouvelleGrille("Nouvelle grille aléatoire affichée.");
      });
    }

    /* ---------- Boutons de l'en-tête (« Reset » est branché plus haut) ---------- */

    /* Flèche de retour : page précédente du navigateur, s'il y en a une. */
    var boutonRetour = document.getElementById("bouton-retour");
    if (boutonRetour) {
      boutonRetour.addEventListener("click", function () {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          annoncer(zoneAnnonce, "Il n'y a pas de page précédente.");
        }
      });
    }

    /* « ? » : déplie le panneau « How to play » et y amène le joueur. */
    var boutonAide = document.getElementById("bouton-aide");
    var regles = document.getElementById("regles");
    if (boutonAide && regles) {
      boutonAide.addEventListener("click", function () {
        regles.open = true;
        var titreRegles = regles.querySelector("summary");
        if (titreRegles) titreRegles.focus();
        regles.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    /* « Settings » : simple emplacement pour l'instant (écran des réglages hors périmètre). */
    var boutonReglages = document.getElementById("bouton-reglages");
    var messageReglages = document.getElementById("message-reglages");
    if (boutonReglages) {
      boutonReglages.addEventListener("click", function () {
        var afficher = !messageReglages || messageReglages.hidden;
        if (messageReglages) messageReglages.hidden = !afficher;
        if (afficher) annoncer(zoneAnnonce, "Les réglages arrivent bientôt.");
      });
    }
  });
})();
