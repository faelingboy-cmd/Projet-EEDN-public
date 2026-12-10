# Écran C2 : créer un compte

**Objectif** : créer son compte avec une adresse e-mail et un mot de passe.
**Parcours** : Se connecter → [Créer un compte] → Créer un compte → [Créer mon compte] → Mes articles (écran 1, « Vous n'avez encore aucune source »).
**Wireframe** : docs/04-conception/wireframes/wireframes-story-7-se-connecter.pdf (planches C2-01 à C2-03).
**Gabarit** : Formulaire en carte (composants.md) : header non connecté, sans « Retour à mes articles ».

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header, variante non connecté : nom « Veille » (sans logo), sélecteur de thème, sans menu
3. Titre h1 : « Créer un compte »
4. Groupe de champ « Adresse e-mail » : Libellé de champ, Champ texte
5. Champ mot de passe « Mot de passe » : Texte d'aide « [Règles du mot de passe : à définir] », saisie masquée, bouton lien « Afficher » (autocomplete="new-password") ; pas de champ de confirmation
6. Mention RGPD : « Votre adresse e-mail sert uniquement à vous connecter et à réinitialiser votre mot de passe. » et lien texte « Données personnelles » (texte exact à valider) ; pas de case CGU
7. Bouton principal « Créer mon compte »
8. « Déjà inscrit ? » et lien texte « Se connecter » (vers C1)
9. Pied de page

## États à maquetter
- **C2-01 Normal** : champs vides.
- **C2-02 Erreur de saisie** :
  - Récapitulatif d'erreurs « 2 erreurs à corriger », liens « Adresse e-mail non valide » et « Le mot de passe ne respecte pas les règles » ; il reçoit le focus.
  - Message d'erreur de champ : « Adresse e-mail non valide : elle doit être de la forme nom@exemple.fr » ; « Le mot de passe ne respecte pas les règles : [règles à définir] » ; bordure `destructive`, icône, aria-invalid.
  - Adresse conservée, mot de passe effacé.
- **C2-03 Adresse déjà utilisée** : Bandeau « Un compte existe déjà pour cette adresse » (libellé validé le 3 décembre 2026), liens texte « Se connecter » et « Mot de passe oublié ? » ; il reçoit le focus. Aucun second compte créé.
- **En cours** : non dessiné dans le wireframe ; libellé du bouton pendant la création : « Création du compte… » avec l'indicateur (aria-disabled).

## Desktop et mobile
- Desktop (1440 px) : carte de formulaire centrée, 384 px au plus (style-guide.md §5) ; marges `espace-10`.
- Mobile (375 px) : une colonne, carte pleine largeur, marges `espace-6` ; header sans bouton Menu.
- Champs, bouton « Afficher », bouton et liens : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Carte de formulaire : titre h1 `titre-carte` ; texte d'aide et mention RGPD : `texte-petit` en `muted-foreground`.
- Bouton principal : `primary`, libellé `primary-foreground`, `rayon-md`.
- Erreurs : bordure de champ et message en `destructive` avec icône ; récapitulatif : alerte d'erreur (rouge).
- Alerte « adresse déjà utilisée » : alerte d'information (bleu) avec icône info (ce n'est pas une erreur de saisie), liens « Se connecter » et « Mot de passe oublié ? ».
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Adresse e-mail et mot de passe seulement (checklists/rgpd.md ; décision du 3 décembre 2026). Finalité écrite et lien « Données personnelles » (rgpd.md point 2). Mot de passe masqué par défaut (point 6). Durée de conservation du compte : à définir.
