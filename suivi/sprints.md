# Suivi des sprints

## Modèle à copier

### Sprint N — du JJ/MM au JJ/MM

**Objectif du sprint :**

| Tâche | US liée | État | Remarque |
| --- | --- | --- | --- |
|  |  |  |  |

**Rétrospective**

- Ce qui a bien marché :
- Ce qui a coincé :
- Ce que je change au prochain sprint :

---

<!-- Sprints réels ci-dessous -->

### Sprint 6 — [dates à compléter]

**Objectif du sprint :** construire l'interface statique (HTML, CSS, Alpine.js) du MVP à partir des maquettes, avec des données fictives.

| Tâche | US liée | État | Remarque |
| --- | --- | --- | --- |
| Objectif 1 : commandes (M1 à M7, M3b, M6b, D1 à D4, P1) | US01, US02 | Fait |  |
| Garages (G1) et réglages (R1) | — | Fait |  |
| Objectif 2 : demandes de prix (N3 à N5, T1 à T5) | US03 | Fait |  |
| Objectif 3 : commissions (C1 à C10, C3b, C5b) | US04, US05 | Fait | Lien « Ouvrir le PDF » grisé en C9 : aucun fichier enregistré dans l'interface statique |
| Sommaire (`ihm/index.html`) et liens entre les pages | Toutes | Fait | « Déverrouiller » ouvre l'outil quel que soit le code |
| Tester avec un lecteur d'écran | Toutes | À faire | Dont la lecture des messages annoncés |
| Tester sur un vrai téléphone Android | US01, US03 | À faire |  |
| Faire essayer l'interface à Marc | Toutes | À faire |  |
| Valeurs de design manquantes dans `tokens.css` | — | Fait | Décidées le 10/12 : voir `docs/decisions.md` |

**Questions pour Marc**

- Vraies règles de commission : une seule règle par fournisseur suffit-elle ? Format et limites du taux.
- Durées de conservation des données, dont celle des relevés et des règles.
- Texte de l'email de réclamation et des messages hors connexion.
- Libellé « Reprendre la vérification » (C10).

**Rétrospective** (à remplir par Jimmy)

- Ce qui a bien marché :
- Ce qui a coincé :
- Ce que je change au prochain sprint :
