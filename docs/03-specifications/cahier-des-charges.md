# Cahier des charges — prise de notes et de commandes de Marc

Source : page Notion « Cahier des charges » (version 1, mise en cohérence avec les wireframes le 01/12/2026, puis avec les wireframes v2 le 02/12/2026).

## 1. Présentation

- **Contexte** : Marc est commercial. Il rend visite à ses clients garagistes et leur vend les pièces de trois fournisseurs. Pendant ses visites, il note les commandes et les demandes de prix dans un carnet. Le soir, il saisit les commandes une par une sur le site web de chaque fournisseur. Il est payé à la commission et vérifie ses commissions en comparant les relevés des fournisseurs à son fichier Excel. Il travaille seul, avec son téléphone et son PC.
- **Problème** : la saisie des commandes lui prend ses soirées ; les demandes de prix notées dans le carnet peuvent rester sans réponse ; le contrôle des commissions est long, et une erreur peut passer inaperçue, ce qui lui fait perdre de l'argent.
- **Objectifs du produit**
  1. Réduire le temps de saisie des commandes le soir.
  2. Ne plus laisser de demande de prix sans réponse.
  3. Contrôler ses commissions plus vite, sans laisser passer d'erreur.

## 2. Périmètre

**Dans le MVP (Must)** :
1. Saisir une commande sur le téléphone pendant la visite (US01).
2. Classer automatiquement chaque ligne de commande par fournisseur et en faire un récapitulatif (US02).
3. Noter une demande de prix en quelques secondes pendant la visite (US03).
4. Trier les lignes de chaque relevé (commande, montant, commission) pour pouvoir les vérifier (US05).
5. Signaler les écarts entre les commissions attendues et les commissions versées (US04).

**Hors MVP** : la saisie automatique des commandes sur les sites des fournisseurs (Marc les saisit lui-même à partir du récapitulatif), la récupération automatique des relevés, les relances des demandes de prix (dont le « timer » de rappel), l'envoi automatique des réponses aux garagistes, la transformation d'une demande de prix en commande, l'affichage des prix pendant la saisie des commandes.

## 3. Acteurs et parties prenantes

- **Marc** : client, seul utilisateur et décideur ; il exprime le besoin, teste et valide les jalons.
- **Le Product Builder** : porteur du projet ; il étudie, construit, teste et rend compte à Marc.
- **Les 3 fournisseurs** : fournissent les relevés de commissions ; informés quand Marc réclame un écart.
- **Les clients garagistes** : bénéficiaires indirects ; ils reçoivent des réponses plus rapides.

## 4. Spécifications fonctionnelles

### Story 1 — Réduire le temps de saisie des commandes le soir

En tant que Marc, je veux saisir mes commandes sur mon téléphone pendant la visite et les retrouver classées par fournisseur le soir, afin de passer moins de temps à les retranscrire sur les portails.

Critères d'acceptation :
- Marc saisit toutes ses commandes sur le téléphone avec son outil.
- Il peut saisir une commande détaillée pendant sa visite (garage, références, quantité de chaque pièce).
- Il peut ajouter plusieurs lignes à une commande.
- Les commandes enregistrées sont présentes dans la base de données.
- Chaque ligne de commande est rattachée automatiquement au bon fournisseur, avec sa référence, quand la référence n'existe que chez un seul fournisseur. Si elle existe chez plusieurs fournisseurs, Marc choisit le fournisseur de la ligne.
- Si le garage n'est pas encore enregistré, Marc peut l'ajouter depuis son téléphone ; seul le nom du garage est obligatoire.
- Les références inconnues sont signalées, pour qu'il choisisse lui-même le fournisseur.
- Le soir, il voit un récapitulatif de ses commandes, par fournisseur.
- Il peut corriger ou supprimer une ligne avant de la saisir sur les sites des fournisseurs.
- Il peut saisir ses commandes sans connexion Internet.
- Le soir, il marque chaque ligne comme saisie sur le site du fournisseur.

### Story 2 — Ne plus laisser de demande de prix sans réponse

En tant que Marc, je veux prendre des notes rapidement sur les demandes de mes clients, afin de ne plus les oublier.

Critères d'acceptation :
- Marc saisit toutes ses demandes sur le téléphone avec son outil.
- Il peut saisir une demande rapidement, au clavier (il peut utiliser le micro du clavier de son téléphone pour la note ; pas de dictée dédiée dans l'outil).
- Il peut marquer une demande comme urgente ; les demandes urgentes apparaissent en premier dans la liste.
- Les demandes enregistrées sont présentes sur son téléphone.
- Chaque demande est rattachée au bon garage.
- Les demandes incomplètes sont signalées. Le garage est obligatoire ; la référence est facultative : une demande sans référence est enregistrée avec la mention « À compléter ».
- Il peut à tout moment voir les demandes en cours sur son téléphone.
- Il peut corriger ses demandes pour les affiner.
- Il peut classer ses demandes « À traiter », « Répondue » ou « Non disponible ».
- Pour répondre, il appelle le garagiste ou lui écrit un email depuis l'application (le téléphone ou la messagerie s'ouvre ; aucun envoi automatique).
- Il enregistre le prix donné au garagiste, ou indique que la pièce n'est pas disponible.
- Il peut saisir ses demandes sans connexion Internet.
- La liste affiche la date de chaque demande, pour que Marc voie depuis quand elle attend (les relances sont hors MVP).

### Story 3 — Contrôler ses commissions plus vite, sans laisser passer d'erreur

En tant que Marc, je veux comparer les relevés de mes fournisseurs à mes commandes et voir les écarts de commission, afin de les vérifier et de réclamer ce qui manque au bon fournisseur.

Critères d'acceptation :
- Marc dépose les relevés PDF de ses fournisseurs dans l'application, sur son PC.
- Il peut ajouter le relevé de commissions de chacun de ses fournisseurs.
- Les lignes de chaque relevé sont triées et présentées de la même façon, quel que soit le fournisseur (commande, montant, commission).
- Chaque ligne du relevé est rapprochée de la commande correspondante.
- La commission attendue est calculée selon les règles de chaque fournisseur.
- Pour chaque commande, il voit la commission attendue et la commission versée.
- Les écarts sont signalés dans l'application, sur le PC (pas de notification sur le téléphone).
- Il voit la liste des écarts à réclamer, par fournisseur.
- Il peut marquer un écart « Réclamé », puis « Réglé », ou « Non fondé » si, après vérification, il juge que ce n'est pas une erreur. C'est Marc qui décide.
- Pour réclamer, il appelle ou écrit lui-même au fournisseur depuis l'application (aucun envoi automatique).
- Il renseigne une fois la règle de commission de chaque fournisseur (description, taux).
- Il peut marquer un relevé comme « contrôlé » ; les relevés sont classés par mois et par fournisseur.
- Un relevé illisible ou incomplet affiche un message d'erreur ; Marc dépose alors un autre fichier (pas de saisie manuelle des lignes dans le MVP).

## 5. Informations manipulées

- **Utilisateur** : Marc.
- **Garage** : nom (seul champ obligatoire), adresse, contact.
- **Fournisseur** : nom, adresse du site web, téléphone, email.
- **Référence** : code de la pièce, désignation, prix, rattachée à un ou plusieurs fournisseurs.
- **Commande** : garage, date, lignes (référence, fournisseur, quantité, état « à saisir » / « saisie »).
- **Demande de prix** : garage, référence (facultative), quantité, note, urgence, statut (À traiter, Répondue, Non disponible), prix donné, date de la demande, date de la réponse.
- **Relevé de commissions** : fournisseur, mois, fichier, lignes, statut (contrôlé ou non).
- **Règle de commission** : par fournisseur (description, taux).
- **Écart** : type, commission attendue, commission versée, statut (À vérifier, Réclamé, Réglé, Non fondé).

Le modèle détaillé est dans [`entites-relations/`](entites-relations/).

## 6. Exigences non fonctionnelles

- **Usage mobile** : Marc utilise son téléphone Android pour noter ; l'outil doit être facile à utiliser.
- **Rapidité** : noter une commande ou une demande ne prend pas plus de temps que dans son carnet, sinon Marc reviendra au carnet.
- **Hors connexion** : Marc peut saisir commandes et demandes sans réseau. Elles s'enregistrent dès que la connexion revient, sans rien perdre.
- **Synchronisation** : les commandes saisies sur le téléphone sont accessibles sur le PC le soir.
- **Sauvegarde** : aucune donnée saisie n'est perdue.
- **Données personnelles** : les coordonnées des garages sont conservées selon les règles du RGPD ; seul le nom du garage est obligatoire (minimisation) ; une mention indique à quoi servent ces données (texte à valider avec Marc).
- **Accès protégé** : l'application s'ouvre avec un code (mode exact à confirmer avec Marc), pour protéger les prix des garages et les relevés.
- **Accessibilité (RGAA)** : chaque champ a un libellé visible ; aucune information n'est donnée par la seule couleur ; grandes zones tactiles sur le téléphone ; messages de confirmation et d'erreur écrits et annoncés aux lecteurs d'écran ; utilisation au clavier sur le PC, avec un focus toujours visible ; confirmation demandée avant toute action définitive (suppression, changement de statut décidé par Marc).
- **Stockage** : Marc conserve tous ses relevés de commissions, ses demandes et les références des pièces par fournisseur.

## 7. Contraintes et risques

- **Temps** : le temps passé à passer ses commandes devra être inférieur à celui d'aujourd'hui.
- **Budget** : 50 € par mois maximum (plafond donné par Marc en entretien).
- **Ressources** : il est seul pour retranscrire ses commandes, qu'il passe le soir après le travail.
- **Technique** : la solution doit s'adapter au matériel de Marc (Android, PC portable).
- **Juridique et données** : la solution doit permettre l'accès aux sites des fournisseurs.
- **Organisation** : Marc doit disposer de la description et des références exactes de ses commandes.

## 8. Livrables

- Note de cadrage finale
- Cahier des charges
- Plan de collaboration
- Diagrammes d'activité (liés aux stories)
- Diagrammes entités-relations (modèle de données)
- Wireframes (v2 du 02/12/2026, un fichier par objectif)
- Maquettes
- Produit (l'application)

## 9. Planning

Voir [`../02-cadrage/roadmap.md`](../02-cadrage/roadmap.md).

## 10. Budget et ressources

Budget : **50 € par mois maximum**, si l'outil fonctionne vraiment (entretien, note 42).

## 11. Validation et suivi

Le formateur valide les jalons lors des points individuels. Version 1 (semaine 4) ; toute évolution du besoin donne une nouvelle version.

## Point ouvert

**Commande sans numéro ni montant (Obj. 3, Q5)** : pour rapprocher une ligne de relevé d'une commande et calculer la commission attendue, la commande a besoin d'une information commune avec le relevé et d'un montant. À définir quand un relevé réel aura été récupéré.
