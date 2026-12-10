# Entités relations Objectif 3

> Source Notion : https://app.notion.com/p/4287c2c226318020b4a2da9b17673618

#### Scénario :

Chaque mois, Marc reçoit le relevé de commissions de chacun de ses trois fournisseurs : deux par mail, le troisième à télécharger sur un portail. Il ajoute les relevés dans son application, qui les compare à ses commandes et lui montre les écarts. Marc vérifie chaque écart, puis le réclame au bon fournisseur.

#### Description des relations

Relation entre les entités de l'application :

- Chaque fournisseur envoie un relevé de commissions par mois
- Marc ajoute le relevé dans l'application
- Un relevé contient plusieurs lignes (commande, montant, commission versée)
- L'application rapproche chaque ligne du relevé de la commande correspondante
- L'application calcule la commission attendue selon la règle du fournisseur
- L'application signale les écarts : commission différente, commande absente du relevé, ligne inconnue
- Marc vérifie le détail de chaque écart
- Marc réclame l'écart au fournisseur, puis le marque comme « réclamé », puis « réglé »<mark> ; s'il juge que ce n'est pas une erreur, il le marque « non fondé »</mark>
- <mark>Marc marque le relevé comme contrôlé ; l'application le classe par mois et par fournisseur</mark>

#### Liste des entités

- supplier
- order
- commission_statement
- statement_line
- commission_rule
- gap

#### Phrases décrivant les relations

**supplier – commission_statement**

- Un supplier envoie plusieurs commission_statement (il peut n'en avoir envoyé aucun).
- Un commission_statement vient toujours d'un supplier, et un seul.

**commission_statement – statement_line**

- Un commission_statement contient au moins une statement_line, et peut en contenir plusieurs.
- Une statement_line appartient toujours à un commission_statement, et un seul.

**order – statement_line**

- Un order peut apparaître dans plusieurs statement_line (il peut n'apparaître dans aucune : c'est un oubli du fournisseur).
- Une statement_line est rapprochée d'au plus un order (elle peut n'en trouver aucun : c'est une ligne inconnue).

**supplier – commission_rule**

- Un supplier a au moins une commission_rule, et peut en avoir plusieurs.
- Une commission_rule appartient toujours à un supplier, et un seul.

**order – gap**

- Un order peut avoir plusieurs gap (il peut n'en avoir aucun).
- Un gap concerne au plus un order (il peut n'en concerner aucun : c'est une ligne inconnue).

**statement_line – gap**

- Une statement_line peut avoir plusieurs gap (elle peut n'en avoir aucun).
- Un gap concerne au plus une statement_line (il peut n'en concerner aucune : c'est une commande absente du relevé).

**supplier – gap**

- Un supplier peut avoir plusieurs gap à réclamer (il peut n'en avoir aucun).
- Un gap est toujours réclamé à un supplier, et un seul.

```plantuml
@startuml ER_objectif_3

title Diagramme entité-relation pour l'objectif 3

entity "supplier" as supplier {
*id
--
nom
telephone
email
site_web
}

entity "order" as orders {
*id
--
date
}

entity "commission_statement" as commission_statement {
*id
--
mois
date_reception
fichier
statut
}

entity "statement_line" as statement_line {
*id
--
reference_commande
montant
commission_versee
}

entity "commission_rule" as commission_rule {
*id
--
description
taux
}

entity "gap" as gap {
*id
--
type
commission_attendue
commission_versee
statut
}

supplier ||--o{ commission_statement
commission_statement ||--|{ statement_line
orders |o--o{ statement_line
supplier ||--|{ commission_rule
orders |o--o{ gap
statement_line |o--o{ gap
supplier ||--o{ gap

@enduml
```

*[Image du diagramme dans Notion]*

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Textes surlignés en bleu : ajoutés. Le reste n'a pas été modifié.

- **supplier.telephone et supplier.email** : ajoutés (déjà présents dans ton ER objectif 1), pour que Marc puisse appeler ou écrire au fournisseur depuis l'outil (Q9).
- **commission_statement.statut** : nouvel attribut (« contrôlé » ou non) (Q8).
- **gap.statut** : valeurs « À vérifier », « Réclamé », « Réglé », « Non fondé » (Q4).
- **Trou à combler (Q5), non modifié :** pour rapprocher une ligne de relevé d'une commande, il faut une information commune (`reference_commande` d'un côté, rien de l'autre : `order` n'a que `date`). Et pour calculer `commission_attendue`, il faut un montant de commande. À définir avec Marc quand un relevé réel aura été récupéré (jalon de ta roadmap).
- **Forme :** ton code PlantUML est collé en texte simple sur cette page ; mets-le dans un bloc de code, comme pour les objectifs 1 et 2, puis régénère l'image.
