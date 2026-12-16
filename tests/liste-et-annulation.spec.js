// US3, liste ; US4, annulation ; US5, recherche
const { test, expect } = require('@playwright/test');
const { ouvrir, reserver } = require('./aide');

test.beforeEach(async ({ page }) => {
  await ouvrir(page);
});

const patients = (page) => page.getByTestId('ligne-rdv').locator('td:nth-child(3)');

test('T22 la liste est triée par date puis par heure', async ({ page }) => {
  await reserver(page, { prenom: 'Alice', date: '2027-01-13', heure: '10:00' });
  await reserver(page, { prenom: 'Bruno', date: '2027-01-12', heure: '14:00' });
  await reserver(page, { prenom: 'Chloé', date: '2027-01-12', heure: '08:30' });
  await expect(patients(page)).toHaveText(['Chloé Rochat', 'Bruno Rochat', 'Alice Rochat']);
});

test('T23 les rendez-vous sont conservés après rechargement de la page', async ({ page }) => {
  await reserver(page);
  await page.reload();
  await expect(patients(page)).toHaveText(['Camille Rochat']);
});

test('T24 « Aucun rendez-vous. » quand l’agenda est vide', async ({ page }) => {
  await expect(page.getByTestId('liste-vide')).toHaveText('Aucun rendez-vous.');
  await expect(page.getByTestId('liste-rdv')).toBeHidden();
});

test('T25 annuler retire la ligne, confirme et libère le créneau', async ({ page }) => {
  await reserver(page);
  await reserver(page, { prenom: 'Noé', nom: 'Berset', heure: '09:30' });
  await page.getByRole('button', { name: /^Annuler le rendez-vous de Camille Rochat/ }).click();
  await expect(page.getByTestId('confirmation')).toHaveText('Le rendez-vous a été annulé.');
  await expect(patients(page)).toHaveText(['Noé Berset']);

  await page.getByLabel('Praticien').selectOption('fontaine');
  await page.getByLabel('Date du rendez-vous').fill('2027-01-12');
  await expect(page.getByLabel('Heure').locator('option[value="09:00"]')).toBeEnabled();
});

test('T26 la recherche porte sur le nom et le prénom, sans tenir compte des majuscules', async ({ page }) => {
  await reserver(page, { prenom: 'Camille', nom: 'Rochat', heure: '09:00' });
  await reserver(page, { prenom: 'Noé', nom: 'Berset', heure: '09:30' });
  const recherche = page.getByLabel('Rechercher un patient');
  await recherche.fill('BERS');
  await expect(patients(page)).toHaveText(['Noé Berset']);
  await recherche.fill('camille');
  await expect(patients(page)).toHaveText(['Camille Rochat']);
});

test('T27 une recherche sans résultat le dit ; vider la recherche réaffiche tout', async ({ page }) => {
  await reserver(page, { prenom: 'Camille', nom: 'Rochat', heure: '09:00' });
  await reserver(page, { prenom: 'Noé', nom: 'Berset', heure: '09:30' });
  const recherche = page.getByLabel('Rechercher un patient');
  await recherche.fill('Dupont');
  await expect(page.getByTestId('liste-vide')).toHaveText('Aucun rendez-vous pour cette recherche.');
  await recherche.fill('');
  await expect(patients(page)).toHaveText(['Camille Rochat', 'Noé Berset']);
});

// A02 : échec attendu tant que l'anomalie n'est pas corrigée.
test.fail('T29 un rendez-vous confirmé apparaît dans la liste même si une recherche était en cours (A02)', async ({ page }) => {
  await reserver(page, { prenom: 'Camille', nom: 'Rochat', heure: '09:00' });
  await page.getByLabel('Rechercher un patient').fill('Rochat');
  await reserver(page, { prenom: 'Lina', nom: 'Favre', heure: '10:30' });
  await expect(page.getByTestId('confirmation')).toContainText('Rendez-vous confirmé pour Lina Favre');
  await expect(patients(page)).toContainText(['Lina Favre']);
});
