// US2, créneaux libres (RG2 à RG5)
const { test, expect } = require('@playwright/test');
const { ouvrir, remplir, reserver, forcerHeure } = require('./aide');

const heuresLibres = (page) => page.getByLabel('Heure').locator('option:not([value=""]):not([disabled])');

async function choisir(page, praticien, date) {
  await page.getByLabel('Praticien').selectOption(praticien);
  await page.getByLabel('Date du rendez-vous').fill(date);
}

test('T13 17 créneaux de 08:00 à 17:30, sans début pendant la pause de midi', async ({ page }) => {
  await ouvrir(page);
  const heures = await page.getByLabel('Heure').locator('option:not([value=""])').allTextContents();
  expect(heures).toHaveLength(17);
  expect(heures[0]).toBe('08:00');
  expect(heures.at(-1)).toBe('17:30');
  expect(heures).toContain('11:30');
  expect(heures).toContain('13:30');
  for (const pause of ['12:00', '12:30', '13:00']) expect(heures).not.toContain(pause);
});

test('T14 un créneau réservé est marqué « (pris) » chez le même praticien', async ({ page }) => {
  await ouvrir(page);
  await reserver(page);
  await choisir(page, 'fontaine', '2027-01-12');
  const option = page.getByLabel('Heure').locator('option[value="09:00"]');
  await expect(option).toBeDisabled();
  await expect(option).toHaveText('09:00 (pris)');
});

test("T15 le même créneau reste libre chez l'autre praticien", async ({ page }) => {
  await ouvrir(page);
  await reserver(page);
  await reserver(page, { prenom: 'Noé', nom: 'Berset', praticien: 'aubert' });
  await expect(page.getByTestId('confirmation')).toContainText('à 09:00 avec Dr Marc Aubert');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(2);
});

test("T16 la double réservation est refusée même si l'interface est contournée", async ({ page }) => {
  await ouvrir(page);
  await reserver(page);
  await remplir(page, { prenom: 'Noé', nom: 'Berset', heure: '' });
  await forcerHeure(page, '09:00');
  await page.getByRole('button', { name: 'Réserver' }).click();
  await expect(page.getByTestId('erreurs')).toContainText('Ce créneau est déjà réservé chez ce praticien.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(1);
});

test('T17 à 11:05, les créneaux jusqu’à 11:00 sont « (passé) » et 11:30 est libre', async ({ page }) => {
  await ouvrir(page, '11:05');
  await choisir(page, 'fontaine', '2027-01-11');
  const heure = page.getByLabel('Heure');
  await expect(heure.locator('option[value="08:00"]')).toHaveText('08:00 (passé)');
  await expect(heure.locator('option[value="11:00"]')).toBeDisabled();
  await expect(heure.locator('option[value="11:30"]')).toBeEnabled();
  await expect(heuresLibres(page)).toHaveCount(10); // 11:30, puis 13:30 à 17:30
});

test('T18 à 11:30 pile, le créneau de 11:30 reste réservable', async ({ page }) => {
  await ouvrir(page, '11:30');
  await reserver(page, { date: '2027-01-11', heure: '11:30' });
  await expect(page.getByTestId('confirmation')).toContainText('le 11.01.2027 à 11:30');
});

test("T19 un créneau passé est refusé même si l'interface est contournée", async ({ page }) => {
  await ouvrir(page, '11:05');
  await remplir(page, { date: '2027-01-11', heure: '' });
  await forcerHeure(page, '08:00');
  await page.getByRole('button', { name: 'Réserver' }).click();
  await expect(page.getByTestId('erreurs')).toContainText('Ce créneau est déjà passé.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);
});

for (const [jour, date] of [['samedi', '2027-01-16'], ['dimanche', '2027-01-17']]) {
  test(`T20 le ${jour}, aucun créneau ne peut être choisi`, async ({ page }) => {
    await ouvrir(page);
    await choisir(page, 'aubert', date);
    await expect(heuresLibres(page)).toHaveCount(0);
    await expect(page.getByLabel('Heure').locator('option[value="10:00"]')).toHaveText('10:00 (fermé)');
  });
}

test("T21 un rendez-vous le week-end est refusé même si l'interface est contournée", async ({ page }) => {
  await ouvrir(page);
  await remplir(page, { date: '2027-01-16', heure: '' });
  await forcerHeure(page, '10:00');
  await page.getByRole('button', { name: 'Réserver' }).click();
  await expect(page.getByTestId('erreurs')).toContainText('Le cabinet est fermé le samedi et le dimanche.');
  await expect(page.getByTestId('ligne-rdv')).toHaveCount(0);
});
