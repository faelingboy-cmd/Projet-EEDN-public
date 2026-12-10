# Écran C10 : règles de commission (PC)

**Objectif** : saisir, pour chaque fournisseur, la règle qui sert à calculer la commission attendue, avant le premier contrôle (Story 3, Q7).
**Parcours** : menu « Règles de commission » → **C10** (annotation 1) ; C3 [Ajouter la règle de Fournisseur 3] → **C10**. [Enregistrer les règles] → reste sur C10 avec « Règles enregistrées. ».
**Wireframe** : docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf, page 17 (« C10 »).
**Appareil** : PC uniquement.
**Gabarit** : PC · page de travail (composants.md).
**MVP** : inclus.

## Contenu, de haut en bas
1. En-tête PC : menu (« Règles de commission » actif), engrenage « Réglages », interrupteur de thème.
2. Titre « Règles de commission par fournisseur » ; dessous : « Une règle par fournisseur. Un taux modifié s'applique aux relevés ajoutés ensuite ; les relevés déjà comparés gardent leur règle. »
3. Une carte par fournisseur, côte à côte (trois fournisseurs aujourd'hui, information de Jimmy du 08/12) : titre « Fournisseur [n] », champs « Description de la règle » et « Taux (%) », libellés visibles au-dessus, unité dans le libellé (annotations 2 et 6).
4. Fournisseur sans règle : texte « Aucune règle : la commission attendue ne peut pas être calculée. » avec icône (annotation 4).
5. Bouton principal « Enregistrer les règles » (annotation 6).

## Règles (décisions du 08/12)
- **Une seule règle par fournisseur dans le MVP** ; pas de « + Ajouter une règle ». Raison : `commission_rule` n'a qu'une description et un taux, rien ne dit à quelles lignes du relevé une règle s'applique ; avec plusieurs règles, l'outil ne pourrait pas choisir (annotation 3 du wireframe non retenue). À revoir avec les vraies règles (annotation 5) : le modèle de données devra alors être complété.
- **Règle modifiée** : s'applique aux relevés ajoutés après l'enregistrement ; les relevés déjà comparés gardent la règle affichée en C5. Avant enregistrement : « Taux modifié, non enregistré. Il s'appliquera aux relevés ajoutés après l'enregistrement. »
- **Fournisseur sans règle** : C3 bloque « Comparer à mes commandes » (nouvel état C3-9).
- **Taux** : format et bornes à définir (décimales ?) ; saisie invalide : « Écrivez le taux en chiffres, sans le signe %. ».
- **Plus de trois fournisseurs** : les cartes passent à la ligne.

## États à maquetter
- Une règle manquante.
- Taux modifié, non enregistré.
- Taux invalide.
- Règles enregistrées.
- Hors connexion : encart « Hors connexion : les règles restent lisibles, mais ne peuvent pas être modifiées. Réessayez quand la connexion revient. » *(proposition)* ; champs en lecture, bouton inactif.
- Focus : description de Fournisseur 3.
- Thème sombre.
À l'ouverture, le focus va sur le titre.

## Composants (voir composants.md)
En-tête PC, Menu principal PC, Titre, Bloc (carte), Champ de formulaire, Message, Bouton principal, Encart « Hors connexion ».

## Questions ouvertes
- Vraies règles des fournisseurs : à récupérer (jalon « Relevés et règles de commission récupérés ») ; une description et un taux suffiront-ils ? À vérifier avec Marc.
- Format et bornes du taux : à définir.

## Données
Taux de commission par fournisseur : liés aux revenus de Marc, sur le PC, après déverrouillage. Données fictives (« Fournisseur 1 », « [description] », « [taux] »).
