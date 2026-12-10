# Écran M5 : choisir le fournisseur d'une ligne

**Objectif** : rattacher une ligne de commande au bon fournisseur quand l'outil ne peut pas le proposer seul (Déc. 1), sans ralentir la saisie.
**Parcours** : M4 Ajouter les lignes → [+ Ajouter la ligne], si la référence existe chez plusieurs fournisseurs ou si elle est inconnue → **M5 Choisir le fournisseur** → [Choisir ce fournisseur] → M4, ligne ajoutée. Retour « ← » → M4, sans ajouter la ligne (décisions du 04/12).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 10 (« M5 », cas A et cas B). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01, US02).
**Gabarit** : Téléphone · étape de saisie (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : bouton retour « ← », titre « Choisir le fournisseur », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; ajouté le 03/12, présent dans les wireframes v3
2. Message, selon le cas :
   - Cas A, plusieurs fournisseurs : message d'information « ℹ La référence Réf. 0000 existe chez plusieurs fournisseurs. »
   - Cas B, référence inconnue : message d'alerte « ⚠ Référence inconnue : Réf. 0000. Choisissez le fournisseur. »
3. Groupe de boutons radio, intitulé « Fournisseur pour cette ligne » :
   - Cas A : un choix par fournisseur qui a la référence, avec sa propre référence en texte secondaire : « Fournisseur 1 · réf. fournisseur [réf.] », « Fournisseur 2 · réf. fournisseur [réf.] »
   - Cas B : les trois fournisseurs de Marc : « Fournisseur 1 », « Fournisseur 2 », « Fournisseur 3 »
4. Bouton principal « Choisir ce fournisseur », en bas de l'écran (D02 : le bouton dit ce qu'il fait, pas « Valider »)

Aucun prix n'est affiché (Déc. 2). Le fournisseur choisi est écrit en toutes lettres, jamais signalé par une couleur seule (Déc. 3).

## États à maquetter
- Cas A, plusieurs fournisseurs : message ℹ, choix avec la référence fournisseur (ER supplier_product.reference_fournisseur).
- Cas B, référence inconnue : message ⚠ en `couleur-erreur` avec l'icône, choix parmi les trois fournisseurs (CdC S1, références inconnues signalées). La référence est enregistrée avec le fournisseur choisi : la prochaine fois, l'outil le propose seul. Si Marc s'est trompé, il change le fournisseur de la ligne en D3 et le lien enregistré est corrigé en même temps (décisions du 04/12).
- Aucun choix (état à l'ouverture) : aucun bouton radio coché, pas de présélection ; « Choisir ce fournisseur » inactif, lisible (`couleur-desactive`), avec la raison écrite « Choisissez un fournisseur pour continuer. » (même modèle que « Terminer la commande » en M4 ; décision du 04/12).
- Un choix : le bouton radio est coché, « Choisir ce fournisseur » devient actif.
- Après « Choisir ce fournisseur » : retour à M4 ; la ligne est ajoutée avec le fournisseur choisi ; M4 affiche l'état « Ligne ajoutée : Réf. 0000 · qté [n] », annoncé, focus sur Référence (décision du 04/12).
- Retour « ← » (ou bouton retour du téléphone) : retour à M4 sans ajouter la ligne ; la référence et la quantité restent dans les champs ; focus sur Référence (décision du 04/12).
- Focus : un exemple par composant, comme en page 4 du wireframe (contour `couleur-focus`, `focus-epaisseur`, `focus-decalage`) ; `couleur-focus-inverse` sur le bandeau. À l'ouverture, le focus va sur le message, puis sur le premier bouton radio.
- Thème sombre : même écran avec les valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ». Thème clair par défaut.
- Hors connexion : message hors connexion (voir style-guide.md, section 6). Si la liste des références par fournisseur est sur le téléphone, M5 fonctionne normalement ; sinon, l'outil ouvre directement le cas B et Marc choisit parmi ses trois fournisseurs. La ligne a toujours un fournisseur ; une erreur se corrige le soir en D3 (« Changer le fournisseur », wireframe p. 16) (décision du 04/12).

Le texte « Choisissez un fournisseur pour continuer. », l'absence de présélection, le retour sans perte et le cas hors connexion sont reportés dans les wireframes v3 (07/12, M5).

## Desktop et mobile
- Desktop : sans objet, l'écran n'existe que sur le téléphone.
- Mobile : une colonne ; bandeau sombre en haut ; « Choisir ce fournisseur » en pleine largeur en bas, à portée de pouce ; chaque choix occupe toute la largeur et toute la ligne est tactile, d'au moins `zone-tactile-min` (48 × 48 px) ; références (« Réf. 0000 », « réf. fournisseur [réf.] ») en `texte-reference`.

## Composants (voir composants.md)
En-tête mobile, Message, Groupe de boutons radio, Bouton radio, Bouton principal. Ensemble, ils forment l'organisme « Choix du fournisseur ».

## Questions ouvertes
- Aucune (les deux questions du 04/12, référence inconnue et hors connexion, sont tranchées).

## Données
Données métier uniquement : références, fournisseurs, références fournisseur. Aucune donnée personnelle demandée sur cet écran. Données fictives dans les maquettes (« Réf. 0000 », « Fournisseur 1 »). Voir checklists/rgpd.md.
