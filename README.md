# Agenda du cabinet

Exercice de Business Analysis et de test logiciel sur un cas concret : l'agenda de prise de rendez-vous d'un cabinet médical fictif à deux praticiens.

Le projet suit le cycle complet d'une fonctionnalité, du besoin exprimé par l'utilisateur jusqu'aux tests automatisés. Toutes les données sont fictives.

**Démo en ligne** : [l'agenda](https://arnaudherman.github.io/exo-ba-qa-agenda-cabinet/) et [la maquette](https://arnaudherman.github.io/exo-ba-qa-agenda-cabinet/maquette.html). Les rendez-vous sont enregistrés dans le navigateur, rien n'est envoyé.

## La démarche

| Étape | Livrable |
|---|---|
| Recueil du besoin | [docs/besoin.md](docs/besoin.md) : 4 problèmes du secrétariat, périmètre, critère de réussite |
| Spécification | [docs/specification.md](docs/specification.md) : 10 règles de gestion, 5 user stories, critères d'acceptation |
| Questions ouvertes | [docs/questions.md](docs/questions.md) : points à faire trancher par le cabinet |
| Maquette | [docs/maquette.html](docs/maquette.html) : écran fil de fer annoté |
| Développement | [app/](app/) : HTML, CSS et JavaScript, sans framework |
| Scénarios de test | [docs/scenarios-de-test.md](docs/scenarios-de-test.md) : 29 scénarios, matrice de traçabilité, techniques de test |
| Tests automatisés | [tests/](tests/) : Playwright, joués à chaque push par GitHub Actions |
| Test exploratoire | [docs/sessions-exploratoires.md](docs/sessions-exploratoires.md) : sessions avec charte ; [docs/anomalies.md](docs/anomalies.md) : journal d'anomalies avec preuves |
| Bilan | [docs/bilan.md](docs/bilan.md) : couverture, anomalies corrigées, risques restants, décisions attendues |

La façon de travailler est décrite dans [docs/demarche.md](docs/demarche.md).

## En chiffres

- 10 règles de gestion, 5 user stories, 17 critères d'acceptation
- 29 scénarios de test, 35 exécutions automatisées, toutes vertes
- 3 sessions de test exploratoire, 2 anomalies trouvées, corrigées et retestées
- 9 questions ouvertes, à faire trancher par le cabinet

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
docs/       besoin, démarche, spécification, questions, maquette, scénarios,
            sessions exploratoires, anomalies (avec preuves), bilan
app/        application (regles.js : règles de gestion ; app.js : interface)
tests/      tests Playwright
serve.mjs   serveur statique sans dépendance
.github/    CI des tests et publication de la démo
```
