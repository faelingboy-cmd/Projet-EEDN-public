# Écran T3 : enregistrer la réponse donnée au garagiste

**Objectif** : après l'appel ou l'email, noter ce que Marc a répondu au garagiste (pièce disponible avec le prix, ou non disponible) ; la demande quitte alors l'onglet « À traiter » (US03, tunnel 2).
**Parcours** : T2 Détail → [Enregistrer la réponse] → **T3** → [Enregistrer · statut …] → T1 (message de confirmation) ; T5 si plus rien n'est à traiter. Retour « ← » → T2 sans rien enregistrer.
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf, page 12 (« T3 », cas A et cas B).
**Appareil** : téléphone uniquement (Q7).
**Gabarit** : Téléphone · étape de saisie (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : « ← » (« Retour »), titre « Enregistrer la réponse », interrupteur de thème.
2. Rappel : « Garage A · Réf. 0000 · qté [n] » (« Sans référence », « — » si besoin).
3. Groupe de boutons radio « Réponse donnée au garagiste » : « Pièce disponible », « Pièce non disponible » ; **aucun coché au départ** (décision du 07/12, comme M5).
4. Cas A seulement : champ « Prix donné au garagiste (obligatoire) », en chasse fixe, suivi de « € » ; **obligatoire** (décision du 07/12). Le champ n'apparaît que pour une pièce disponible (annotation 2).
5. « Date de la réponse : aujourd'hui, ajoutée automatiquement. » (annotation 3).
6. Bouton principal en bas, qui dit le statut enregistré : « Enregistrer · statut « Répondue » » (cas A) ou « Enregistrer · statut « Non disponible » » (cas B). Sans choix : « Enregistrer la réponse » inactif, avec la raison « Choisissez une réponse pour continuer. ».

## Comportements
- Prix vide en cas A : « Prix donné au garagiste : indiquez le prix. » sous le champ, annoncé, focus sur le champ ; rien n'est enregistré. Format du prix : point ou virgule acceptés à la saisie, prix gardé et affiché avec une virgule (choix de Jimmy du 09/12, proposition de Codex) ; nombre de décimales non imposé.
- Après l'enregistrement : retour à T1 (onglet « À traiter »), message ✓ « Réponse enregistrée : Garage A · statut « Répondue ». » (ou « Non disponible »), annoncé ; la demande passe dans l'onglet correspondant. S'il n'y a plus rien à traiter : T5.
- Revenir sur une réponse : depuis T2, une demande « Répondue » ou « Non disponible » a le bouton « Remettre à traiter » (décision du 07/12, annotation 5 tranchée) ; la réponse précédente reste visible dans T2.

Le prix s'affiche ici et dans T2 : ces écrans sont pour Marc seul (le traitement se fait hors visite). À l'ouverture, le focus va sur le groupe de boutons radio.

## États à maquetter
- Aucun choix (bouton inactif avec la raison).
- Cas A, pièce disponible, prix saisi.
- Cas A, prix manquant.
- Cas B, pièce non disponible.
- Focus : bouton radio, bouton d'enregistrement.
- Thème sombre.

## Desktop et mobile
- Desktop : sans objet.
- Mobile : clavier numérique pour le prix ; lignes de boutons radio de 52 px.

## Composants (voir composants.md)
En-tête mobile, Rappel, Bouton radio, Champ de formulaire (prix, en erreur), Message de champ, Bouton principal (inactif avec raison).

## Questions ouvertes
- Aucune (format du prix tranché le 09/12, voir Comportements).

## Données
Réponse (disponible ou non, prix donné, date de réponse). Le prix est une donnée commerciale confidentielle (rgpd.md : prix donnés aux garages) : visible après déverrouillage, jamais sur un écran montré au garagiste. Données fictives (« Garage A », « Réf. 0000 », « [prix] »).
