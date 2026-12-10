# Écran M3 : choisir le garage

**Objectif** : identifier en quelques secondes le garage qui passe commande, première étape de la saisie pendant la visite (US01).
**Parcours** : M2 Accueil → [Nouvelle commande] → **M3 Choisir le garage** → [un garage] → M4 Ajouter les lignes ; [+ Nouveau garage] → M3b Ajouter un nouveau garage → M4. Retour « ← » → M2. Depuis « Changer » en M4 : même liste, titre « Changer de garage », retour à M4 (décisions du 07/12).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 7 (« M3 »). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01).
**Gabarit** : Téléphone · étape de saisie (composants.md), sans bouton principal en bas : un appui sur un garage passe à l'étape suivante.

## Contenu, de haut en bas
1. En-tête mobile : bouton retour « ← » (nom accessible « Retour »), titre « Nouvelle commande · Garage », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; ajouté le 03/12, présent dans les wireframes v3
2. Texte d'étape : « Étape 1 sur 3 · Garage »
3. Champ de recherche : libellé « Rechercher un garage », texte d'exemple « Tapez le nom du garage », icône 🔍 ; la liste se filtre pendant la frappe (wireframe p. 7, annotation 1)
4. Liste de garages, par ordre alphabétique (décision du 07/12) : une ligne de garage par garage, « Garage A › » ; toute la ligne est tactile et sélectionne le garage (annotation 2)
5. Bouton secondaire « + Nouveau garage » (ouvre M3b)

Aucun prix n'est affiché (Déc. 2).

## États à maquetter
- Normal : champ de recherche vide, quatre garages (Garage A à Garage D).
- Recherche en cours : texte saisi (« Gar »), liste filtrée.
- Aucun résultat : message « Aucun garage ne correspond à « [texte] ». », annoncé ; « + Nouveau garage » ouvre M3b avec le nom déjà rempli par le texte tapé (décision du 07/12).
- Aucun garage enregistré (première utilisation) : phrase d'aide « Aucun garage enregistré. Ajoutez votre premier garage. » au-dessus de « + Nouveau garage » ; champ de recherche masqué.
- Depuis « Changer » en M4 : titre « Changer de garage », pas de texte d'étape ; le garage actuel est marqué « (actuel) » ; choisir un garage ou « ← » revient à M4 avec les lignes gardées (décision du 07/12).
- Focus : sur le champ de recherche, sur une ligne de garage (toute la ligne entourée), sur « + Nouveau garage » ; `couleur-focus-inverse` sur le bandeau. À l'ouverture, le focus va sur le champ de recherche.
- Thème sombre : valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ».
- Hors connexion : encart hors connexion (style-guide.md, section 6). La liste des garages doit être enregistrée sur le téléphone pour fonctionner sans réseau ; un garage ajouté hors connexion (M3b) reste sur le téléphone jusqu'à la synchronisation.

Le texte « Aucun garage ne correspond à … », l'ordre alphabétique, le titre « Changer de garage » et la mention « (actuel) » sont reportés dans les wireframes v3 (07/12, annotations de M3) ; « Aucun garage enregistré… » reste décrit dans cette fiche seulement.

## Desktop et mobile
- Desktop : sans objet, l'écran n'existe que sur le téléphone.
- Mobile : une colonne ; chaque ligne de garage occupe toute la largeur, d'au moins `zone-tactile-min` (48 px) de haut (annotation 4) ; « + Nouveau garage » en pleine largeur sous la liste ; le clavier s'ouvre sur le champ de recherche sans cacher les premières lignes.

## Composants (voir composants.md)
En-tête mobile, Texte d'étape, Liste de garages (Champ de recherche, Ligne de garage, bouton « Nouveau garage »), Bouton secondaire, Message, Encart « Hors connexion ».

## Questions ouvertes
- Aucune.

## Données
Le nom du garage est une donnée professionnelle (une entreprise) ; aucune donnée personnelle affichée sur cet écran. Données fictives (« Garage A » à « Garage D »). Voir checklists/rgpd.md.
