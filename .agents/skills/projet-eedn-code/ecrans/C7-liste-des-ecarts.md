# Écran C7 : liste des écarts par fournisseur (PC)

**Objectif** : suivre tous les écarts, tous mois confondus, voir ce qu'il reste à réclamer à chaque fournisseur et marquer « Réglé » ce qui a été régularisé (US04, Story 3).
**Parcours** : menu « Écarts » → **C7**. [Voir] → C5. [Marquer comme « Réglé »] → reste sur C7, message annulable.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 14 (« C7 »).
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus (US04).

## Contenu, de haut en bas
1. En-tête PC : menu (« Écarts » actif), engrenage « Réglages », interrupteur de thème.
2. Titre « Écarts par fournisseur » ; à droite, listes déroulantes « Fournisseur » et « Mois » (« Tous » par défaut, annotation 2).
3. Onglets avec le nombre écrit (annotation 1) : « À vérifier ([n]) », « Réclamés ([n]) », « Réglés ([n]) », « Non fondés ([n]) » ; onglet actif annoncé (annotation 5).
4. Tableau avec en-têtes : « Fournisseur », « Mois », « Commande », « Type d'écart », « Différence », « Statut », puis les actions. Mots identiques à C4 et C5 : « Commande absente du relevé » ; différence « Il manque [montant] € » / « Versé en trop : [montant] € », « inconnue » (cas B), « sans objet » (cas C). Statut écrit avec sa date : « Réclamé le [date] », « Réglé le [date] », « Non fondé le [date] ».
5. Onglet « Réclamés » : chaque ligne a « Marquer comme « Réglé » » (annotation 3), nommé pour les lecteurs d'écran « Marquer comme « Réglé » l'écart de la commande [n°] », et « Voir ».

## Règles (décisions du 08/12)
- **Ouverture** : onglet « À vérifier », filtres sur « Tous » ; lignes de la plus ancienne à la plus récente (comme T1).
- **« Réglé »** : pas de fenêtre de confirmation ; message annoncé « Écart marqué « Réglé » : Fournisseur 1 · Commande [n°]. » avec « Annuler » (retour à « Réclamé ») ; la ligne passe dans l'onglet « Réglés ».
- **Pas de total** des sommes réclamées par fournisseur dans le MVP (annotation 4) : les différences des commandes absentes du relevé sont inconnues, un total serait faux. À confirmer avec Marc.
- **Filtre sans résultat** : « Aucun écart à vérifier pour Fournisseur 2. » (le nom de l'onglet et du filtre dans la phrase).

## États à maquetter
- À vérifier (ouverture).
- Réclamés, avec « Marquer comme « Réglé » ».
- Après « Réglé » : message annulable.
- Réglés.
- Non fondés.
- Filtre sans résultat.
- Hors connexion : encart « Hors connexion : les écarts restent lisibles, mais ne peuvent pas être modifiés. Réessayez quand la connexion revient. » *(proposition)* ; boutons « Réglé » inactifs.
- Focus : premier « Marquer comme « Réglé » ».
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Desktop et mobile
- Desktop : tableau sur toute la largeur, défilement au-delà de l'écran.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Liste déroulante, Onglet, Tableau de données, Bouton secondaire, Message (avec « Annuler »), Encart « Hors connexion ».

## Questions ouvertes
- Total réclamé par fournisseur : non retenu pour le MVP, à confirmer avec Marc.
- Texte de l'encart « Hors connexion » : proposition à valider.

## Données
Revenus de Marc (différences de commission), visibles après déverrouillage, sur le PC. Données fictives (« Fournisseur 1 », « [mois] », « [n°] », « [montant] », « [date] »).
