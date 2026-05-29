// menu.js
// ====================================================================
// Script du menu mobile
// Quand l'utilisateur clique sur le bouton burger (☰),
// on ajoute ou retire la classe "open" sur le menu.
// La classe "open" est définie dans nav.css et affiche le menu.
// ====================================================================

// On récupère le bouton burger grâce à son identifiant
const burger = document.getElementById('nav-burger');

// On récupère le bloc menu grâce à son identifiant
const menu = document.getElementById('nav-menu');

// Au clic sur le burger...
burger.addEventListener('click', function() {

  // ...on bascule (ajoute ou retire) la classe "open" sur le menu
  menu.classList.toggle('open');

  // On met aussi à jour le aria-label pour les lecteurs d'écran
  if (menu.classList.contains('open')) {
    burger.setAttribute('aria-label', 'Fermer le menu de navigation');
  } else {
    burger.setAttribute('aria-label', 'Ouvrir le menu de navigation');
  }
});