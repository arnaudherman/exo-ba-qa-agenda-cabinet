// Règles de gestion de l'agenda (voir docs/specification.md).
// Fonctions pures, sans accès à l'écran ni au stockage.

const PRATICIENS = [
  { id: 'fontaine', nom: 'Dre Léa Fontaine' },
  { id: 'aubert', nom: 'Dr Marc Aubert' },
];

const MOTIF_MAX = 200;

// RG4 : créneaux de 30 minutes, de 08:00 à 17:30, sans début pendant la pause
// de 12:00 à 13:30.
const CRENEAUX = (() => {
  const liste = [];
  for (let minutes = 8 * 60; minutes <= 17 * 60 + 30; minutes += 30) {
    if (minutes >= 12 * 60 && minutes < 13 * 60 + 30) continue;
    liste.push(`${deuxChiffres(Math.floor(minutes / 60))}:${deuxChiffres(minutes % 60)}`);
  }
  return liste;
})();

function deuxChiffres(n) {
  return String(n).padStart(2, '0');
}

function dateIso(d) {
  return `${d.getFullYear()}-${deuxChiffres(d.getMonth() + 1)}-${deuxChiffres(d.getDate())}`;
}

// La date du jour peut être fixée par l'adresse (?today=AAAA-MM-JJ), pour une
// démonstration ou des tests reproductibles.
function aujourdhui(adresse = location.search) {
  const param = new URLSearchParams(adresse).get('today');
  if (param && /^\d{4}-\d{2}-\d{2}$/.test(param) && dateIso(new Date(`${param}T00:00`)) === param) {
    return param;
  }
  return dateIso(new Date());
}

function heureActuelle() {
  const d = new Date();
  return `${deuxChiffres(d.getHours())}:${deuxChiffres(d.getMinutes())}`;
}

function formatDate(iso) {
  const [annee, mois, jour] = iso.split('-');
  return `${jour}.${mois}.${annee}`;
}

function nomPraticien(id) {
  return PRATICIENS.find(p => p.id === id)?.nom ?? id;
}

// RG3 : fermé le samedi et le dimanche.
function estWeekEnd(iso) {
  const [annee, mois, jour] = iso.split('-').map(Number);
  const jourSemaine = new Date(annee, mois - 1, jour).getDay();
  return jourSemaine === 0 || jourSemaine === 6;
}

// RG7 : numéro suisse à 10 chiffres, préfixe 0, +41 ou 0041, espaces facultatifs.
function telephoneValide(tel) {
  return /^(0|\+41|0041)\d{9}$/.test(tel.replace(/\s+/g, ''));
}

// RG10 : au moins une lettre.
function contientUneLettre(texte) {
  return /\p{L}/u.test(texte);
}

// Statut d'un créneau pour un praticien et une date (US2) :
// 'fermé' (RG3), 'passé' (RG2), 'pris' (RG5) ou 'libre'.
function statutCreneau(rdvs, praticien, date, heure, today, maintenant) {
  if (date && estWeekEnd(date)) return 'fermé';
  if (date && (date < today || (date === today && heure < maintenant))) return 'passé';
  if (praticien && date && rdvs.some(r => r.praticien === praticien && r.date === date && r.heure === heure)) {
    return 'pris';
  }
  return 'libre';
}

// Contrôle une demande de rendez-vous. Renvoie la liste des messages d'erreur,
// vide si la demande est valide. Les champs sont supposés déjà nettoyés (RG9).
function valider(d, rdvs, today, maintenant) {
  const erreurs = [];

  // RG1, RG10 : identité du patient.
  for (const [champ, libelle] of [['prenom', 'Le prénom'], ['nom', 'Le nom']]) {
    if (!d[champ]) erreurs.push(`${libelle} est obligatoire.`);
    else if (!contientUneLettre(d[champ])) erreurs.push(`${libelle} doit contenir au moins une lettre.`);
  }

  // RG1, RG6 : date de naissance.
  if (!d.naissance) erreurs.push('La date de naissance est obligatoire.');
  else if (d.naissance > today) erreurs.push('La date de naissance ne peut pas être dans le futur.');

  // RG1, RG7 : téléphone.
  if (!d.telephone) erreurs.push('Le téléphone est obligatoire.');
  else if (!telephoneValide(d.telephone)) erreurs.push('Le téléphone doit être un numéro suisse (ex. 079 123 45 67).');

  // RG1 : praticien connu.
  if (!PRATICIENS.some(p => p.id === d.praticien)) erreurs.push('Le praticien est obligatoire.');

  // RG1, RG2, RG3 : date du rendez-vous.
  if (!d.date) erreurs.push('La date du rendez-vous est obligatoire.');
  else if (d.date < today) erreurs.push('La date du rendez-vous ne peut pas être dans le passé.');
  else if (estWeekEnd(d.date)) erreurs.push('Le cabinet est fermé le samedi et le dimanche.');

  // RG1, RG2, RG4, RG5 : heure.
  if (!d.heure) erreurs.push("L'heure est obligatoire.");
  else if (!CRENEAUX.includes(d.heure)) erreurs.push("Cette heure ne correspond à aucun créneau du cabinet.");
  else if (d.date && d.date === today && d.heure < maintenant) erreurs.push('Ce créneau est déjà passé.');
  else if (d.date && statutCreneau(rdvs, d.praticien, d.date, d.heure, today, maintenant) === 'pris') {
    erreurs.push('Ce créneau est déjà réservé chez ce praticien.');
  }

  // RG8 : motif.
  if (d.motif && d.motif.length > MOTIF_MAX) erreurs.push(`Le motif ne doit pas dépasser ${MOTIF_MAX} caractères.`);

  return erreurs;
}
