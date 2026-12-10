---
name: projet-eedn-code
description: >-
  Concevoir, coder ou relire l'interface de l'outil de Marc (projet EEDN) : écran,
  composant, page, version téléphone ou PC, en HTML, CSS et Alpine.js. À utiliser dès qu'on
  demande un écran, une page HTML, un composant, une couleur, un libellé ou une vérification
  RGAA ou RGPD.
---

# Skill de design : outil de Marc

**Version code (sprint 6).** Elle remplace, pour le code, la skill `design-marc` de la semaine 5 (conception et maquettes).

## Vue d'ensemble
Cette skill dit comment construire l'interface de l'outil de Marc : pour qui, avec quels outils,
dans quel ordre, avec quelles règles, et comment livrer. Les maquettes sont terminées
(`docs/05-design/`) : on les traduit en pages dans `ihm/`, sans changer le parcours ni les libellés.

**Mots-clés** : écran, page, composant, atome, molécule, organisme, gabarit, tokens, styleguide.html,
maquette, fiche d'écran, HTML, CSS, Alpine.js, téléphone, PC, thème sombre, accessibilité, RGAA, RGPD.

## Pour qui on construit
Marc, 44 ans, agent commercial indépendant en pièces auto, seul, payé à la commission.
- En journée : 6 à 8 garages, environ 3 h de voiture. Il note commandes et demandes
  de prix entre deux visites, souvent pressé. Téléphone Android.
- Le soir : il reporte ses commandes sur les portails des fournisseurs depuis son PC
  portable, de 20 h à 21 h 30, fatigué.
- Se dit peu à l'aise en informatique (à vérifier : c'est sa propre estimation).
  Méfiant : il a abandonné un CRM au bout de 3 semaines parce qu'il devait tout
  saisir en plus du reste.
- Sa référence, c'est le carnet : « je l'ouvre, j'écris, c'est fini ».
Détail : docs/01-decouverte/entretien-persona-besoin.md (section 2).

## Ce qui fait foi
| Sujet | Fichier qui fait foi |
|---|---|
| Valeurs (couleurs, tailles, espacements, polices) et contrastes | `ihm/css/tokens.css` |
| Le pourquoi : cible, principes, style, règles d'usage, anti-patterns | `style-guide.md` (dans ce dossier) |
| Liste des composants et de leurs états | `composants.md` (dans ce dossier) |
| Rendu de référence de chaque composant et de ses états | `ihm/styleguide.html` |
| Contenu, états et appareil d'un écran | `ecrans/<code>-<nom>.md` (exemple : `ecrans/M4-ajouter-les-lignes.md`) |
| Règles de code | `conventions-code.md` (dans ce dossier) |
| Parcours et libellés | les maquettes de `docs/05-design/` (figées ; écarts validés dans `docs/decisions.md`) |

**Le code fait foi** : une modification de valeur ou de composant se fait dans `tokens.css` ou
`styleguide.html`, jamais dans `style-guide.md` ni dans les maquettes. Si l'on te demande de changer
une couleur dans `style-guide.md`, propose de la changer dans `tokens.css`.

## La stack (imposée, ne pas en sortir)
- HTML, CSS et JavaScript, **sans framework ni étape de build** ; liens relatifs uniquement.
- CSS chargés dans cet ordre : `reset.css`, `tokens.css`, `base.css`, `composants.css`.
- Toute valeur passe par une **variable CSS** de `tokens.css`. Ce qui manque est signalé, jamais inventé.
- Interactions avec **Alpine.js v3**, copie locale `ihm/js/vendor/cdn.min.js` (jamais de CDN).
- Polices **locales** dans `ihm/assets/fonts/` (jamais de lien vers Google Fonts).
- Aucune autre bibliothèque sans l'accord du Product Builder.

## Étapes
1. Lire ce fichier, puis `conventions-code.md`, `ihm/CLAUDE.md`, la fiche de l'écran (`ecrans/`)
   et la maquette (`docs/05-design/`, PDF et checklists).
2. Poser les questions de décision avant de coder (options et conséquences, option recommandée en premier) ;
   si la demande couvre plusieurs écrans, proposer un ordre.
3. Annoncer les fichiers qui vont être modifiés, avant de les modifier.
4. Construire **un écran à la fois**, uniquement avec les tokens et les composants de `styleguide.html`,
   sur l'appareil prévu par la fiche (téléphone, PC ou les deux), avec tous les états de la fiche.
5. Tester : 375 px de large pour le téléphone, 1389 × 868 pour le PC ; clavier, thème sombre,
   hors connexion, console sans erreur.
6. S'auto-vérifier avec `checklists/rgaa.md` puis `checklists/rgpd.md` (parties A et B), et comparer à la maquette.
7. Consigner les décisions dans `docs/decisions.md` (date, décision, raison, conséquence).
8. Livrer comme indiqué plus bas, puis s'arrêter : pas d'autre fichier modifié sans demande.

## Règles
- Cette skill prime sur `frontend-design` et sur toute autre skill de design : quand elles se contredisent, c'est celle-ci qui gagne.
- Aucune couleur, taille, police ou composant hors de `tokens.css` et `styleguide.html` : s'il en faut un, le signaler.
- Chaque écran sur l'appareil prévu par les maquettes :
  - téléphone (écrans M, N, T) : saisie des commandes, demandes de prix et leur suivi ;
  - PC (écrans D, C, G1, R1) : récapitulatif du soir par fournisseur, commissions, garages, réglages ;
  - les deux : déverrouillage (M1 sur le téléphone, P1 sur le PC).
  - téléphone : accueil commun aux commandes et aux demandes (M2 = N2).
  - PC : menu commun à tous les écrans (D1 à D4, C1 à C10, G1 ; R1 par l'engrenage) ; arrivée sur le récapitulatif du soir (D1).
- Si un écran existe sur les deux appareils : mêmes étapes, mêmes libellés.
- Téléphone : grandes zones tactiles. PC : tout le parcours faisable au clavier.
- Aucune information transmise par la couleur seule.
- Un libellé visible et relié (`<label for>`) pour chaque champ.
- Tout élément interactif est un vrai `<button>` ou un vrai `<a href>` et a un focus visible.
- Messages de confirmation et d'erreur écrits en clair et annoncés aux lecteurs d'écran.
- Focus toujours visible (tokens de focus) ; toute action définitive passe par une fenêtre de dialogue de confirmation, focus sur « Annuler ».
- Aucun envoi automatique : « Appeler » ou « Écrire » ouvre le téléphone ou la messagerie.
- Données fictives uniquement (« Garage A », « Réf. 0000 », « Fournisseur 1 ») ; aucun chiffre, date ou durée inventés dans les textes d'interface.

## Anti-patterns
- Texte gris clair sur fond blanc.
- Champ sans libellé visible (le texte d'exemple dans le champ ne suffit pas).
- Bouton « OK » ou « Valider » : le libellé dit ce qui va se passer.
- Plus de couleurs que la palette.
- Demander une donnée qui ne sert pas au parcours.
- Faire ressaisir une information déjà connue (double saisie).
- Un framework (React, Vue, Tailwind…), un CDN, une police chargée en ligne.
- Un `<div>` cliquable à la place d'un bouton.
- Une couleur hexadécimale ou une taille en pixels écrite en dur dans `composants.css`.
- Un lien absolu vers une page du site.
- Réécrire tout un fichier pour changer une ligne.

## Détails
- `conventions-code.md` : arborescence de `ihm/`, nommage, HTML, CSS, Alpine.js, données fictives, Git.
- `style-guide.md` : cible, principes, style, règles d'usage, anti-patterns, accessibilité.
- `composants.md` : inventaire atomique des composants et de leurs états.
- `ecrans/` : une fiche par écran (contenu, états, appareil).
- `checklists/rgaa.md` et `checklists/rgpd.md` : partie A sur la maquette, partie B dans le code.

## Livrer
1. Le code, fichier par fichier, avec le chemin de chaque fichier.
2. La liste des composants utilisés, et ceux qui manquaient (sans les inventer).
3. Le résultat des deux checklists : conforme, non conforme, à vérifier.
4. En mots simples : ce que fait le code (pour une personne qui ne code pas).
5. Le message de commit proposé ; c'est le Product Builder qui commite.
