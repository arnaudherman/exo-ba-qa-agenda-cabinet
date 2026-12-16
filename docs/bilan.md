# Bilan de test

Étape 9 de la [démarche](demarche.md). Ce bilan donne au cabinet ce qu'il faut pour décider de la mise en service de l'agenda.

**Date** : 16.12.2026. **Version testée** : branche `main` après la correction des anomalies A01 et A02.

## En résumé

L'agenda répond aux 5 user stories et aux 10 règles de gestion de la [spécification](specification.md). Les 2 anomalies trouvées en test exploratoire sont corrigées et retestées. Aucune anomalie n'est ouverte. 9 questions de règles de gestion attendent la décision du cabinet ; aucune ne bloque l'usage prévu.

**Recommandation** : mise en service possible pour un poste unique. Il faut d'abord trancher Q2 (confirmation avant d'annuler), qui protège des fausses manipulations pendant un appel.

## Couverture

| Élément | Couvert | Total |
|---|---|---|
| Règles de gestion | 10 | 10 |
| Critères d'acceptation | 17 | 17 |
| Scénarios de test | 29 | 29 |
| Exécutions automatisées (avec les variantes de données) | 35 vertes | 35 |

Le détail règle par règle est dans la matrice de traçabilité de [scenarios-de-test.md](scenarios-de-test.md).

**Techniques utilisées** :
- partitions d'équivalence ;
- valeurs limites ;
- robustesse quand l'interface est contournée ;
- test exploratoire par sessions avec charte.

**Fiabilité des tests** : deux règles ont été cassées volontairement. À chaque fois, le test prévu a échoué (T21, T16). Les deux tests de correction (T28, T29) ont d'abord été commités en échec attendu.

## Anomalies

| ID | Gravité | Résumé | Statut |
|---|---|---|---|
| A01 | Majeure | Un double clic sur « Réserver » remplaçait la confirmation par sept erreurs. | Corrigée (T28), retestée |
| A02 | Mineure | Un rendez-vous confirmé était masqué par une recherche en cours. | Corrigée (T29), retestée |

Les deux anomalies concernent le même critère, AC1.1 : la confirmation et la liste doivent dire la même chose. Elles viennent toutes deux d'enchaînements rapides que seul le test exploratoire a révélés. Les scénarios écrits à partir de la spécification ne les couvraient pas.

## Risques restants

| Risque | Probabilité | Conséquence | Mesure proposée |
|---|---|---|---|
| Annulation par erreur, faute de confirmation (Q2) | Moyenne | Rendez-vous perdu, patient non prévenu | Trancher Q2 avant la mise en service |
| Patient introuvable par la recherche, à cause d'un accent ou d'une apostrophe (Q3, Q9) | Moyenne | Appel plus long | Trancher Q3 et Q9 ensemble |
| Agenda utilisé sur deux postes | Faible : hors périmètre | Chaque poste a son propre agenda | Rappeler la limite « un seul poste » à la mise en service |
| Données perdues si le navigateur est réinitialisé | Faible | Agenda vide | Hors périmètre de cette version ; à traiter avant tout usage réel |
| Tests exploratoires menés par la personne qui a développé l'application | — | Moins d'indépendance | Faire jouer une session par une autre personne |

## Décisions attendues du cabinet

Les 9 [questions ouvertes](questions.md), par ordre de priorité proposé :
1. **Q2**, confirmation avant d'annuler.
2. **Q3** et **Q9**, accents et apostrophes dans la recherche.
3. **Q4**, même patient deux fois au même créneau.
4. **Q8**, messages d'erreur qui restent affichés après une annulation.
5. **Q1**, **Q5**, **Q6** et **Q7** : délai minimum, limite dans le futur, âge maximum, comptage des émojis.
