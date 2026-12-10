# Note de cadrage

> Source Notion : https://app.notion.com/p/4217c2c2263180d58935c98289530edb

### 1. Contexte et besoin

Marc est commercial. Il rend visite à ses clients garagistes et leur vend les pièces de trois fournisseurs. Pendant ses visites, il note les commandes et les demandes de prix dans un carnet. Le soir, il les saisit une par une sur les sites web de chaque fournisseur. Il est payé à la commission et vérifie ses commissions en comparant les relevés des fournisseurs à son fichier Excel.

Marc à besoin de gagner du temps, le soir, pour entrer les commandes de ses clients, dans les sites web de ses différents fournisseurs.

Marc veut prendre des notes simplement, pour répondre rapidement et efficacement aux demandes de ses clients, sans rien oublier.

Marc veut contrôler ses commissions rapidement et rigoureusement afin de ne plus perdre de temps, d'argent et être payé en temps et en heures.

Le projet s'adresse à Marc, qui sera le seul utilisateur.

### 2. Objectifs

- **Objectif 1 :** Réduire le temps de saisie des commandes le soir.
- **Objectif 2 :** Ne plus laisser de demande de prix sans réponse.
- **Objectif 3 :** Contrôler ses commissions plus vite, sans laisser passer d'erreur.

Pour savoir si ces objectifs sont atteints, il faudra comparer la situation avant et après la mise en service. Les indicateurs restent à fixer avec Marc.

### 3. Périmètre

**Dans le MVP :**

- US01 - Saisir une commande sur le téléphone de Marc
- US02 - Classer automatiquement chaque ligne de commande par fournisseur et lui faire un récapitulatif
- US03 - Noter une demande de prix en quelques secondes pendant la visite
- US04 - Signaler les écarts
- US05 - Trier les lignes de chaque relevé (commande, montant, commission) afin qu'il puisse vérifier

**Hors MVP :** la saisie automatique des commandes sur les sites des fournisseurs , la récupération automatique des relevés, et les relances des demandes<mark> (dont le « timer »), l'envoi automatique des réponses aux garagistes, la transformation d'une demande en commande, l'affichage des prix pendant la saisie des commandes (décisions wireframes des 30/11 et 01/12)</mark>.

### 4. Bénéfices attendus

Pour Marc : des soirées moins longues, avec des commandes déjà classées par fournisseur. Des demandes de prix qu'il ne perd plus. repérer les erreurs de commission.

Pour ses clients garagistes : des réponses à leurs demandes plus d'oubli.

### 5. Contraintes et risques

**Contraintes :** Marc travaille seul, entre deux visites, avec son téléphone et son PC. Son budget est de 25 € par mois. Le projet manipule des données confidentielles : les prix des garages et ses relevés de commissions.

**Risques :**

- Si l'outil n'est pas aussi rapide que son carnet, alors Marc ne va pas s'en servir pendant ses visites.
- Si une référence est rattachée au mauvais fournisseur, alors la commande sera passée au mauvais endroit.
- Si les relevés des fournisseurs ne peuvent pas être lus ou comparés aux commandes, alors les écarts ne seront pas signalés.
- Si les données ne sont pas protégées, alors les prix des garages et les commissions de Marc risquent de fuiter.

### 6. Ressources

**Humaines :** Marc, commercial, qui exprime le besoin, teste et valide. Le Product Builder, qui étudie le projet, le construit et le teste. Les 3 fournisseurs de Marc, pour leurs relevés. Les clients garagistes de Marc.

**Techniques :** les relevés des fournisseurs, les fichiers Excel de Marc pour comparer à ses relevés, la liste des commandes, les demandes enregistrées, la correspondance entre chaque référence et son fournisseur, les règles de calcul des commissions, son carnet.

**Technologiques :** un téléphone et un PC, un accès Internet et 5G, les sites web des fournisseurs, le compte email, un espace de stockage sécurisé.

### 7. Faisabilité

**Conclusion : faisable sous conditions.** Le projet est faisable à condition que Marc utilise les outils qui lui sont proposés. Que l'outil relie bien chaque référence commandée au bon fournisseur. Que les relevés des trois fournisseurs puissent être lus et comparés aux commandes. Que l'ensemble des outils reste dans le budget de Marc et que ses données restent confidentielles.

Hypothèse principale : Marc se servira des solutions mises en place pour prendre en compte les demandes, passer ses commandes et vérifier ses commissions.

### 8. Roadmap

| Phase | Jalon | Livrable | Qui valide |
| --- | --- | --- | --- |
| Cadrer | Note de cadrage validée | Note de cadrage v1 présentant le besoin, les objectifs, le MVP, les risques et la faisabilité | Marc |
| Cadrer | Situation de départ mesurée | Temps de saisie chronométré sur plusieurs soirées, demandes de prix sans réponse comptées, écarts de commissions relevés dans le fichier Excel | Marc |
| Cadrer | Relevés et règles de commission récupérés | Un relevé réel de chacun des 3 fournisseurs, leur format, et les règles de calcul des commissions | Marc |
| Cadrer | Exigences de conformité identifiées | Liste des données nécessaires, règles d'accès, de conservation et exigences applicables | Marc |
| Développer | Modélisation des données validée | Informations manipulées et leurs liens : commandes, référence reliée à son fournisseur, demandes de prix, relevés et lignes de commission | Marc pour le vocabulaire, le Product Builder pour le modèle |
| Développer | Outils choisis et budget vérifié | Outils retenus, coût total comparé au budget de 25 € par mois, connexion testée pendant une tournée | Marc |
| Développer | Protection des données | Vérification des dispositions prévues pour la protection des données, les accès et les exigences applicables, avant tout test avec des données réelles | Marc |
| Développer | MVP validé par Marc | MVP testé d'abord sur des données fictives, et procès-verbal de validation des cinq US Must selon leurs critères d'acceptation | Marc |
| Développer | Usage réel testé par Marc | Retours de Marc après plusieurs tournées et soirées : téléphone utilisé à la place du carnet, soirées chronométrées, écarts comparés à son fichier Excel | Marc |
| Déployer | Mise en service validée | Outils installés sur le téléphone et le PC, et utilisés à la place du carnet | Marc |
| Déployer | Bilan après mise en service | Comparaison avec la situation de départ sur les trois objectifs, et décision pour la suite | Marc |

Échéances : à définir avec Marc.

### 9. Parties prenantes

- **Product Builder :** moi,  Je construis le projet et je le présente à Marc.
- **Client :** Marc. Il exprime le besoin et valide les jalons.
- **Utilisateur testeur :** Marc, seul utilisateur des outils.
- **Informés :** les 3 fournisseurs, quand Marc leur réclame un écart de commission.

**Budget : 25 € par mois. Temps nécessaire : à définir.**
