# Écran C5 : détail d'un écart (PC)

**Objectif** : montrer à Marc d'où vient un écart, pour qu'il décide de le réclamer ou de le marquer « Non fondé » (US05).
**Parcours** : C4 [Voir] → **C5**. [Réclamer cet écart] → C6. [Marquer « Non fondé »] → C5b (confirmation) → C5. [← Retour au rapport] → C4, focus sur le « Voir » de la ligne ouverte (décision C4 du 07/12). Depuis la liste des écarts : C7 [Voir] → **C5** ; [← Retour à la liste des écarts] → C7, avec ses filtres conservés (décision du 09/12).
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 11 (« C5 », trois cas).
**Appareil** : PC uniquement (objectif 3 tout sur PC).
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus (US05).

## Contenu, de haut en bas
1. En-tête PC : menu (« Commissions » actif), engrenage « Réglages », interrupteur de thème.
2. Lien de retour vers la page d'où vient Marc : « ← Retour au rapport » (depuis C4) ou « ← Retour à la liste des écarts » (depuis C7, *proposition*, décision du 09/12).
3. Titre « Détail d'un écart » ; dessous, « Écart · Fournisseur 1 · [mois] » ; à droite, « Statut : À vérifier » en texte (décision du 08/12 : pas d'étiquette, `composants.md` la réserve au « URGENT » de N5). Un nouvel écart est « À vérifier » (annotation 1).
4. Type d'écart (titre de niveau 2, icône + mots identiques à C4) et une phrase qui l'explique.
5. Deux blocs côte à côte : « Votre commande » et « Ligne du relevé » ; dessous, bloc « Calcul ». Toutes les informations sont des paires libellé / valeur (liste de définitions, annotation 7).
6. Actions : « Marquer « Non fondé » » (secondaire, ouvre C5b, annotation 6) et « Réclamer cet écart » (principal, ouvre C6, annotation 5).

## Les trois cas
| Cas | Votre commande | Ligne du relevé | Calcul |
|---|---|---|---|
| A · Commission différente (annotation 2) | Commande [n°], date | Commande [n°], montant, commission versée | Règle appliquée [description] · [taux] ; commission attendue ; commission versée ; différence en toutes lettres : « Il manque [montant] € » ou « Versé en trop : [montant] € » |
| B · Commande absente du relevé (annotation 3) | Commande [n°], date | « aucune trouvée » | Commission attendue : « inconnue (la commande n'a pas de montant dans l'outil) » ; commission versée : « aucune » |
| C · Ligne inconnue (annotation 4) | « aucune trouvée » | Commande [n°], montant, commission versée | Commission attendue : « sans objet (aucune commande de votre part) » ; commission versée |

## Règles (décisions du 08/12)
- **Cas B** : pas de chiffre pour la commission attendue, cohérent avec le « — » de C4 (le wireframe affichait « Attendue [commission] » : corrigé).
- **Différence** (cas A) : sens écrit en mots, jamais un nombre signé.
- **Après traitement** : « Non fondé » → « Marqué « Non fondé » le [date]. » et bouton « Annuler « Non fondé » » (retour à « À vérifier ») ; « Réclamé » → « Réclamé le [date]. Quand le fournisseur a régularisé, marquez l'écart « Réglé ». » et bouton « Marquer comme « Réglé » » (décision du 08/12, voir C7) ; « Réglé » → « Réclamé le [date], réglé le [date]. », sans action.
- **Relevé contrôlé** : les statuts « À vérifier » et « Non fondé » ne changent plus ; un écart « Réclamé » peut encore être marqué « Réglé » (« Relevé contrôlé le [date]. Réclamé le [date] : seul « Réglé » reste possible. »). Correction du 08/12 : la version précédente disait « lecture seule », ce qui empêchait de marquer « Réglé » un écart réclamé d'un relevé contrôlé, alors que C1 montre justement ces écarts « en attente de régularisation ».
- **Navigation** : un seul lien de retour, vers le point de départ (C4 ou C7, décision du 09/12) ; retour à C7 avec les filtres choisis par Marc ; pas d'écart suivant / précédent dans le MVP.

## États à maquetter
- Cas A, B, C à vérifier.
- Réclamé (cas A).
- Non fondé, annulable (cas C).
- Relevé contrôlé (seul « Réglé » possible).
- Réglé (planche 10, ajoutée le 08/12).
- Hors connexion (cas B) : encart « Hors connexion : les écarts restent lisibles, mais ne peuvent pas être traités. Réessayez quand la connexion revient. » *(proposition, même texte que C4)* ; boutons inactifs. Avec le cas A, la page défile.
- Focus : « Réclamer cet écart ».
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Desktop et mobile
- Desktop : blocs « Votre commande » et « Ligne du relevé » côte à côte, « Calcul » sur toute la largeur.
- Mobile : sans objet.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Lien retour, Titre, Paires libellé / valeur, Bloc (carte d'information), Bouton secondaire, Bouton principal, Encart « Hors connexion ».

## Questions ouvertes
- Rapprochement des lignes et montant de la commande : on attend un vrai relevé (decisions.md).
- Format des montants et des taux : à définir.
- Texte de l'encart « Hors connexion » : proposition à valider.
- Libellé « ← Retour à la liste des écarts » : proposition à valider avec Marc ; focus au retour sur C7 : à définir.

## Données
Revenus de Marc, visibles après déverrouillage seulement, sur le PC. Données fictives (« Fournisseur 1 », « [mois] », « [n°] », « [date] », « [montant] », « [commission] », « [description] », « [taux] »).
