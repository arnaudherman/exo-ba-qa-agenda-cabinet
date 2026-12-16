# Sessions de test exploratoire

Étape 7 de la [démarche](demarche.md). Les sessions se font en boîte noire : l'application est utilisée dans un navigateur, avec la [spécification](specification.md) comme seule référence.

Chaque constat est classé :
- **Anomalie** : écart à une règle ou à un critère écrit. Elle est notée dans le [journal d'anomalies](anomalies.md).
- **Question** : aucune règle ne permet de dire ce qui est attendu. Elle est notée dans les [questions](questions.md).
- **Conforme** : le comportement respecte la spécification.

## Séance du 16.12.2026

- **Environnement** : Chrome, `http://localhost:4173/`, à la vraie date et à la vraie heure (mercredi 16.12.2026, de 12:59 à 13:01).
- **Données** : patients fictifs.
- **Limite** : les sessions ont été menées par la personne qui a développé l'application. Elles reposent sur l'écran et la spécification, mais n'ont pas l'indépendance d'un testeur externe.

### Session 1, enchaînements rapides

**Charte** : explorer les enchaînements rapides d'un appel avec des gestes impatients, pour découvrir des états incohérents de l'écran.
**Personnage** : une secrétaire pressée, un patient au téléphone et un autre au guichet.

| Essai | Observé | Classement |
|---|---|---|
| Formulaire valide (Alice Meylan, Dr Aubert, 18.12.2026, 14:00), puis double clic sur « Réserver » | Les sept erreurs « … est obligatoire » remplacent la confirmation. Le rendez-vous figure pourtant une fois dans la liste. | **Anomalie A01** (AC1.1) |
| Les sept erreurs sont affichées, puis clic sur « Annuler » pour Alice Meylan | « Le rendez-vous a été annulé. » s'affiche sous les sept erreurs de la saisie précédente. | **Question Q8** |
| Recherche « Rochat » en cours, puis réservation de Lina Favre | « Rendez-vous confirmé pour Lina Favre… », mais la liste n'affiche que Camille Rochat. | **Anomalie A02** (AC1.1) |

### Session 2, saisies inhabituelles

**Charte** : explorer les saisies réelles d'un secrétariat suisse (noms composés, émojis, dates extrêmes, téléphone mal tapé), pour découvrir des refus injustifiés ou des acceptations douteuses.

| Essai | Observé | Classement |
|---|---|---|
| Prénom « Jean-Marc », nom « D'Avila » | Acceptés. | Conforme (RG10) |
| Téléphone « 079-123-45-67 » | Refusé : « Le téléphone doit être un numéro suisse… ». | Conforme (RG7 : seuls les espaces sont prévus) |
| Motif de 32 lettres suivies d'environ 90 émojis | Refusé : « Le motif ne doit pas dépasser 200 caractères. » | **Question Q7**, déjà ouverte |
| Naissance le 01.01.1800 | Acceptée. | **Question Q6**, déjà ouverte |

### Session 3, l'agenda à l'heure réelle

**Charte** : explorer l'agenda du jour à l’heure réelle (13:00), pour vérifier les créneaux passés, la liste et la recherche.

| Essai | Observé | Classement |
|---|---|---|
| Liste des heures pour aujourd'hui | De 08:00 à 11:30 : « (passé) » ; de 13:30 à 17:30 : libre. | Conforme (AC2.3) |
| Réservation aujourd'hui à 15:00 (Jean-Marc D'Avila) | Confirmée, visible dans la liste. | Conforme (AC1.1, RG2) |
| Recherche « d'avila », avec l'apostrophe droite | Trouve Jean-Marc D'Avila. | Conforme (AC5.1) |
| Recherche « d’avila », avec l'apostrophe courbe d'un clavier Mac | « Aucun rendez-vous pour cette recherche. » | **Question Q9** |

### Bilan de la séance

- 2 anomalies, toutes deux contraires à AC1.1.
- 2 nouvelles questions (Q8, Q9) ; 2 constats rattachés à des questions déjà ouvertes (Q6, Q7).
- 7 comportements conformes.

**Pistes pour une prochaine séance** :
- deux onglets ouverts en même temps : la spécification prévoit un seul poste ;
- la page laissée ouverte pendant qu'un créneau passe ;
- la navigation au clavier seul.
