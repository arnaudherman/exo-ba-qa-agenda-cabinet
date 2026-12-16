// Outils communs aux tests.
// La date du jour est fixée au lundi 11.01.2027 et l'horloge du navigateur à
// 07:30, pour que les résultats ne dépendent ni du jour ni de l'heure du passage.
const AUJOURDHUI = '2027-01-11';

const PATIENT = {
  prenom: 'Camille',
  nom: 'Rochat',
  naissance: '1990-05-14',
  telephone: '079 123 45 67',
  praticien: 'fontaine',
  date: '2027-01-12',
  heure: '09:00',
  motif: 'Contrôle annuel',
};

async function ouvrir(page, heure = '07:30') {
  await page.clock.setFixedTime(new Date(`${AUJOURDHUI}T${heure}:00`));
  await page.goto(`/?today=${AUJOURDHUI}`);
}

async function remplir(page, donnees = {}) {
  const d = { ...PATIENT, ...donnees };
  await page.getByLabel('Prénom', { exact: true }).fill(d.prenom);
  await page.getByLabel('Nom', { exact: true }).fill(d.nom);
  await page.getByLabel('Date de naissance').fill(d.naissance);
  await page.getByLabel('Téléphone').fill(d.telephone);
  await page.getByLabel('Praticien').selectOption(d.praticien);
  await page.getByLabel('Date du rendez-vous').fill(d.date);
  if (d.heure) await page.getByLabel('Heure').selectOption(d.heure);
  await page.getByLabel(/^Motif/).fill(d.motif);
}

async function reserver(page, donnees = {}) {
  await remplir(page, donnees);
  await page.getByRole('button', { name: 'Réserver' }).click();
}

// Simule une requête forgée : réactive un créneau grisé et le sélectionne.
async function forcerHeure(page, heure) {
  await page.evaluate((h) => {
    const option = document.querySelector(`#heure option[value="${h}"]`);
    option.disabled = false;
    document.querySelector('#heure').value = h;
  }, heure);
}

module.exports = { AUJOURDHUI, PATIENT, ouvrir, remplir, reserver, forcerHeure };
