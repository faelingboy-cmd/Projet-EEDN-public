# Modèle entités-relations

Sources : pages Notion « Entités relations Objectif 1, 2, 3 ». Le code PlantUML de chaque diagramme est dans le fichier `.puml` correspondant.

## Objectif 1 — Commandes (`er-objectif-1.puml`)

**Scénario** : Marc prend les commandes des garagistes dans son application, en indiquant pour chaque produit chez quel fournisseur il le commande. Le soir, il les retranscrit sur les sites des fournisseurs et marque chaque ligne comme saisie.

Entités : `garage`, `order`, `order_product`, `product`, `supplier`, `supplier_product`, `price_tier`.

- Un garage peut passer plusieurs commandes (ou aucune) ; une commande est toujours passée par un seul garage.
- Une commande contient au moins une ligne (`order_product`) ; une ligne appartient à une seule commande.
- Une offre fournisseur (`supplier_product`) peut apparaître dans plusieurs lignes (ou aucune) ; une ligne concerne une seule offre, avec sa quantité.
- Un produit est proposé par au moins un fournisseur ; une offre concerne un seul produit.
- Un fournisseur propose au moins un produit ; une offre appartient à un seul fournisseur.
- Une offre a au moins un palier de prix (`price_tier`) ; un palier appartient à une seule offre.
- L'application classe la commande selon le fournisseur de chaque ligne.

## Objectif 2 — Demandes de prix (`er-objectif-2.puml`)

**Scénario** : Marc note les demandes des garagistes sur son téléphone, consulte ensuite les sites des fournisseurs et y répond quand il a du temps, par téléphone ou par email ouvert depuis l'application, puis enregistre le prix donné ou indique « Non disponible ».

Entités : `garage`, `request`, `product`, `supplier`, `supplier_product`.

- Un garage peut faire plusieurs demandes (ou aucune) ; une demande vient toujours d'un seul garage.
- Un produit peut être demandé dans plusieurs demandes (ou aucune) ; une demande concerne au plus un produit : sans produit, elle est « À compléter ».
- Un fournisseur fournit au moins un produit ; un produit peut être fourni par un ou plusieurs fournisseurs (via `supplier_product`).
- `request.statut` : « À traiter », « Répondue », « Non disponible ». `request.urgence` : les demandes urgentes apparaissent en premier.

## Objectif 3 — Commissions (`er-objectif-3.puml`)

**Scénario** : chaque mois, Marc reçoit le relevé de commissions de chacun de ses trois fournisseurs (deux par mail, le troisième sur un portail). Il les ajoute dans l'application, qui les compare à ses commandes et lui montre les écarts. Marc vérifie chaque écart et le réclame au bon fournisseur.

Entités : `supplier`, `order`, `commission_statement`, `statement_line`, `commission_rule`, `gap`.

- Un fournisseur envoie plusieurs relevés (ou aucun) ; un relevé vient d'un seul fournisseur.
- Un relevé contient au moins une ligne ; une ligne appartient à un seul relevé.
- Une commande peut apparaître dans plusieurs lignes de relevé (aucune = oubli du fournisseur) ; une ligne est rapprochée d'au plus une commande (aucune = ligne inconnue).
- Un fournisseur a au moins une règle de commission ; une règle appartient à un seul fournisseur.
- Une commande peut avoir plusieurs écarts ; un écart concerne au plus une commande (aucune = ligne inconnue).
- Une ligne de relevé peut avoir plusieurs écarts ; un écart concerne au plus une ligne (aucune = commande absente du relevé).
- Un fournisseur peut avoir plusieurs écarts à réclamer ; un écart est réclamé à un seul fournisseur.
- `gap.statut` : « À vérifier », « Réclamé », « Réglé », « Non fondé ». `commission_statement.statut` : contrôlé ou non.

## Points ouverts

- **Prix (Déc. 2)** : les prix ne sont pas affichés pendant la saisie dans le MVP. `price_tier` et `order_product.prix_unitaire` ne sont utilisés par aucun écran du MVP : les garder pour plus tard ou les retirer ?
- **Référence inconnue** : `order_product` est toujours lié à une `supplier_product`. Une référence nouvelle doit donc être créée (product + supplier_product) avant d'enregistrer la ligne. À confirmer avec Marc.
- **Rapprochement relevé / commande (Q5)** : `statement_line.reference_commande` n'a pas d'équivalent dans `order`, qui n'a qu'une `date` ; et le calcul de `commission_attendue` demande un montant de commande. À définir avec un relevé réel.
- **Modèle unique** : les trois diagrammes décrivent chacun une partie (`order`, `supplier` et `product` reviennent dans plusieurs). Ils seront à fusionner en un seul modèle au jalon « Modélisation des données validée ».
- Les images `.png` sont générées à partir des fichiers `.puml` (PlantUML).
