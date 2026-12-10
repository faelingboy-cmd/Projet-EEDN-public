# Conventions de code : outil de Marc

Les règles que Claude suit pour écrire l'interface statique dans `ihm/`. Elles reprennent le cadre
de `ihm/CLAUDE.md` et ce qui est déjà en place dans le code. En cas de doute : la règle la plus
simple, et on le note dans `docs/decisions.md`.

## 1. Arborescence du dossier `ihm/`
```
ihm/
  styleguide.html         référentiel : tokens, atomes, molécules, organismes, gabarits
  pages/
    m1-deverrouiller.html
    d2-detail-d-un-fournisseur.html
    …                     un fichier par écran : code de la fiche + nom, en minuscules
  css/
    reset.css             remise à zéro, on n'y touche pas
    tokens.css            variables : couleurs (deux thèmes), typographie, espacements
    base.css              règles générales : corps, titres, liens, focus
    composants.css        un bloc par composant, des atomes aux gabarits
  js/
    vendor/cdn.min.js     Alpine.js v3, copie locale
    app.js                thème et composants Alpine des écrans
  assets/
    fonts/                polices locales (Saira, Overpass Mono)
    icons/                icônes SVG (Lucide, licence LICENSE-lucide.txt)
    img/                  images fictives
  CLAUDE.md               cadre de travail de Claude pour ce dossier
```

## 2. Le cadre (`ihm/CLAUDE.md`)
- Stack imposée : HTML, CSS, JavaScript, sans framework ni build ; Alpine.js v3 local ; polices
  locales ; liens relatifs. Aucune autre bibliothèque sans l'accord du Product Builder.
- Si une demande couvre plusieurs écrans, proposer un ordre.
- Annoncer les fichiers qui vont être modifiés avant de les modifier.
- Toute valeur vient de `css/tokens.css`. Ce qui manque est signalé, sans l'inventer.
- Avant de rendre la main : vérifier avec les checklists RGAA et RGPD et comparer à la maquette.
- Expliquer ce qui a été fait en mots simples.
- Proposer un message de commit ; c'est le Product Builder qui commite.
- Données fictives. Aucun chiffre, date ou durée inventés. Répondre en français.

## 3. Nommage
- Pages : `<code>-<nom-de-l-ecran>.html`, comme les fiches de `ecrans/` (`m3b-ajouter-un-nouveau-garage.html`).
- Classes CSS, identifiants et clés : en français, en minuscules, mots séparés par des tirets
  (`bouton-principal`, `carte-fournisseur`, `d2-case-3`). Variante d'un composant : suffixe (`dialogue-pc`, `groupe-actions-pc`).
- Composants Alpine : `Alpine.data("nomEnCamelCase", …)` dans `app.js`, un bloc commenté par écran.

## 4. HTML
- `<html lang="fr">` ; `<title>` : « Nom de l'écran – Outil du commercial ».
- En tête de chaque page, un commentaire : écran, fiche, maquette, gabarit, états accessibles par l'adresse.
- Un seul `<h1>` ; titres sans saut de niveau ; `<header>`, `<nav>`, `<main>`.
- Un `<label for>` visible pour chaque champ ; messages de champ reliés par `aria-describedby`, état `aria-invalid`.
- Vrais `<button>` et `<a href>` ; page active en `aria-current="page"`.
- Icônes SVG en ligne, décoratives : `aria-hidden="true" focusable="false"` ; le texte ou le nom accessible porte le sens.
- Zones d'annonce (`role="status"`, `role="alert"`) toujours présentes dans la page, contenu ajouté dedans.
- Fenêtres de dialogue : `<dialog>` natif ouvert avec `showModal()` ; le focus revient au bouton d'origine à la fermeture.

## 5. CSS
- Aucune valeur en dur : `var(--…)`, ou un multiple de `--espacement-base` avec `calc()`.
- Valeur relevée à l'œil sur une maquette : commentaire avec la valeur en pixels et « à valider ».
- Les deux thèmes passent par les mêmes tokens (`:root` et `:root[data-theme="sombre"]`) : aucune couleur propre à un thème dans `composants.css`.
- Focus : `:focus-visible` avec les tokens de focus ; jamais de contour supprimé sans remplacement.
- Pas de largeur d'écran dans les tokens : la version PC est une classe à ajouter (`…-pc`).

## 6. Alpine.js et données
- Données fictives écrites dans le HTML ou dans `app.js` (« Garage A », « Réf. 0001 », « Fournisseur 1 »).
- Mémoire : le thème seul dans `localStorage` ; les données d'un parcours dans la mémoire de l'onglet (`sessionStorage`).
- États d'un écran ouvrables par l'adresse (`?etat=…`), notés dans le commentaire de la page.
- Aucun envoi : pas d'appel réseau, pas d'email ni de message envoyé.
- Validation des nouveaux formulaires (T4, R1, G1, C2, C6, C10) : fonction commune `validerFormulaire($el)` de `app.js`, appelée à l'envoi (`<form novalidate @submit.prevent="validerFormulaire($el) && enregistrer()">`). Elle lit `required`, `type="email"`, `type="tel"` (règle de M3b) et `data-min` ; chaque champ a son `<div id="[id]-message" role="alert">` et `aria-describedby="[id]-message"`. Les règles propres à la page s'ajoutent après. Les formulaires déjà faits (M1, M3b, M4, D3, N4, T3) gardent leur validation (choix de Jimmy du 09/12).

## 7. Git
- Claude ne commite pas : il propose le message ; c'est le Product Builder qui commite.
- Toute décision prise est consignée dans `docs/decisions.md` (date, décision, raison, conséquence).
