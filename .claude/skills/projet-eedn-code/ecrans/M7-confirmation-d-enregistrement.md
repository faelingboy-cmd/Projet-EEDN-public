# Écran M7 : confirmation d'enregistrement

**Objectif** : confirmer clairement que la commande est enregistrée et dire où elle se trouve (sur le téléphone ou synchronisée), pour que Marc reparte vers son prochain garage sans doute (fin du tunnel 1).
**Parcours** : M6 Résumé → [Enregistrer la commande] → **M7 Confirmation** → [+ Nouvelle commande] → M3 Choisir le garage, ou [Retour à l'accueil] → M2. Le bouton retour du téléphone mène à M2 (décision du 07/12).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf, page 13 (« M7 »). Exemples de focus : page 4 (« F »).
**Appareil** : téléphone uniquement (US01).
**Gabarit** : Téléphone · fin (composants.md).

## Contenu, de haut en bas
1. En-tête mobile : titre « Nouvelle commande », interrupteur de thème en haut à droite (nom accessible « Thème sombre : désactivé ») ; **pas de bouton retour ←** : on ne revient pas au résumé d'une commande déjà enregistrée (décision du 07/12)
2. Icône ✓ (décorative, cachée aux lecteurs d'écran)
3. Message de confirmation, en `texte-titre` : « Commande enregistrée » (une seule fois sur l'écran ; décision du 07/12)
4. État d'enregistrement, toujours affiché (wireframe p. 13, annotation 2) :
   - hors connexion : « Enregistrée sur le téléphone. Elle sera envoyée dès que la connexion revient. »
   - avec connexion : « Commande synchronisée »
5. « [n] lignes ajoutées « à saisir » ce soir » (statut des lignes, wireframe p. 13, annotation 5)
6. Bouton principal « + Nouvelle commande », en bas de l'écran (vers M3)
7. Bouton texte « Retour à l'accueil » (vers M2)

Aucun prix n'est affiché (Déc. 2). La confirmation passe par l'icône et le texte, jamais par la couleur seule (Déc. 3).

## États à maquetter
- Avec connexion : « Commande enregistrée », « Commande synchronisée ».
- Hors connexion : « Commande enregistrée », « Enregistrée sur le téléphone. Elle sera envoyée dès que la connexion revient. » ; encart hors connexion en haut (style-guide.md, section 6).
- La connexion revient pendant que M7 est affiché : le texte passe à « Commande synchronisée », annoncé (zone de statut).
- Focus : sur « + Nouvelle commande », sur « Retour à l'accueil », et `couleur-focus-inverse` sur l'interrupteur du bandeau. À l'ouverture, le message de confirmation est annoncé automatiquement (zone de statut, wireframe p. 13, annotation 4) ; le focus va ensuite sur « + Nouvelle commande ».
- Thème sombre : valeurs sombres de `style-guide.md` (section 3) ; interrupteur sur « Thème sombre : activé ».
- Bouton retour du téléphone : M2, comme « Retour à l'accueil ». La commande enregistrée ne se modifie plus sur le téléphone ; les corrections se font le soir en D2 / D3.

Le titre « Nouvelle commande » du bandeau, l'absence de bouton ← et le passage automatique à « Commande synchronisée » sont reportés dans les wireframes v3 (07/12, M7).

## Desktop et mobile
- Desktop : sans objet, l'écran n'existe que sur le téléphone.
- Mobile : une colonne, contenu centré ; « + Nouvelle commande » en pleine largeur en bas, à portée de pouce ; « Retour à l'accueil » d'au moins `zone-tactile-min` (48 px) de haut.

## Composants (voir composants.md)
En-tête mobile (sans bouton retour), Bloc de fin (icône ✓, message, état de synchronisation, groupe d'actions), Message (succès, annoncé), État de synchronisation, Encart « Hors connexion », Bouton principal, Bouton texte.

## Questions ouvertes
- Aucune.

## Données
Aucune donnée personnelle affichée ; nombre de lignes seulement. Données fictives (« [n] »). Voir checklists/rgpd.md.
