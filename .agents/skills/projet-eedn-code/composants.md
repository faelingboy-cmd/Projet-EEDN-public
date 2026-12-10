# Composants : Projet EEDN

Inventaire en atomic design, tiré des wireframes v2 et mis à jour avec les wireframes v3 du 07/12 (`docs/04-conception/wireframes/`) :
- Obj1 : `wireframes-objectif-1-v3.pdf` (écrans M et D, commandes)
- Obj2 : `wireframes-objectif-2-v3.pdf` (écrans N et T, demandes de prix)
- Obj3 : `wireframes-objectif-3-v3.pdf` (écrans P et C, commissions)

M1, N1 et P1 sont le même écran (déverrouillage) : on le note **M1**. M2 et N2 sont le même écran (accueil commun) : on le note **M2**.
Les valeurs (couleurs, tailles, focus) viennent de `style-guide.md` : aucune valeur ici.
États : seuls les états dessinés ou annotés dans les wireframes sont listés, plus « focus » (règle ci-dessous ; un exemple par composant à la page F de chaque PDF). Ce qui n'est pas dessiné est noté « à définir ».

## Atomes

| Composant | Rôle | Écrans | États |
| --- | --- | --- | --- |
| Bouton principal | Action principale de l'écran, fond `couleur-principale` (voir style-guide.md ; « fond foncé » n'était que la convention du wireframe), libellé qui dit ce qui va se passer | Tous | normal, focus |
| Bouton secondaire | Action secondaire (contour) | M2, M7, M6b, N5, T2, T4, D3, C2, C3, C3b, C5, C5b, C6, C8 | normal, focus, inactif avec la raison écrite (T2 cas B) |
| Bouton de suppression | Action définitive dans une fenêtre de confirmation (« Supprimer la ligne ») : bouton secondaire en `couleur-erreur` avec icône corbeille (style-guide.md, section 6) | M6b, D3, G1c | normal, focus |
| Bouton texte | Action discrète : « Changer », « Retour à l'accueil », « Voir », « Ajouter les coordonnées… », « Les lignes ne correspondent pas au PDF » (C3) ; zone tactile agrandie autour du texte | M4, M7, N4, N5, T2, T4, T5, C3, C4, C6, C7, D2 (« ← Récapitulatif du soir », « Remettre à saisir ») | normal, focus |
| Bouton-icône | Action sur une ligne (✎ modifier, corbeille supprimer), nom accessible complet ; zone tactile de 48 × 48 px autour de l'icône ; engrenage « Réglages » dans l'en-tête PC (décision du 07/12) | M6, en-tête PC (R1) | normal, focus, page active (trait jaune dessous) |
| Lien externe | Ouvre un site ou un fichier hors de l'outil, signalé dans le libellé (↗, « nouvel onglet », « Ouvrir le PDF ») | D2, C9 | normal, focus |
| Lien de menu | Entrée du menu principal PC | D1 à D4, C1 à C10, G1 | normal, page active (gras et trait), focus |
| Libellé | Nom visible au-dessus d'un champ ; « (obligatoire) », « (facultatif) » et unité écrits | Tous les formulaires | normal |
| Champ texte | Saisie courte, clavier adapté (texte, téléphone, email, numérique) | M3b, M4, N4, T3, T4, C10 | normal, focus, rempli, erreur (bordure `bordure-erreur` en `couleur-erreur` et icône ⚠, M3b cas B) |
| Champ code | Saisie masquée du code d'accès | M1 | normal, focus, erreur |
| Zone de texte | Note libre (micro du clavier utilisable) | N4, T4 | normal, focus, rempli |
| Liste déroulante | Choix dans une liste fermée (▾) | D3, C2, C7, C9 | normal, focus, ouverte à définir |
| Bouton radio | Un choix parmi plusieurs | M5, M6, T3, D3 (fournisseur de la ligne, décision du 07/12) | non coché, coché, focus |
| Case à cocher | Sélection de lignes dans un tableau ; case « Tout sélectionner » dans l'en-tête de colonne, qui ne coche que les lignes « À saisir » (décision du 07/12) | D2 | non cochée, cochée, focus, absente si ligne déjà saisie (—) |
| Interrupteur | Oui / non, état écrit à côté | N4, T4 | Oui, Non, focus |
| Interrupteur de thème | Bouton-icône du bandeau, en haut à droite : passe du thème clair (par défaut) au thème sombre ; icône lune ou soleil, nom accessible avec l'état écrit (« Thème sombre : désactivé / activé ») ; zone tactile de 48 × 48 px | Tous les écrans (bandeau téléphone et en-tête PC) ; ajouté le 03/12, pas encore dans les wireframes v2 | désactivé (clair), activé (sombre), focus |
| Étiquette | Statut ou marqueur écrit en toutes lettres | T1, T2 (URGENT, À COMPLÉTER), N5 (URGENT seulement, décision du 07/12) | URGENT (plein), À COMPLÉTER (pointillé), À VÉRIFIER |
| Icône | Appui visuel, jamais seule : ✓ ⚠ ℹ ⊘ 🔍 📞 ✉ ＋ ← › ↗ | Tous | décorative (le texte porte le sens) |
| Titre | Titre d'écran, de bloc (nom du fournisseur), de section ou de fenêtre | Tous | normal |
| Texte d'étape | « Étape n sur N » | M3, M4, M6, N3, N4 | normal |
| Barre d'avancement | Avancement, toujours doublée d'un texte (décision du 07/12) | D1 | partielle ; absente quand il n'y a rien à saisir |
| Touche de pavé | Chiffre ou effacement (⌫) | M1 téléphone | normal, appuyée à définir, focus |

## Molécules

| Composant | Composé de | Écrans | États |
| --- | --- | --- | --- |
| Champ de formulaire | Libellé + champ texte (ou zone de texte, ou liste déroulante) + message d'aide ou d'erreur | M1, M3b, M4, N4, T3, T4, D3, C2, C6, C10 | normal, focus, erreur : message sous le champ qui nomme le champ, le problème et la solution, focus sur le champ, message annoncé (M1, M3b cas B) |
| Champ de recherche | Libellé + champ texte + icône 🔍 ; la liste se filtre pendant la frappe | M3, N3 | vide, saisi, focus, aucun résultat (« Aucun garage ne correspond à « [texte] ». », M3) |
| Sélecteur de quantité | Libellé + bouton − (« Diminuer la quantité ») + champ numérique + bouton ＋ (« Augmenter la quantité ») | M4, N4, T4, D3 | normal, focus, minimum à définir ; vide (quantité non précisée, N4 et T4 : « + » met 1, « − » sur 1 revient à vide ; décision du 07/12) |
| Groupe de boutons radio | Intitulé + boutons radio (texte secondaire possible : réf. fournisseur) | M5, T3 | aucun choix, un choix, focus |
| Interrupteur libellé | Libellé + interrupteur + état écrit | N4, T4 | Oui, Non, focus |
| Zone de dépôt de fichier | Libellé + zone « Glissez le fichier » + bouton « choisir un fichier » + nom du fichier choisi | C2 | vide, fichier choisi, erreur (fichier refusé, bordure `couleur-erreur`), inactive (hors connexion, relevé contrôlé), focus, survol à définir |
| Message | Icône + texte, annoncé aux lecteurs d'écran | M1, M2, M4, M5, M6 (« Ligne supprimée »), M7, N4, N5, T4, T5, D4, C2, C3 (alerte des totaux, « Comparaison … en cours »), C3b, C5, C7 (« Écart marqué « Réglé » » avec « Annuler ») (« Écart marqué Non fondé »), C8, C10 | information (ℹ), alerte / erreur (⚠), succès (✓), hors connexion (⊘) |
| État de synchronisation | Texte « Dernière synchronisation : [date] [heure] » ou « Enregistrée sur le téléphone… / synchronisée » | M2, M7, N5, D1, D4 | hors connexion, synchronisé |
| Rappel du garage | Nom du garage + bouton texte « Changer » (ouvre la liste de garages, puis revient) | M4, M6, N4, T4 | normal, focus sur « Changer » ; variante sans « Changer », avec la date (M6) |
| Ligne de garage | Nom du garage + › ; toute la ligne est cliquable | M3, N3 | normal, focus, garage actuel marqué « (actuel) » (depuis « Changer ») |
| Ligne de commande | Réf. · qté · fournisseur (+ boutons-icônes au résumé) | M4, M6 | lecture seule (M4), modifiable (M6), focus |
| Ligne de demande | Garage + étiquettes + réf. · qté + « Demandée le [date] » + › | T1 | normal, urgente, à compléter, focus |
| Ligne de compteur | Libellé + valeur écrite ([n]) | M2, C4 (résumé par type d'écart) | normal |
| Paire libellé / valeur | Libellé + valeur, lue ensemble par les lecteurs d'écran | T2, C5 | normal, valeur absente (« aucune », « aucune trouvée », « — »), valeur non calculable (« inconnue », « sans objet », C5) |
| Bouton de contact | Icône 📞 ou ✉ + libellé ; ouvre Téléphone ou Messagerie | T2, C6 (« Écrire un email (ouvre votre messagerie) » ; sur PC le téléphone est affiché, sans bouton) | actif, inactif avec la raison écrite (« numéro non renseigné »), focus |
| Avancement écrit | Barre d'avancement + « Lignes saisies : [n] sur [n] » | D1 | en cours, terminé (D4) |
| Onglet | Libellé + compteur écrit (« À traiter ([n]) », « Non disponibles ») ; actif en gras avec un trait de 4 px en `couleur-texte` | T1, T5, C7 | actif (annoncé), inactif, focus |
| Filtre | Libellé + liste déroulante (« Fournisseur : Tous ▾ ») ou choix « Afficher : toutes les lignes · écarts seulement » en boutons radio (C4) | C4, C7, C9 | normal, focus |
| Navigation de mois | « Mois précédent · Mois suivant » | C1 | normal, focus, limite à définir |
| Groupe d'actions | Bouton principal + bouton secondaire (ou bouton texte) | M2, M7, M6b, N5, T2, T4, D3, C2, C3, C3b, C5, C5b, C6, C8 | téléphone (empilés, pleine largeur), PC (côte à côte, à droite) |

## Organismes

| Composant | Composé de | Écrans | Variantes |
| --- | --- | --- | --- |
| Panneau de déverrouillage | Nom de l'outil + champ code (points, jamais en clair) + message d'erreur + pavé numérique + bouton principal + « Code oublié ? » + « Utiliser l'empreinte » (téléphone) | M1 (= N1, P1) | téléphone (empreinte, pavé numérique), PC (clavier, Entrée) ; code faux, trop d'essais, lien envoyé, nouveau code (décision du 07/12) |
| En-tête mobile | Bouton retour ← (nom accessible « Retour ») + titre de tunnel · étape + interrupteur de thème (en haut à droite) + texte d'étape | M3 à M6, N3, N4, T1 à T5 | avec étape, sans étape |
| En-tête PC | « Outil du commercial » + menu principal PC + bouton-icône « Réglages » (engrenage, vers R1, décision du 07/12) + interrupteur de thème (en haut à droite) ; le titre de page n'est pas dans le bandeau mais en tête du contenu (décision du 07/12) | D1 à D4, C1 à C10, G1, R1 | unique |
| Menu principal PC | 6 liens de menu : Récapitulatif du soir, Commissions, Écarts, Historique des relevés, Règles de commission, Garages (ajouté le 07/12) | D1 à D4, C1 à C10, G1 | page active |
| Bloc de compteurs d'accueil | Titre + lignes de compteur + bouton « Voir les demandes » éventuel | M2 | commandes (« Ce soir »), demandes (« Demandes de prix ») ; vide : « Rien à saisir ce soir. », « Aucune demande à traiter. » (décision du 07/12) |
| Carte fournisseur | Titre fournisseur + lignes d'état écrites + bouton | D1, D4, C1, C10 | récapitulatif (« [n] lignes à saisir », « [n] garages », « dont [n] d'avant aujourd'hui » s'il y en a, bouton secondaire « Ouvrir »), vide (« 0 ligne à saisir », « Ouvrir » reste disponible), relevé (« À contrôler · ajouté le [date] » / « Contrôlé ✓ » / « Pas encore de relevé » / « Contrôlé hors de l'outil », « Ouvrir le rapport » ou « Ajouter le relevé »), règles (champs + « Ajouter une règle », alerte « Aucune règle ») |
| Liste de garages | Champ de recherche + lignes de garage + bouton « Nouveau garage » | M3, N3 (et depuis « Changer » en M4, N4, T4) | commande (étape 1 sur 3), demande (étape 1 sur 2) |
| Formulaire garage | Champs nom (obligatoire), adresse, téléphone, email (facultatifs) + message RGPD + bouton | M3b, G1b | unique |
| Formulaire ligne de commande | Rappel du garage + champ référence + message « Fournisseur proposé » + sélecteur de quantité + « Ajouter la ligne » | M4 | fournisseur proposé, choix nécessaire (ouvre M5) |
| Choix du fournisseur | Message + groupe de boutons radio + bouton « Choisir ce fournisseur » | M5 | cas A plusieurs fournisseurs, cas B référence inconnue |
| Liste des lignes de commande | Titre + lignes de commande + « Ajouter une ligne » | M4, M6 | lecture seule, modifiable |
| Formulaire demande | Rappel du garage + référence (facultatif) + quantité + note + interrupteur « Demande urgente » + message « À compléter » | N4, T4 | saisie (N4), modification (T4 : message en tête, « Annuler ») |
| Liste des demandes | Onglets par statut + lignes de demande | T1, T5 | avec demandes, vide (« Aucune demande à traiter ») |
| Fiche demande | En-tête + date et statut + étiquettes + paires libellé / valeur + boutons de contact + groupe d'actions | T2 | cas A coordonnées renseignées, cas B coordonnées absentes |
| Formulaire réponse | Rappel de la demande + groupe radio disponible / non disponible + champ prix + date automatique + bouton au statut écrit | T3 | pièce disponible, pièce non disponible |
| Formulaire ajout de relevé | Listes déroulantes fournisseur et mois + zone de dépôt + message RGPD + groupe d'actions | C2 | vide, prérempli depuis C1, lecture en cours, relevé à remplacer (fenêtre), relevé contrôlé refusé |
| Tableau de données | En-têtes de colonnes + lignes + statut écrit + action par ligne ou groupée | D2, C3, C4, C7, C9, G1 | sélection et action groupée, « Remettre à saisir » sur les lignes saisies (D2), lecture seule avec totaux, défilement avec en-têtes fixes (C3), résultat écrit = type + état, « — » lu « non présent », « Voir » nommé avec la commande (C4), onglets et filtres (C7), lien PDF (C9) |
| Comparaison d'écart | Titre + statut écrit en texte (« Statut : À vérifier », décision du 08/12) + paires libellé / valeur + groupe d'actions | C5 | cas A commission différente, cas B commande absente, cas C ligne inconnue |
| Fenêtre de dialogue | Titre + rappel de l'objet + conséquence écrite + groupe d'actions ; fond grisé ; focus dans la fenêtre (sur « Annuler » pour une confirmation) ; Échap ou retour du téléphone ferme ; le focus revient sur le bouton d'origine | D3, C6, C8, M6, M6b, C5b | PC (centrée), téléphone (ancrée en bas, pleine largeur, boutons empilés) ; contenu : modifier (D3, M6), confirmer une suppression (D3, M6b), réclamer (C6), confirmer un contrôle (C8), marquer « Non fondé » (C5b) |
| Bloc de fin | Icône ✓ + message de fin + état de synchronisation ou précision + groupe d'actions | M7, N5, T5, D4, C8 | téléphone (centré), PC (message en tête de page) ; D4 : « Temps de saisie ce soir : [durée] » + « Voir l'historique des soirées » (décision du 07/12) |
| Bloc d'erreur bloquante | Message ⚠ + cause + consigne + groupe d'actions ; focus placé dessus | C3b | causes : fichier illisible, incomplet, colonnes introuvables, lecture incorrecte signalée ; focus placé sur le bloc ; `couleur-erreur` sombre #F0948A en thème sombre |

## Gabarits

| Gabarit | Structure | Écrans |
| --- | --- | --- |
| Téléphone · déverrouillage | Panneau de déverrouillage seul | M1 |
| Téléphone · accueil | Titre « Accueil » + message de connexion + blocs de compteurs + état de synchronisation + deux boutons principaux de même niveau en bas, à portée de pouce | M2 (= N2) |
| Téléphone · étape de saisie | En-tête mobile + contenu (liste ou formulaire) + bouton principal en bas | M3, M3b, M4, M5, M6, N3, N4, T3, T4 |
| Téléphone · liste et détail | En-tête mobile + onglets ou fiche + groupe d'actions en bas | T1, T2 |
| Téléphone · fenêtre de dialogue | Écran d'origine grisé + fenêtre de dialogue ancrée en bas | M6 (« Modifier la ligne »), M6b |
| Téléphone · fin | Titre + bloc de fin | M7, N5, T5 |
| PC · déverrouillage | « Outil du commercial » + panneau de déverrouillage centré (pas de menu avant déverrouillage) | M1 sur PC (P1) |
| PC · page de travail | En-tête PC avec menu + titre de page avec information à droite (synchronisation, filtres) + contenu (cartes ou tableau) + barre d'actions en bas | D1 (arrivée après déverrouillage), D2, D4, C1 à C5, C7, C9, C10 |
| PC · fenêtre de dialogue | Page de travail grisée + fenêtre de dialogue centrée | D3, C5b, C6, C8, G1b, G1c |

## Règles

- Un composant n'est défini qu'ici.
- Tout composant interactif a un état focus visible (tokens `couleur-focus`, `focus-*` de `style-guide.md` ; exemples page F des wireframes).
- Sur téléphone, toute zone tactile fait au moins 48 × 48 px (`style-guide.md`).
- Aucun état transmis par la couleur seule.
- Le libellé d'un bouton dit ce qui va se passer : jamais « OK » ni « Valider » (`SKILL.md`, anti-patterns).
- Un composant n'utilise que les tokens de `style-guide.md`, dans les deux thèmes (clair par défaut, sombre en option).
