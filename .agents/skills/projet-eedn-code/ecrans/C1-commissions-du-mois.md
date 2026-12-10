# Écran C1 : commissions du mois (PC)

**Objectif** : point de départ du contrôle mensuel : voir, pour un mois, quels relevés de commissions manquent, lesquels restent à contrôler et combien d'écarts sont à vérifier (US04).
**Parcours** : menu PC « Commissions » → **C1** → [Ouvrir le rapport] → C4 Rapport du relevé ; [+ Ajouter le relevé] → C2 avec ce fournisseur et ce mois déjà choisis. « Mois précédent » / « Mois suivant » changent le mois.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 6 (« C1 »).
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md), comme D1.
**MVP** : inclus (US04).

## Contenu, de haut en bas
1. En-tête PC : « Outil du commercial », menu (« Commissions » actif), engrenage « Réglages », interrupteur de thème. Titre de page dans le contenu (décision du 07/12).
2. Titre « Commissions · [mois] » ; à droite, boutons texte « ← Mois précédent » et « Mois suivant → » (inactif sur le mois le plus récent) (annotation 1).
3. « Écarts à vérifier ce mois-ci : [n] » (annotation 5 : les écarts sont signalés ici, pas par notification).
4. Une carte par fournisseur, côte à côte, ordre fixe (Fournisseur 1, 2, 3), nom en titre de niveau 2 (annotations 2 et 7). États du relevé, avec les mêmes mots partout (annotation 4) :
   - « Relevé : À contrôler », « ajouté le [date] », « [n] écarts à vérifier » ; bouton « Ouvrir le rapport » ;
   - « Relevé : Contrôlé ✓ », « ajouté le [date] », « [n] écarts réclamés, en attente de régularisation » ou « Aucun écart en attente » (décision du 07/12 : un relevé contrôlé n'a plus d'écart à vérifier ; corrige le wireframe) ; bouton « Ouvrir le rapport » ;
   - « Pas encore de relevé » ; bouton « + Ajouter le relevé » ;
   - « Relevé : Contrôlé hors de l'outil », « marqué le [date] », « Pas d'écart suivi dans l'outil » ; bouton « + Ajouter le relevé » (décision du 07/12, voir C3b).
   Boutons secondaires, comme sur D1 (pas d'action principale unique) ; nom accessible avec le fournisseur (« Ouvrir le rapport de Fournisseur 1 »).

## Mois affiché à l'ouverture (décision du 07/12)
Le plus ancien mois où un relevé manque ou reste « À contrôler » (un relevé « Contrôlé hors de l'outil » ne compte pas comme manquant) ; s'il n'y en a aucun, le mois précédent (les relevés d'un mois arrivent le mois suivant).

## Mesure du temps de contrôle (décision du 07/12)
Indicateur de l'objectif 3 (« une demi-journée par mois » aujourd'hui ; annotation 8 tranchée) : mesuré dans l'outil, comme le temps de saisie du soir (D4). Début à l'ouverture d'un rapport (C4), pause après une inactivité de [durée à définir], fin quand le relevé passe « Contrôlé » (C8). Affiché dans R1 « Réglages », section « Temps de contrôle des relevés ». Le point de départ reste à chronométrer à la main avant la mise en service (roadmap).

## États à maquetter
- Normal : un relevé à contrôler, un contrôlé avec des écarts réclamés, un manquant.
- Mois entièrement contrôlé (« Écarts à vérifier ce mois-ci : 0 »).
- Aucun relevé ce mois-ci, « Mois suivant » inactif.
- Relevé contrôlé hors de l'outil (planche 7, ajoutée le 07/12).
- Hors connexion : encart « Hors connexion : les relevés ne peuvent pas être ajoutés ; les rapports déjà ajoutés restent lisibles. » *(proposition)*.
- Focus : lien du menu, « + Ajouter le relevé ».
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Desktop et mobile
- Desktop : trois cartes de même largeur.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Bouton texte (mois), Carte fournisseur (relevé), Bouton secondaire, Encart « Hors connexion ».

## Questions ouvertes
- Texte de l'encart « Hors connexion » : proposition à valider.

## Données
Relevés de commissions : revenus de Marc (rgpd.md), visibles après déverrouillage, sur le PC uniquement ; C1 n'affiche que des états et des nombres. Données fictives (« Fournisseur 1 » à « Fournisseur 3 », « [mois] », « [n] », « [date] »).
