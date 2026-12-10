# Méthodologie objectif 1

> Source Notion : https://app.notion.com/p/4237c2c2263180a3aaa4ec19de7c50eb

### **Méthodologie diagramme d'activité**

#### **point de départ, ma story :**

En tant que Marc, je veux pouvoir inscrire mes commandes passées par les garagistes sur mon téléphone, afin qu'elle soient classées numériquement par fournisseur, afin que je puisse les entrer, le soir, sur le site des fournisseurs

### **réflexion :**

acteurs : Marc, Les garagistes, les fournisseurs, le système qui prend les commandes et les classes

déclencheur : Marc ouvre son téléphone et va dans son application de prise de commandes

étapes :

Ouvrir l'application de prise de commandes

prendre les commandes des garagistes avec les bonnes références

l'application classe les commandes de Marc

<mark>si la référence existe chez plusieurs fournisseurs, ou si elle est inconnue, Marc choisit lui-même le fournisseur de la ligne</mark>

Marc retourne sur son application le soir

il ouvre 1 dossier pour chaque fournisseur et entre les commande <mark>; il marque chaque ligne comme saisie</mark>

Fin :

Marc a traité toutes ses commandes et il a gagné du temps

### **code plantuml :**

*(Fichier joint dans Notion : plantuml_objectif_1.puml)*

```plantuml
@startuml
title Traiter les commandes de la journées
start
:ouvrir l'application d'enregistrement des commandes;
:entrer les commandes des garagistes;
:enregistrer les commandes dans le système;
:l'application trie les commandes par fournisseur;
if (la référence de la commande correspond au fournisseur 1) then (oui)
  :Classer la commande dans le dossier du fournisseur 1;
else (non)
:classer dans le bon dossier;
endif
  if (la référence de la commande correspond au fournisseur 2) then (oui)
    :Classer la commande dans le dossier du fournisseur 2;
  else (non)
  :classer dans le bon dossier;
endif
  if (la référence de la commande correspond au fournisseur 3) then (oui)
  :Classer la commande dans le dossier du fournisseur 3;
  else (non)
  :classer dans le bon dossier;
endif
:Marc ouvre son application pour passer ses commades aux fournisseurs;
:il ouvre le dossier du fournisseur 1;
if (toutes les référence correspondent au bon fournisseur) then (oui )
:Marc passe sa commande sur le site du fournisseur 1;
else (non)
:marc replace la commande dans le bon dossier;
endif
:Marc ouvre le dossier du fournisseur 2;
if (toutes les référence correspondent au bon fournisseur) then (oui )
:Marc passe sa commande sur le site du fournisseur 2;
else (non)
:marc replace la commande dans le bon dossier;
endif
:Marc ouvre le dossier du fournisseur 3;
if (toutes les référence correspondent au bon fournisseur) then (oui )
:Marc passe sa commande sur le site du fournisseur 3;
else (non)
:marc replace la commande dans le bon dossier;
endif
:Marc vérifie que toutes les commandes ont été passées et que les dossiers sont vides;
if (toutes les commandes ont été passées et que les dossiers sont vides) then (oui)
  :Marc ferme son application;
else (non)
  :Marc passe les commandes restantes;
endif
:toutes ses commandes sont passées, il a fini sa journée;
@enduml
```

*[Image du diagramme dans Notion]*

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Textes surlignés en bleu : ajoutés. Le reste n'a pas été modifié, y compris le code PlantUML.

- **Choix du fournisseur par Marc** (Déc. 1) : quand la référence existe chez plusieurs fournisseurs ou qu'elle est inconnue. C'est cohérent avec ton ER (un produit peut être proposé par plusieurs fournisseurs).
- **Marquer chaque ligne comme saisie** : déjà dans le scénario de ton ER objectif 1, mais absent de ce diagramme.
- **À décider de ton côté :** ton code PlantUML ne montre pas encore ces deux étapes. Si tu l'adaptes, pense à régénérer l'image.
