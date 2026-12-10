# Écran C4 : choisir un nouveau mot de passe

**Objectif** : remplacer son mot de passe depuis le lien reçu par e-mail.
**Parcours** : e-mail (lien de C3) → Choisir un nouveau mot de passe → [Enregistrer le nouveau mot de passe] → Mot de passe modifié → [Se connecter] → C1. Pas de connexion automatique (décision du 3 décembre 2026).
**Wireframe** : docs/04-conception/wireframes/wireframes-story-7-nouveau-mot-de-passe.pdf (planches C4-01 à C4-04).
**Gabarit** : Formulaire en carte (C4-01, C4-02, composants.md) ; Écran de fin (C4-04, composants.md) ; C4-03 sans formulaire, gabarit à définir.

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header, variante non connecté : nom « Veille » (sans logo), sélecteur de thème, sans menu
3. Titre h1 : « Choisir un nouveau mot de passe » (repris dans le titre de la page, focus sur le titre à l'ouverture)
4. Texte secondaire : « Ce mot de passe remplacera l'ancien. »
5. Champ mot de passe « Nouveau mot de passe » : Texte d'aide « [Règles du mot de passe : à définir] » relié au champ (aria-describedby), saisie masquée, bouton lien « Afficher » / « Masquer » (autocomplete="new-password", collage accepté) ; pas de champ de confirmation
6. Bouton principal « Enregistrer le nouveau mot de passe »
7. Pied de page

## États à maquetter
- **C4-01 Normal** : champ vide.
- **C4-02 Erreur de saisie** : Récapitulatif d'erreurs « 1 erreur à corriger », lien « Le mot de passe ne respecte pas les règles » ; il reçoit le focus. Message sous le champ : « Le mot de passe ne respecte pas les règles : [règles à définir] » ; bordure `destructive`, icône, aria-invalid. Saisie effacée.
- **C4-03 Lien expiré ou déjà utilisé** : sans formulaire. Titre h1 « Ce lien n'est plus valide », texte « Le lien a expiré ou a déjà été utilisé. Demandez un nouveau lien : vous le recevrez par e-mail. », bouton principal « Recevoir un nouveau lien » (vers C3), lien « Retour à la connexion » (vers C1).
- **C4-04 Mot de passe modifié** (Bloc de confirmation) : icône validation, titre h1 « Mot de passe modifié » (focus sur le titre), texte « Votre nouveau mot de passe est enregistré. Connectez-vous avec ce mot de passe. », bouton principal « Se connecter » (vers C1). Le lien de réinitialisation ne fonctionne plus.
- **En cours** : non dessiné dans le wireframe ; libellé du bouton pendant l'enregistrement : « Enregistrement… » avec l'indicateur (aria-disabled).

## Desktop et mobile
- Desktop (1440 px) : carte de formulaire centrée, 384 px au plus (style-guide.md §5) ; marges `espace-10`. Bloc de confirmation centré (composants.md).
- Mobile (375 px) : une colonne, carte pleine largeur, marges `espace-6` ; bloc de confirmation aligné à gauche (composants.md).
- Champ, « Afficher », boutons et lien : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Carte de formulaire : titre h1 `titre-carte` ; texte secondaire : description de carte (`texte-petit` en `muted-foreground`).
- Bouton principal : `primary`, libellé `primary-foreground`.
- Erreurs : bordure de champ et message en `destructive` avec icône ; récapitulatif : alerte d'erreur (rouge).
- C4-04 : alerte de succès (vert), icône validation.
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Nouveau mot de passe seulement, masqué par défaut (checklists/rgpd.md point 6). Durée de validité du lien : à définir.
