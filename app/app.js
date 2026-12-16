// Interface de l'agenda : prise de rendez-vous (US1), créneaux libres (US2)
// rendez-vous à venir (US3), annulation (US4) et recherche (US5). Les règles sont dans regles.js.

const CLE_STOCKAGE = 'agenda-cabinet.rendez-vous';

function charger() {
  try {
    const donnees = JSON.parse(localStorage.getItem(CLE_STOCKAGE));
    return Array.isArray(donnees) ? donnees : [];
  } catch {
    return [];
  }
}

function enregistrer(rdvs) {
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(rdvs));
}

const form = document.getElementById('form-rdv');
const champPraticien = document.getElementById('praticien');
const champDate = document.getElementById('date');
const champHeure = document.getElementById('heure');
const listeErreurs = document.getElementById('erreurs');
const confirmation = document.getElementById('confirmation');
const corpsListe = document.querySelector('#liste tbody');
const tableau = document.getElementById('liste');
const messageVide = document.getElementById('vide');
const champRecherche = document.getElementById('recherche');
const today = aujourdhui();

champDate.min = today;
document.getElementById('naissance').max = today;
for (const p of PRATICIENS) champPraticien.add(new Option(p.nom, p.id));

// US2 : chaque heure est proposée avec son statut ; seules les heures libres
// peuvent être choisies.
function majCreneaux() {
  const rdvs = charger();
  const choix = champHeure.value;
  const maintenant = heureActuelle();
  champHeure.length = 1;
  for (const h of CRENEAUX) {
    const statut = statutCreneau(rdvs, champPraticien.value, champDate.value, h, today, maintenant);
    const option = new Option(statut === 'libre' ? h : `${h} (${statut})`, h);
    option.disabled = statut !== 'libre';
    champHeure.add(option);
  }
  const encoreLibre = [...champHeure.options].some(o => o.value === choix && !o.disabled);
  champHeure.value = encoreLibre ? choix : '';
}

// US3 : rendez-vous à venir, triés par date puis par heure.
function rendezVousAVenir() {
  return charger()
    .filter(r => r.date >= today)
    .sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure));
}

function ligneRendezVous(r) {
  const tr = document.createElement('tr');
  tr.dataset.testid = 'ligne-rdv';
  for (const texte of [formatDate(r.date), r.heure, `${r.prenom} ${r.nom}`, nomPraticien(r.praticien), r.motif || '']) {
    const td = document.createElement('td');
    td.textContent = texte;
    tr.append(td);
  }
  const cellule = document.createElement('td');
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.className = 'annuler';
  bouton.textContent = 'Annuler';
  bouton.setAttribute('aria-label', `Annuler le rendez-vous de ${r.prenom} ${r.nom} le ${formatDate(r.date)} à ${r.heure}`);
  bouton.addEventListener('click', () => annuler(r.id));
  cellule.append(bouton);
  tr.append(cellule);
  return tr;
}

// US4 : l'annulation libère le créneau.
function annuler(id) {
  enregistrer(charger().filter(r => r.id !== id));
  confirmation.textContent = 'Le rendez-vous a été annulé.';
  majCreneaux();
  afficherListe();
}

// US5 : filtre sur le prénom et le nom, sans tenir compte des majuscules.
function afficherListe() {
  const filtre = champRecherche.value.trim().toLowerCase();
  const rdvs = rendezVousAVenir()
    .filter(r => !filtre || `${r.prenom} ${r.nom}`.toLowerCase().includes(filtre));
  corpsListe.replaceChildren(...rdvs.map(ligneRendezVous));
  tableau.hidden = rdvs.length === 0;
  messageVide.hidden = rdvs.length > 0;
  messageVide.textContent = filtre ? 'Aucun rendez-vous pour cette recherche.' : 'Aucun rendez-vous.';
}

function afficherErreurs(erreurs) {
  listeErreurs.replaceChildren(...erreurs.map(texte => {
    const li = document.createElement('li');
    li.textContent = texte;
    return li;
  }));
}

form.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  // RG9 : espaces de début et de fin ignorés.
  const demande = Object.fromEntries(
    [...new FormData(form)].map(([champ, valeur]) => [champ, String(valeur).trim()])
  );
  const rdvs = charger();
  const erreurs = valider(demande, rdvs, today, heureActuelle());
  afficherErreurs(erreurs);
  confirmation.textContent = '';
  if (erreurs.length > 0) return;

  rdvs.push({ id: crypto.randomUUID(), ...demande });
  enregistrer(rdvs);
  confirmation.textContent =
    `Rendez-vous confirmé pour ${demande.prenom} ${demande.nom} le ${formatDate(demande.date)} ` +
    `à ${demande.heure} avec ${nomPraticien(demande.praticien)}.`;
  form.reset();
  // A02 : la recherche est vidée elle aussi, sinon le rendez-vous confirmé
  // pouvait être masqué par le filtre en cours.
  champRecherche.value = '';
  majCreneaux();
  afficherListe();
});

// A01 : le second clic d'un double clic renvoyait le formulaire, déjà vidé, et
// remplaçait la confirmation par des erreurs. Seul le premier clic compte.
form.querySelector('button[type="submit"]').addEventListener('click', (evenement) => {
  if (evenement.detail > 1) evenement.preventDefault();
});

champPraticien.addEventListener('change', majCreneaux);
champDate.addEventListener('change', majCreneaux);
champRecherche.addEventListener('input', afficherListe);

majCreneaux();
afficherListe();
