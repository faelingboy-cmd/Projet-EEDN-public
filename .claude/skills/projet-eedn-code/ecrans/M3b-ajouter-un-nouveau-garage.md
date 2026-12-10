# Écran M3b : ajouter un nouveau garage

**Objectif** : enregistrer un garage qui n'existe pas encore, sans quitter la saisie de la commande, en ne demandant que le nécessaire (Déc. 6).
**Parcours** : M3 Choisir le garage → [+ Nouveau garage] → **M3b Ajouter un nouveau garage** → [Enregistrer le garage] → M4 Ajouter les lignes, avec ce garage déjà sélectionné (wireframe p. 8, annotation 5). Retour « ← » → M3, rien n'est enregistré.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 8 (« M3b », cas A saisie et cas B nom manquant). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01).
**Gabarit** : Téléphone · étape de saisie (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : bouton retour « ← » (nom accessible « Retour »), titre « Nouveau garage », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; ajouté le 03/12, présent dans les wireframes v3
2. Formulaire garage, libellés au-dessus des champs (annotation 4) :
   - « Nom du garage (obligatoire) » : champ texte ; « obligatoire » est écrit dans le libellé, pas signalé par un astérisque (annotation 1)
   - « Adresse (facultatif) » : champ texte
   - « Téléphone (facultatif) » : champ texte, clavier téléphone
   - « Email (facultatif) » : champ texte, clavier email
3. Mention d'information : « ℹ Ces informations servent uniquement à Marc pour gérer les commandes de ce garage. » (texte du wireframe, à valider avec Marc ; annotation 3)
4. Bouton principal « Enregistrer le garage », en bas de l'écran

Aucun prix n'est affiché (Déc. 2).

## États à maquetter
- Cas A, saisie : champs vides, focus sur « Nom du garage ».
- Nom prérempli : M3b ouvert depuis une recherche sans résultat en M3 ; « Nom du garage » contient le texte tapé (décision du 07/12) ; focus sur le champ suivant, « Adresse ».
- Cas B, nom manquant : « Enregistrer le garage » avec le nom vide ; le garage n'est pas enregistré ; sous le champ, « ⚠ Nom du garage : remplissez ce champ. » ; bordure `bordure-erreur` en `couleur-erreur` et icône ⚠ dans le champ ; le focus va sur le champ et le message est annoncé (annotation 6). Message aligné sur le modèle du 04/12 (« [Nom du champ] : [ce qu'il faut faire]. »), à la place de « ce champ est vide. Saisissez le nom du garage pour l'enregistrer. » du wireframe v2.
- Garage enregistré : retour à M4, Garage A sélectionné ; message « Garage enregistré : [nom] », annoncé.
- Focus : un exemple par composant (champ, bouton principal) ; `couleur-focus-inverse` sur le bandeau.
- Thème sombre : valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ».
- Hors connexion : encart hors connexion ; l'enregistrement fonctionne, le garage reste sur le téléphone jusqu'à la synchronisation.

- Erreur de format (téléphone ou email mal écrit) : même modèle que le cas B, « ⚠ Téléphone : vérifiez le numéro. » ou « ⚠ Email : vérifiez l'adresse. » ; le garage n'est pas enregistré tant que l'erreur reste ; un champ facultatif laissé vide n'est pas une erreur (décision du 07/12).
- Nom déjà enregistré : message d'écran « ⚠ Un garage porte déjà ce nom : [nom]. » avec le bouton secondaire « Choisir ce garage » (retour à M4 avec le garage existant) ; Marc peut aussi corriger le nom ; le doublon n'est pas créé (décision du 07/12).

Les messages « Nom du garage : remplissez ce champ. », « vérifiez le numéro / l'adresse », « Un garage porte déjà ce nom » et le nom prérempli sont reportés dans les wireframes v3 (07/12, M3 et M3b) ; « Garage enregistré : [nom] » reste décrit dans cette fiche seulement.

## Desktop et mobile
- Desktop : sans objet, l'écran n'existe que sur le téléphone.
- Mobile : une colonne ; champs en pleine largeur, d'au moins `zone-tactile-min` (48 px) de haut ; clavier adapté à chaque champ ; « Enregistrer le garage » en pleine largeur en bas, visible au-dessus du clavier.

## Composants (voir composants.md)
En-tête mobile, Formulaire garage (Champ de formulaire, Champ texte, message RGPD), Message (champ et écran), Bouton principal, Bouton secondaire (« Choisir ce garage »), Encart « Hors connexion ».

## Questions ouvertes
- Texte exact de la mention d'information : à valider avec Marc (annotation 3).

## Variante « Compléter le garage » (décision du 07/12)
Ouverte depuis T2 (cas B, « Ajouter les coordonnées du garage ») : titre « Compléter le garage », nom du garage déjà rempli et non modifiable, champs téléphone et email (facultatifs), même mention d'information, bouton « Enregistrer les coordonnées » ; retour à T2 avec « Coordonnées ajoutées. ». Sur le téléphone, on ajoute seulement : la correction et l'effacement restent sur le PC (G1).

## Données
Données du garage : nom (obligatoire) ; adresse, téléphone, email (facultatifs, minimisation : annotation 2). Le téléphone et l'email peuvent désigner une personne (gérant d'un petit garage) : ce sont alors des données personnelles ; durée de conservation à définir (checklists/rgpd.md). Modification et effacement des coordonnées : sur le PC, écran « Garages » du menu commun (décision du 07/12). Données fictives dans les maquettes (« Garage A », champs facultatifs vides ou « [adresse] », « [téléphone] », « [email] »).
