# Écran M6 : résumé de la commande

**Objectif** : dernière vérification avant d'enregistrer ; Marc peut encore corriger, ajouter ou supprimer une ligne (CdC S1, corriger ou supprimer une ligne).
**Parcours** : M4 Ajouter les lignes → [Terminer la commande] → **M6 Résumé** → [Enregistrer la commande] → M7 Confirmation. Depuis M6 : ✎ ouvre la fenêtre « Modifier la ligne » (ancrée en bas) ; la corbeille ouvre M6b « Supprimer une ligne » ; « + Ajouter une ligne » et le retour « ← » ramènent à M4 avec toutes les lignes (décisions du 04/12).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 11 (« M6 »). Fenêtre de dialogue sur téléphone : page 12 (« M6b »). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01).
**Gabarit** : Téléphone · étape de saisie ; Téléphone · fenêtre de dialogue pour « Modifier la ligne » (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : bouton retour « ← » (nom accessible « Retour »), titre « Nouvelle commande · Résumé », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; ajouté le 03/12, présent dans les wireframes v3
2. Texte d'étape : « Étape 3 sur 3 · Résumé »
3. Rappel du garage et de la date : « Garage A · [date] » (sans « Changer » sur cet écran, comme dans le wireframe)
4. Liste des lignes de commande (modifiable), chaque ligne :
   - « Réf. 0000 · qté [n] » puis le fournisseur en dessous : « Fournisseur 1 »
   - bouton-icône ✎, nom accessible « Modifier la ligne Réf. 0000 »
   - bouton-icône corbeille, nom accessible « Supprimer la ligne Réf. 0000 »
   - exemple : trois lignes (Fournisseur 1, Fournisseur 2, Fournisseur 1), comme le wireframe
5. Bouton texte « + Ajouter une ligne » (retour à M4)
6. Bouton principal « Enregistrer la commande », en bas de l'écran (ouvre M7)

Aucun prix n'est affiché (Déc. 2). Le fournisseur est écrit en toutes lettres, jamais signalé par une couleur seule (Déc. 3).

## États à maquetter
- Normal : trois lignes.
- Focus : un exemple par composant, comme en page 4 du wireframe (contour `couleur-focus`, `focus-epaisseur`, `focus-decalage`) ; en particulier sur un bouton-icône ✎ (zone de 48 × 48 px) ; `couleur-focus-inverse` sur le bandeau.
- Fenêtre « Modifier la ligne » (✎) : fenêtre ancrée en bas, pleine largeur, au-dessus de M6 grisé (même modèle que M6b, version téléphone de D3 ; décision du 04/12) :
  - titre « Modifier la ligne · Réf. 0000 »
  - sélecteur de quantité « Quantité » (« Diminuer la quantité », « Augmenter la quantité »)
  - groupe de boutons radio « Fournisseur » : les fournisseurs qui ont cette référence, ou les trois fournisseurs si la référence était inconnue (comme M5) ; le fournisseur actuel est coché
  - boutons empilés : « Enregistrer la ligne » (principal), « Annuler » (secondaire)
  - à l'ouverture, le focus va sur le titre de la fenêtre puis sur la quantité ; « Annuler » ou le retour du téléphone ferme sans rien changer ; le focus revient sur le ✎ de la ligne
- Erreur quantité à zéro dans la fenêtre : même modèle que M4, « ⚠ Quantité : indiquez au moins 1. » ; la ligne n'est pas enregistrée.
- Ligne modifiée : la fenêtre se ferme, la ligne affiche les nouvelles valeurs ; message de champ annoncé sous la liste : « Ligne modifiée : Réf. 0000 · qté [n] » ; le focus revient sur le ✎ de la ligne (même modèle que « Ligne ajoutée » en M4 et « Ligne supprimée » en M6b). Si le fournisseur a changé et que la référence avait été enregistrée en M5 (cas B), le lien référence-fournisseur est corrigé, comme en D3 (décisions du 04/12).
- Suppression : la corbeille ouvre M6b ; après confirmation, M6 s'affiche sans la ligne avec le message « Ligne supprimée », annoncé (wireframe p. 12, annotation 4).
- Suppression de la seule ligne : autorisée, la commande est vidée (décision du 04/12). La fenêtre M6b prévient avant de confirmer : « C'est la dernière ligne : la commande sera vide. » Après confirmation, retour à M4 dans l'état « liste vide » (phrase d'aide, « Terminer la commande » inactif), le garage est gardé. Rien n'ayant été enregistré, aucun numéro de commande n'est consommé.
- « + Ajouter une ligne » : retour à M4 avec toutes les lignes, focus sur Référence ; Marc revient à M6 avec « Terminer la commande » (décision du 04/12).
- Retour « ← » (ou retour du téléphone) : même effet que « + Ajouter une ligne », rien n'est perdu ; rien n'est enregistré tant que Marc n'a pas touché « Enregistrer la commande » (décision du 04/12).
- Thème sombre : même écran avec les valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ». Thème clair par défaut.
- Hors connexion : encart hors connexion (style-guide.md, section 6) ; « Enregistrer la commande » fonctionne, la commande reste sur le téléphone (M7 l'écrit).

La fenêtre « Modifier la ligne » et le retour à M4 sont reportés dans les wireframes v3 (07/12, annotations de M6) ; « C'est la dernière ligne : la commande sera vide. » est en M6b ; « Ligne modifiée : … » reste décrit dans cette fiche seulement.

## Desktop et mobile
- Desktop : sans objet, l'écran n'existe que sur le téléphone (le soir, la correction se fait en D2 / D3).
- Mobile : une colonne ; bandeau sombre en haut ; « Enregistrer la commande » en pleine largeur en bas, à portée de pouce ; boutons-icônes ✎ et corbeille avec une zone tactile d'au moins `zone-tactile-min` (48 × 48 px) chacun, séparés pour éviter de toucher le mauvais ; « + Ajouter une ligne » avec une zone de 48 px de haut ; références et quantités en `texte-reference`.

## Composants (voir composants.md)
En-tête mobile, Texte d'étape, Rappel du garage (variante sans « Changer », avec la date), Liste des lignes de commande (modifiable), Ligne de commande, Bouton-icône, Bouton texte, Bouton principal, Message ; dans la fenêtre : Fenêtre de dialogue (téléphone), Sélecteur de quantité, Groupe de boutons radio, Bouton secondaire.

## Questions ouvertes
- Aucune.

## Données
Données métier uniquement : nom du garage, date, références, quantités, fournisseurs. Aucune donnée personnelle demandée sur cet écran. Données fictives dans les maquettes (« Garage A », « Réf. 0000 », « Fournisseur 1 », « [date] »). Voir checklists/rgpd.md.
