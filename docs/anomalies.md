# Journal d'anomalies

Chaque anomalie est un écart à une règle ou à un critère écrit de la [spécification](specification.md). Elle est décrite pour qu'un développeur puisse la reproduire sans poser de question.

**Gravité** :
- **Bloquante** : la fonction est inutilisable.
- **Majeure** : le résultat est faux ou trompeur.
- **Mineure** : c'est gênant, sans conséquence sur les données.

**Statut** : Ouverte, Corrigée (avec le test qui le prouve), Refusée.

---

## A01, un double clic sur « Réserver » remplace la confirmation par sept erreurs

| Champ | Contenu |
|---|---|
| Trouvée | Session exploratoire 1, le 16.12.2026 |
| Environnement | Chrome, `http://localhost:4173/` |
| Étapes | 1. Remplir un formulaire valide : Alice Meylan, née le 30.11.1972, 021 555 12 34, Dr Marc Aubert, 18.12.2026, 14:00. 2. Double-cliquer sur « Réserver ». |
| Attendu | « Rendez-vous confirmé pour Alice Meylan le 18.12.2026 à 14:00 avec Dr Marc Aubert. », et le rendez-vous apparaît une fois dans la liste (AC1.1). |
| Obtenu | Les sept erreurs « Le prénom est obligatoire. », …, « L'heure est obligatoire. » remplacent la confirmation. Le rendez-vous est pourtant enregistré, une seule fois. |
| Conséquence | La secrétaire croit que la réservation a échoué et la reprend, ou rappelle le patient pour rien. |
| Gravité | Majeure |
| Preuve | [preuves/A01-double-clic.jpg](preuves/A01-double-clic.jpg) |
| Cause | Le premier clic enregistre et vide le formulaire ; le second envoie le formulaire vide. |
| Correction | Seul le premier clic d'une série sur « Réserver » est pris en compte. |
| Retest | 16.12.2026, mêmes étapes dans Chrome : confirmation affichée, un seul rendez-vous. Conforme. |
| Statut | Corrigée (T28) |

## A02, un rendez-vous confirmé n'apparaît pas dans la liste quand une recherche est en cours

| Champ | Contenu |
|---|---|
| Trouvée | Session exploratoire 1, le 16.12.2026 |
| Environnement | Chrome, `http://localhost:4173/` |
| Étapes | 1. Saisir « Rochat » dans « Rechercher un patient ». 2. Réserver un rendez-vous valide pour Lina Favre (Dre Léa Fontaine, 21.12.2026, 10:30). |
| Attendu | Le rendez-vous de Lina Favre apparaît dans la liste des rendez-vous à venir (AC1.1). |
| Obtenu | « Rendez-vous confirmé pour Lina Favre… » s'affiche, mais la liste ne montre que Camille Rochat. |
| Conséquence | Le message dit oui, la liste semble dire non : la secrétaire peut douter et réserver une seconde fois. |
| Gravité | Mineure |
| Preuve | [preuves/A02-recherche.jpg](preuves/A02-recherche.jpg) |
| Cause | La liste réaffichée après la réservation garde le filtre de recherche en cours. |
| Correction | Après une réservation réussie, la recherche est vidée comme le formulaire (AC1.4). La liste complète s'affiche. |
| Retest | 16.12.2026, recherche « Rochat », puis réservation de Lina Favre le 22.12.2026 à 11:00 : recherche vidée, rendez-vous visible. Conforme. |
| Statut | Corrigée (T29) |
