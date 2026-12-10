# CLAUDE.md — contexte du projet

À lire avant toute intervention sur ce dépôt.

## Produit

Un outil pour Marc, commercial indépendant en pièces auto, qui :
1. réduit le temps de ressaisie de ses commandes le soir (récapitulatif par fournisseur) ;
2. évite qu'une demande de prix reste sans réponse (liste des demandes en attente) ;
3. accélère le contrôle de ses commissions (comparaison relevés / commandes, signalement des écarts).

## Cible

- **Utilisateur unique : Marc.** Seul utilisateur et décideur ; il teste et valide les jalons.
- Smartphone Android pendant les visites (6 à 8 garages par jour), PC portable le soir.
- Peu à l'aise avec l'informatique ; a déjà abandonné un CRM au bout de 3 semaines (double saisie).
- Noter une commande ou une demande ne doit pas prendre plus de temps qu'avec son carnet.
- Persona complet : `docs/01-decouverte/entretien-persona-besoin.md` (section 2).

## État

- Fait (sprint 5) : conception de l'interface. Wireframes v4 faits le 08/12/2026 (un PDF par objectif, régénérés depuis `ressources/wireframes-source/` ; ils remplacent la v3 du 07/12 et intègrent toutes les décisions prises avec les fiches et maquettes). Inventaire des composants (`.claude/skills/projet-eedn-code/composants.md`) et style guide (`.claude/skills/projet-eedn-code/style-guide.md`) faits. Objectif 1 terminé : fiches d'écran, maquettes, PDF et checklists RGAA / RGPD faits pour M1 à M7, M3b, M6b, D1 à D4, G1 (Garages) et R1 (Réglages, ajouté au MVP le 07/12, avec l'historique du temps de saisie du soir) (`.claude/skills/projet-eedn-code/ecrans/`, `docs/05-design/`). Objectif 2 terminé (N3 à N5, T1 à T5) et objectif 3 terminé (C1 à C10, C3b, C5b) le 08/12/2026 : fiches, maquettes, PDF et checklists faits. Toutes les maquettes du MVP sont faites, et les wireframes v4 en reprennent toutes les décisions.
- Fait (sprint 6) : interface statique (HTML, CSS, Alpine.js) dans ihm/, à partir des
  maquettes de docs/05-design/. Tous les écrans du MVP sont faits le 10/12/2026 (objectifs 1, 2 et 3, G1, R1). Pas de base de données : données fictives, gardées le temps de l'onglet.
- En cours (sprint 6) : tests restants (lecteur d'écran, vrai téléphone Android) et essai par Marc. Détail : `suivi/sprints.md`.
- À venir : branchement aux données (à définir).
- Cahier des charges v1 rédigé, mis en cohérence avec les wireframes le 01/12/2026, puis avec les wireframes v2 le 02/12/2026 (à revérifier avec la v4 du 08/12).
- **Outil technique non choisi** (jalon « Outils choisis et budget vérifié » : pas commencé, prévu après la validation du modèle de données).
- Budget : 50 € par mois maximum (plafond donné par Marc en entretien).
- Points ouverts : rapprochement d'une ligne du relevé avec une commande et montant de la commande (on attend un vrai relevé) ; plusieurs règles de commission par fournisseur (à décider avec les vraies règles) ; durées de conservation RGPD, dont celle des relevés (à fixer avec Marc avant la mise en service). Voir « Décisions en attente » dans `docs/decisions.md`.

## Périmètre

Dans le MVP : US01 à US05 (voir README).

Hors MVP : saisie automatique sur les portails fournisseurs, récupération automatique des relevés, relances et rappels des demandes de prix, envoi automatique de réponses aux garagistes ou de réclamations aux fournisseurs, transformation d'une demande en commande, affichage des prix pendant la saisie.

## Où trouver quoi

- Le projet en une page : `docs/02-cadrage/note-de-cadrage.md`
- Le besoin et le persona : `docs/01-decouverte/entretien-persona-besoin.md`
- Ce qu'on construit : `docs/03-specifications/cahier-des-charges.md` et `user-stories.md`
- Le modèle de données : `docs/03-specifications/entites-relations/`
- Les parcours et wireframes : `docs/04-conception/` (README et `wireframes/`)
- Le design : `.claude/skills/projet-eedn-code/` (lire `SKILL.md` en premier)
- L'interface : `ihm/` (lire `ihm/CLAUDE.md` avant de toucher au code)
- Les maquettes terminées : `docs/05-design/`
- Les décisions : `docs/decisions.md`
- Le suivi des sprints : `suivi/sprints.md`
- La source des wireframes (programme qui produit les PDF) : `ressources/wireframes-source/`
- Archive, ne pas utiliser : `ressources/exports-notion/` (versions avant corrections)

## Règles

- **Rien d'inventé.** Toute information vient des documents du dépôt, de Notion ou de Marc. Si elle manque, la signaler comme « à vérifier ».
- **Questions avant chaque décision.** Proposer des options avec leurs conséquences ; c'est le Product Builder qui décide.
- **Brique par brique**, au rythme de la formation, avec une explication de chaque brique.
- **Données fictives uniquement** dans le dépôt. Aucune donnée réelle de Marc, des garages ou des fournisseurs.
- **Aucun envoi automatique** : c'est Marc qui appelle, écrit et réclame.
- Toute décision prise est consignée dans `docs/decisions.md` (date, décision, raison, conséquence).
- Accessibilité RGAA : libellé visible pour chaque champ, aucune information portée par la seule couleur, grandes zones tactiles, messages écrits et annoncés, navigation au clavier sur PC.
- Écrire en français, simplement.
- Pour tout travail de design, lire d'abord `.claude/skills/projet-eedn-code/SKILL.md`. Les maquettes terminées vont dans `docs/05-design/`.
- Pour tout ce qui concerne le code de l'interface, le cadre de ihm/CLAUDE.md s'applique.

