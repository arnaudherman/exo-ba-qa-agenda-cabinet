# Scénarios de test

Chaque scénario est relié à un critère d'acceptation et à une règle de gestion de la [spécification](specification.md), puis automatisé avec Playwright dans `tests/`.

**Conditions des tests** : la date du jour est fixée au lundi 11.01.2027, et l'horloge du navigateur à 07:30, sauf si le scénario précise une autre heure. Chaque test part d'un agenda vide. Les résultats ne dépendent donc ni du jour ni de l'heure du passage.

## Scénarios

| Test | Scénario | Technique | Critère | Règle | Fichier |
|---|---|---|---|---|---|
| T01 | Demande valide confirmée, avec un message complet | Nominal | AC1.1 | | prise-de-rendez-vous |
| T02 | Formulaire vide : une erreur par champ obligatoire, rien d'enregistré | Erreur | AC1.2 | RG1 | prise-de-rendez-vous |
| T03 | Prénom et nom remplis d'espaces traités comme vides | Valeur limite | AC1.2 | RG1, RG9 | prise-de-rendez-vous |
| T04 | Espaces autour du prénom et du nom retirés | Nominal | AC1.1 | RG9 | prise-de-rendez-vous |
| T05 | Rendez-vous la veille refusé | Erreur | AC1.3 | RG2 | prise-de-rendez-vous |
| T06 | Rendez-vous le jour même, à un créneau à venir, accepté | Valeur limite | AC1.1 | RG2 | prise-de-rendez-vous |
| T07 | Naissance le lendemain refusée, naissance le jour même acceptée | Valeur limite | AC1.3 | RG6 | prise-de-rendez-vous |
| T08 | Trois formats suisses acceptés : 0XX, +41, 0041 | Partition | AC1.1 | RG7 | prise-de-rendez-vous |
| T09 | Quatre numéros refusés : trop court, étranger, chiffre manquant, texte | Partition | AC1.3 | RG7 | prise-de-rendez-vous |
| T10 | Motif de 200 caractères accepté, 201 refusé | Valeur limite | AC1.3 | RG8 | prise-de-rendez-vous |
| T11 | Nom sans aucune lettre refusé | Erreur | AC1.3 | RG10 | prise-de-rendez-vous |
| T12 | Formulaire vidé après une réservation | Nominal | AC1.4 | | prise-de-rendez-vous |
| T13 | 17 créneaux de 08:00 à 17:30, sans début pendant la pause de midi | Nominal | AC2.1 | RG4 | creneaux |
| T14 | Créneau réservé marqué « (pris) » chez le même praticien | Nominal | AC2.2 | RG5 | creneaux |
| T15 | Même créneau libre chez l'autre praticien | Nominal | AC2.2 | RG5 | creneaux |
| T16 | Double réservation refusée même si l'interface est contournée | Robustesse | AC2.5 | RG5 | creneaux |
| T17 | À 11:05, les créneaux jusqu'à 11:00 sont « (passé) » et 11:30 est libre | Valeur limite | AC2.3 | RG2 | creneaux |
| T18 | À 11:30 pile, le créneau de 11:30 reste réservable | Valeur limite | AC2.3 | RG2 | creneaux |
| T19 | Créneau passé refusé même si l'interface est contournée | Robustesse | AC2.5 | RG2 | creneaux |
| T20 | Samedi et dimanche : aucun créneau ne peut être choisi | Partition | AC2.4 | RG3 | creneaux |
| T21 | Rendez-vous le week-end refusé même si l'interface est contournée | Robustesse | AC2.5 | RG3 | creneaux |
| T22 | Liste triée par date puis par heure | Nominal | AC3.1 | | liste-et-annulation |
| T23 | Rendez-vous conservés après rechargement de la page | Nominal | AC3.2 | | liste-et-annulation |
| T24 | « Aucun rendez-vous. » quand l'agenda est vide | Nominal | AC3.3 | | liste-et-annulation |
| T25 | Annulation : ligne retirée, message, créneau de nouveau libre | Nominal | AC4.1, AC4.2 | | liste-et-annulation |
| T26 | Recherche par nom et par prénom, sans tenir compte des majuscules | Nominal | AC5.1 | | liste-et-annulation |
| T27 | Recherche sans résultat : message dédié ; recherche vidée : tout réapparaît | Nominal | AC5.2, AC5.3 | | liste-et-annulation |
| T28 | Double clic sur « Réserver » : un seul rendez-vous, et la confirmation reste affichée (A01) | Robustesse | AC1.1 | | prise-de-rendez-vous |
| T29 | Rendez-vous confirmé visible dans la liste même si une recherche était en cours (A02) | Nominal | AC1.1, AC5.3 | | liste-et-annulation |

## Matrice de traçabilité

Chaque exigence est couverte par au moins un test.

| Exigence | Tests |
|---|---|
| RG1 champs obligatoires | T02, T03 |
| RG2 pas dans le passé | T05, T06, T17, T18, T19 |
| RG3 fermé le week-end | T20, T21 |
| RG4 créneaux et pause | T13 |
| RG5 un rendez-vous par créneau et par praticien | T14, T15, T16 |
| RG6 naissance pas dans le futur | T07 |
| RG7 téléphone suisse | T08, T09 |
| RG8 motif de 200 caractères au plus | T10 |
| RG9 espaces ignorés | T03, T04 |
| RG10 au moins une lettre | T11 |
| AC1.1 à AC1.4 | T01, T04, T06, T08, T12, T28, T29 ; T02, T03 ; T05, T07, T09, T10, T11 ; T12 |
| AC2.1 à AC2.5 | T13 ; T14, T15 ; T17, T18 ; T20 ; T16, T19, T21 |
| AC3.1 à AC3.3 | T22 ; T23 ; T24 |
| AC4.1, AC4.2 | T25 |
| AC5.1 à AC5.3 | T26 ; T27 ; T27 |

## Techniques utilisées

- **Partitions d'équivalence** : téléphones valides et invalides, jours ouvrés et jours de week-end, avec un représentant par classe.
- **Valeurs limites** :
  - le jour même pour la date du rendez-vous et pour la naissance ;
  - l'heure exacte de début d'un créneau ;
  - 200 et 201 caractères pour le motif ;
  - un champ fait seulement d'espaces.
- **Robustesse** : T16, T19 et T21 réactivent à la main un créneau grisé avant d'envoyer le formulaire. Ils vérifient que la règle est aussi contrôlée à l'enregistrement, pas seulement dans l'interface.

## Vérification des tests eux-mêmes

Un test ne vaut que s'il échoue quand la règle est cassée. Deux règles ont été cassées volontairement, l'une après l'autre, puis rétablies :

| Règle cassée | Test qui a échoué | Autres tests |
|---|---|---|
| Contrôle du week-end retiré de l'enregistrement (RG3) | T21 | 32 verts |
| Contrôle de la double réservation retiré de l'enregistrement (RG5) | T16 | 32 verts |

Dans les deux cas, seul le test de robustesse prévu a échoué. Il vérifie bien la règle côté enregistrement, au-delà de l'interface.
