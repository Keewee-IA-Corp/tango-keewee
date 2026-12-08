/*
 * Tango – Keewee : thème clair / thème sombre.
 *
 * Chargé dans le <head> (script classique, avant l'affichage) pour appliquer
 * tout de suite le thème du système, sans « flash » de couleurs.
 * Le thème est porté par l'attribut data-theme="clair" | "sombre" de <html> ;
 * les couleurs correspondantes sont des variables CSS (assets/css/style.css).
 * Tant que le joueur n'a pas cliqué sur le bouton, le thème suit le système,
 * même s'il change pendant la visite ; après un clic, le choix du bouton
 * reste en vigueur jusqu'à la fin de la visite.
 * Le choix n'est pas conservé entre deux visites (hors périmètre).
 */
(function () {
  "use strict";

  var racine = document.documentElement;

  /* ---------- Logique ---------- */

  /* Thème du système : sombre si le navigateur le demande, clair sinon. */
  function themeSysteme() {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "sombre";
      }
    } catch (e) {
      /* matchMedia indisponible : thème clair. */
    }
    return "clair";
  }

  function themeActuel() {
    return racine.getAttribute("data-theme") === "sombre" ? "sombre" : "clair";
  }

  function themeOppose(theme) {
    return theme === "sombre" ? "clair" : "sombre";
  }

  /* ---------- Affichage ---------- */

  /* Bouton bascule : son nom reste « Thème sombre », son état est porté par aria-pressed. */
  function afficherEtatBouton(bouton, theme) {
    var sombre = theme === "sombre";
    bouton.setAttribute("aria-pressed", sombre ? "true" : "false");
    bouton.title = sombre ? "Thème sombre activé (cliquer pour le thème clair)" : "Thème clair activé (cliquer pour le thème sombre)";
  }

  function appliquerTheme(theme) {
    racine.setAttribute("data-theme", theme);
  }

  /* Vrai dès que le joueur a cliqué sur le bouton : son choix prime alors
     sur le thème du système jusqu'à la fin de la visite (non sauvegardé). */
  var choixDuJoueur = false;

  /* Thème du système appliqué dès le chargement. */
  appliquerTheme(themeSysteme());

  /* Le système change de mode pendant la visite : on le suit tant que le
     joueur n'a pas choisi lui-même avec le bouton. */
  function surveillerSysteme(quandChange) {
    try {
      if (!window.matchMedia) return;
      var requete = window.matchMedia("(prefers-color-scheme: dark)");
      if (requete.addEventListener) {
        requete.addEventListener("change", quandChange);
      } else if (requete.addListener) {
        requete.addListener(quandChange); /* anciens Safari */
      }
    } catch (e) {
      /* Changement du système non détectable : le thème initial reste. */
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var bouton = document.getElementById("bouton-theme");

    surveillerSysteme(function () {
      if (choixDuJoueur) return;
      var theme = themeSysteme();
      appliquerTheme(theme);
      if (bouton) afficherEtatBouton(bouton, theme);
    });

    if (!bouton) return;
    afficherEtatBouton(bouton, themeActuel());
    bouton.addEventListener("click", function () {
      var nouveau = themeOppose(themeActuel());
      choixDuJoueur = true;
      appliquerTheme(nouveau);
      afficherEtatBouton(bouton, nouveau);
    });
  });
})();
