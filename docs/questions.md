# Questions ouvertes

Points que le recueil du besoin ne permet pas de trancher. Chaque question propose des options et une recommandation. La décision revient au cabinet : une fois prise, elle est reportée dans la [spécification](specification.md).

| N° | Sujet | Question | Options | Recommandation | Statut |
|---|---|---|---|---|---|
| Q1 | RG2 | Faut-il un délai minimum pour un rendez-vous le jour même (par exemple, pas de rendez-vous dans moins de 30 minutes) ? | A : aucun délai, la spécification actuelle. B : délai de 30 minutes. | A pour cette version. B si le cabinet constate des patients qui ne peuvent pas arriver à temps. | Ouverte |
| Q2 | US4 | Faut-il une confirmation avant d'annuler un rendez-vous ? | A : annulation immédiate. B : confirmation demandée. C : annulation réversible pendant quelques secondes. | B, pour protéger d'un clic de travers pendant un appel. | Ouverte |
| Q3 | US5 | La recherche doit-elle ignorer les accents (« noe » trouve « Noé ») ? | A : accents pris en compte. B : accents ignorés. | B, au téléphone on ne connaît pas toujours l'orthographe. | Ouverte |
| Q4 | RG5 | Le même patient peut-il avoir deux rendez-vous au même créneau chez les deux praticiens ? | A : oui. B : non. C : oui, avec un avertissement. | B. Il faut aussi définir ce qui identifie un patient : prénom, nom et date de naissance ? | Ouverte |
| Q5 | RG2 | Jusqu'à quelle date peut-on prendre un rendez-vous ? | A : sans limite. B : 12 mois à l'avance. | B, pour repérer les erreurs de saisie de l'année. | Ouverte |
| Q6 | RG6 | Faut-il un âge maximum, pour repérer les erreurs de saisie de la date de naissance ? | A : non. B : 120 ans. | B. | Ouverte |
| Q7 | RG8 | « 200 caractères » : comment compte-t-on un émoji ou un caractère composé ? | A : comme une personne les compte (1 émoji = 1 caractère). B : selon le stockage technique. | A. | Ouverte |
| Q8 | US4 | Après une annulation, les erreurs d'une saisie précédente restent affichées sous « Le rendez-vous a été annulé. ». Faut-il les effacer ? Constat de la session exploratoire 1. | A : laisser. B : effacer les erreurs à chaque nouvelle action. | B, sinon l'écran affiche deux messages contradictoires. | Ouverte |
| Q9 | US5 | La recherche « d’avila », tapée avec l'apostrophe courbe d'un clavier Mac, ne trouve pas « D'Avila ». Faut-il traiter les deux apostrophes comme identiques ? Constat de la session exploratoire 3. | A : non. B : oui, dans la même logique que Q3 (accents). | B. | Ouverte |
