# Agenda du cabinet

Exercice de Business Analysis et de test logiciel sur un cas concret : l'agenda de prise de rendez-vous d'un cabinet médical fictif à deux praticiens.

Le projet suit le cycle complet d'une fonctionnalité, du besoin exprimé par l'utilisateur jusqu'aux tests automatisés. Toutes les données sont fictives.

## La démarche

| Étape | Livrable |
|---|---|
| Recueil du besoin | [docs/besoin.md](docs/besoin.md) : 4 problèmes du secrétariat, périmètre, critère de réussite |
| Spécification | [docs/specification.md](docs/specification.md) : 10 règles de gestion, 5 user stories, critères d'acceptation |
| Questions ouvertes | [docs/questions.md](docs/questions.md) : points à faire trancher par le cabinet |
| Maquette | [docs/maquette.html](docs/maquette.html) : écran fil de fer annoté |
| Développement | [app/](app/) : HTML, CSS et JavaScript, sans framework |
| Scénarios de test | [docs/scenarios-de-test.md](docs/scenarios-de-test.md) : 27 scénarios, matrice de traçabilité, techniques de test |
| Tests automatisés | [tests/](tests/) : Playwright, joués à chaque push par GitHub Actions |
| Test exploratoire | [docs/sessions-exploratoires.md](docs/sessions-exploratoires.md) : sessions avec charte ; [docs/anomalies.md](docs/anomalies.md) : journal d'anomalies avec preuves |

La façon de travailler est décrite dans [docs/demarche.md](docs/demarche.md).

## Lancer le projet

Prérequis : Node.js 20 ou plus.

```bash
npm install
npx playwright install chromium
npm start          # application sur http://localhost:4173
npm test           # suite de tests Playwright
npm run rapport    # rapport HTML du dernier passage
```

Pour fixer la date du jour, ajouter `?today=AAAA-MM-JJ` à l'adresse, par exemple `http://localhost:4173/?today=2027-01-11`.

## Structure

```
docs/       besoin, démarche, spécification, questions, maquette, scénarios
app/        application (regles.js : règles de gestion ; app.js : interface)
tests/      tests Playwright
serve.mjs   serveur statique sans dépendance
```
