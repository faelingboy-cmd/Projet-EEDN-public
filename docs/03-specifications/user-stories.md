# User stories Must du MVP

Source : page Notion « Le MVP ». Les critères complets et à jour sont dans le [cahier des charges](cahier-des-charges.md).

## US01 — Saisir une commande sur le téléphone de Marc

En tant que Marc, lors de mes déplacements, je veux saisir mes commandes sur mon téléphone, pour pouvoir les retranscrire rapidement le soir sur le site des fournisseurs.

Critères d'acceptation :
1. Marc accède facilement à ses commandes sur son téléphone.
2. Les commandes enregistrées correspondent exactement à ce que le client a commandé.
3. Les commandes sont assez claires pour que Marc puisse les retranscrire.

Informations manipulées : commande, téléphone. Objectif lié : 1.

## US02 — Classer automatiquement chaque ligne de commande par fournisseur et en faire un récapitulatif

En tant que Marc, je veux que mes commandes soient classées et qu'un récapitulatif soit fait pour chaque fournisseur, afin de gagner du temps quand je les passe le soir.

Critères d'acceptation :
1. Les lignes sont triées correctement, pour que Marc n'ait pas à passer d'un site à l'autre en désordre.
2. Marc accède facilement à son outil.
3. Marc lit clairement le récapitulatif de chaque fournisseur pour le saisir sur son site.

Informations manipulées : commande, téléphone, site web du fournisseur. Objectif lié : 1.

## US03 — Noter une demande de prix en quelques secondes pendant la visite

En tant que Marc, je veux saisir mes demandes de prix en quelques secondes sur mon téléphone pendant mes visites, afin qu'elles ne soient pas perdues et restent faciles à retrouver.

Critères d'acceptation :
1. Les demandes sont correctement enregistrées dans le téléphone.
2. Marc y accède facilement.
3. Marc lit clairement les demandes pour pouvoir y répondre.

Informations manipulées : demandes client, téléphone. Objectif lié : 2.

## US04 — Signaler les écarts

En tant que Marc, je veux être averti quand il y a un écart entre mes commandes et mes commissions, pour lancer une vérification.

Critères d'acceptation :
1. Marc obtient un signal quand il y a un écart entre les commandes et les commissions.
2. Marc accède facilement à ce signal, dans l'application sur le PC (pas de notification sur le téléphone, décision du 01/12).
3. Le signal arrive à temps pour qu'il puisse réclamer.

Informations manipulées : relevés, commandes. Objectif lié : 3.

## US05 — Trier les lignes de chaque relevé (commande, montant, commission) pour pouvoir les vérifier

En tant que Marc, je veux voir pourquoi un écart de commission m'est signalé, afin de le vérifier moi-même rapidement et de relancer mon fournisseur.

Critères d'acceptation :
1. L'information est précise et juste.
2. Marc accède facilement à son tableau.
3. Le tableau permet de constater clairement les écarts entre les relevés, les commandes et les commissions.

Informations manipulées : relevés, commandes. Objectif lié : 3.

## Diagramme de cas d'utilisation

```plantuml
@startuml
left to right direction
actor Marc
rectangle "Outil du commercial" {
  usecase "Saisir une commande" as UC1
  usecase "Consulter le récapitulatif par fournisseur" as UC2
  usecase "Noter une demande de prix" as UC3
  usecase "Voir les écarts de commission signalés" as UC4
  usecase "Vérifier le détail d'un écart" as UC5
}
Marc --> UC1
Marc --> UC2
Marc --> UC3
Marc --> UC4
Marc --> UC5
@enduml
```

> À faire (remarque du cours) : mettre toutes les actions possibles dans le diagramme.
