# CLAUDE.md : le dossier ihm/ (Projet EEDN)

Avant toute demande : lis la skill de design et ses conventions de code, la fiche de l'écran
concerné, et regarde l'image de la maquette que je te donne.

## Le cadre (il remplace la règle « ne produis pas de code »)
- Stack imposée : HTML, CSS, JavaScript, sans framework ni build ; Alpine.js v3 local ;
  polices locales ; liens relatifs. Aucune autre bibliothèque sans mon accord.
-  Si ma demande en couvre plusieurs, propose un ordre.
- Annonce les fichiers que tu vas modifier avant de les modifier.
- Toute valeur vient de css/tokens.css. Ce qui manque, tu le signales sans l'inventer.
- Avant de me rendre la main : vérifie avec les checklists RGAA et RGPD et compare à la maquette.
- Explique ce que tu as fait en mots simples : je ne suis pas développeur.
- Propose un message de commit ; c'est moi qui commite.
- Données fictives. Aucun chiffre, date ou durée inventés. Réponds en français.

## État
- Fait (10/12/2026) : tous les écrans du MVP, dans `pages/`.
  - Objectif 1 : M1 à M7, M3b, D1, D2, D4 ; M6b est dans la page M6, D3 dans la page D2.
  - Objectif 2 : N3 à N5, T1 à T4 ; T5 est dans la page T1.
  - Objectif 3 : C1 à C5, C3b, C7, C9, C10 ; C5b et C6 sont dans la page C5, C8 dans la page C4.
  - Autres : P1 (déverrouiller sur PC), G1 (garages), R1 (réglages).
  - Sommaire : `index.html`, un lien vers chaque page. Toutes les pages sont reliées, du déverrouillage aux commissions.
- En cours : tests au lecteur d'écran et sur un vrai téléphone Android ; essai par Marc.
- À faire : branchement aux données (outil technique non choisi).