# Source des wireframes v4

Ce dossier contient le programme qui produit les PDF de `docs/04-conception/wireframes/`.
Pour faire une nouvelle version des wireframes, on modifie ces fichiers puis on régénère les PDF : on ne retouche jamais les PDF à la main.

## Les fichiers

| Fichier | Contenu |
| --- | --- |
| `obj1.py` | Objectif 1 : écrans M et D (commandes), annotations, synthèse |
| `obj2.py` | Objectif 2 : écrans N et T (demandes de prix) |
| `obj3.py` | Objectif 3 : écrans P et C (commissions) |
| `common.py` | Écrans partagés : déverrouillage, accueil commun, liste de garages |
| `lib.py` | Outils de dessin : cadres téléphone et PC, boutons, champs, tableaux, fenêtres de dialogue, pages communes |

Chaque écran est décrit par une liste d'éléments (titre, champ, bouton, message…) et une liste d'annotations (type, texte, source).
Pour changer un libellé, on le change dans `objN.py` ; pour changer l'aspect d'un élément, dans `lib.py`.

## Régénérer les PDF

Il faut Python 3, la bibliothèque `reportlab` (`pip install reportlab`) et les polices DejaVu Sans.

Depuis ce dossier :

```
python obj1.py ../../docs/04-conception/wireframes/wireframes-objectif-1-v4.pdf
python obj2.py ../../docs/04-conception/wireframes/wireframes-objectif-2-v4.pdf
python obj3.py ../../docs/04-conception/wireframes/wireframes-objectif-3-v4.pdf
```

Pour une nouvelle version, changer le nom de sortie (`-v5.pdf`), la ligne « Version » de la couverture dans chaque `objN.py`, puis les renvois listés dans `docs/04-conception/README.md`.

Les polices sont cherchées dans `/usr/share/fonts/truetype/dejavu` (Linux). Sur un autre poste, indiquer leur dossier avec la variable d'environnement `EEDN_FONTS` (par exemple sous Windows : `set EEDN_FONTS=C:\chemin\vers\dejavu`).

## Règles

- Mêmes règles que le reste du dépôt : données fictives uniquement, aucun chiffre inventé (`[n]`, `[date]`, `[montant]`), chaque annotation cite sa source.
- Toute modification de parcours ou de libellé est d'abord une décision consignée dans `docs/decisions.md`.
