const filtre = document.querySelector('#statut');
const filtreZone = document.querySelector('#zone');
const recherche = document.querySelector('#recherche');
const tableau = document.querySelector('#lignes-epidemies');
const enteteTableau = document.querySelector('#entete-tableau');
const etat = document.querySelector('#etat');

const epidemieMax = document.querySelector('#epidemie-max');
const epidemieEst = document.querySelector('#epidemie-est');
const epidemieOuest = document.querySelector('#epidemie-ouest');
const epidemieCentrale = document.querySelector('#epidemie-centrale');
const epidemieNord = document.querySelector('#epidemie-nord');
const epidemieSud = document.querySelector('#epidemie-sud');
const epidemieMoyenne = document.querySelector('#epidemie-moyenne');
const reinitialiser = document.querySelector('#reinitialiser');
let epidemies = [];

function afficherEpidemies() {
  // On retire les anciennes lignes avant d’afficher les résultats du filtre.
  tableau.textContent = '';
  let nombreAffiche = 0;
  let epidemiePlusInfectes = null;
  let nombreMaximumInfectes = -1;
  let nombreInfectesEuropeEst = 0;
  let nombreInfectesEuropeOuest = 0;
  let nombreInfectesEuropeCentrale = 0;
  let nombreInfectesEuropeNord = 0;
  let nombreInfectesEuropeSud = 0;
  const nomRecherche = recherche.value.toLowerCase();

  for (let i = 0; i < epidemies.length; i++) {
    const epidemie = epidemies[i];
    let statut = 'Terminée';
    let zone = epidemie.zone;
    let dateFin = epidemie.dateFin;

    if (epidemie.zone === 'Europe de l’Est') {
      nombreInfectesEuropeEst += epidemie.nombreInfectes;
    } else if (epidemie.zone === 'Europe de l’Ouest') {
      nombreInfectesEuropeOuest += epidemie.nombreInfectes;
    } else if (epidemie.zone === 'Europe centrale') {
      nombreInfectesEuropeCentrale += epidemie.nombreInfectes;
    } else if (epidemie.zone === 'Europe du Nord') {
      nombreInfectesEuropeNord += epidemie.nombreInfectes;
    } else if (epidemie.zone === 'Europe du Sud') {
      nombreInfectesEuropeSud += epidemie.nombreInfectes;
    }

    if (dateFin === null) {
      statut = 'Active';
      dateFin = '—';
    }

    if (filtre.value !== 'Toutes' && filtre.value !== statut) {
      continue;
    }

    if (filtreZone.value !== 'Toutes' && filtreZone.value !== epidemie.zone) {
      continue;
    }

    if (!epidemie.nom.toLowerCase().includes(nomRecherche)) {
      continue;
    }

    if (epidemie.nombreInfectes > nombreMaximumInfectes) {
      nombreMaximumInfectes = epidemie.nombreInfectes;
      epidemiePlusInfectes = epidemie;
    }

    const ligne = document.createElement('tr');
    // L’ordre des valeurs correspond à celui des colonnes définies dans le HTML.
    const valeurs = [epidemie.nom, zone, epidemie.nombreInfectes, epidemie.dateDebut, dateFin, statut];
    if (statut === 'Active') ligne.classList.add('epidemie-active');
    for (let j = 0; j < valeurs.length; j++) {
      const cellule = document.createElement('td');
      cellule.textContent = valeurs[j];
      ligne.appendChild(cellule);
    }

    tableau.appendChild(ligne);
    nombreAffiche++;
    if (epidemie === null) {
      epidemieMax.textContent = 'Aucun résultat trouvé.';
    }
  }

  epidemieEst.textContent = 'Europe de l’Est : ' + nombreInfectesEuropeEst;
  epidemieOuest.textContent = 'Europe de l’Ouest : ' + nombreInfectesEuropeOuest;
  epidemieCentrale.textContent = 'Europe centrale : ' + nombreInfectesEuropeCentrale;
  epidemieNord.textContent = 'Europe du Nord : ' + nombreInfectesEuropeNord;
  epidemieSud.textContent = 'Europe du Sud : ' + nombreInfectesEuropeSud;

  enteteTableau.hidden = nombreAffiche === 0;

  if (nombreAffiche === 0) {
    etat.textContent = 'Aucun résultat pour cette recherche et ces filtres.';
  } else {
    etat.textContent =
      'Signalements affichés (' + nombreAffiche + ')';
  }
}

async function chargerEpidemies() {
  etat.textContent = 'Chargement des données…';

  try {
    const reponse = await fetch('data/epidemies.json');
    if (!reponse.ok) {
      throw new Error('Le fichier JSON est inaccessible.');
    }

    epidemies = await reponse.json();
    if (!Array.isArray(epidemies)) {
      throw new Error('Une liste de signalements est attendue.');
    }
    
    let plusInfectes = epidemies[0];
    for (let i = 1; i < epidemies.length; i++) {
      if (epidemies[i].nombreInfectes > plusInfectes.nombreInfectes) {
        plusInfectes = epidemies[i];
      }
    }
    epidemieMax.textContent =
      'Épidémie avec le plus d’infectés : ' + plusInfectes.nom +
      ' (' + plusInfectes.nombreInfectes + ' infectés)';
    epidemieMoyenne.textContent =
      'Nombre moyen d’infectés : ' + MoyenneInfectes(epidemies).toFixed(2);
    
    
    afficherEpidemies();
    filtre.disabled = false;
    filtreZone.disabled = false;
    reinitialiser.disabled = false;
  } catch {
    etat.textContent = 'Impossible de charger les données épidémiologiques.';
  }
}

function MoyenneInfectes(epidemies) {
  let totalInfectes = 0;
  for (let i = 0; i < epidemies.length; i++) {
    totalInfectes += epidemies[i].nombreInfectes;
  }
  return totalInfectes / epidemies.length;
}

function reinitialiserFiltres() {
  filtre.value = 'Toutes';
  filtreZone.value = 'Toutes';
  recherche.value = '';

  afficherEpidemies();
}

// Le filtre utilise les données déjà chargées dans le navigateur.
filtre.addEventListener('change', afficherEpidemies);
filtreZone.addEventListener('change', afficherEpidemies);
recherche.addEventListener('input', afficherEpidemies);
reinitialiser.addEventListener('click', reinitialiserFiltres);
chargerEpidemies();

