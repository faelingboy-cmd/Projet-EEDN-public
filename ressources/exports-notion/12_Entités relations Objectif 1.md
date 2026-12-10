# Entités relations Objectif 1

> Source Notion : https://app.notion.com/p/4257c2c22631803c9585eae700bb85f1

**Scénario :**

Marc doit prendre les commandes des garagistes dans son application, **en indiquant pour chaque produit chez quel fournisseur il le commande**. Le soir, il doit les retranscrire sur les sites web des fournisseurs.

**Description des relations**

Relation entre les entités de l'application :

- Une commande est passée par un garagiste
- Marc inscrit la commande dans son application
- Une commande contient des produits (on gère aussi la quantité d'un produit)
- **Un même produit peut être disponible chez plusieurs fournisseurs : pour chaque ligne, Marc choisit l'offre d'un fournisseur**
- **Le prix d'un produit dépend du fournisseur et de la quantité commandée**
- L'application trie et classe la commande **selon le fournisseur de chaque ligne** *(et non plus selon les références)*

→ Côté Marc

- Marc ouvre son application le soir
- Marc va dans les dossiers spécifiques à chaque fournisseur
- Marc va dans chaque site web des fournisseurs
- Il entre ses commandes pour chaque fournisseur
- **Il marque chaque ligne comme saisie**

**Liste des entités**

- garage
- Order
- Order_Product
- Product
- Supplier
- Supplier_Product
- Price_Tier

**Phrases décrivant les relations**

Relation Garage – Order

- Un Garage peut passer plusieurs Order (il peut ne pas en passer).
- Un Order est toujours passé par un Garage, et un seul.

Relation Order – Order_product

- Un Order contient au moins un Order_product, et peut en contenir plusieurs.
- Un Order_product appartient toujours à un Order, et un seul.

Relation Supplier_Product – Order_product

- Une Supplier_Product peut apparaître dans plusieurs Order_product (elle peut n'apparaître dans aucun).
- Un Order_product concerne toujours une Supplier_Product, et une seule, avec sa quantité.

Relation Product – Supplier_Product

- Un Product est proposé par au moins un Supplier, et peut l'être par plusieurs.
- Une Supplier_Product concerne toujours un Product, et un seul.

Relation Supplier – Supplier_Product

- Un Supplier propose au moins un Product, et peut en proposer plusieurs.
- Une Supplier_Product appartient toujours à un Supplier, et un seul.

Relation Supplier_Product – Price_Tier

- Une Supplier_Product a au moins un Price_Tier, et peut en avoir plusieurs.
- Un Price_Tier appartient toujours à une Supplier_Product, et une seule.

```plantuml
@startuml ER_objectif_1

title Diagramme entité-relation pour l'objectif 1

entity "garage" as garage {
    *id
    --
    nom
    adresse
    telephone
    email
}

entity "order" as orders {
    *id
    --
    date
}

entity "order_product" as order_product {
    *id
    --
    quantite
    prix_unitaire
    statut
}

entity "product" as product {
    *id
    --
    reference
    nom
    description
}

entity "supplier" as supplier {
    *id
    --
    nom
    adresse
    telephone
    email
    site_web
}

entity "supplier_product" as supplier_product {
    *id
    --
    reference_fournisseur
}

entity "price_tier" as price_tier {
    *id
    --
    quantite_min
    prix_unitaire
}

garage ||--o{ orders
orders ||--|{ order_product
supplier_product ||--o{ order_product
product ||--|{ supplier_product
supplier ||--|{ supplier_product
supplier_product ||--|{ price_tier

@enduml
```

*[Image du diagramme dans Notion]*

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Aucune modification de ton modèle : il est cohérent avec les wireframes de l'objectif 1. Voici deux points à garder en tête.

- **Prix (Déc. 2)** : les prix ne sont pas affichés pendant la saisie dans le MVP. `price_tier` et `order_product.prix_unitaire` restent dans le modèle, mais aucun écran du MVP ne les utilise. À toi de décider : les garder pour plus tard, ou les retirer du MVP.
- **Référence inconnue (écran M5, cas B)** : `order_product` est toujours lié à une `supplier_product`. Une référence qui n'existe pas encore doit donc être créée (product + supplier_product) avant d'enregistrer la ligne. La question est notée « à confirmer avec Marc » dans les wireframes.
