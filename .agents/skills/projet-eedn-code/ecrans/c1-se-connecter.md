# Écran C1 : se connecter

**Objectif** : ouvrir sa session pour retrouver ses articles.
**Parcours** : sans session → Se connecter → [Se connecter] → Mes articles (écran 1). Liens vers C3 « Mot de passe oublié » et C2 « Créer un compte ».
**Wireframe** : docs/04-conception/wireframes/wireframes-story-7-se-connecter.pdf (planches C1-01 à C1-04).
**Gabarit** : Formulaire en carte (composants.md) : header non connecté, sans « Retour à mes articles ».
**Maquettes** : docs/05-design/c1-se-connecter-mobile.png (mobile) et docs/05-design/c1-se-connecter-desktop.png (desktop), thèmes clair et sombre.

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header, variante non connecté : nom « Veille » (sans logo), sélecteur de thème, sans menu
3. Alerte ou récapitulatif d'erreurs selon l'état (au-dessus de la carte)
4. Carte de formulaire : titre h1 « Se connecter » (repris dans le titre de la page), description « Saisissez votre adresse e-mail pour vous connecter. » (ajoutée avec shadcn, absente du wireframe)
5. Groupe de champ « Adresse e-mail » : Libellé de champ, Champ texte
6. Champ mot de passe « Mot de passe » : lien « Mot de passe oublié ? » (vers C3) à droite du libellé, saisie masquée, bouton fantôme « Afficher » intégré au champ (autocomplete="current-password")
7. Case à cocher « Se souvenir de moi », non cochée par défaut
8. Bouton principal « Se connecter », pleine largeur
9. « Pas encore de compte ? » et lien texte « Créer un compte » (vers C2), centrés
10. Pied de page

## États à maquetter
- **C1-01 Normal** : champs vides.
- **C1-02 Erreur de saisie** (champs vides ou adresse mal formée) :
  - Récapitulatif d'erreurs « 2 erreurs à corriger », liens « Saisissez votre adresse e-mail » et « Saisissez votre mot de passe » ; il reçoit le focus.
  - Message d'erreur de champ sous chaque champ : « Saisissez votre adresse e-mail, par exemple nom@exemple.fr », « Saisissez votre mot de passe » ; bordure `destructive`, icône, aria-invalid.
- **C1-03 Connexion refusée** : Bandeau d'erreur « Adresse e-mail ou mot de passe incorrect », texte « Vérifiez votre saisie ou choisissez « Mot de passe oublié ? ». » ; il reçoit le focus. Message neutre : il ne dit pas quel champ est faux. Adresse conservée, mot de passe effacé.
  - Variante service indisponible, même emplacement : « Le service est momentanément indisponible. Réessayez dans quelques minutes. »
- **C1-04 Après déconnexion** : Message de statut « Vous êtes déconnecté » (role=status), champs vides.
- **En cours** : non dessiné dans le wireframe ; libellé du bouton pendant la connexion : « Connexion… » avec l'indicateur (aria-disabled).

## Desktop et mobile
- Desktop (1440 px) : carte de formulaire centrée, 384 px au plus (style-guide.md §5) ; marges `espace-10`.
- Mobile (375 px) : une colonne, carte pleine largeur, marges `espace-6` ; header sans bouton Menu (non connecté).
- Champs et boutons : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.
- Pied de page : liens en ligne (desktop), empilés (mobile).

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Carte : fond `card`, bordure `border`, `rayon-xl`, `ombre-sm`, intérieur `espace-6`.
- Titre h1 : `titre-carte` ; description : `texte-petit` en `muted-foreground`.
- Libellés et bouton : `texte-petit` `graisse-moyenne` ; saisie : `texte-courant` (mobile) ; messages d'erreur de champ : `texte-petit` en `destructive` avec icône.
- Bouton principal : fond `primary`, libellé `primary-foreground`, `rayon-md`.
- Alerte et récapitulatif d'erreurs : alerte d'erreur (fond `erreur-fond`, sans bordure, titre, description, icône et liens en `erreur-texte`, `rayon-lg`).
- Message « Vous êtes déconnecté » : alerte d'information (bleu) avec icône info (role=status).
- Focus : bordure `ring` et `anneau` de 3 px sur chaque élément interactif.

## Données
Adresse e-mail et mot de passe seulement (checklists/rgpd.md, décision du 3 décembre 2026). Mot de passe masqué par défaut (rgpd.md point 6). « Se souvenir de moi » non cochée (point 3) ; durée de la session : à définir. Phrase de finalité : sans objet (décision du 4 décembre 2026) ; aucune donnée nouvelle n'est demandée, l'adresse et le mot de passe servent à se connecter ; lien « Données personnelles » dans le pied de page.
