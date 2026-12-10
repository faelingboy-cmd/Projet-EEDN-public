# Roadmap

> Source Notion : https://app.notion.com/p/41e7c2c226318044928feb379d86feea

## Rappel Besoins et objectifs

Marc à besoin de gagner du temps, le soir, pour entrer les commandes de ses clients, dans les sites web de ses différents fournisseurs

Marc veut prendre des notes simplement, pour répondre rapidement et efficacement aux demandes de ses clients, sans rien oublier

Marc veut contrôler ses commissions rapidement et rigoureusement afin de ne plus perdre de temps, d'argent et être payé en temps et en heures

**Objectif 1 : Réduire le temps de saisie des commandes le soir**

**Objectif 2 : Ne plus laisser de demande de prix sans réponse**

**Objectif 3  : Contrôler ses commissions plus vite, sans laisser passer d'erreur**

## **Conditions de faisabilité**

La principale faisabilité est de savoir si Marc se servira des solutions misent en place pour la prise en compte des demandes, passer ses commandes et vérifier ses commissions

> Le projet est **faisable sous conditions**, à condition que Marc utilise les outils qui lui sont proposés. Que l'outil relie bien chaque référence commandée au bon fournisseur. Que les relevés des trois fournisseurs puissent être lus et comparés aux commandes. Que l'ensemble des outils reste dans le budget de Marc et que ses données restent confidentielles. Ces conditions sont vérifiées par les jalons de la roadmap ci-dessous.

*[Base Notion : Jalons]*

## Retour Claude — Jalons complétés

> 🎨 Les cellules **marquées ★** sont mes ajouts ou mes corrections (en bleu dans Notion) ; les autres sont reprises de ton tableau. Chaque jalon indique les ressources qu'il vérifie, et la dernière colonne explique pourquoi. Attention : on arrive à 11 jalons, alors que le cours en demande 5 au plus. À toi de choisir ce que tu gardes et ce que tu regroupes.

| Jalon | Phase | Livrable | Qui valide | Échéance | État | Ressources vérifiées | Pourquoi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Note de cadrage validée | Cadrer | Note de cadrage v1 présentant le besoin, les objectifs, le MVP, les risques et la faisabilité | ★ Marc | À la fin du cadrage | En cours | ★ Marc, le Product Builder | ★ Le Product Builder porte le projet : il rend compte, mais ne valide pas son propre travail. C'est Marc, le client, qui valide. |
| ★ Situation de départ mesurée | ★ Cadrer | ★ Temps de saisie chronométré sur plusieurs soirées, demandes de prix notées et restées sans réponse dans le carnet, écarts de commissions relevés dans le fichier Excel | ★ Marc | ★ À définir avec Marc, avant le développement | ★ Pas commencé | ★ Le carnet de notes, les fichiers Excel de Marc | ★ Ajout : sans mesure de départ, impossible de prouver que les trois objectifs sont atteints. |
| ★ Relevés et règles de commission récupérés | ★ Cadrer | ★ Un relevé réel de chacun des 3 fournisseurs, leur format et leur canal de réception, et les règles de calcul des commissions de chaque fournisseur | ★ Marc | ★ À définir avec Marc, avant la modélisation | ★ Pas commencé | ★ Les relevés des fournisseurs (à vérifier), les « factures » PDF, le compte email, les 3 fournisseurs | ★ Ajout : les US04 et US05 reposent sur des relevés jamais vus. Ce sont des relevés de commissions, pas des factures : c'est le fournisseur qui facture le garage. |
| Exigences de conformité identifiées | Cadrer | Liste des données nécessaires, règles d'accès, de conservation et exigences applicables | ★ Marc | ★ À la fin du cadrage | Pas commencé | ★ L'espace de stockage sécurisé (à vérifier) | ★ Validateur et échéance ajoutés : les règles doivent être fixées avant de choisir où stocker les données. |
| ★ Modélisation des données validée | ★ Développer | ★ Description des informations manipulées et de leurs liens : commande et lignes de commande, références fournisseur, demande de prix, relevé des commissions | ★ Marc pour le vocabulaire, le Product Builder pour le modèle | ★ À définir avec Marc | Pas commencé | ★ La liste des commandes (manquante), les demandes enregistrées (manquantes), la correspondance référence → fournisseur | ★ Regroupe tes 4 jalons de modélisation : leurs livrables décrivaient des outils, pas des modèles. Marc peut valider les mots qu'il emploie, pas un modèle de données. |
| ★ Outils choisis et budget vérifié | ★ Développer | ★ Outils retenus pour la prise de notes, le classement, la lecture des relevés et le signalement des écarts ; coût total comparé au plafond donné par Marc ; connexion testée pendant une tournée | ★ Marc | ★ À définir avec Marc, après la modélisation | ★ Pas commencé | ★ Le téléphone et le PC, l'accès Internet et 5G (à vérifier), l'espace de stockage sécurisé, le budget | ★ Ajout : aucun jalon ne vérifie le budget, alors que c'est une contrainte forte de Marc, ni la connexion pendant les tournées. |
| Protection des données | Développer | Vérification des dispositions prévues pour la protection des données, les accès et les exigences applicables | ★ Marc | ★ Avant tout test avec des données réelles | Pas commencé | ★ L'espace de stockage sécurisé, les prix des garages, les relevés | ★ Échéance ajoutée : les données réelles de Marc sont confidentielles, elles ne doivent entrer dans l'outil qu'une fois la protection vérifiée. |
| MVP validé par Marc | Développer | ★ MVP fonctionnel, testé d'abord sur des données fictives, et procès-verbal de validation des cinq US Must selon leurs critères d'acceptation | ★ Marc | ★ À définir avec Marc | Pas commencé | ★ Le Product Builder, des données de test fictives | ★ Les tests commencent sur des données fictives, comme le prévoit ta règle de départ. |
| ★ Usage réel testé par Marc | ★ Développer | ★ Retours de Marc après plusieurs tournées et soirées : commandes et demandes notées sur le téléphone plutôt que dans le carnet, soirées chronométrées, écarts trouvés par l'outil comparés à son fichier Excel | ★ Marc | ★ À définir avec Marc, avant la mise en service | ★ Pas commencé | ★ Marc, le téléphone, l'accès 5G, le carnet, les fichiers Excel | ★ Ajout : ta principale condition de faisabilité est que Marc utilise vraiment les outils. Aucun jalon ne le vérifiait en conditions réelles. |
| Mise en service validée | Déployer | ★ Outils installés sur le téléphone et le PC, testés, et utilisés à la place du carnet pour les commandes et les demandes | ★ Marc | ★ À définir avec Marc | Pas commencé | ★ Le téléphone et le PC, les sites web des fournisseurs, le compte email | ★ « Qui fonctionnent » ne se vérifie pas par oui ou non ; l'abandon du carnet, si. |
| ★ Bilan après mise en service | ★ Déployer | ★ Comparaison avec la situation de départ sur les trois objectifs, écarts réclamés aux fournisseurs, demandes de prix restées sans réponse, et décision pour la suite | ★ Marc | ★ À définir avec Marc | ★ Pas commencé | ★ Les 3 fournisseurs, les clients garagistes de Marc | ★ Ajout : c'est là que les fournisseurs (réclamations) et les clients garagistes (réponses aux demandes) entrent en jeu, et qu'on décide d'aller plus loin, par exemple automatiser la saisie sur les portails. |
