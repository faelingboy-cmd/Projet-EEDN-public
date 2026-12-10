# Note de cadrage

Source : page Notion « Note de cadrage ».

## 1. Contexte et besoin

Marc est commercial. Il rend visite à ses clients garagistes et leur vend les pièces de trois fournisseurs. Pendant ses visites, il note les commandes et les demandes de prix dans un carnet. Le soir, il les saisit une par une sur le site web de chaque fournisseur. Il est payé à la commission et vérifie ses commissions en comparant les relevés des fournisseurs à son fichier Excel.

- Marc a besoin de gagner du temps, le soir, pour entrer les commandes de ses clients sur les sites de ses fournisseurs.
- Marc veut prendre des notes simplement, pour répondre rapidement aux demandes de ses clients, sans rien oublier.
- Marc veut contrôler ses commissions rapidement et rigoureusement, pour ne plus perdre de temps ni d'argent.

Le projet s'adresse à Marc, qui sera le seul utilisateur.

## 2. Objectifs

- **Objectif 1** : réduire le temps de saisie des commandes le soir.
- **Objectif 2** : ne plus laisser de demande de prix sans réponse.
- **Objectif 3** : contrôler ses commissions plus vite, sans laisser passer d'erreur.

Pour savoir si ces objectifs sont atteints, il faudra comparer la situation avant et après la mise en service. Les indicateurs restent à fixer avec Marc.

## 3. Périmètre

**Dans le MVP**
- US01 — Saisir une commande sur le téléphone de Marc
- US02 — Classer automatiquement chaque ligne de commande par fournisseur et en faire un récapitulatif
- US03 — Noter une demande de prix en quelques secondes pendant la visite
- US04 — Signaler les écarts
- US05 — Trier les lignes de chaque relevé (commande, montant, commission) pour pouvoir les vérifier

**Hors MVP** : la saisie automatique des commandes sur les sites des fournisseurs, la récupération automatique des relevés, les relances des demandes (dont le « timer »), l'envoi automatique des réponses aux garagistes, la transformation d'une demande en commande, l'affichage des prix pendant la saisie des commandes (décisions des 30/11 et 01/12).

## 4. Bénéfices attendus

- **Pour Marc** : des soirées moins longues, avec des commandes déjà classées par fournisseur ; des demandes de prix qu'il ne perd plus ; les erreurs de commission repérées.
- **Pour ses clients garagistes** : des réponses à leurs demandes, sans oubli.

## 5. Contraintes et risques

**Contraintes** : Marc travaille seul, entre deux visites, avec son téléphone et son PC. Son budget est de 50 € par mois maximum (entretien, note 42). Le projet manipule des données confidentielles : les prix des garages et ses relevés de commissions.

**Risques**
- Si l'outil n'est pas aussi rapide que son carnet, alors Marc ne s'en servira pas pendant ses visites.
- Si une référence est rattachée au mauvais fournisseur, alors la commande sera passée au mauvais endroit.
- Si les relevés des fournisseurs ne peuvent pas être lus ou comparés aux commandes, alors les écarts ne seront pas signalés.
- Si les données ne sont pas protégées, alors les prix des garages et les commissions de Marc risquent de fuiter.

## 6. Ressources

- **Humaines** : Marc, qui exprime le besoin, teste et valide ; le Product Builder, qui étudie, construit et teste ; les 3 fournisseurs, pour leurs relevés ; les clients garagistes.
- **Techniques** : les relevés des fournisseurs, les fichiers Excel de Marc, la liste des commandes, les demandes enregistrées, la correspondance entre chaque référence et son fournisseur, les règles de calcul des commissions, son carnet.
- **Technologiques** : un téléphone et un PC, un accès Internet et 5G, les sites des fournisseurs, le compte email, un espace de stockage sécurisé.

## 7. Faisabilité

**Conclusion : faisable sous conditions.** Le projet est faisable à condition que Marc utilise les outils proposés, que l'outil relie bien chaque référence au bon fournisseur, que les relevés des trois fournisseurs puissent être lus et comparés aux commandes, que l'ensemble des outils reste dans le budget de Marc et que ses données restent confidentielles.

Hypothèse principale : Marc se servira des solutions mises en place pour prendre en compte les demandes, passer ses commandes et vérifier ses commissions.

## 8. Roadmap

Voir [`roadmap.md`](roadmap.md). Échéances : à définir avec Marc.

## 9. Parties prenantes

- **Product Builder** : moi. Je construis le projet et je le présente à Marc.
- **Client** : Marc. Il exprime le besoin et valide les jalons.
- **Utilisateur testeur** : Marc, seul utilisateur.
- **Informés** : les 3 fournisseurs, quand Marc leur réclame un écart de commission.

**Budget : 50 € par mois maximum. Temps nécessaire : à définir.**
