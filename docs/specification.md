# Spécification fonctionnelle

Cette spécification répond au [recueil du besoin](besoin.md). Chaque règle de gestion renvoie au problème qu'elle résout (P1 à P4). Les points encore ouverts sont dans les [questions](questions.md).

**Utilisatrice** : la secrétaire du cabinet.
**Praticiens** : Dre Léa Fontaine, Dr Marc Aubert.
**Données** : uniquement fictives.

## Glossaire

| Terme | Définition |
|---|---|
| Créneau | Plage de 30 minutes, désignée par son heure de début (par exemple 09:30). |
| Créneau libre | Créneau proposé à la réservation pour un praticien et une date : le cabinet est ouvert, le créneau n'a pas commencé et le praticien n'a pas déjà de rendez-vous à cette heure. |
| Rendez-vous à venir | Rendez-vous dont la date est aujourd'hui ou plus tard. |
| Aujourd'hui, maintenant | Date et heure de l'ordinateur du secrétariat. |

## Règles de gestion

| Réf. | Règle | Répond à |
|---|---|---|
| RG1 | Prénom, nom, date de naissance, téléphone, praticien, date et heure sont obligatoires. Le motif est facultatif. | P2 |
| RG2 | Un rendez-vous ne peut pas être pris dans le passé : ni à une date antérieure à aujourd'hui, ni aujourd'hui à un créneau dont l'heure de début est déjà passée. Un créneau qui commence à l'heure exacte reste possible. | P4 |
| RG3 | Le cabinet est ouvert du lundi au vendredi. Aucun rendez-vous le samedi ni le dimanche. | P4 |
| RG4 | Les créneaux durent 30 minutes. Le premier commence à 08:00 et le dernier à 17:30. Pause de 12:00 à 13:30 : aucun créneau ne commence à 12:00, 12:30 ni 13:00. | P4 |
| RG5 | Un praticien ne peut avoir qu'un rendez-vous par créneau. Deux praticiens différents peuvent avoir un rendez-vous au même créneau. | P1 |
| RG6 | La date de naissance ne peut pas être dans le futur. Le jour même est accepté (nouveau-né). | P2 |
| RG7 | Le téléphone est un numéro suisse à 10 chiffres. Formats acceptés : 0XX XXX XX XX, +41 XX XXX XX XX ou 0041 XX XXX XX XX, espaces facultatifs. | P2 |
| RG8 | Le motif fait 200 caractères au plus. | — |
| RG9 | Les espaces en début et en fin de saisie sont ignorés. Un champ qui ne contient que des espaces est considéré comme vide. | P2 |
| RG10 | Le prénom et le nom contiennent au moins une lettre. | P2 |

## User stories

### US1, prendre un rendez-vous

*En tant que secrétaire, je veux enregistrer un rendez-vous pour un patient, afin de réserver un créneau chez un praticien pendant l'appel.*

- **AC1.1** Étant donné un formulaire complet et valide, quand je clique sur « Réserver », alors un message confirme le rendez-vous (patient, date, heure, praticien) et le rendez-vous apparaît dans la liste des rendez-vous à venir.
- **AC1.2** Étant donné un formulaire incomplet, quand je clique sur « Réserver », alors chaque champ obligatoire manquant est signalé et rien n'est enregistré (RG1, RG9).
- **AC1.3** Étant donné une saisie qui enfreint une règle (RG2, RG3, RG6, RG7, RG8, RG10), quand je clique sur « Réserver », alors un message explique la règle et rien n'est enregistré.
- **AC1.4** Étant donné une réservation confirmée, alors le formulaire est vidé pour l'appel suivant.

### US2, voir les créneaux libres

*En tant que secrétaire, je veux ne voir que les créneaux réellement libres, afin de ne jamais proposer au patient un horaire impossible.*

- **AC2.1** La liste des heures respecte RG4.
- **AC2.2** Étant donné un praticien et une date choisis, les créneaux déjà réservés chez ce praticien sont marqués « (pris) » et ne peuvent pas être choisis (RG5).
- **AC2.3** Étant donné la date d'aujourd'hui, les créneaux déjà commencés sont marqués « (passé) » et ne peuvent pas être choisis (RG2).
- **AC2.4** Étant donné un samedi ou un dimanche, aucun créneau ne peut être choisi (RG3).
- **AC2.5** Même si l'interface est contournée, l'enregistrement d'un créneau non libre est refusé.

### US3, consulter les rendez-vous à venir

*En tant que secrétaire, je veux voir les rendez-vous à venir dans l'ordre chronologique, afin de préparer les journées.*

- **AC3.1** La liste est triée par date, puis par heure.
- **AC3.2** Les rendez-vous sont conservés quand la page est rechargée.
- **AC3.3** S'il n'y a aucun rendez-vous à venir, la liste affiche « Aucun rendez-vous. ».

### US4, annuler un rendez-vous

*En tant que secrétaire, je veux annuler un rendez-vous, afin de libérer le créneau pour un autre patient.*

- **AC4.1** Quand je clique sur « Annuler » sur une ligne, ce rendez-vous disparaît de la liste et un message confirme l'annulation.
- **AC4.2** Le créneau libéré redevient libre (US2).

### US5, retrouver un patient

*En tant que secrétaire, je veux filtrer la liste par nom ou prénom, afin de retrouver vite le rendez-vous d'un patient qui appelle.*

- **AC5.1** La recherche porte sur le prénom et le nom, sans tenir compte des majuscules.
- **AC5.2** Si aucun rendez-vous ne correspond, la liste affiche « Aucun rendez-vous pour cette recherche. ».
- **AC5.3** Vider la recherche affiche de nouveau tous les rendez-vous à venir.

## Hors périmètre

Les points suivants ne font pas partie de cette version :
- les comptes et droits d'accès ;
- les rappels par SMS ;
- les rendez-vous récurrents ;
- les absences des praticiens ;
- la facturation ;
- l'accès des patients à l'agenda.

L'outil s'utilise sur **un seul poste** : les données sont enregistrées dans le navigateur de l'ordinateur du secrétariat.
