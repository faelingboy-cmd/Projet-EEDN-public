# Méthodologie objectif 3

> Source Notion : https://app.notion.com/p/4247c2c2263180138b98e18d5839070b

**Rappel objectif 3 :** Contrôler ses commissions plus vite, sans laisser passer d'erreur.

### **Méthodologie diagramme d'activité**

#### **point de départ, ma story :**

En tant que Marc, je veux consulter le rapport de commission fait par l'outil pour voir si il y a des  écarts sur mes commissions. Si oui, vérifier les écarts entre les rapports de commission des fournisseurs et ~~les factures~~ <mark>mes commandes</mark>, pour pointer les erreurs, et rappeler mes fournisseurs au cas échéant.

### **réflexion :**

acteurs : Marc, les fournisseurs, l'outil qui calcule les écart de commissions, les rapports de commission des fournisseurs, ~~les factures~~ <mark>les commandes de Marc</mark>

déclencheur : Marc ouvre le rapport de commissions fait par l'outil

étapes :

Ouvrir le rapport de commission fait par l'outil afin de vérifier s'il y a des écarts

S'il y a des erreurs :

Ouvrir les rapports des fournisseurs

~~Ouvrir le dossier contenant les factures~~ <mark>Consulter le détail de chaque écart dans l'outil (ligne du relevé et commande)</mark>

Comparer les 2 pour voir d'où viennent les erreurs

Rappeler les fournisseurs qui ont fait des erreurs pour leur signaler

~~Transmettre de rapport de commissions aux fournisseurs~~ <mark>Marquer chaque écart « réclamé » puis « réglé », ou « non fondé »</mark>

Classer et sauvegarder ses rapports <mark>(Marc marque le relevé « contrôlé » ; l'outil le classe par mois et par fournisseur)</mark>

Fin :

Marc a traité ses commission, il est à jour et il n'y a pas d'erreur

### **code plantuml :**

```plantuml
@startuml
title Controle des commissions de Marc
start
:Marc doit vérifier ses commissions;
:Marc dépose les relevés PDF des fournisseurs dans l'application;
if (le relevé est lisible et complet?) then (oui)
  :l'application compare les lignes du relevé aux commandes;
else (non)
  :l'application affiche un message d'erreur;
  :Marc dépose un autre fichier;
  :l'application compare les lignes du nouveau relevé aux commandes;
endif
:Marc ouvre le rapport de commission;
:Marc vérifie si l'outil a trouvé des écarts;
if (écarts) then (oui)
  :l'application affiche les écarts;
  :Marc consulte le détail de l'écart (ligne du relevé et commande);
  if (l'écart est fondé?) then (oui)
    :Marc appelle le fournisseur pour réclamer l'écart;
    :Marc marque l'écart « réclamé »;
    :le fournisseur régularise (hors de l'application);
    :Marc marque l'écart « réglé »;
  else (non)
    :Marc marque l'écart « non fondé »;
  endif
else (non)
endif
:Marc marque le relevé comme contrôlé;
:l'application classe le relevé par mois et par fournisseur;
stop
@enduml
```

*[Image du diagramme dans Notion]*

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Textes surlignés en bleu : ajoutés. Textes barrés : remplacés. Le code PlantUML a été réécrit, car presque toutes ses lignes étaient concernées.

- **Factures → commandes** (Q1) : Marc a dit dans l'entretien que ce sont les fournisseurs qui facturent les garages. Lui compare ses relevés à ses commandes.
- **« L'application de prise de note » et « enregistre les demandes »** : restes de l'objectif 2, supprimés.
- **« Marc corrige les erreurs »** : supprimé. L'erreur vient du fournisseur ; Marc la réclame, il ne corrige pas le relevé (Q4).
- **« Les fournisseurs valident et renvoient le rapport »** : se passe hors de l'outil. Dans l'outil, Marc marque l'écart « réclamé », « réglé » ou « non fondé » (Q4).
- **Ajouts** : dépôt du relevé PDF avec message d'erreur s'il est illisible (Q3) ; « relevé contrôlé » et classement par mois (Q8) ; `start` / `stop`.
- **À faire de ton côté :** régénérer l'image du diagramme.
