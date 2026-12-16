// Interface de l'agenda : formulaire de prise de rendez-vous (US1) et
// créneaux libres (US2). Les règles sont dans regles.js.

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
  majCreneaux();
});

champPraticien.addEventListener('change', majCreneaux);
champDate.addEventListener('change', majCreneaux);

majCreneaux();
