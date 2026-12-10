# Checklist RGAA

À passer sur chaque écran avant de le livrer dans `docs/05-design/` (`design-system/SKILL.md`, étape 4).
Pour chaque écran : répondre aux 7 questions, noter ce qui ne passe pas et la correction.

## La grille

| Question | Pourquoi | Comment vérifier sur la maquette | Thématique RGAA |
| --- | --- | --- | --- |
| 1. Le texte est-il lisible sur son fond ? | Malvoyants, écran au soleil, fatigue | Mesurer le rapport de contraste : au moins 4,5:1 pour un texte courant, 3:1 pour un grand texte (environ 24 px, ou 18,5 px en gras) | Couleurs |
| 2. Les éléments d'interface se voient-ils ? | Un champ dont la bordure est trop pâle est invisible | Bordures de champs, icônes, contour de focus : au moins 3:1 avec le fond | Couleurs |
| 3. Une information passe-t-elle uniquement par la couleur ? | Environ un homme sur douze a un trouble de la vision des couleurs (ordre de grandeur couramment cité) | Imaginer l'écran en noir et blanc : l'information est-elle toujours là ? (un mot, une icône, une forme) | Couleurs |
| 4. Chaque champ a-t-il un libellé visible ? | Le texte d'exemple dans le champ disparaît dès qu'on tape | Un libellé au-dessus de chaque champ, toujours visible | Formulaires |
| 5. Les messages d'erreur disent-ils quoi faire ? | « Erreur » ne permet pas de corriger | Le message nomme le champ, le problème et la solution, près du champ, pas en couleur seule | Formulaires |
| 6. L'ordre de lecture et le focus sont-ils prévus ? | Au clavier, on avance avec Tab dans l'ordre du code | L'ordre visuel suit l'ordre logique (haut en bas, gauche à droite) ; un état « focus » est dessiné pour les boutons et les champs | Navigation, Présentation |
| 7. Les zones à toucher sont-elles assez grandes sur mobile ? | Doigts, tremblements, mobilité réduite | 48 × 48 px minimum (`zone-tactile-min`, style-guide.md ; recommandation Material Design pour Android : 48 dp ; le minimum des WCAG 2.2 est de 24 px) | Bonne pratique |

Verdicts : ✓ conforme · ⚠ à surveiller ou à vérifier sur la maquette · ✗ à corriger.

## Partie B : dans le code

À passer sur la page construite dans `ihm/`, au téléphone (375 px de large) ou au PC (1389 × 868) selon la fiche, dans les deux thèmes.

| # | Vérification | Comment | Thématique RGAA |
| --- | --- | --- | --- |
| B1 | Langue et titre | `<html lang="fr">` ; un `<title>` propre à l'écran (`conventions-code.md` §4) | Éléments obligatoires |
| B2 | Structure | `<header>`, `<nav>`, `<main>` ; un seul `<h1>` ; titres sans saut de niveau | Structuration |
| B3 | Champs reliés | Chaque champ a un `<label for>` visible ; message de champ relié par `aria-describedby` ; `aria-invalid` en erreur | Formulaires |
| B4 | Vrais éléments interactifs | Un `<button>` ou un `<a href>`, jamais un `<div>` cliquable ; bouton-icône avec un nom accessible complet | Scripts |
| B5 | États dans le HTML | `aria-current`, `aria-invalid`, `disabled` avec la raison écrite reliée (`aria-describedby`) | Scripts |
| B6 | Focus visible | `:focus-visible` avec `couleur-focus`, `focus-epaisseur`, `focus-decalage` ; `couleur-focus-inverse` sur le bandeau ; jamais de contour supprimé sans remplacement | Navigation |
| B7 | Contrastes mesurés sur la page | Dans les deux thèmes, comparés aux contrastes notés dans `ihm/css/tokens.css` | Couleurs |
| B8 | Navigation au clavier | Tout le parcours au clavier, sans piège ; Échap ferme une fenêtre ; focus sur « Annuler » dans une confirmation, rendu au bouton d'origine à la fermeture | Navigation |
| B9 | Messages annoncés | Zones `role="status"` et `role="alert"` présentes dès l'ouverture de la page ; parcours lu avec un lecteur d'écran (outil à choisir) | Scripts |
| B10 | Zones à toucher | Au téléphone, chaque élément interactif mesure au moins `zone-tactile-min` | Bonne pratique |
| B11 | Zoom | Zoom à 200 % sans perte de contenu ni de fonction | Présentation |
| B12 | Icônes décoratives | SVG en `aria-hidden="true" focusable="false"` ; le sens est porté par un texte | Images |

## Passages

### 02/12/2026 · wireframes v2 (les trois objectifs)

Pas encore de maquette : les questions 3 à 6 sont vérifiées sur les wireframes ; les questions 1, 2 et 7 ne sont qu'une pré-vérification, car les couleurs et les tailles ne sont pas encore fixées dans `style-guide.md`.

| Question | Verdict | Constat | Correction proposée |
| --- | --- | --- | --- |
| 1. Contraste du texte | ⚠ | Gris foncé (#333) sur blanc : 12,6:1 ; texte sur fond de message : 10,3:1 à 17:1. Le gris moyen (#777) sur blanc fait 4,48:1, juste sous 4,5:1 ; il ne sert que pour l'heure, la barre d'état du téléphone et les sources d'annotations, pas pour l'application. | À mesurer sur les maquettes : texte secondaire à 4,5:1 minimum (anti-pattern « texte gris clair sur fond blanc » de `SKILL.md`). |
| 2. Éléments d'interface | ✓ / ⚠ | Bordures, cases, boutons radio, onglets et focus : noir sur blanc (21:1). Traits de séparation à 1,9:1, mais décoratifs. Le focus autour d'un bouton foncé n'est visible que grâce à l'espace blanc entre contour et bouton. | Fixer `focus-decalage` dans `style-guide.md` (aujourd'hui à définir). |
| 3. Couleur seule | ✓ | En noir et blanc, rien ne se perd : états d'onglet et de menu (gras et trait), étiquettes écrites, boutons radio, boutons inactifs (pointillés et raison écrite), statuts et résultats écrits, avancement doublé d'un texte. | — |
| 4. Libellé visible | ✓ (2 réserves) | Libellé au-dessus de chaque champ. Réserves : cases à cocher de D2 sans libellé visible (nom accessible seulement) ; boutons − et + de la quantité sans nom accessible annoncé. | D2 : la ligne du tableau sert de libellé à la case. Quantité : noms accessibles « diminuer / augmenter la quantité ». |
| 5. Messages d'erreur | ✗ | Erreurs dessinées correctes (M5 cas B, C3b, C10 ; M1 un peu vague). L'état « erreur » d'un champ n'est dessiné nulle part (M3b, M5, T3, C2, D3, C10). | Dessiner un champ en erreur (champ, problème, solution, sous le champ) et l'ajouter à `composants.md`. |
| 6. Ordre et focus | ⚠ | Ordre visuel logique partout. Focus dessiné seulement sur « Annuler » dans les fenêtres de confirmation (M6b, D3, C5b, C8). | Un exemple de focus par composant : champ, bouton, lien texte, ligne de liste, onglet, lien de menu. |
| 7. Zones tactiles | ⚠ | Wireframes pas à l'échelle. En supposant un écran de 360 px de large (à vérifier) : crayon et corbeille de M6 environ 15 px, « Changer » environ 17 px, « Retour à l'accueil » environ 23 px, onglets environ 27 px, champs et − / + environ 28 px de haut, lignes et boutons du bas environ 40 px. | Fixer la zone tactile minimale dans `style-guide.md` ; rendre la ligne entière tactile ou agrandir la zone autour des petites icônes. |

#### Corrections appliquées le 02/12/2026

| Question | Correction | Où |
| --- | --- | --- |
| 1. Contraste du texte | Règles de contraste écrites (texte courant et secondaire 4,5:1, grand texte 3:1, éléments d'interface 3:1) ; à mesurer quand les couleurs seront choisies | `style-guide.md` (Couleurs) |
| 2. Éléments d'interface | Le contour de focus est toujours séparé du composant par un espace de la couleur du fond ; valeur de `focus-decalage` à fixer avec la maquette | `style-guide.md` (Focus) |
| 4. Libellé visible | La ligne du tableau sert de libellé à sa case (D2) ; boutons − et + nommés « Diminuer la quantité » et « Augmenter la quantité » (M4, N4, T4) | Wireframes v2 ; `composants.md` |
| 5. Messages d'erreur | Champ en erreur dessiné : bordure épaisse, icône, message sous le champ (champ, problème, solution), focus sur le champ ; modèle pour toutes les erreurs de saisie | Wireframes v2, objectif 1, M3b cas B ; `composants.md` |
| 6. Ordre et focus | Un exemple de focus par composant (champ, ligne de liste, lien texte, onglet, bouton-icône, boutons, lien de menu, case à cocher, liste déroulante, fenêtre de confirmation) | Wireframes v2, page F de chaque PDF |
| 7. Zones tactiles | Zone tactile minimale de 44 × 44 px ; petites icônes et liens texte avec zone agrandie ; lignes de liste tactiles en entier | `style-guide.md` (zones tactiles) ; wireframes v2, page F et M6 |

Reste à faire sur les maquettes : mesurer les contrastes réels (questions 1 et 2) et vérifier les tailles à l'échelle (question 7).

#### Mise à jour du 03/12/2026

- Zone tactile minimale portée à 48 × 48 px (`style-guide.md`, décision du 03/12).
- Couleurs choisies et contrastes mesurés : voir `style-guide.md`, section 3 « Couleurs ». Les questions 1 et 2 restent à vérifier sur les maquettes.
- Thème sombre en option : les questions 1, 2 et 6 (contrastes et focus) se vérifient dans les deux thèmes, clair et sombre.
