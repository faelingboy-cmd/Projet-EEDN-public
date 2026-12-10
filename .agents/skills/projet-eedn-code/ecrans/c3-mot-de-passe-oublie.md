# Écran C3 : mot de passe oublié

**Objectif** : recevoir par e-mail un lien pour choisir un nouveau mot de passe.
**Parcours** : Se connecter → [Mot de passe oublié ?] → Mot de passe oublié → [Envoyer le lien de réinitialisation] → message « Vérifiez votre boîte mail » → e-mail → C4.
**Wireframe** : docs/04-conception/wireframes/wireframes-story-7-se-connecter.pdf (planches C3-01 et C3-02).
**Gabarit** : Formulaire en carte (composants.md) : header non connecté ; « Retour à la connexion » à la place de « Retour à mes articles ».

## Contenu, de haut en bas
1. Lien d'évitement « Aller au contenu »
2. Header, variante non connecté : nom « Veille » (sans logo), sélecteur de thème, sans menu
3. Bouton secondaire « Retour à la connexion » (vers C1), en haut de page
4. Titre h1 : « Mot de passe oublié »
5. Texte secondaire : « Saisissez l'adresse e-mail de votre compte. Vous recevrez un lien pour choisir un nouveau mot de passe. »
6. Groupe de champ « Adresse e-mail » : Libellé de champ, Champ texte, description du groupe de champ, entre le libellé et le champ (style-guide.md §7) : « Votre adresse sert uniquement à vous envoyer le lien. » suivie du lien « Données personnelles » (décision du 4 décembre 2026, absente du wireframe)
7. Bouton principal « Envoyer le lien de réinitialisation »
8. Pied de page

## États à maquetter
- **C3-01 Normal** : champ vide.
- **Erreur de saisie** (adresse vide ou mal formée) : Récapitulatif d'erreurs et message sous le champ, comme C1-02 (pas de planche dédiée).
- **C3-02 Après envoi** :
  - Bandeau « Vérifiez votre boîte mail », texte « Si un compte existe pour [adresse saisie], un e-mail vient d'être envoyé. Rien reçu ? Pensez à vérifier vos courriers indésirables. » ; il reçoit le focus. Message neutre : il ne dit pas si le compte existe.
  - Bouton secondaire « Renvoyer l'e-mail ».
- **En cours** : non dessiné dans le wireframe ; libellé du bouton pendant l'envoi : « Envoi… » avec l'indicateur (aria-disabled).

## Desktop et mobile
- Desktop (1440 px) : carte de formulaire centrée, 384 px au plus (style-guide.md §5) ; marges `espace-10`.
- Mobile (375 px) : une colonne, carte pleine largeur, marges `espace-6` ; header sans bouton Menu.
- « Retour à la connexion », champ et boutons : hauteur `hauteur-controle` : 36 px sur desktop, 44 px sur mobile (décision du 4 décembre 2026, style-guide.md §5).
- Thèmes clair et sombre : mêmes états, mêmes libellés.

## Tokens à appliquer (style-guide.md, version 6)
- Alertes (décision du 4 décembre 2026) : croix de fermeture en haut à droite (bouton fantôme ✕ de 32 px, zone sensible de 44 px sur mobile, « Fermer le message »), sauf sur le récapitulatif d'erreurs et les messages « en cours » ; après fermeture, le focus revient à l'élément qui a déclenché le message s'il existe encore, sinon au titre principal de la page ; une alerte qui reçoit le focus ne montre l'anneau qu'après une navigation au clavier (décision du 4 décembre 2026).
- Carte de formulaire : titre h1 `titre-carte` ; phrase d'introduction : description de carte (`texte-petit` en `muted-foreground`).
- Bouton principal : `primary`. Boutons « Retour à la connexion » et « Renvoyer l'e-mail » : bouton contour, survol `accent`.
- Alerte « Vérifiez votre boîte mail » : alerte d'information (bleu) avec icône enveloppe.
- Focus : bordure `ring` et `anneau` plein de 2 px en `foreground`, décalé de 2 px (décision du 4 décembre 2026).

## Données
Adresse e-mail seulement, pour envoyer le lien (checklists/rgpd.md). Durée de validité du lien : à définir. Délai avant un nouvel envoi : Should, hors MVP (décision du 3 décembre 2026). Phrase de finalité et lien « Données personnelles » en description du groupe de champ (décision du 4 décembre 2026 ; checklists/rgpd.md point 2).
