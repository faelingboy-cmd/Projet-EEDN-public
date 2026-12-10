# Écran C9 : historique des relevés (PC)

**Objectif** : retrouver les relevés classés par mois et par fournisseur, rouvrir leur rapport ou le PDF déposé (Story 3, Q8).
**Parcours** : menu « Historique des relevés » → **C9** (annotation 1) ; C8 [Voir l'historique des relevés] et C2 [Voir l'historique des relevés] → **C9**. [Ouvrir le rapport] → C4. [Ouvrir le PDF (nouvel onglet)] → le fichier déposé.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 16 (« C9 »).
**Appareil** : PC uniquement.
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus.

## Contenu, de haut en bas
1. En-tête PC : menu (« Historique des relevés » actif), engrenage « Réglages », interrupteur de thème.
2. Titre « Historique des relevés » ; dessous, « Les relevés sont conservés [durée à définir]. » (annotation 4) ; à droite, listes déroulantes « Fournisseur » (« Tous ») et « Année » (« [année] ») (annotation 2).
3. Tableau avec en-têtes : « Mois », « Fournisseur », « Ajouté le », « Statut », « Écarts », puis les actions (annotation 5).
4. Actions par ligne : « Ouvrir le rapport » (C4) et « Ouvrir le PDF (nouvel onglet) », nommés avec le fournisseur et le mois pour les lecteurs d'écran.

## Règles (décisions du 08/12)
- **Statuts** : exactement ceux de C1 : « Relevé : À contrôler », « Relevé : Contrôlé ✓ », « Relevé : Contrôlé hors de l'outil », « Pas encore de relevé ». Pour les deux derniers, « Ajouté le », « Écarts » et actions : « — » (aucun relevé enregistré).
- **Ouvrir le rapport** : un lien par ligne, pas de clic sur toute la ligne (inaccessible au clavier).
- **Ordre** : du plus récent au plus ancien (archive).
- **Écarts** : nombre total d'écarts trouvés dans le relevé ; le détail par statut est dans C4 et C7.
- **Durée de conservation** : à définir avec Marc (rgpd.md) ; la phrase sous le titre sera complétée.

## États à maquetter
- Tous les fournisseurs.
- Filtré par fournisseur.
- Aucun relevé : « Aucun relevé pour Fournisseur 2 en [année]. ».
- Hors connexion : encart « Hors connexion : l'historique reste lisible, mais les fichiers PDF ne peuvent pas être ouverts. Réessayez quand la connexion revient. » *(proposition ; dépend de l'endroit où les PDF sont stockés, à définir)* ; liens PDF inactifs.
- Focus : premier « Ouvrir le rapport ».
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Liste déroulante, Tableau de données, Lien, Encart « Hors connexion ».

## Questions ouvertes
- Durée de conservation des relevés : à définir avec Marc (annotation 4, rgpd.md).
- Stockage des PDF (disponibles hors connexion ou non) : à définir.

## Données
Relevés PDF et rapports : revenus de Marc, sur le PC, après déverrouillage. Données fictives (« Fournisseur 1 », « [mois] », « [année] », « [date] », « [n] »).
