# Entités relations Objectif 2

> Source Notion : https://app.notion.com/p/4257c2c2263180489ef7ce66370d3578

### **Scénario :**

Marc doit prendre note des demandes des garagistes, les enregistre dans son téléphone. Il consulte ensuite les sites web des fournisseurs et y répond quand il a un peu de temps libre

### **Description des relations**

Relation entre les entités de l'application :

Une demande est faite par le garagiste

Marc la note dans son téléphone

La demande est archivée dans l'application

Marc retourne dans son téléphone pour examiner les demandes

il va sur les site web des fournisseur pour vérifier la disponibilité et le prix

Il répond au garagiste<mark> par téléphone ou par email (ouvert depuis l'application, sans envoi automatique), puis il enregistre le prix donné ou indique que la pièce n'est pas disponible</mark>

### **Liste des entités**

garage

request

~~Order_product~~

Product

Supplier

<mark>Supplier_product</mark>

### **Phrases décrivant les relations**

#### **Relation garage – request**

Un Garage peut demander plusieurs request (il peut ne rien demandé).

Une request est toujours passé par un Garage, et un seul.

~~**Relation Order – Order_product**~~

~~Un Order contient au moins un Order_product, et peut en contenir plusieurs.~~

~~Un Order_product appartient toujours à un Order, et un seul.~~

~~**Relation Product – Order_product**~~

~~Un Product peut apparaître dans plusieurs Order_product (il peut n'apparaître dans aucun).~~

~~Un Order_product concerne toujours un Product, et un seul, avec sa quantité.~~

<mark>**Relation Product – request**</mark>

<mark>Un Product peut être demandé dans plusieurs request (il peut n'être demandé dans aucune).</mark>

<mark>Une request concerne au plus un Product : la référence est facultative, une request sans Product est « À compléter ».</mark>

**Relation Supplier – Product** <mark>(via Supplier_product)</mark>

Un Supplier fournit au moins un Product, et peut en fournir plusieurs.

Un Product peut être fourni par un ou plusieurs Supplier.

```plantuml
@startuml ER objectif 2

title Diagramme entité-relation pour l'objectif 2

entity "garage" as garage {
    *id
    --
    nom
    adresse
    telephone
    email
}

entity "request" as request {
    *id
    --
    date_demande
    quantite
    note
    urgence
    statut
    prix_donne
    date_reponse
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
    site_web
}

entity "supplier_product" as supplier_product {
    *id
    --
    reference_fournisseur
}

garage ||--o{ request
product |o--o{ request
product ||--|{ supplier_product
supplier ||--|{ supplier_product

@enduml
```

*[Image du diagramme dans Notion]*

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Textes surlignés en bleu : ajoutés. Textes barrés : à retirer. Le reste n'a pas été modifié.

- **Liste des entités et phrases** : elles parlaient d'Order et d'Order_product (objectif 1), alors que ton code PlantUML utilise request et supplier_product. J'ai aligné la liste et les phrases sur ton code.
- **request.urgence** : nouvel attribut (Q2, demande urgente affichée en premier).
- **request.statut** : valeurs « À traiter », « Répondue », « Non disponible » (Q4).
- **product – request** : `||--o{` devient `|o--o{`. Une demande peut être enregistrée sans référence (Q5).
- **À faire de ton côté :** régénérer l'image du diagramme à partir du code mis à jour, car l'image affichée est l'ancienne version.
