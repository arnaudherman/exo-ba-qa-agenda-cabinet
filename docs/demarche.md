# Démarche

La façon de travailler sur ce projet s'appuie sur trois pratiques d'entreprise :
- la Business Analysis, selon le BABOK de l'IIBA ;
- le test logiciel, selon le syllabus ISTQB Foundation 4.0 ;
- l'automatisation des tests d'interface.

## Les étapes

Chaque étape a un livrable et une condition pour passer à la suivante.

| Étape | Ce qu'on fait | Livrable | Condition de sortie |
|---|---|---|---|
| 1. Recueil du besoin | Atelier avec le secrétariat : problèmes, conséquences, critère de réussite. | [besoin.md](besoin.md) | Les problèmes sont formulés et le périmètre est fixé. |
| 2. Spécification | Règles de gestion, user stories, critères d'acceptation, questions ouvertes. | [specification.md](specification.md), [questions.md](questions.md) | Chaque règle est testable et chaque doute est noté. |
| 3. Maquette | Écran validé avant le développement. | [maquette.html](maquette.html) | Le parcours de la secrétaire tient sur un écran. |
| 4. Développement | Une user story à la fois. | `app/` | Les critères d'acceptation sont vérifiés à la main. |
| 5. Conception des tests | Scénarios reliés aux règles et aux stories, matrice de traçabilité. | [scenarios-de-test.md](scenarios-de-test.md) | Chaque règle et chaque critère est couvert par au moins un scénario. |
| 6. Automatisation | Tests Playwright joués à chaque modification (CI). | `tests/` | La suite est verte en local et sur GitHub. |
| 7. Test exploratoire | Sessions limitées dans le temps, une charte chacune, en boîte noire. | [sessions-exploratoires.md](sessions-exploratoires.md), [anomalies.md](anomalies.md) | Chaque constat est classé : anomalie, question ou conforme. |
| 8. Correction et retest | Une anomalie par branche : test qui échoue, correction, retest, non-régression. | Une pull request par anomalie | Anomalie vérifiée et suite complète verte. |
| 9. Bilan | Couverture, anomalies, risques restants. | [bilan.md](bilan.md) | Le métier a ce qu'il faut pour décider de la mise en service. |

## Les règles de travail

### Spécifier

- **Le besoin avant la solution** : une règle de gestion répond à un problème du recueil.
- **User stories au format INVEST** : indépendantes, négociables, utiles, estimables, petites, testables.
- **Critères d'acceptation au format « Étant donné… quand… alors… »**, pour qu'ils deviennent des tests sans réinterprétation.
- **Ne jamais inventer une règle.** Un doute devient une question, avec ses options et une recommandation, et c'est le métier qui tranche.

### Tester

- **La relecture de la spécification est le premier test.** C'est un test statique : on y trouve les ambiguïtés avant qu'elles ne deviennent des bugs.
- **Des techniques nommées** :
  - partitions d'équivalence ;
  - valeurs limites ;
  - test de robustesse quand l'interface est contournée.
- **Un test exploratoire en boîte noire** : l'application et la spécification seulement, sans lire le code. Chaque session a :
  - une charte : « explorer *[zone]* avec *[moyens]* pour découvrir *[risques]* » ;
  - un personnage ;
  - une durée limitée ;
  - des notes prises pendant la session.
- **Une anomalie est un écart à une règle écrite.** Le rapport donne :
  - les étapes, avec les données utilisées ;
  - le résultat attendu, avec la règle qui le justifie ;
  - le résultat obtenu, mot pour mot ;
  - la gravité.

  Sans règle écrite pour justifier l'attendu, c'est une question, pas une anomalie.

### Automatiser

- **Des tests lisibles par le métier** : le nom du test dit la règle vérifiée, et les éléments sont trouvés par leur libellé, comme le ferait un utilisateur.
- **Des tests déterministes** : la date et l'heure sont figées, et les données sont isolées d'un test à l'autre.
- **Un test qui sait échouer** : il est d'abord écrit en échec attendu, avant la correction.
- **L'intégration continue** : la suite tourne à chaque push. On ne fusionne jamais avec un test rouge.

### Livrer

- **Une branche et une pull request par sujet**, avec une description qui dit ce qui change et comment le vérifier à la main.
- **De petits commits**, en français, à l'impératif, qui disent ce qui change et pourquoi.
- **Des données fictives uniquement.**
