# Cahier des charges

> Source Notion : https://app.notion.com/p/4217c2c2263180cea6d6f8a16c5751d0
> Légende : <mark>surligné</mark> = ajouté (bleu dans Notion) ; ~~barré~~ = remplacé.

Prise de notes et de commandes de Marc,

## 1. Présentation

- Contexte : Marc est commercial. Il rend visite à ses clients garagistes et leur vend les pièces de trois fournisseurs. Pendant ses visites, il note les commandes et les demandes de prix dans un carnet. Le soir, il saisit les commandes une par une sur le site web de chaque fournisseur. Il est payé à la commission et vérifie ses commissions en comparant les relevés des fournisseurs à son fichier Excel. Il travaille seul, avec son téléphone et son PC.
- Problème : la saisie des commandes lui prend ses soirées ; les demandes de prix notées dans le carnet peuvent rester sans réponse ; le contrôle des commissions est long, et une erreur peut passer inaperçue, ce qui lui fait perdre de l'argent.
- **Objectifs du produit:**
  - 1\. Réduire le temps de saisie des commandes le soir.
  - 2\. Ne plus laisser de demande de prix sans réponse.
  - 3\. Contrôler ses commissions plus vite, sans laisser passer d'erreur.

## 2. Périmètre

**Dans le MVP (Must)**, cinq fonctionnalités, toutes retenues pour le moment :

1. Saisir une commande sur le téléphone pendant la visite (US01).
2. Classer automatiquement chaque ligne de commande par fournisseur et en faire un récapitulatif (US02).
3. Noter une demande de prix en quelques secondes pendant la visite (US03).
4. Trier les lignes de chaque relevé (commande, montant, commission) pour pouvoir les vérifier (US05).
5. Signaler les écarts entre les commissions attendues et les commissions versées (US04).

**Hors MVP** : la saisie automatique des commandes sur les sites des fournisseurs (Marc les saisit lui-même à partir du récapitulatif), la récupération automatique des relevés, les relances des demandes de prix<mark> (dont le « timer » de rappel), l'envoi automatique des réponses aux garagistes, la transformation d'une demande de prix en commande, l'affichage des prix pendant la saisie des commandes</mark>.

## 3. Acteurs et parties prenantes

- Marc : client, seul utilisateur et décideur ; il exprime le besoin, teste et valide les jalons
- Le Product Builder : porteur du projet ; il étudie, construit, teste et rend compte à Marc
- Les 3 fournisseurs : fournissent les relevés de commissions ; informés quand Marc réclame un écart
- Les clients garagistes : bénéficiaires indirects, ils reçoivent des réponses plus rapides à leurs demandes

## 4.Spécifications fonctionnelles

### Story 1 : Réduire le temps de saisie des commandes le soir.

En tant que Marc, je veux saisir mes commandes sur mon téléphone pendant la visite et les retrouver classées par fournisseur le soir, afin de passer moins de temps à les retranscrire sur les portails.

Critères d'acceptabilités :

- Marc a saisie toutes ses commandes sur le téléphone avec son outil
- Il peut saisir une commande détaillée pendant sa visite (garage, références, quantité de chaque pièce).
- Je peux ajouter plusieurs lignes à ses commandes.
- Les commandes enregistrées sont présentes dans la base de données.
- Chaque ligne de commande est rattachée automatiquement au bon fournisseur, avec sa référence<mark> quand la référence n'existe que chez un seul fournisseur. Si elle existe chez plusieurs fournisseurs, Marc choisit le fournisseur de la ligne.</mark>
- <mark>Si le garage n'est pas encore enregistré, Marc peut l'ajouter depuis son téléphone ; seul le nom du garage est obligatoire.</mark>
- Les références inconnues sont signalée, pour qu'il choisisse lui même son fournisseur.
- Le soir, il voit un récapitulatif de ses commandes, par fournisseur.
- Il peux corriger ou supprimer une ligne avant de la saisir sur les sites web des fournisseurs.
- Il peut saisir ses commandes sans connexion internet.
- <mark>Le soir, il marque chaque ligne comme saisie sur le site du fournisseur.</mark>

### Story 2 : Ne plus laisser de demande de prix sans réponse.

En tant que Marc, je veut pouvoir prendre des notes rapidement, sur les demandes de mes clients, afin de ne plus les oublier

Critères d'acceptabilités :

- Marc a saisie toute ses demandes sur le téléphone avec son outil.
- Il peut saisir une demande rapidement<mark>, au clavier (il peut utiliser le micro du clavier de son téléphone pour la note ; pas de dictée dédiée dans l'outil).</mark>
- <mark>Il peut marquer une demande comme urgente ; les demandes urgentes apparaissent en premier dans la liste.</mark>
- Les demandes enregistrées sont présentes sur son téléphone.
- Chaque demande est référencée sur le bon garage.
- les demandes flous sont signalée, afin qu'il puisse les compléter avec la bonne référence, le bon garage, la bonne temporalité.<mark> Le garage est obligatoire ; la référence est facultative : une demande sans référence est enregistrée avec la mention « À compléter ».</mark>
- Il peux à tout moment visionner son téléphone pour voir les demandes en cours.
- Il peut corriger ses demande comme bon lui semble, afin d'affiner celle-ci.
- Il peut classer ses demandes comme <mark>« À traiter », « Répondue » ou « Non disponible »</mark> ~~"fait, à faire, à remplacer)~~.
- <mark>Pour répondre, il appelle le garagiste ou lui écrit un email depuis l'application (le téléphone ou la messagerie s'ouvre ; aucun envoi automatique).</mark>
- <mark>Il enregistre le prix donné au garagiste, ou indique que la pièce n'est pas disponible.</mark>
- Il peut saisir ses <mark>demandes</mark> ~~commandes~~ sans connexion internet.
- ~~Il possède un "Timer" pour lui rappeler quand il doit rappeler son fournisseur.~~ <mark>Hors MVP (les relances sont exclues du périmètre). Dans le MVP, la liste affiche la date de chaque demande pour que Marc voie depuis quand elle attend.</mark>

### Story 3: Contrôler ses commissions plus vite, sans laisser passer d'erreur.

En tant que Marc, je veux comparer les relevés de mes fournisseurs à mes commandes et voir les écarts de commission, afin de les vérifier et de réclamer ce qui manque au bon fournisseur.

Critères d'acceptabilités :

- ~~Les factures clients sont disponible et au même format.~~ <mark>Marc dépose les relevés PDF de ses fournisseurs dans l'application, sur son PC.</mark>
- Il peut ajouter le relevé de commissions de chacun de ses fournisseurs.
- Les lignes de chaque relevé sont triées et présentées de la même façon, quel que soit le fournisseur (commande, montant, commission).
- Chaque ligne du relevé est rapprochée de la commande correspondante.
- La commission attendue est calculée selon les règles de chaque fournisseur.
- Pour chaque commande, il voit la commission attendue et la commission versée.
- Les écarts sont signalés <mark>dans l'application, sur le PC (pas de notification sur le téléphone).</mark>
- Il voit la liste des écarts à réclamer, par fournisseur.
- Il peut marquer un écart comme « réclamé », puis « réglé »<mark>, ou « non fondé » si, après vérification, il juge que ce n'est pas une erreur. C'est Marc qui décide.</mark>
- <mark>Pour réclamer, il appelle ou écrit lui-même au fournisseur depuis l'application (aucun envoi automatique).</mark>
- <mark>Il renseigne une fois la règle de commission de chaque fournisseur (description, taux).</mark>
- <mark>Il peut marquer un relevé comme « contrôlé » ; les relevés sont classés par mois et par fournisseur.</mark>
- Un relevé mal retranscrit ou incomplet affiche un message d'erreur<mark> ; Marc dépose alors un autre fichier (pas de saisie manuelle des lignes dans le MVP).</mark>

## 5.Informations manipulées

- **Utilisateur** : Marc
- informations sur les garages,
- **Garage** : nom, adresse, contact
- **Fournisseur** : nom, adresse du site web
- **Référence** : code des pièce, désignation, prix, rattachée à un fournisseur
- **Commande** : garage, date, état, ceux à saisir et ceux saisie sur le site web du fournisseur,
- Commandes sur le téléphone
- les relevés de commission
- Les demandes sur le téléphone<mark> : garage, référence (facultative), quantité, note, urgence, statut (à traiter, répondue, non disponible), prix donné, date de la demande, date de la réponse</mark>
- les règles d'attribution des commissions des fournisseurs.

## 6.Exigences non fonctionnelles

- **Usage mobile** : Marc utilise son téléphone Android pour prendre des notes sur son téléphone, il doit être utilisé facilement.
- **Rapidité** : Noter une commande ou une demande ne prend pas plus de temps que d'écrire dans son carnet, sinon Marc reviendra au carnet.
- **Hors connexion** : Marc peut saisir commandes et demandes sans réseau. Elles s'enregistrent dès que la connexion revient, sans rien perdre.
- **Synchronisation** : les commandes saisies sur le téléphone sont accessibles sur le PC, le soir.
- **Sauvegarde** : aucune donnée saisie n'est perdue
- **Données personnelles** : les coordonnées des garages sont conservées selon des règles définies par le RGPD<mark> ; seul le nom du garage est obligatoire (minimisation) ; une mention indique à quoi servent ces données (texte à valider avec Marc).</mark>
- <mark>**Accès protégé** : l'application s'ouvre avec un code (mode exact à confirmer avec Marc), pour protéger les prix des garages et les relevés.</mark>
- <mark>**Accessibilité (RGAA)** : chaque champ a un libellé visible ; aucune information n'est donnée par la seule couleur ; grandes zones tactiles sur le téléphone ; messages de confirmation et d'erreur écrits et annoncés aux lecteurs d'écran ; utilisation au clavier sur le PC.</mark>
- **Stockage** : Marc pourra t-il conserver ~~toute ses facture~~ <mark>tous ses relevés de commissions</mark> et ses demandes, ainsi que les référence des pièce par rapport au fournisseurs

## 7.Contraintes et risques

Temps : le temps qu'il passe pour passer ses commandes devra être inférieur à celui qu'il passe actuellement
Budget : plafond global de 50 € par mois maximum
Ressources : il est seul pour retranscrire ses commandes, il fait ses commandes le soir après le travail
Technique : La solution devra s'adapter au matériel utilisé
Juridique et données : la solution doit disposé des droit d'accès au site des fournisseurs
Organisation : Il faut que Marc ait une description et les références exacts de ses commandes

## 8.Livrables

- Note de cadrage finale
- cahier des charges
- plan de collaboration
- diagrammes d'activités (en rapport avec les stories)
- diagramme entités-relations (conception du modèle de données)
- wireframes
- maquettes
- produit (l'application)

## 9. Planning

roadmap

| Jalon | Phase | Livrable | Qui valide | Échéance | État | Ressources vérifiées |
| --- | --- | --- | --- | --- | --- | --- |
| Note de cadrage validée | Cadrer | Note de cadrage v1 présentant le besoin, les objectifs, le MVP, les risques et la faisabilité | Marc | À la fin du cadrage | En cours | Marc, le Product Builder |
| Situation de départ mesurée | Cadrer | Temps de saisie chronométré sur plusieurs soirées, demandes de prix notées et restées sans réponse dans le carnet, écarts de commissions relevés dans le fichier Excel | Marc | À définir avec Marc, avant le développement | Pas commencé | Le carnet de notes, les fichiers Excel de Marc |
| Relevés et règles de commission récupérés | Cadrer | Un relevé réel de chacun des 3 fournisseurs, leur format et leur canal de réception, et les règles de calcul des commissions de chaque fournisseur | Marc | À définir avec Marc, avant la modélisation | Pas commencé | Les relevés des fournisseurs (à vérifier), ~~les « factures » PDF,~~ le compte email, les 3 fournisseurs |
| Exigences de conformité identifiées | Cadrer | Liste des données nécessaires, règles d'accès, de conservation et exigences applicables | Marc | À la fin du cadrage | Pas commencé | L'espace de stockage sécurisé (à vérifier) |
| Modélisation des données validée | Développer | Description des informations manipulées et de leurs liens : commande et lignes de commande, références fournisseur, demande de prix, relevé des commissions | Marc pour le vocabulaire, le Product Builder pour le modèle | À définir avec Marc | Pas commencé | La liste des commandes (manquante), les demandes enregistrées (manquantes), la correspondance référence → fournisseur |
| Outils choisis et budget vérifié | Développer | Outils retenus pour la prise de notes, le classement, la lecture des relevés et le signalement des écarts ; coût total comparé au plafond donné par Marc ; connexion testée pendant une tournée | Marc | À définir avec Marc, après la modélisation | Pas commencé | Le téléphone et le PC, l'accès Internet et 5G (à vérifier), l'espace de stockage sécurisé, le budget |
| Protection des données | Développer | Vérification des dispositions prévues pour la protection des données, les accès et les exigences applicables | Marc | Avant tout test avec des données réelles | Pas commencé | L'espace de stockage sécurisé, les prix des garages, les relevés |
| MVP validé par Marc | Développer | MVP fonctionnel, testé d'abord sur des données fictives, et procès-verbal de validation des cinq US Must selon leurs critères d'acceptation | Marc | À définir avec Marc | Pas commencé | Le Product Builder, des données de test fictives |
| Usage réel testé par Marc | Développer | Retours de Marc après plusieurs tournées et soirées : commandes et demandes notées sur le téléphone plutôt que dans le carnet, soirées chronométrées, écarts trouvés par l'outil comparés à son fichier Excel | Marc | À définir avec Marc, avant la mise en service | Pas commencé | Marc, le téléphone, l'accès 5G, le carnet, les fichiers Excel |
| Mise en service validée | Déployer | Outils installés sur le téléphone et le PC, testés, et utilisés à la place du carnet pour les commandes et les demandes | Marc | À définir avec Marc | Pas commencé | Le téléphone et le PC, les sites web des fournisseurs, le compte email |
| Bilan après mise en service | Déployer | Comparaison avec la situation de départ sur les trois objectifs, écarts réclamés aux fournisseurs, demandes de prix restées sans réponse, et décision pour la suite | Marc | À définir avec Marc | Pas commencé | Les 3 fournisseurs, les clients garagistes de Marc |

## 10.Budget et ressources

tout doit être gratuit

## 11. Validation et suivi

Le formateur valide les jalons lors des points individuels. Version 1 (semaine 4) ; toute évolution du besoin donne une nouvelle version.

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Les textes surlignés en bleu ont été ajoutés pour reporter les décisions validées pour les wireframes. Les textes barrés sont remplacés. Le reste n'a pas été modifié.

**Objectif 1 (décisions du 30/11)**

- Story 1 : rattachement automatique seulement si la référence n'existe que chez un fournisseur ; sinon Marc choisit (Déc. 1).
- Story 1 : ajout d'un garage depuis le téléphone, seul le nom est obligatoire (Déc. 6).
- Story 1 : Marc marque chaque ligne comme saisie (déjà présent dans ton ER objectif 1).
- Hors MVP : pas d'affichage des prix pendant la saisie (Déc. 2).
- Exigences non fonctionnelles : accès protégé par un code (Déc. 5) et accessibilité RGAA (Déc. 3), qui manquait au cahier des charges.

**Objectif 2 (décisions du 01/12)**

- Saisie au clavier, pas de dictée dédiée (Q1).
- Demande « urgente », affichée en premier (Q2).
- Le « timer » passe hors MVP, conformément à ton périmètre ; la date de chaque demande est affichée (Q3).
- Statuts : « À traiter », « Répondue », « Non disponible » ; « à remplacer » = « Non disponible » (Q4).
- Garage obligatoire, référence facultative avec la mention « À compléter » (Q5).
- Réponse par appel ou email ouvert depuis l'application, sans envoi automatique (Q6).
- Tout se fait sur le téléphone (Q7). Pas de bouton « Transformer en commande » (Q8).
- Correction : « saisir ses commandes sans connexion » dans la story 2 → « ses demandes ».

**Reste ouvert, non modifié :** budget (25 € dans la note de cadrage, 50 € en section 7, « tout doit être gratuit » en section 10).

**Objectif 3 (décisions du 01/12)**

- « Factures » remplacé : Marc compare ses relevés à ses commandes ; ce sont les fournisseurs qui facturent les garages, selon l'entretien (Q1).
- Tout sur le PC (Q2). Relevés déposés en PDF ; si illisible, autre fichier, pas de saisie manuelle (Q3).
- Écarts : « À vérifier » → « Réclamé » → « Réglé », ou « Non fondé » ; Marc décide et contacte lui-même le fournisseur (Q4).
- Signalement dans l'application, sans notification (Q6). Écran « Règles de commission » (Q7). Relevé « contrôlé » et historique par mois (Q8).
- **Trou à combler (Q5) :** la commande n'a ni numéro ni montant dans le modèle. À définir quand un relevé réel aura été récupéré.
