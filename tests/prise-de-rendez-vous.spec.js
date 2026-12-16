// US1, prendre un rendez-vous (RG1, RG2, RG6 à RG10)
const { test, expect } = require('@playwright/test');
const { ouvrir, remplir, reserver } = require('./aide');

test.beforeEach(async ({ page }) => {
  await ouvrir(page);
});

test('T01 une demande valide est confirmée avec un message complet', async ({ page }) => {
  await reserver(page);
  await expect(page.getByTestId('confirmation')).toHaveText(
    'Rendez-vous confirmé pour Camille Rochat le 12.01.2027 à 09:00 avec Dre Léa Fontaine.'
  );
  await expect(page.getByTestId('erreurs')).toBeEmpty();
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(1);
});

test('T02 un formulaire vide affiche une erreur par champ obligatoire', async ({ page }) => {
  await page.getByRole('button', { name: 'Réserver' }).click();
  await expect(page.getByTestId('erreurs').locator('li')).toHaveText([
    'Le prénom est obligatoire.',
    'Le nom est obligatoire.',
    'La date de naissance est obligatoire.',
    'Le téléphone est obligatoire.',
    'Le praticien est obligatoire.',
    'La date du rendez-vous est obligatoire.',
    "L'heure est obligatoire.",
  ]);
  await expect(page.getByTestId('liste-vide')).toHaveText('Aucun rendez-vous.');
});

test("T03 un prénom et un nom faits d'espaces sont traités comme vides", async ({ page }) => {
  await reserver(page, { prenom: '   ', nom: '  ' });
  await expect(page.getByTestId('erreurs')).toContainText('Le prénom est obligatoire.');
  await expect(page.getByTestId('erreurs')).toContainText('Le nom est obligatoire.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);
});

test('T04 les espaces autour du prénom et du nom sont retirés', async ({ page }) => {
  await reserver(page, { prenom: '  Camille ', nom: ' Rochat  ' });
  await expect(page.getByTestId('confirmation')).toContainText('pour Camille Rochat le');
});

test('T05 un rendez-vous la veille est refusé', async ({ page }) => {
  await reserver(page, { date: '2027-01-10', heure: '' });
  await expect(page.getByTestId('erreurs')).toContainText('La date du rendez-vous ne peut pas être dans le passé.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);
});

test('T06 un rendez-vous le jour même, à un créneau à venir, est accepté', async ({ page }) => {
  await reserver(page, { date: '2027-01-11', heure: '08:00' });
  await expect(page.getByTestId('confirmation')).toContainText('le 11.01.2027 à 08:00');
});

test('T07 une naissance le lendemain est refusée, le jour même est acceptée', async ({ page }) => {
  await reserver(page, { naissance: '2027-01-12' });
  await expect(page.getByTestId('erreurs')).toContainText('La date de naissance ne peut pas être dans le futur.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);

  await reserver(page, { naissance: '2027-01-11' });
  await expect(page.getByTestId('confirmation')).toContainText('Rendez-vous confirmé');
});

for (const telephone of ['079 123 45 67', '+41 79 123 45 67', '0041 79 123 45 67']) {
  test(`T08 le numéro suisse « ${telephone} » est accepté`, async ({ page }) => {
    await reserver(page, { telephone });
    await expect(page.getByTestId('confirmation')).toContainText('Rendez-vous confirmé');
  });
}

for (const telephone of ['12345', '+33 6 12 34 56 78', '079 123 45 6', 'zéro sept neuf']) {
  test(`T09 le numéro « ${telephone} » est refusé`, async ({ page }) => {
    await reserver(page, { telephone });
    await expect(page.getByTestId('erreurs')).toContainText('Le téléphone doit être un numéro suisse');
    await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);
  });
}

test('T10 un motif de 200 caractères est accepté, 201 est refusé', async ({ page }) => {
  await reserver(page, { motif: 'a'.repeat(201) });
  await expect(page.getByTestId('erreurs')).toContainText('Le motif ne doit pas dépasser 200 caractères.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);

  await page.getByLabel(/^Motif/).fill('a'.repeat(200));
  await page.getByRole('button', { name: 'Réserver' }).click();
  await expect(page.getByTestId('confirmation')).toContainText('Rendez-vous confirmé');
});

test('T11 un nom sans aucune lettre est refusé', async ({ page }) => {
  await reserver(page, { nom: '12345' });
  await expect(page.getByTestId('erreurs')).toContainText('Le nom doit contenir au moins une lettre.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);
});

test('T12 le formulaire est vidé après une réservation', async ({ page }) => {
  await reserver(page);
  for (const libelle of ['Prénom', 'Nom', 'Téléphone']) {
    await expect(page.getByLabel(libelle, { exact: true })).toHaveValue('');
  }
  await expect(page.getByLabel('Praticien')).toHaveValue('');
  await expect(page.getByLabel('Heure')).toHaveValue('');
});

// A01 : échec attendu tant que l'anomalie n'est pas corrigée.
test.fail('T28 un double clic sur « Réserver » enregistre une fois et garde la confirmation (A01)', async ({ page }) => {
  await remplir(page);
  await page.getByRole('button', { name: 'Réserver' }).dblclick();
  await expect(page.getByTestId('confirmation')).toContainText('Rendez-vous confirmé pour Camille Rochat');
  await expect(page.getByTestId('erreurs')).toBeEmpty();
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(1);
});
