const page = window.location.pathname.split('/').pop() || 'index.html';
const estAccueil = page === 'index.html';

const logo = '<img src="images/embleme-simplon-tech-cliquable.svg" alt="Simplon Tech - Accueil" width="88" height="59">';

const logoNavigation = estAccueil
  ? logo
  : '<a href="index.html">' + logo + '</a>';

document.getElementById('menu').innerHTML =
  '<header class="entete">' +
    '<div class="conteneur barre">' +
<<<<<<< HEAD
    logoNavigation +
    '<a class="marque" href="index.html">Simplon Tech / ECDC</a>' +
=======
      logoNavigation +
      '<a class="marque" href="index.html">Simplon Tech / ECDC</a>' +
>>>>>>> 135ff198f88e2cf396c9032fd4383331f3eb8703
      '<nav aria-label="Navigation principale">' +
        '<a href="index.html">Accueil</a>' +
        '<a href="epidemies.html">Épidémies</a>' +
        '<a href="simulation.html">Simulation</a>' +
        '<a href="presentation.html">Présentation</a>' +
        '<a id="modesombre" href="#" title="Basculer le mode sombre">🌙</a>' +
      '</nav>' +
    '</div>' +
  '</header>';

document.getElementById('pied').innerHTML =
  '<footer class="pied">' +
    '<div class="conteneur">Simplon Tech / ECDC · Support de formation CDA</div>' +
  '</footer>';

const lienActif = document.querySelector('nav a[href="' + page + '"]');

if (lienActif) {
  lienActif.setAttribute('aria-current', 'page');
}