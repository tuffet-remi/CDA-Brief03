document.getElementById('menu').innerHTML =
  '<header class="entete">' +
    '<div class="conteneur barre">' +
      '<a class="marque" href="index.html">Simplon Tech / ECDC</a>' +
      '<nav aria-label="Navigation principale">' +
        '<a href="index.html">Accueil</a>' +
        '<a href="epidemies.html">Épidémies</a>' +
        '<a href="simulation.html">Simulation</a>' +
        '<a href="presentation.html">Présentation</a>' +
        '<a href="contact.html">Contact</a>' +
        '<a id="modesombre" href="#" title="Basculer le mode sombre">🌙</a>' +
      '</nav>' +
    '</div>' +
  '</header>';

document.getElementById('pied').innerHTML =
  '<footer class="pied">' +
    '<div class="conteneur">Simplon Tech / ECDC · Support de formation CDA</div>' +
  '</footer>';

const page = window.location.pathname.split('/').pop() || 'index.html';
const lienActif = document.querySelector('nav a[href="' + page + '"]');
if (lienActif) {
  lienActif.setAttribute('aria-current', 'page');
}
