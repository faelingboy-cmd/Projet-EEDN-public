# Écran 2 : articles gardés

**Objectif** : retrouver un article gardé par un mot du titre, un thème ou des étiquettes.
**Parcours** : menu principal → Articles gardés → [Rechercher] → résultats → titre d'un article → site d'origine (nouvel onglet).
**Wireframe** : docs/04-conception/wireframes/wireframes-story-5-rechercher-articles-gardes.pdf (écrans 01 à 06).
**Gabarit** : Liste avec recherche (composants.md).

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header : nom « Veille » (sans logo), sélecteur de thème, Liens de menu (Articles gardés en page actuelle), Adresse de l'utilisateur et bouton icône « Se déconnecter » avec infobulle (décision du 4 décembre 2026) ; Bouton Menu en mobile
3. Titre h1 : « Articles gardés », Texte secondaire avec le nombre d'articles gardés « [n] »
4. Formulaire de recherche (role=search) :
   - Groupe de champ « Mot du titre » (facultatif)
   - Liste déroulante native « Thème », « Tous les thèmes » par défaut
   - Sélecteur d'étiquettes, sans création
   - Bouton principal « Rechercher » avec loupe ; bouton lien « Effacer la recherche »
5. Commutateur Liste / Cartes (vers l'écran 7 ; pas encore dessiné)
6. Liste des cartes d'article, du plus récent au plus ancien : Lien d'article, source, Date de publication, Émoticône de thème (nom en texte masqué et en infobulle), Puces d'étiquette dans leur couleur, « Modifier le classement », « Retirer des articles gardés » (voir l'écran 1, « Garder un article »)
7. Pied de page

## États à maquetter
- **01 Normal** : tous les articles gardés.
- **02 Filtre étiquettes ouvert** : options qui contiennent la saisie ; étiquette déjà choisie en puce retirable.
- **03 Résultats** : Rappel des critères (mot, thème, étiquettes) et Message de statut « [n] résultats » ; mot cherché en Texte mis en évidence dans les titres.
- **04 Aucun résultat** : État vide « Aucun article gardé ne correspond à votre recherche. », rappel des critères, suggestions « Vérifiez l'orthographe du mot. » et « Retirez un filtre (thème ou étiquette). »
- **05 Aucun article gardé** : État vide « Vous n'avez encore gardé aucun article. Dans Mes articles, utilisez le bouton « Garder » pour conserver un article et le retrouver ici. » (texte du décision du 4 décembre 2026 ; coupé dans le PDF), lien « Voir mes articles ».
- **06 Service indisponible** : Bandeau d'erreur « Le service est momentanément indisponible. Vos critères sont conservés : réessayez dans quelques minutes. » ; il reçoit le focus.

## Desktop et mobile
- Desktop (1440 px) : trois champs de recherche sur une ligne, bouton dessous ; rappel des critères sur une ligne ; actions de la carte à droite.
- Mobile (375 px) : marges `espace-4` ; champs empilés, « Rechercher » pleine largeur ; rappel des critères sur plusieurs lignes ; actions sous la carte ; thème : émoticône et nom sur sa propre ligne sous la source et la date, coupé par « … », étiquettes sur leur propre ligne (décision du 4 décembre 2026).
- Champs, liste, boutons : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Titre h1 : `titre-page` ; titre de l'état vide : `titre-section`.
- Mot mis en évidence : `graisse-forte` sur `muted` (balise mark).
- Bouton « Rechercher » : bouton principal (`primary`) ; « Effacer la recherche » : bouton fantôme.
- Thème : émoticône seule avec infobulle sur desktop (décision du 4 décembre 2026) ; sur mobile, l'infobulle ne s'ouvre pas au toucher : nom du thème en texte après l'émoticône, sur sa propre ligne sous la source et la date, coupé par « … » (largeur maximale à définir), nom complet dans le nom accessible (décision du 4 décembre 2026) ; puce d'étiquette : Badge de sa couleur, sans bordure (`palette-etiquettes.md`) ; puce retirable du filtre : Badge de sa couleur et bouton fantôme ✕ ; options de la liste « Thème » précédées de leur émoticône.
- Service indisponible : alerte d'erreur (rouge).
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Les articles gardés révèlent les centres d'intérêt : conservation à définir (checklists/rgpd.md). Les recherches ne sont pas enregistrées (décision du 7 décembre 2026). Longueur maximale du mot cherché : à définir (PDF, §4).
