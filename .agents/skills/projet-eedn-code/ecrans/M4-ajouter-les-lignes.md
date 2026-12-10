# Écran M4 : ajouter les lignes de la commande

**Objectif** : ajouter une ou plusieurs lignes (référence, quantité, fournisseur) à la commande d'un garage, aussi vite qu'avec le carnet (CdC ENF Rapidité).
**Parcours** : M2 Accueil commun → [Nouvelle commande] → M3 Choisir le garage → [Garage A] → **M4 Ajouter les lignes** → [Terminer la commande] → M6 Résumé → M7 Confirmation. Depuis M4 : M5 « Choisir le fournisseur » s'ouvre seulement si le fournisseur ne peut pas être proposé, puis revient à M4 ; « Changer » rouvre la liste de garages (M3) et revient à M4.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 9 (« M4 »). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01, US02).
**Gabarit** : Téléphone · étape de saisie (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : bouton retour « ← », titre « Nouvelle commande · Lignes », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; ajouté le 03/12, présent dans les wireframes v3
2. Texte d'étape : « Étape 2 sur 3 · Lignes »
3. Rappel du garage : « Garage A », bouton texte « Changer »
4. Champ de formulaire « Référence », valeur d'exemple « Réf. 0000 »
5. Message (succès) : « ✓ Fournisseur proposé : Fournisseur 1 » (si la référence n'existe que chez un seul fournisseur)
6. Sélecteur de quantité « Quantité » : bouton « − » (nom accessible « Diminuer la quantité »), valeur « [n] », bouton « + » (« Augmenter la quantité ») ; saisie directe possible
7. Bouton secondaire « + Ajouter la ligne »
8. Liste des lignes de commande, titre « Lignes de la commande » :
   - Ligne de commande « Réf. 0000 · qté [n] · Fournisseur 1 »
   - Ligne de commande « Réf. 0000 · qté [n] · Fournisseur 2 »
9. Bouton principal « Terminer la commande », en bas de l'écran (ouvre M6)

Aucun prix n'est affiché (Déc. 2). Le fournisseur est écrit en toutes lettres, jamais signalé par une couleur seule (Déc. 3).

## États à maquetter
- Normal : au moins une ligne dans la liste.
- Fournisseur proposé : la référence n'existe que chez un seul fournisseur ; message en `couleur-succes` avec une icône (Déc. 1).
- Plusieurs fournisseurs ou référence inconnue : l'écran M5 s'ouvre quand Marc touche « + Ajouter la ligne » (pas pendant la frappe, pas de message sur M4) ; après « Choisir ce fournisseur », la ligne est ajoutée et M4 passe à l'état « Ligne ajoutée » (décision du 04/12, fiche M5).
- Ligne ajoutée : la ligne apparaît dans la liste ; message court visible sous « Ajouter la ligne » : « Ligne ajoutée : Réf. 0000 · qté [n] », annoncé aux lecteurs d'écran ; le focus revient sur le champ Référence, prêt pour la ligne suivante (décision du 03/12).
- Liste vide (aucune ligne encore) : le titre « Lignes de la commande » reste visible, suivi de « Aucune ligne pour l'instant. Saisissez une référence puis touchez “Ajouter la ligne”. » en `couleur-texte-2` (décision du 03/12). Cet état revient aussi après la suppression de la dernière ligne en M6b, avec le garage gardé (décision du 04/12).
- « Terminer la commande » sans aucune ligne : bouton inactif, lisible (`couleur-desactive`), avec la raison écrite « Ajoutez au moins une ligne pour terminer. » (même modèle que T2 cas B ; décision du 03/12).
- Focus : un exemple par composant, comme en page 4 du wireframe (contour `couleur-focus`, `focus-epaisseur`, `focus-decalage`) ; `couleur-focus-inverse` sur le bandeau.
- Thème sombre : même écran avec les valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ». Thème clair par défaut.
- Hors connexion : message hors connexion (voir style-guide.md, section 6) ; la saisie continue, les lignes restent sur le téléphone.
- Modifier ou supprimer une ligne : pas depuis M4 ; la correction se fait au résumé M6 (et M6b pour supprimer), comme dans les wireframes (décision du 03/12).
- Erreur référence vide (« Ajouter la ligne » sans référence) : champ Référence en erreur selon le modèle M3b cas B (bordure `bordure-erreur` en `couleur-erreur`, icône ⚠ dans le champ, focus sur le champ) ; message sous le champ, annoncé : « ⚠ Référence : remplissez ce champ. » (décision du 04/12, remplace « Référence : ce champ est vide. »).
- Erreur quantité à zéro (« Ajouter la ligne » avec une quantité à 0) : champ Quantité en erreur, même modèle (bordure `bordure-erreur`, icône ⚠, focus sur le champ) ; message sous le champ, annoncé : « ⚠ Quantité : indiquez au moins 1. » (décision du 04/12).

Les textes du bouton inactif, de la ligne ajoutée, de la référence vide et de la quantité à zéro, et l'ouverture de M5 au toucher de « Ajouter la ligne », sont reportés dans les wireframes v3 (07/12, annotations de M4) ; la phrase d'aide de la liste vide reste décrite dans cette fiche seulement.

## Desktop et mobile
- Desktop : sans objet, l'écran n'existe que sur le téléphone.
- Mobile : une colonne ; bandeau sombre en haut ; « Terminer la commande » en pleine largeur en bas, à portée de pouce ; zones tactiles d'au moins `zone-tactile-min` (48 × 48 px), y compris « Changer », « − » et « + » (zone agrandie autour) ; référence et quantité en `texte-reference`.
- « Changer » : lien texte gardé ; zone tactile de 48 × 48 px minimum à intégrer dans le code (décision du 04/12, checklist RGAA question 7, à vérifier en semaine 6).
- Interrupteur de thème : compréhension de l'icône (lune / soleil) à tester avec Marc (décision du 04/12).

## Composants (voir composants.md)
En-tête mobile, Texte d'étape, Rappel du garage, Bouton texte, Champ de formulaire, Message, Sélecteur de quantité, Bouton secondaire, Liste des lignes de commande, Ligne de commande, Bouton principal. Ensemble, ils forment l'organisme « Formulaire ligne de commande ».

## Données
Données métier uniquement : nom du garage, références, quantités, fournisseurs. Aucune donnée personnelle demandée sur cet écran. Données fictives dans les maquettes (« Garage A », « Réf. 0000 », « Fournisseur 1 »). Voir checklists/rgpd.md.
