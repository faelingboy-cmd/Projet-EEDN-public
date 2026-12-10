# Maquettes

Les maquettes terminées. C'est la version de chaque écran qui fait foi (voir README.md).

## Écran M4 : ajouter les lignes de la commande

**Fichier** : M4-ajouter-les-lignes.pdf : version 3, 6 pages, réexportée le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « M4 Ajouter les lignes · maquette v3 » (icône hors connexion corrigée). La version 1 venait de Claude Design (skill design-marc ; fichiers joints : style-guide.md, composants.md, ecrans/M4-ajouter-les-lignes.md, wireframes-objectif-1-v2.pdf).
**Appareil** : téléphone uniquement (390 × 844). Pas de planche desktop : M4 n'existe que sur le téléphone (wireframe v2, page 9 ; fiche d'écran).

**Planches** :
1. M4 Ajouter les lignes · mobile (focus sur Référence)
2. M4 Ajouter les lignes · mobile · liste vide
3. M4 Ajouter les lignes · mobile · ligne ajoutée
4. M4 Ajouter les lignes · mobile · erreur référence vide
5. M4 Ajouter les lignes · mobile · hors connexion
6. M4 Ajouter les lignes · mobile · erreur quantité à zéro (ajoutée en v3)

**Relecture avec la grille F16** : couleurs mesurées sur les planches, toutes conformes aux tokens (fond #F1F1EF, texte #1A1C1E, jaune #FFD100, texte secondaire #55595D, succès, erreur) ; libellés identiques au wireframe v2 et à la fiche ; aucun texte sous 16 px ; focus visible avec décalage ; aucune information par la couleur seule ; aucune ombre ni dégradé.

**Corrections faites** :
- Par demande précise : champ en erreur avec une bordure plus épaisse que la normale (token `bordure-erreur`, 3 px, modèle M3b cas B ; style-guide.md, section 5).
- Par demande précise : message d'erreur « Référence : ce champ est vide. » à la place de « [message à définir] » (décision du 03/12, même modèle que M3b).
- Par Claude Design, à la comparaison avec le wireframe : texte hors connexion repris mot pour mot de M2 avec l'icône ⊘ ; icône ⚠ dans le champ en erreur ; Garage A dans une carte bordée ; nom accessible « Changer le garage, actuellement Garage A ».

**Version 3 (04/12, après la checklist RGAA)** : 6 planches sur le canevas « Outil de Marc · style graphique et maquettes », page « M4 Ajouter les lignes · maquette v3 », avec l'interrupteur de thème dans le bandeau. Corrections appliquées : message « Référence : remplissez ce champ. » (planche 4) ; nouvelle planche 6 « erreur quantité à zéro » avec « Quantité : indiquez au moins 1. » ; espace de chaque côté du « · » dans les lignes de commande. PDF exporté du canevas le 04/12 : il remplace M4-ajouter-les-lignes.pdf (6 pages, une par planche).

**Zéro des références** : police conforme. Overpass Mono a un zéro pointé par défaut, distinct de la lettre O (style-guide.md, section 4) ; le 0 de la quantité (planche 6) le montre. Les 0 de « Réf. 0000 » en ovale simple dans le PDF v3 sont un défaut de rendu de l'export (police de secours), pas un défaut de la police. À vérifier au code : affichage réel en Overpass Mono, un 0 à côté d'un O.

**Écarts volontaires** :
- Lignes de la commande séparées par `bordure-fine` et non dans des boîtes séparées comme sur le wireframe : le style guide l'emporte sur un wireframe sans charte (décision du 03/12).

**Composants utilisés** : en-tête mobile, texte d'étape, rappel du garage, bouton texte, champ de formulaire, message, sélecteur de quantité, bouton secondaire, liste des lignes de commande, ligne de commande, bouton principal (fiche d'écran ; liste détaillée de Claude Design : à reporter).

**Manques signalés au style guide** :
- Bordure plus épaisse pour le champ en erreur : traité (token `bordure-erreur` ajouté le 03/12).
- « Fond foncé » dans composants.md : traité (renvoi à `couleur-principale`).
- Zones tactiles 44 px dans les wireframes, 48 px dans le style guide : traité dans l'index des wireframes (le style guide l'emporte) ; wireframes à corriger dans leur prochaine version.
- Message d'erreur pour une quantité à zéro : traité (« Quantité : indiquez au moins 1. », décision du 04/12, planche 6 de la v3).
- Autres manques listés par Claude Design avec les planches : à reporter.

**Thème sombre (option, décision du 03/12)** : trois planches de comparaison sur le canevas « Outil de Marc · style graphique et maquettes », page « M4 Ajouter les lignes · thèmes clair et sombre » : M4 clair (par défaut), M4 sombre, M4 sombre avec l'erreur sur Référence. Interrupteur de thème dans le bandeau, en haut à droite. Couleurs : valeurs sombres de style-guide.md, section 3. PDF : M4-ajouter-les-lignes-themes.pdf (3 pages, exporté le 07/12) ; c'est une étude du thème sombre, la référence reste M4-ajouter-les-lignes.pdf.

**Checklists** : M4-ajouter-les-lignes-checklists.md (04/12). Bilan RGAA : 5 questions conformes, 1 écart corrigé (messages d'erreur : fiche et style guide corrigés, maquette régénérée en v3), 2 écarts documentés (zone tactile de « Changer », lecture de l'interrupteur de thème), ordre de tabulation et annonces à vérifier en semaine 6. RGPD : conforme ou sans objet sur les 7 questions.

## Écran M5 : choisir le fournisseur d'une ligne

**Fichier** : M5-choisir-le-fournisseur.pdf (6 pages, une par planche ; exporté le 04/12 du canevas « Outil de Marc · style graphique et maquettes », page « M5 Choisir le fournisseur · maquette v1 » ; réexporté le 07/12, icône hors connexion corrigée), à partir de la fiche `design-system/ecrans/M5-choisir-le-fournisseur.md` et du wireframe v2 (Objectif 1, page 10).
**Appareil** : téléphone uniquement (390 × 844). Pas de planche desktop.

**Planches** :
1. M5 · cas A plusieurs fournisseurs · aucun choix (« Choisir ce fournisseur » inactif, raison écrite)
2. M5 · cas A · Fournisseur 2 choisi (focus)
3. M5 · cas B référence inconnue · aucun choix
4. M5 · cas B · Fournisseur 3 choisi (focus)
5. M5 · hors connexion (cas B direct, décision du 04/12)
6. M5 · thème sombre · cas A choisi

**Manques signalés au style guide** (relevés à la maquette, ajoutés en proposition le 04/12, section 6) : aspect du bouton radio ; deux modèles de message (message d'écran encadré, message de champ en ligne simple) ; nom du bouton retour (« Retour » sur tous les écrans).

**Checklists** : M5-choisir-le-fournisseur-checklists.md (04/12). Bilan RGAA : 5 questions conformes, ordre, focus et annonces à vérifier en semaine 6, aucune correction de maquette. RGPD : conforme ou sans objet ; question 5 traitée (le lien référence-fournisseur se corrige en D3, décision du 04/12).

## Écran M6 : résumé de la commande

**Fichier** : M6-resume-de-la-commande.pdf (8 pages, une par planche ; exporté le 04/12 du canevas « Outil de Marc · style graphique et maquettes », page « M6 Résumé de la commande · maquette v1 » ; réexporté le 07/12, icône hors connexion corrigée), à partir de la fiche `design-system/ecrans/M6-resume-de-la-commande.md` et du wireframe v2 (Objectif 1, pages 11 et 12). Audit du PDF le 04/12 : 8 planches présentes, libellés conformes à la fiche, aucun prix, données fictives.
**Appareil** : téléphone uniquement (390 × 844). Pas de planche desktop.

**Planches** :
1. M6 Résumé de la commande · 1 · normal
2. M6 Résumé de la commande · 2 · focus (✎, « + Ajouter une ligne », bouton principal, interrupteur sur le bandeau)
3. M6 Résumé de la commande · 3 · fenêtre Modifier la ligne
4. M6 Résumé de la commande · 4 · fenêtre, erreur quantité à zéro
5. M6 Résumé de la commande · 5 · ligne modifiée
6. M6 Résumé de la commande · 6 · ligne supprimée
7. M6 Résumé de la commande · 7 · hors connexion
8. M6 Résumé de la commande · 8 · thème sombre

**Composants utilisés** : en-tête mobile, texte d'étape, rappel du garage (variante sans « Changer », avec la date), liste des lignes de commande (modifiable), ligne de commande, bouton-icône (✎, corbeille), bouton texte, bouton principal, message de champ, encart « Hors connexion », interrupteur de thème ; dans la fenêtre : fenêtre de dialogue (téléphone), sélecteur de quantité, champ en erreur, groupe de boutons radio, bouton secondaire.

**Manques signalés au style guide** :
- Voile de fond derrière une fenêtre de dialogue : traité, token `couleur-voile` (#1A1C1E à 60 %, décision du 04/12), valeur utilisée sur la maquette.
- Bouton-icône : traité, ajouté en section 6 du style guide (proposition du 04/12).
- Fenêtre de dialogue sur téléphone : traité, ajoutée en section 6 du style guide (proposition du 04/12).

**Checklists** : M6-resume-de-la-commande-checklists.md (04/12).

## Écran M6b : supprimer une ligne de la commande

**Fichier** : M6b-supprimer-une-ligne.pdf (4 pages, une par planche ; exporté du canevas « Outil de Marc · style graphique et maquettes », page « M6b Supprimer une ligne · maquette v1 »), à partir de la fiche `design-system/ecrans/M6b-supprimer-une-ligne.md` et du wireframe v2 (Objectif 1, page 12). Audit du PDF le 07/12 : 4 planches présentes, libellés conformes à la fiche, bouton de suppression en `couleur-erreur`, focus sur « Annuler ».
**Appareil** : téléphone uniquement (390 × 844), fenêtre ancrée en bas au-dessus de M6. Pas de planche desktop (sur PC : D3).

**Planches** :
1. M6b Supprimer une ligne · 1 · normal, focus sur Annuler
2. M6b Supprimer une ligne · 2 · dernière ligne (« C'est la dernière ligne : la commande sera vide. »)
3. M6b Supprimer une ligne · 3 · focus sur Supprimer la ligne
4. M6b Supprimer une ligne · 4 · thème sombre

**Composants utilisés** : fenêtre de dialogue (téléphone), titre, message (conséquence écrite), bouton de suppression, bouton secondaire ; en fond, M6 sous `couleur-voile`.

**Manques signalés au style guide** : style d'une action destructrice : traité (bouton de suppression, décision du 04/12, style-guide.md section 6).

**Checklists** : M6b-supprimer-une-ligne-checklists.md (04/12). RGAA : conforme, focus et annonces à vérifier en semaine 6. RGPD : conforme ou sans objet.

## Écran M7 : confirmation d'enregistrement

**Fichier** : M7-confirmation-d-enregistrement.pdf (4 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « M7 Confirmation d'enregistrement · maquette v1 »), à partir de la fiche `design-system/ecrans/M7-confirmation-d-enregistrement.md` et du wireframe v2 (Objectif 1, page 13). Audit du PDF le 07/12 : premier export refusé (bouton de la planche 3 rétréci par le focus, icône hors connexion écrasée), corrigé sur le canevas ; second export conforme.
**Appareil** : téléphone uniquement (390 × 844). Pas de planche desktop.

**Planches** :
1. M7 Confirmation d'enregistrement · 1 · avec connexion (« Commande synchronisée »)
2. M7 Confirmation d'enregistrement · 2 · hors connexion (« Enregistrée sur le téléphone… »)
3. M7 Confirmation d'enregistrement · 3 · focus (« + Nouvelle commande », « Retour à l'accueil », interrupteur)
4. M7 Confirmation d'enregistrement · 4 · thème sombre

L'état « la connexion revient pendant que M7 est affiché » a le même aspect que la planche 1 : seule l'annonce au lecteur d'écran change ; pas de planche dédiée.

**Composants utilisés** : en-tête mobile sans bouton retour, bloc de fin (icône ✓, message, état de synchronisation), encart « Hors connexion », bouton principal, bouton texte.

**Manques signalés au style guide** : aucun.

**Checklists** : M7-confirmation-d-enregistrement-checklists.md (07/12). RGAA : conforme ; annonce et focus à l'ouverture à vérifier en semaine 6. RGPD : conforme ou sans objet.

## Écran M3 : choisir le garage

**Fichier** : M3-choisir-le-garage.pdf (7 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « M3 Choisir le garage · maquette v1 »), à partir de la fiche `design-system/ecrans/M3-choisir-le-garage.md` et du wireframe v2 (Objectif 1, page 7). Audit du PDF le 07/12 : premier export refusé (planche 4 affichait encore la liste des garages), corrigé ; second export conforme.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. M3 Choisir le garage · 1 · normal, focus sur la recherche
2. M3 Choisir le garage · 2 · recherche en cours
3. M3 Choisir le garage · 3 · aucun résultat
4. M3 Choisir le garage · 4 · aucun garage enregistré
5. M3 Choisir le garage · 5 · depuis Changer (M4)
6. M3 Choisir le garage · 6 · focus
7. M3 Choisir le garage · 7 · thème sombre

**Composants utilisés** : en-tête mobile, texte d'étape, liste de garages (champ de recherche, lignes de garage), bouton secondaire, message d'écran.
**Manques signalés au style guide** : aucun.
**Checklists** : M3-choisir-le-garage-checklists.md (07/12).

## Écran M3b : ajouter un nouveau garage

**Fichier** : M3b-ajouter-un-nouveau-garage.pdf (6 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « M3b Ajouter un nouveau garage · maquette v1 »), à partir de la fiche `design-system/ecrans/M3b-ajouter-un-nouveau-garage.md` et du wireframe v2 (Objectif 1, page 8). Audit du PDF le 07/12 : premier export refusé (notes « Clavier téléphone / email » du wireframe affichées comme texte d'interface), corrigé ; second export conforme.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. M3b Ajouter un nouveau garage · 1 · saisie (cas A)
2. M3b Ajouter un nouveau garage · 2 · nom prérempli
3. M3b Ajouter un nouveau garage · 3 · nom manquant (cas B), message « Nom du garage : remplissez ce champ. »
4. M3b Ajouter un nouveau garage · 4 · email mal écrit
5. M3b Ajouter un nouveau garage · 5 · nom déjà enregistré
6. M3b Ajouter un nouveau garage · 6 · thème sombre

**Composants utilisés** : en-tête mobile, formulaire garage (champs de formulaire, champ en erreur, mention d'information), message d'écran, bouton principal, bouton secondaire.
**Manques signalés au style guide** : aucun.
**Checklists** : M3b-ajouter-un-nouveau-garage-checklists.md (07/12).

## Écran G1 : garages (PC)

**Fichier** : G1-garages.pdf (8 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « G1 Garages (PC) · maquette v1 »), à partir de la fiche `design-system/ecrans/G1-garages.md`. Pas de wireframe (écran décidé le 07/12) ; modèles : D2, D3 et M3b. Audit du PDF le 07/12 : conforme ; remarque : le titre de page est dans le contenu et pas dans le bandeau à côté de « Outil du commercial » (composants.md, en-tête PC), à harmoniser avec D1 à D4 quand ils seront maquettés.
**Appareil** : PC uniquement (1280 × 800). Pas de planche téléphone.

**Planches** :
1. G1 Garages · 1 · liste
2. G1 Garages · 2 · fenêtre Modifier le garage (G1b)
3. G1 Garages · 3 · G1b, email mal écrit
4. G1 Garages · 4 · effacer les coordonnées (G1c, garage avec historique)
5. G1 Garages · 5 · supprimer le garage (G1c, sans historique)
6. G1 Garages · 6 · coordonnées effacées
7. G1 Garages · 7 · focus (« ✎ Modifier », lien du menu)
8. G1 Garages · 8 · thème sombre

**Composants utilisés** : en-tête PC, menu principal PC (6 liens), tableau de données, bouton texte, message de champ, fenêtre de dialogue (PC), formulaire garage, champ en erreur, bouton principal, bouton secondaire, bouton de suppression.
**Manques signalés au style guide** : la page active du menu PC est soulignée en `couleur-principale` sur le bandeau (trait de 4 px) : aspect non décrit en section 6 (« Lien de menu : page active, gras et trait ») ; à confirmer.
**Checklists** : G1-garages-checklists.md (07/12).

## Écran M2 : accueil commun

**Fichier** : M2-accueil.pdf (5 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « M2 Accueil commun · maquette v1 »), à partir de la fiche `design-system/ecrans/M2-accueil.md` et du wireframe v2 (Objectif 1, page 6). Audit du PDF le 07/12 : conforme ; textes des blocs vides validés par Jimmy le 07/12.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. M2 Accueil · 1 · normal, avec connexion
2. M2 Accueil · 2 · hors connexion
3. M2 Accueil · 3 · rien à saisir, aucune demande
4. M2 Accueil · 4 · focus
5. M2 Accueil · 5 · thème sombre

**Composants utilisés** : en-tête mobile sans bouton retour, encart « Hors connexion », blocs de compteurs d'accueil, bouton secondaire, état de synchronisation, bloc d'accès rapide (deux boutons jaunes identiques, « + Nouvelle demande de prix » en bas).
**Manques signalés au style guide** : aucun.
**Checklists** : M2-accueil-checklists.md (07/12).

## Écran M1 : déverrouiller l'application (= N1, P1)

**Fichier** : M1-deverrouiller.pdf (11 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « M1 Déverrouiller · maquette v1 »), à partir de la fiche `design-system/ecrans/M1-deverrouiller.md` et du wireframe v3 (Objectif 1, page 5). Audit du PDF le 07/12 : un premier export montrait les icônes des messages sur deux lignes tassées (planches 5 à 7), corrigé sur le canevas et réexporté ; conforme. Remarque : le nom de l'outil diffère entre téléphone (« [nom de l'outil] ») et PC (« Outil du commercial », composants.md), à harmoniser quand le nom sera choisi.
**Appareil** : téléphone (390 × 844, planches 1 à 9) et PC (1280 × 800, planches 10 et 11).

**Planches** :
1. M1 Déverrouiller · 1 · empreinte (téléphone)
2. M1 Déverrouiller · 2 · saisie du code
3. M1 Déverrouiller · 3 · code faux
4. M1 Déverrouiller · 4 · trop d'essais
5. M1 Déverrouiller · 5 · code oublié, lien envoyé
6. M1 Déverrouiller · 6 · code oublié, hors connexion
7. M1 Déverrouiller · 7 · nouveau code, codes différents
8. M1 Déverrouiller · 8 · focus
9. M1 Déverrouiller · 9 · thème sombre
10. P1 Déverrouiller (PC) · 10 · saisie du code
11. P1 Déverrouiller (PC) · 11 · code faux

**Composants utilisés** : panneau de déverrouillage (champ code, pavé numérique, bouton principal), bouton texte, message d'écran, interrupteur de thème ; en-tête PC sans menu.
**Manques signalés au style guide** : avant le déverrouillage, l'écran du téléphone n'a pas de bandeau sombre (l'interrupteur de thème est sur le fond, en `couleur-texte`) ; à confirmer en section 6 (« Bandeau du haut »).
**Checklists** : M1-deverrouiller-checklists.md (07/12).

## Écran D1 : récapitulatif du soir, par fournisseur (PC)

**Fichier** : D1-recapitulatif-du-soir.pdf (7 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « D1 Récapitulatif du soir (PC) · maquette v1 »), à partir de la fiche `design-system/ecrans/D1-recapitulatif-du-soir.md` et du wireframe v3 (Objectif 1, page 14). Audit du PDF le 07/12 : conforme (lien actif du menu corrigé avant l'export : il passait sur deux lignes en gras).
**Appareil** : PC uniquement (1280 × 800). Pas de planche téléphone (équivalent : bloc « Ce soir » de M2).

**Planches** :
1. D1 Récapitulatif du soir · 1 · normal
2. D1 Récapitulatif du soir · 2 · en cours, un fournisseur à 0
3. D1 Récapitulatif du soir · 3 · rien à saisir ce soir
4. D1 Récapitulatif du soir · 4 · hors connexion
5. D1 Récapitulatif du soir · 5 · focus (lien du menu, « Ouvrir »)
6. D1 Récapitulatif du soir · 6 · thème sombre
7. D1 Récapitulatif du soir · 7 · téléphone pas synchronisé aujourd'hui

**Composants utilisés** : en-tête PC (titre de page dans le contenu, décision du 07/12), menu principal PC (6 liens), encart « Hors connexion », état de synchronisation, avancement écrit (barre d'avancement + texte), cartes fournisseur (récapitulatif, vide), bouton secondaire, message.
**Manques signalés au style guide** : la barre d'avancement n'a pas de ligne en section 6 ; proposition appliquée : contour `bordure-forte` `couleur-texte`, fond `couleur-surface`, remplissage `couleur-texte` (pas de jaune, réservé aux actions principales), 16 px de haut ; à confirmer.
**Checklists** : D1-recapitulatif-du-soir-checklists.md (07/12).

## Écran D2 : détail d'un fournisseur (PC)

**Fichier** : D2-detail-d-un-fournisseur.pdf (7 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « D2 Détail d'un fournisseur (PC) · maquette v1 »), à partir de la fiche `design-system/ecrans/D2-detail-d-un-fournisseur.md` et du wireframe v3 (Objectif 1, page 15). Audit du PDF le 07/12 : un premier export montrait le lien actif du menu sur deux lignes, corrigé sur le canevas et réexporté ; conforme. Colonne « Date », « Remettre à saisir » sans confirmation, bouton inactif avec raison et focus après action validés par Jimmy le 07/12.
**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. D2 Détail d'un fournisseur · 1 · normal, deux lignes cochées
2. D2 Détail d'un fournisseur · 2 · aucune ligne cochée
3. D2 Détail d'un fournisseur · 3 · après « Marquer comme saisies »
4. D2 Détail d'un fournisseur · 4 · après « Remettre à saisir »
5. D2 Détail d'un fournisseur · 5 · fournisseur terminé
6. D2 Détail d'un fournisseur · 6 · focus (case, « Ouvrir le site… », « Remettre à saisir »)
7. D2 Détail d'un fournisseur · 7 · thème sombre

**Composants utilisés** : en-tête PC, menu principal PC, bouton texte, bouton secondaire, tableau de données (sélection et action groupée), case à cocher (dont « Tout sélectionner »), barre d'actions, bouton principal (inactif avec raison), message de champ, message d'écran (succès).
**Manques signalés au style guide** : la case à cocher n'a pas de ligne en section 6 ; proposition appliquée : case de 24 px, bordure `bordure-forte` `couleur-texte`, cochée en fond `couleur-texte` avec coche `couleur-surface`, zone cliquable de 48 px ; le message d'écran de succès (✓, bordure `couleur-texte`, icône `couleur-succes`) n'est pas décrit (seuls ℹ et ⚠ le sont) ; à confirmer.
**Checklists** : D2-detail-d-un-fournisseur-checklists.md (07/12).

## Écran D3 : modifier ou supprimer une ligne (PC, fenêtres de dialogue)

**Fichier** : D3-modifier-ou-supprimer-une-ligne.pdf (7 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « D3 Modifier ou supprimer une ligne (PC) · maquette v1 »), à partir de la fiche `design-system/ecrans/D3-modifier-ou-supprimer-une-ligne.md` et du wireframe v3 (Objectif 1, page 16). Audit du PDF le 07/12 : conforme.
**Appareil** : PC uniquement (1280 × 800), D2 en fond sous `couleur-voile`.

**Planches** :
1. D3 Modifier ou supprimer · 1 · Modifier la ligne
2. D3 Modifier ou supprimer · 2 · référence changée, inconnue
3. D3 Modifier ou supprimer · 3 · quantité à zéro
4. D3 Modifier ou supprimer · 4 · ligne déplacée vers Fournisseur 2
5. D3 Modifier ou supprimer · 5 · Supprimer cette ligne ? (focus sur « Annuler »)
6. D3 Modifier ou supprimer · 6 · dernière ligne de la commande
7. D3 Modifier ou supprimer · 7 · thème sombre

**Composants utilisés** : fenêtre de dialogue (PC), champ de formulaire (référence, en chasse fixe), sélecteur de quantité (en erreur), boutons radio, message d'écran (⚠), message de champ (✓) avec bouton texte, bouton principal (inactif avec raison), bouton secondaire, bouton de suppression.
**Manques signalés au style guide** : la fenêtre de dialogue sur PC n'a pas de ligne en section 6 (seule la version téléphone y est) ; proposition appliquée : centrée, largeur 560 à 620 px, fond `couleur-surface`, bordure `bordure-forte`, boutons côte à côte à droite, « Annuler » à gauche du bouton d'action ; à confirmer.
**Checklists** : D3-modifier-ou-supprimer-une-ligne-checklists.md (07/12).

## Écran D4 : fin de soirée, tout est saisi (PC)

**Fichier** : D4-fin-de-soiree.pdf (3 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « D4 Fin de soirée (PC) · maquette v1 »), à partir de la fiche `design-system/ecrans/D4-fin-de-soiree.md` et du wireframe v3 (Objectif 1, page 17). Audit du PDF le 07/12 : conforme.
**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. D4 Fin de soirée · 1 · tout est saisi
2. D4 Fin de soirée · 2 · focus (« Voir l'historique des soirées », « Ouvrir »)
3. D4 Fin de soirée · 3 · thème sombre

**Composants utilisés** : en-tête PC, menu principal PC, bloc de fin (PC) avec le temps de saisie, bouton texte, avancement écrit (terminé), cartes fournisseur (vides), bouton secondaire.
**Manques signalés au style guide** : aucun nouveau (barre d'avancement et bloc de fin PC déjà relevés en D1 et D2).
**Checklists** : D4-fin-de-soiree-checklists.md (07/12).

## Écran R1 : réglages (PC)

**Fichier** : R1-reglages.pdf (8 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « R1 Réglages (PC) · maquette v1 »), à partir de la fiche `design-system/ecrans/R1-reglages.md` (pas de wireframe). Audit du PDF le 07/12 : conforme.
**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. R1 Réglages · 1 · page
2. R1 Réglages · 2 · changer le code, codes différents
3. R1 Réglages · 3 · modifier l'email
4. R1 Réglages · 4 · email en attente de confirmation
5. R1 Réglages · 5 · historique vide
6. R1 Réglages · 6 · hors connexion
7. R1 Réglages · 7 · thème sombre
8. R1 Réglages · 8 · supprimer une soirée
9. R1 Réglages · 9 · bas de page, demandes sans réponse et temps de contrôle (ajoutée le 07/12 ; PDF de R1 réexporté avec les deux sections et audité le 07/12 : conforme)

**Composants utilisés** : en-tête PC avec le bouton-icône « Réglages » (page active), sections (titre de niveau 2), bouton secondaire (dont inactif avec raison), bouton texte, tableau de données (historique), fenêtre de dialogue (PC), champs masqués et champ email, message de champ, encart « Hors connexion ».
**Engrenage dans l'en-tête** : ajouté le 07/12 sur le canevas à toutes les planches de D1 à D4 et de G1 (liens du menu de G1 aussi gardés sur une ligne) ; PDF de ces cinq écrans réexportés le 07/12 et audités : conformes.
**Manques signalés au style guide** : marque de page active sur un bouton-icône du bandeau (trait jaune de 4 px sous l'icône, comme les liens du menu) ; à confirmer.
**Checklists** : R1-reglages-checklists.md (07/12).

## Écran N3 : choisir le garage (demande de prix)

**Fichier** : N3-choisir-le-garage-demande.pdf (7 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « N3 Choisir le garage (demande) · maquette v1 »), reprise des planches de M3 (titre « Nouvelle demande · Garage », « Étape 1 sur 2 »), à partir de la fiche `design-system/ecrans/N3-choisir-le-garage-demande.md` et du wireframe v3 (Objectif 2, page 7). Audit du PDF le 07/12 : conforme (titre sur deux lignes dans le bandeau, comme M3).
**Appareil** : téléphone uniquement (390 × 844).

**Planches** : les sept planches de M3 (normal, recherche en cours, aucun résultat, aucun garage enregistré, depuis « Changer » en N4 ou T4, focus, thème sombre).
**Composants utilisés** : comme M3.
**Checklists** : N3-choisir-le-garage-demande-checklists.md (07/12).

## Écran N4 : saisir la demande de prix

**Fichier** : N4-saisir-la-demande.pdf (7 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « N4 Saisir la demande · maquette v1 »), à partir de la fiche `design-system/ecrans/N4-saisir-la-demande.md` et du wireframe v3 (Objectif 2, page 8). Audit du PDF le 07/12 : conforme.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. N4 Saisir la demande · 1 · normal, focus sur Référence
2. N4 Saisir la demande · 2 · sans référence
3. N4 Saisir la demande · 3 · rien de rempli
4. N4 Saisir la demande · 4 · urgente, quantité 1
5. N4 Saisir la demande · 5 · hors connexion
6. N4 Saisir la demande · 6 · focus (« + », interrupteur, « Enregistrer la demande »)
7. N4 Saisir la demande · 7 · thème sombre

**Composants utilisés** : en-tête mobile, texte d'étape, rappel du garage avec « Changer », champ de formulaire (référence), sélecteur de quantité (vide), zone de texte (note), interrupteur libellé (« Demande urgente », état écrit), message (ℹ), message d'écran (⚠), bouton principal, encart « Hors connexion ».
**Manques signalés au style guide** : l'interrupteur libellé n'a pas de ligne en section 6 ; proposition appliquée : rail de 52 × 32 px bordé `couleur-texte`, plein `couleur-texte` quand il est activé, état « Oui » / « Non » écrit à gauche, zone tactile sur toute la ligne ; à confirmer.
**Checklists** : N4-saisir-la-demande-checklists.md (07/12).

## Écran N5 : confirmation d'enregistrement (demande de prix)

**Fichier** : N5-confirmation-demande.pdf (5 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « N5 Confirmation (demande) · maquette v1 »), à partir de la fiche `design-system/ecrans/N5-confirmation-demande.md` et du wireframe v3 (Objectif 2, page 9). Audit du PDF le 07/12 : conforme. Planche 3 corrigée le 07/12 (« statut « À traiter » » au lieu de « À compléter »), réexportée et auditée : conforme.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. N5 Confirmation · 1 · avec connexion
2. N5 Confirmation · 2 · hors connexion, urgente
3. N5 Confirmation · 3 · sans référence (À compléter)
4. N5 Confirmation · 4 · focus
5. N5 Confirmation · 5 · thème sombre, urgente

**Composants utilisés** : en-tête mobile sans ←, bloc de fin (téléphone), étiquette « URGENT », message (ℹ), bouton principal, bouton texte, encart « Hors connexion ».
**Checklists** : N5-confirmation-demande-checklists.md (07/12).

## Écran T1 : liste des demandes de prix

**Fichier** : T1-liste-des-demandes.pdf (6 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « T1 Liste des demandes · maquette v1 »), à partir de la fiche `design-system/ecrans/T1-liste-des-demandes.md` et du wireframe v3 (Objectif 2, page 10). Audit du PDF le 07/12 : conforme.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. T1 Liste des demandes · 1 · à traiter
2. T1 Liste des demandes · 2 · répondues
3. T1 Liste des demandes · 3 · non disponibles, onglet vide
4. T1 Liste des demandes · 4 · hors connexion
5. T1 Liste des demandes · 5 · focus (onglet, ligne)
6. T1 Liste des demandes · 6 · thème sombre

**Composants utilisés** : en-tête mobile, onglets, liste des demandes, lignes de demande, étiquettes « URGENT » et « À COMPLÉTER », message, encart « Hors connexion ».
**Manques signalés au style guide** : les onglets n'ont pas de ligne en section 6 ; proposition appliquée : actif en gras avec un trait de 4 px en `couleur-texte` (pas de jaune sur fond clair), inactif en `couleur-texte-2` ; à confirmer.
**Checklists** : T1-liste-des-demandes-checklists.md (07/12).

## Écran T2 : détail d'une demande de prix

**Fichier** : T2-detail-d-une-demande.pdf (7 pages ; exporté le 07/12, audité : conforme, planche 3 avec « statut « À traiter » »). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « T2 Détail d'une demande · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/T2-detail-d-une-demande.md` et du wireframe v3 (Objectif 2, page 11).
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. T2 Détail d'une demande · 1 · cas A, coordonnées renseignées
2. T2 Détail d'une demande · 2 · cas B, coordonnées absentes
3. T2 Détail d'une demande · 3 · sans référence (À compléter)
4. T2 Détail d'une demande · 4 · hors connexion
5. T2 Détail d'une demande · 5 · focus
6. T2 Détail d'une demande · 6 · thème sombre
7. T2 Détail d'une demande · 7 · demande répondue (Remettre à traiter)

**Composants utilisés** : en-tête mobile, fiche demande (paires libellé / valeur), étiquettes, boutons de contact (secondaires, dont inactifs avec raison), bouton texte, bouton principal, encart « Hors connexion ».
**Checklists** : T2-detail-d-une-demande-checklists.md (07/12).

## Écran T3 : enregistrer la réponse

**Fichier** : T3-enregistrer-la-reponse.pdf (6 pages, une par planche ; exporté le 07/12 du canevas « Outil de Marc · style graphique et maquettes », page « T3 Enregistrer la réponse · maquette v1 »), à partir de la fiche `design-system/ecrans/T3-enregistrer-la-reponse.md` et du wireframe v3 (Objectif 2, page 12). Audit du PDF le 07/12 : conforme. Retour sur T1 avec « Réponse enregistrée : … » et « € » après le prix validés par Jimmy le 07/12.
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. T3 Enregistrer la réponse · 1 · aucun choix
2. T3 Enregistrer la réponse · 2 · cas A, pièce disponible
3. T3 Enregistrer la réponse · 3 · cas A, prix manquant
4. T3 Enregistrer la réponse · 4 · cas B, pièce non disponible
5. T3 Enregistrer la réponse · 5 · focus
6. T3 Enregistrer la réponse · 6 · thème sombre

**Composants utilisés** : en-tête mobile, rappel, boutons radio, champ prix (en erreur), message de champ, bouton principal (inactif avec raison).
**Checklists** : T3-enregistrer-la-reponse-checklists.md (07/12).

## Écran T4 : compléter ou modifier une demande

**Fichier** : T4-completer-ou-modifier.pdf (5 pages ; exporté le 07/12, audité : conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « T4 Compléter ou modifier · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/T4-completer-ou-modifier.md` et du wireframe v3 (Objectif 2, page 13).
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. T4 Compléter ou modifier · 1 · demande à compléter
2. T4 Compléter ou modifier · 2 · référence ajoutée
3. T4 Compléter ou modifier · 3 · rien de rempli
4. T4 Compléter ou modifier · 4 · focus (Changer, Annuler)
5. T4 Compléter ou modifier · 5 · thème sombre

**Composants utilisés** : ceux de N4, message ℹ en tête, bouton texte « Annuler ».
**Checklists** : T4-completer-ou-modifier-checklists.md (07/12).

## Écran T5 : tout est traité

**Fichier** : T5-tout-est-traite.pdf (4 pages ; exporté le 07/12, audité : conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « T5 Tout est traité · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/T5-tout-est-traite.md` et du wireframe v3 (Objectif 2, page 14).
**Appareil** : téléphone uniquement (390 × 844).

**Planches** :
1. T5 Tout est traité · 1 · normal
2. T5 Tout est traité · 2 · hors connexion
3. T5 Tout est traité · 3 · focus
4. T5 Tout est traité · 4 · thème sombre

**Composants utilisés** : en-tête mobile, onglets, bloc de fin (téléphone), bouton texte, encart « Hors connexion ».
**Checklists** : T5-tout-est-traite-checklists.md (07/12).

## Écran C1 : commissions du mois (PC)

**Fichier** : C1-commissions-du-mois.pdf (6 pages ; exporté le 07/12, audité : conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C1 Commissions du mois (PC) · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/C1-commissions-du-mois.md` et du wireframe v3 (Objectif 3, page 6).
**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C1 Commissions du mois · 1 · normal
2. C1 Commissions du mois · 2 · mois contrôlé
3. C1 Commissions du mois · 3 · aucun relevé ce mois-ci
4. C1 Commissions du mois · 4 · hors connexion
5. C1 Commissions du mois · 5 · focus
6. C1 Commissions du mois · 6 · thème sombre
7. C1 Commissions du mois · 7 · relevé contrôlé hors de l'outil (ajoutée le 07/12 avec C3b ; PDF réexporté, 7 pages, conforme)

**Composants utilisés** : en-tête PC (« Commissions » actif), boutons texte de mois, cartes fournisseur (relevé), boutons secondaires, encart « Hors connexion ».
**Checklists** : C1-commissions-du-mois-checklists.md (07/12).

## Écran C2 : ajouter un relevé (PC)

**Fichier** : C2-ajouter-un-releve.pdf (9 pages, exporté le 07/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C2 Ajouter un relevé (PC) · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/C2-ajouter-un-releve.md` et du wireframe v3 (Objectif 3, page 7).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C2 Ajouter un relevé · 1 · ouvert depuis C1
2. C2 Ajouter un relevé · 2 · fichier choisi
3. C2 Ajouter un relevé · 3 · lecture en cours
4. C2 Ajouter un relevé · 4 · fichier refusé
5. C2 Ajouter un relevé · 5 · relevé à remplacer
6. C2 Ajouter un relevé · 6 · relevé déjà contrôlé
7. C2 Ajouter un relevé · 7 · hors connexion
8. C2 Ajouter un relevé · 8 · focus
9. C2 Ajouter un relevé · 9 · thème sombre

**Composants utilisés** : en-tête PC (« Commissions » actif), listes déroulantes, zone de dépôt de fichier, encart d'information, boutons secondaire et principal, fenêtre de dialogue, encart « Hors connexion ».
**Checklists** : C2-ajouter-un-releve-checklists.md (07/12).

## Écran C3 : vérifier les lignes lues (PC)

**Fichier** : C3-verifier-les-lignes-lues.pdf (8 pages, exporté le 07/12, vérifié conforme ; planche 5 corrigée avant export : « Ce n'est pas le bon fichier » inactif pendant la comparaison). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C3 Vérifier les lignes lues (PC) · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/C3-verifier-les-lignes-lues.md` et du wireframe v3 (Objectif 3, page 8).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C3 Vérifier les lignes lues · 1 · normal
2. C3 Vérifier les lignes lues · 2 · totaux différents
3. C3 Vérifier les lignes lues · 3 · relevé sans total
4. C3 Vérifier les lignes lues · 4 · relevé long (défilement)
5. C3 Vérifier les lignes lues · 5 · comparaison en cours
6. C3 Vérifier les lignes lues · 6 · hors connexion
7. C3 Vérifier les lignes lues · 7 · focus
8. C3 Vérifier les lignes lues · 8 · thème sombre
9. C3 Vérifier les lignes lues · 9 · fournisseur sans règle (ajoutée le 08/12 avec C10 ; PDF réexporté, 9 pages, conforme)

**Composants utilisés** : en-tête PC (« Commissions » actif), tableau de données en lecture seule avec totaux, message d'alerte, bouton texte, boutons secondaire et principal, encart « Hors connexion ».
**Checklists** : C3-verifier-les-lignes-lues-checklists.md (07/12).

## Écran C3b : relevé illisible ou incomplet (PC)

**Fichier** : C3b-releve-illisible.pdf (8 pages, exporté le 08/12, vérifié conforme ; premier export du 07/12 refusé : « ? » seul sur une ligne dans le titre de la fenêtre, planche 5, corrigé par une espace insécable). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C3b Relevé illisible (PC) · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/C3b-releve-illisible.md` et du wireframe v3 (Objectif 3, page 9). PDF à exporter sous le nom C3b-releve-illisible.pdf.

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C3b Relevé illisible · 1 · fichier illisible
2. C3b Relevé illisible · 2 · fichier incomplet
3. C3b Relevé illisible · 3 · colonnes introuvables
4. C3b Relevé illisible · 4 · lecture incorrecte signalée
5. C3b Relevé illisible · 5 · contrôlé hors de l'outil (confirmation)
6. C3b Relevé illisible · 6 · hors connexion
7. C3b Relevé illisible · 7 · focus
8. C3b Relevé illisible · 8 · thème sombre

**Composants utilisés** : en-tête PC (« Commissions » actif), bloc d'erreur bloquante, bouton texte, boutons secondaire et principal, fenêtre de dialogue, encart « Hors connexion ».
**Checklists** : C3b-releve-illisible-checklists.md (07/12).

## Écran C4 : rapport du relevé (PC)

**Fichier** : C4-rapport-du-releve.pdf (9 pages, exporté le 08/12, vérifié conforme ; réexporté le 08/12 avec le statut « Réglé », conforme ; « Voir » agrandi à 48 px et annonce du filtre ajoutés avant export). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C4 Rapport du relevé (PC) · maquette v1 » (07/12), à partir de la fiche `design-system/ecrans/C4-rapport-du-releve.md` et du wireframe v3 (Objectif 3, page 10).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C4 Rapport du relevé · 1 · écarts seulement (ouverture)
2. C4 Rapport du relevé · 2 · toutes les lignes
3. C4 Rapport du relevé · 3 · écarts en cours de traitement
4. C4 Rapport du relevé · 4 · tous les écarts traités
5. C4 Rapport du relevé · 5 · aucun écart
6. C4 Rapport du relevé · 6 · relevé contrôlé (consultation)
7. C4 Rapport du relevé · 7 · hors connexion
8. C4 Rapport du relevé · 8 · focus
9. C4 Rapport du relevé · 9 · thème sombre

**Composants utilisés** : en-tête PC (« Commissions » actif), résumé des écarts, filtre en boutons radio, tableau de données avec résultat et « Voir », message, bouton principal, encart « Hors connexion ».
**Checklists** : C4-rapport-du-releve-checklists.md (07/12).

## Écran C5 : détail d'un écart (PC)

**Fichier** : C5-detail-d-un-ecart.pdf (10 pages, réexporté le 08/12 avec le statut « Réglé », vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C5 Détail d'un écart (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C5-detail-d-un-ecart.md` et du wireframe v3 (Objectif 3, page 11).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C5 Détail d'un écart · 1 · cas A, commission différente
2. C5 Détail d'un écart · 2 · cas B, commande absente du relevé
3. C5 Détail d'un écart · 3 · cas C, ligne inconnue
4. C5 Détail d'un écart · 4 · réclamé
5. C5 Détail d'un écart · 5 · non fondé (annulable)
6. C5 Détail d'un écart · 6 · relevé contrôlé (seul « Réglé » possible ; corrigée le 08/12)
7. C5 Détail d'un écart · 7 · hors connexion
8. C5 Détail d'un écart · 8 · focus
9. C5 Détail d'un écart · 9 · thème sombre
10. C5 Détail d'un écart · 10 · réglé (ajoutée le 08/12)

**Composants utilisés** : en-tête PC (« Commissions » actif), lien retour, paires libellé / valeur, blocs d'information, boutons secondaire et principal, encart « Hors connexion ».
**Checklists** : C5-detail-d-un-ecart-checklists.md (08/12).

## Écran C5b : marquer un écart « Non fondé » (PC, fenêtre de dialogue)

**Fichier** : C5b-marquer-non-fonde.pdf (5 pages, exporté le 08/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C5b Marquer « Non fondé » (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C5b-marquer-non-fonde.md` et du wireframe v3 (Objectif 3, page 12).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C5b Marquer « Non fondé » · 1 · cas A (focus sur Annuler)
2. C5b Marquer « Non fondé » · 2 · cas B
3. C5b Marquer « Non fondé » · 3 · cas C
4. C5b Marquer « Non fondé » · 4 · après confirmation (retour à C5)
5. C5b Marquer « Non fondé » · 5 · thème sombre

**Composants utilisés** : fenêtre de dialogue, boutons secondaire et principal, message.
**Checklists** : C5b-marquer-non-fonde-checklists.md (08/12).

## Écran C6 : réclamer l'écart (PC, fenêtre de dialogue)

**Fichier** : C6-reclamer-l-ecart.pdf (6 pages, exporté le 08/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C6 Réclamer l'écart (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C6-reclamer-l-ecart.md` et du wireframe v3 (Objectif 3, page 13).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C6 Réclamer l'écart · 1 · coordonnées connues (focus)
2. C6 Réclamer l'écart · 2 · téléphone non renseigné
3. C6 Réclamer l'écart · 3 · email non renseigné
4. C6 Réclamer l'écart · 4 · email incomplet (erreur)
5. C6 Réclamer l'écart · 5 · après confirmation (retour à C5)
6. C6 Réclamer l'écart · 6 · thème sombre

**Composants utilisés** : fenêtre de dialogue, champ de formulaire, boutons secondaire et principal, message.
**Checklists** : C6-reclamer-l-ecart-checklists.md (08/12).

## Écran C7 : liste des écarts par fournisseur (PC)

**Fichier** : C7-liste-des-ecarts.pdf (9 pages, exporté le 08/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C7 Liste des écarts (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C7-liste-des-ecarts.md` et du wireframe v3 (Objectif 3, page 14).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C7 Liste des écarts · 1 · à vérifier (ouverture)
2. C7 Liste des écarts · 2 · réclamés
3. C7 Liste des écarts · 3 · après « Réglé » (annulable)
4. C7 Liste des écarts · 4 · réglés
5. C7 Liste des écarts · 5 · non fondés
6. C7 Liste des écarts · 6 · filtre sans résultat
7. C7 Liste des écarts · 7 · hors connexion
8. C7 Liste des écarts · 8 · focus
9. C7 Liste des écarts · 9 · thème sombre

**Composants utilisés** : en-tête PC (« Écarts » actif), listes déroulantes, onglets, tableau de données, bouton secondaire, message avec « Annuler », encart « Hors connexion ».
**Checklists** : C7-liste-des-ecarts-checklists.md (08/12).

## Écran C8 : relevé contrôlé (PC, fenêtre de dialogue)

**Fichier** : C8-releve-controle.pdf (4 pages, exporté le 08/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C8 Relevé contrôlé (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C8-releve-controle.md` et du wireframe v3 (Objectif 3, page 15).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C8 Relevé contrôlé · 1 · confirmation (focus sur Annuler)
2. C8 Relevé contrôlé · 2 · après confirmation (retour à C4)
3. C8 Relevé contrôlé · 3 · dernier relevé du mois
4. C8 Relevé contrôlé · 4 · thème sombre

**Composants utilisés** : fenêtre de dialogue, boutons secondaire et principal, message avec lien.
**Checklists** : C8-releve-controle-checklists.md (08/12).

## Écran C9 : historique des relevés (PC)

**Fichier** : C9-historique-des-releves.pdf (6 pages, exporté le 08/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C9 Historique des relevés (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C9-historique-des-releves.md` et du wireframe v3 (Objectif 3, page 16).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C9 Historique des relevés · 1 · tous les fournisseurs
2. C9 Historique des relevés · 2 · filtré par fournisseur
3. C9 Historique des relevés · 3 · aucun relevé
4. C9 Historique des relevés · 4 · hors connexion
5. C9 Historique des relevés · 5 · focus
6. C9 Historique des relevés · 6 · thème sombre

**Composants utilisés** : en-tête PC (« Historique des relevés » actif), listes déroulantes, tableau de données, liens, encart « Hors connexion ».
**Checklists** : C9-historique-des-releves-checklists.md (08/12).

## Écran C10 : règles de commission (PC)

**Fichier** : C10-regles-de-commission.pdf (7 pages, exporté le 08/12, vérifié conforme). Version 1 sur le canevas « Outil de Marc · style graphique et maquettes », page « C10 Règles de commission (PC) · maquette v1 » (08/12), à partir de la fiche `design-system/ecrans/C10-regles-de-commission.md` et du wireframe v3 (Objectif 3, page 17).

**Appareil** : PC uniquement (1280 × 800).

**Planches** :
1. C10 Règles de commission · 1 · une règle manquante
2. C10 Règles de commission · 2 · taux modifié
3. C10 Règles de commission · 3 · taux invalide
4. C10 Règles de commission · 4 · règles enregistrées
5. C10 Règles de commission · 5 · hors connexion
6. C10 Règles de commission · 6 · focus
7. C10 Règles de commission · 7 · thème sombre

**Composants utilisés** : en-tête PC (« Règles de commission » actif), cartes, champs de formulaire, message, bouton principal, encart « Hors connexion ».
**Checklists** : C10-regles-de-commission-checklists.md (08/12).
