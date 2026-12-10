# Projet EEDN — fil rouge « Marc »

Projet fil rouge de la formation **Product Builder IA & No-Code** (EEDN, novembre 2026 – janvier 2027).
But : savoir mener seul, chez un vrai client, un système complet : **cadrer, développer, déployer**.

## Le client pilote

Marc est commercial indépendant. Il vend à des garagistes les pièces auto de trois fournisseurs.
Démarche : **besoins réels** (entretien avec Marc), **données fictives** pour le prototype. Mise en place réelle seulement s'il est convaincu.

## Les trois objectifs

| N° | Objectif | Indicateur | Point de départ |
| --- | --- | --- | --- |
| 1 | Réduire le temps de saisie des commandes le soir | Temps de ressaisie par soir | 1 h 30, 4 soirs par semaine |
| 2 | Ne plus laisser de demande de prix sans réponse | Demandes restées sans réponse | À mesurer |
| 3 | Contrôler ses commissions plus vite, sans laisser passer d'erreur | Temps de contrôle par mois, écarts repérés | Une demi-journée par mois |

## Le MVP (5 user stories Must)

- **US01** — Saisir une commande sur le téléphone pendant la visite
- **US02** — Classer chaque ligne de commande par fournisseur et en faire un récapitulatif
- **US03** — Noter une demande de prix en quelques secondes pendant la visite
- **US04** — Signaler les écarts de commission
- **US05** — Trier les lignes de chaque relevé (commande, montant, commission) pour les vérifier

Le détail est dans le cahier des charges (`docs/03-specifications/`).

## Avancement

| Étape | Bloc | État |
| --- | --- | --- |
| 1. Découvrir le besoin | Bloc 1 · Cadrer (novembre) | En cours |
| 2. Cadrer | Bloc 1 · Cadrer (novembre) | À venir |
| 3. Développer | Bloc 2 · Développer (décembre) | En cours : interface statique faite le 10/12/2026, à tester |
| 4. Déployer | Bloc 3 · Déployer (janvier) | À venir |
| 5. Faire adopter | Bloc 3 · Déployer (janvier) | À venir |

La source à jour reste la page Notion « Projet fil rouge ».

## Plan du dépôt

```
projet-EEDN/
├── .gitattributes         normalisation des fins de ligne
├── README.md              la page d'accueil : le projet et le plan du dépôt
├── CLAUDE.md              le contexte pour l'IA : produit, cible, état, règles
├── .gitignore             les fichiers que Git doit ignorer
├── docs/
│   ├── 01-decouverte/     comprendre le besoin (entretien, tri, persona)
│   ├── 02-cadrage/        décider quoi faire, pourquoi, quand (note de cadrage, roadmap, risques)
│   ├── 03-specifications/ décrire précisément ce qu'on construit (cahier des charges, US)
│   │   └── entites-relations/  modèle de données (.puml + .png)
│   ├── 04-conception/     parcours : diagrammes d'activité (.puml + .png)
│   │   └── wireframes/    wireframes v4 en PDF (un par objectif)
│   ├── 05-design/         maquettes livrées (écran, composants utilisés, manques)
│   └── decisions.md       le journal des décisions
├── .claude/skills/projet-eedn-code/  la skill de design (lue par Claude)
│   ├── SKILL.md           mode d'emploi : pour qui, étapes, règles, anti-patterns
│   ├── style-guide.md     style, tokens (couleurs, tailles), typographie
│   ├── composants.md      inventaire des composants (atomic design) et leurs états
│   ├── ecrans/            une fiche par écran à dessiner (entrée du travail)
│   └── checklists/        rgaa.md et rgpd.md, pour vérifier chaque écran
├── ihm/                   l'interface (HTML, CSS, Alpine.js), données fictives
│   ├── index.html         le sommaire : un lien vers chaque page
│   ├── pages/             une page par écran
│   ├── css/ js/ assets/   styles, comportements, polices et icônes
│   └── styleguide.html    les composants et les valeurs de design
├── suivi/
│   └── sprints.md         suivi des sprints et rétrospectives
└── ressources/            fichiers sources : exports, images brutes
    ├── exports-notion/    export brut de Notion du 01/12 (archive)
    └── wireframes-source/ programme qui produit les PDF des wireframes
```

## Où vont les écrans

- `docs/04-conception/wireframes/` : les wireframes v4, qui fixent le parcours et les libellés.
- `.claude/skills/projet-eedn-code/ecrans/` : la fiche de chaque écran à dessiner, ce qu'on donne à l'IA.
- `docs/05-design/` : les maquettes terminées. C'est la seule version qui fait foi.

## Règle de travail

Pour chaque étape : d'abord seul, puis avec l'IA, puis justifier ce que je garde ou écarte, et pourquoi.
