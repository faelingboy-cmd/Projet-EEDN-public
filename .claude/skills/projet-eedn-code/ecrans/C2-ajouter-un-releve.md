# Écran C2 : ajouter un relevé (PC)

**Objectif** : déposer le relevé de commissions PDF d'un fournisseur pour un mois, pour que l'outil en lise les lignes (US05).
**Parcours** : C1 [+ Ajouter le relevé] → **C2** (fournisseur et mois déjà choisis) → [Lire le relevé] → C3 Vérifier les lignes lues, ou C3b si la lecture échoue. [Annuler] → C1, sans rien enregistrer.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 7 (« C2 »).
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md), comme C1. Un relevé à la fois.
**MVP** : inclus (US05). Récupération automatique des relevés : hors MVP (annotation 2).

## Contenu, de haut en bas
1. En-tête PC : menu (« Commissions » actif, on vient de C1), engrenage « Réglages », interrupteur de thème.
2. Titre « Ajouter un relevé de commissions ».
3. À gauche, deux listes déroulantes : « Fournisseur » et « Mois du relevé », déjà remplies si Marc vient de C1, modifiables (annotation 1).
4. À droite, zone de dépôt « Fichier du relevé (PDF) » : « Glissez le fichier PDF ici », « ou », bouton « Choisir un fichier » (tout se fait au clavier, annotation 5) ; sous la zone, « Fichier choisi : [nom du fichier].pdf » (annotation 2).
5. Encart d'information : « Le relevé contient vos commissions : il est conservé dans l'outil, accessible uniquement après déverrouillage. » *(texte exact à valider avec Marc, annotation 4)*.
6. Groupe d'actions : « Annuler » (secondaire), « Lire le relevé » (principal). Tant qu'aucun fichier n'est choisi, « Lire le relevé » est inactif avec « Choisissez le fichier du relevé pour continuer. » (même principe que T3 et D3).

## Relevé déjà présent pour ce fournisseur et ce mois (décision du 07/12, annotation 6 tranchée)
- Relevé **non contrôlé** : à « Lire le relevé », fenêtre « Remplacer le relevé de [mois] ? » : « Un relevé de Fournisseur 1 pour [mois] a été ajouté le [date] ; il n'est pas encore contrôlé. » « Le remplacer efface les lignes lues et les écarts trouvés dans l'ancien relevé. » Boutons « Annuler » (focus à l'ouverture) et « Remplacer le relevé ».
- Relevé **contrôlé** : refusé dès le choix du fournisseur et du mois, message sous les listes : « Le relevé de Fournisseur 1 pour [mois] est déjà contrôlé : il ne peut pas être remplacé. » avec le lien « Voir l'historique des relevés » (C9) ; zone de dépôt et « Lire le relevé » inactifs, « Choisissez un autre mois ou un autre fournisseur. »
Raison : remplacer un relevé contrôlé effacerait la trace des écarts déjà réclamés.

## Fichier refusé (décision du 07/12)
Message sous la zone de dépôt, sans fenêtre : « Ce fichier n'est pas un PDF. Choisissez le relevé au format PDF. » Fichier trop lourd : « Ce fichier dépasse [taille à définir]. » *(taille maximale à définir)*. Bordure de la zone en `couleur-erreur`, message annoncé.

## États à maquetter
- Ouvert depuis C1 : fournisseur et mois remplis, pas de fichier, « Lire le relevé » inactif.
- Fichier choisi : « Lire le relevé » actif.
- Lecture en cours : « Lecture du relevé en cours… » (annoncé), « Lire le relevé » inactif.
- Fichier refusé (pas un PDF).
- Relevé à remplacer (fenêtre).
- Relevé déjà contrôlé.
- Hors connexion : encart « Hors connexion : le relevé ne peut pas être ajouté. Réessayez quand la connexion revient. » *(proposition)* ; zone de dépôt et « Lire le relevé » inactifs.
- Focus : bouton « Choisir un fichier ».
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Desktop et mobile
- Desktop : listes à gauche (340 px), zone de dépôt à droite sur le reste de la largeur.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Formulaire ajout de relevé, Liste déroulante, Zone de dépôt de fichier, Encart d'information, Bouton secondaire, Bouton principal, Fenêtre de dialogue, Encart « Hors connexion ».

## Questions ouvertes
- Taille maximale du fichier : à définir.
- Texte de la mention de conservation : à valider avec Marc.
- Texte de l'encart « Hors connexion » : proposition à valider.
- Durée de conservation des relevés : à définir (rgpd.md).

## Données
Relevé de commissions PDF : revenus de Marc (rgpd.md), conservé dans l'outil, sur le PC uniquement, après déverrouillage. Données fictives (« Fournisseur 1 », « [mois] », « [date] », « [nom du fichier].pdf »).
