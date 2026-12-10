# Le MVP

> Source Notion : https://app.notion.com/p/4177c2c2263180948343e824d81e1092

## **Priorisation et MVP : **[Fil Rouge : Commercial en pièce automobile]

### **Objectif 1 : Réduire le temps de saisie des commandes le soir**

### **Objectif 2 : Ne plus laisser de demande de prix sans réponse**

### **Objectif 3  : Contrôler ses commissions plus vite, sans laisser passer d'erreur**

### **Fonctionnalités (huit à dix)**

Propriétés : Fonctionnalité, Objectif (n°), Valeur (indispensable / forte / utile / agréable),Effort (faible / moyen / fort), Niveau (À faire en premier / Ensuite / Plus tard).

### **Mon MVP**

Fonctionnalités « à faire en premier » :

Phrase : « Le MVP permet à [qui] de [faire quoi], pour tester que [hypothèse]. »

Risque (mardi) que ce MVP aide à tester :

Ce que je ne fais pas dans le MVP, et pourquoi :

#### **Objectif 1 : Réduire le temps de ressaisie des commandes le soir**

#### Fonctionnalités « à faire en premier »:

Il faut mesurer le temps de saisie actuel et le temps qu'il passe. Ensuite, on lui permet de noter ses commandes sur son téléphone pendant ses visites, pour qu'il retrouve le soir une liste déjà triée par fournisseur, prête à recopier. On vérifie ensuite le résultat pour voir s'il gagne du temps

#### Phrase :

Le MVP permet à MARC de retranscrire ses commandes sur son téléphone, puis les rassembler afin qu'il évite de perdre du temps avec la dispersion des données dans chaque commande.

#### Risque :

- Si Marc se trompe en saisissant les commandes des clients, cela  risque de générer des erreurs sur ses commandes. Ce qui ne diminueras pas son nombre d'erreurs actuelles
- Si la solution apporté n'est pas simple, alors Marc risque de l'abandonner, il devra alors revenir à sa solution initiale
- Si la prise de note n'est pas correcte, alors la retranscription ne le sera pas non plus ce qui entrainera des erreurs

#### Ce que je ne fais pas dans le MVP, et pourquoi :

Envoyer automatiquement les commandes sur les portails des fournisseurs

\>> On ne sait pas si les portails le permettent, et Marc ne le sait pas non plus. Il faut d'abord observer les portails.

Les suggestions de référence

\>> Il faudrait un historique de commandes ou un catalogue. Le MVP n'en a pas encore : ses commandes doivent d'abord s'accumuler.

### **Objectif 2 : Ne plus laisser de demande de prix sans réponse**

#### Fonctionnalités « à faire en premier »:

Marc note chaque demande de prix sur son téléphone. il voit d'un coup d'œil celles qui attendent encore ~~et son téléphone le relance s'il oublie~~ <mark>, avec la date de chaque demande (la relance automatique est hors MVP, décision du 01/12)</mark>. on compte combien des messages restaient sans réponse, pour vérifier qu'il n'en oublie plus.

#### Phrase :

Le MVP permet à MARC de retranscrire ses rappels sur son téléphone, pour les centraliser et ne plus oublier les demandes de ses clients

#### Risque :

- Si la solution prend mal les notes alors Marc répondra mal ou pas à la demande des clients, ce qui ébranlera la confiance que les clients lui porte et lui fera perdre des commandes
- Si la solution est trop compliquée, alors Marc ne l'utilisera pas. Il ne solutionnera pas son problème de départ
- Si Marc ne sécurise pas ses prises de notes, alors certains clients pourraient acceder aux notes et comparer leur prix à ceux de leurs concurrents. ce qui lui ferait perdre en crédibilité

#### Ce que je ne fais pas dans le MVP, et pourquoi :

Envoyer la réponse automatiquement au garagiste

\>> Cela casserait l'aspect relationnel avec ses clients

Les commandes et les commissions

\>> LE MVP n'étudie qu'une seule solution à la fois

### **Objectif 3  : Contrôler ses commissions plus vite, sans laisser passer d'erreur**

#### Fonctionnalités « à faire en premier »:

Chaque mois, Marc dépose ses trois relevés, l'outil les compare à ses commandes et lui montre précisément chaque écart. Nous analyserons s'il passe moins d'une demi-journée sur ses commissions et qu'elles sont correcte.

#### Phrase :

Le MVP permet à MARC de vérifier ses commission auprès de ses 3 fournisseurs. Afin d'éviter d'avoir des écarts et de ne pas être payé. Cela lui permettra de vérifié ses commission plus rapidement et de manière précise

#### Risque :

- Si la solution apportée n'est pas fiable, alors Marc risque de perdre encore de l'argent, il devra donc encore vérifier ses commissions lui même
- Si Marc ne fait pas confiance au résultat du contrôle, alors il continuera de tout vérifier à la main, ce qui doublera son travail au lieu de le réduire
- Si le site Web du fournisseur est modifié, alors Marc devra reprendre la solution initiale

#### Ce que je ne fais pas dans le MVP, et pourquoi :

Récupérer automatiquement les relevés dans les mails et sur les portails

\>> Pour le MVP, Marc dépose lui-même ses trois relevés une fois par mois en quelques minutes seulement.

Envoyer automatiquement une réclamation au fournisseur

\>> Une réclamation injustifiée dégraderait sa relation avec le fournisseur. L'outil signale l'écart, et c'est Marc qui décide de réclamer.

---

# Retour Claude

> 💬 Relecture du 13 novembre 2026. Ce sont des questions et des points à vérifier : à toi de décider ce que tu gardes, et pourquoi.

## Ce qui est bien

- La structure du modèle est respectée pour chaque objectif : tableau valeur / effort / niveau, phrase, risques, et « ce que je ne fais pas ».
- Les choix d'exclusion sont bien argumentés, surtout le refus d'envoyer automatiquement les réponses (« casserait l'aspect relationnel ») et les réclamations (« c'est Marc qui décide »).
- Objectif 3 : bon réflexe d'avoir mis « montrer le détail de chaque écart » en premier. Sans confiance, Marc revérifiera tout.

## Trois problèmes transversaux

**1. Le modèle demande UN MVP, la page en contient trois.**

Le titre est « Priorisation et MVP », la section s'appelle « Mon MVP », et le modèle prévoit « huit à dix » fonctionnalités en tout. L'exercice attend un choix : quel objectif traiter en premier, et pourquoi ?

**2. Aucune phrase ne contient d'hypothèse.**

Le modèle demande « …pour tester que [hypothèse] ». « Afin de ne pas oublier » ou « afin d'éviter des écarts » sont des buts, pas des hypothèses. Une hypothèse est une affirmation vérifiable, qui peut se révéler fausse. Qu'est-ce que tu crois, sans en être sûr, et que le MVP va confirmer ou démentir ?

**3. Tous les efforts sont « à quantifier ».**

La priorisation repose sur le couple valeur / effort. Pas besoin de connaître l'outil pour estimer faible / moyen / fort : « noter une demande sur le téléphone » semble faible, « lire automatiquement trois formats de PDF » semble fort.

**Point de forme :** « Risque (mardi) que ce MVP aide à tester » est au singulier. Le modèle demande le risque que le MVP permet de vérifier (par exemple : Marc utilisera-t-il l'outil au lieu de son carnet ?), pas toute la liste des risques.

## Objectif 1 : une contradiction de fond

- Les deux fonctionnalités « à faire en premier » sont : saisir sur le téléphone, puis retranscrire sur les sites des fournisseurs. Marc saisit donc une fois sur le téléphone, puis recopie tout le soir comme aujourd'hui. C'est une double saisie, la raison de l'échec du CRM (40). Le gain de temps vient du récapitulatif par fournisseur et du classement automatique, actuellement en « ensuite ».
- « Retranscrire sur les sites » est en premier, mais « envoyer automatiquement sur les portails » est dans « ce que je ne fais pas ». Que veut dire exactement « retranscrire » ici ?
- « Mesurer le temps de ressaisie » est en « utile / plus tard ». C'est pourtant l'indicateur : sans mesure, impossible de savoir si le MVP réduit les 1 h 30.

## Objectif 2 : le MVP ne teste pas le problème

- Une seule fonctionnalité en premier : noter la demande. Mais le problème de Marc n'est pas de noter, c'est d'oublier (31, 35). Sans voir les demandes en attente ni recevoir de rappel, c'est un carnet numérique dont les pages tournent aussi.
- Aucune fonctionnalité ne compte les demandes sans réponse, alors que c'est l'indicateur et que le point de départ est inconnu (Q16).
- Dans la phrase, « retranscrire ses rappels » : Marc note des demandes de prix, pas des rappels.

## Objectif 3 : il manque le cœur

- Pour signaler un écart, il faut lire les relevés et les comparer aux commandes. Lire les relevés est en « ensuite », et la comparaison avec ses commandes n'existe pas dans le tableau.
- La mesure (temps et écarts) est en « ensuite ». C'est pourtant l'indicateur.

> 🧠 **Question à te poser pour chaque fonctionnalité « à faire en premier » :** qu'est-ce qui doit exister avant pour qu'elle fonctionne ? Et sans quelle fonctionnalité ne puis-je pas mesurer mon indicateur ?

*[Base Notion : Tableau des fonctionnalités]*

## User stories Must du MVP

Les cinq fonctionnalités « À faire en premier » sont traduites en user stories. Les critères d'acceptation permettent de vérifier concrètement si chaque fonctionnalité est réalisée.

### **US01 - **Saisir une commande sur le téléphone de Marc

En tant que Marc, lors de mes déplacement, je veux que mes commandes soient saisie sur mon téléphone pour que je puisse les retranscrire rapidement, le soir, sur le site des fournisseurs

**Critères d'acceptation :**

1. Marc peut accéder facilement aux commandes sur son téléphone
2. Les retranscriptions des commandes correspondent exactement à ce que le client à commander
3. Les commandes sont suffisamment clair pour que Marc puisse les retranscrire

**Informations manipulées :** Commande, téléphone

**Objectif lié :** Obj 1.

### **US02 - **Classer automatiquement chaque ligne de commande par fournisseur et lui faire un récapitulatif

En tant que Marc, je veux que mes commandes soient classées et qu'un récapitulatif soit fait pour chaque fournisseurs, afin de me faire gagner de temps quand je les passe les soirs

**Critères d'acceptation :**

1. Les données doivent être triées correctement afin que Marc doit pas passer d'un site à l'autre
2. Marc doit pouvoir accéder facilement à son outil de saisie
3. Marc doit pouvoir lire clairement le résumé des données séparées et le afin qu'il puisse passer sur chaque site pour les effectuer

**Informations manipulées :** Commande, téléphone, site web fournisseur

**Objectif lié :** Obj 1.

### **US03 - **Noter une demande de prix en quelques secondes pendant la visite

En tant que Marc, je veux saisir mes demande de prix  en quelques secondes sur mon téléphone pendant que j'effectue mes visite, afin qu'elles ne soient pas perdu et qu'elle soit facilement accessible

**Critères d'acceptation :**

1. Les demande doivent être correctement retrancrite dans le téléphone
2. Marc doit pouvoir y accéder facilement
3. Marc doit pouvoir lire clairement les demande pour pouvoir y répondre

**Informations manipulées :** Demandes client, téléphone

**Objectif lié :** Obj 2

### **US04 - **Signaler les écarts

En tant que Marc, je veux qu'on me signale directement quand il y a un écart entre les commandes et mes commissions pour que je lance une vérification

**Critères d'acceptation :**

1. Marc doit obtenir un signal quand il il a un écart entre les commandes et les commissions
2. Marc doit pouvoir y accéder facilement à ses notifications <mark>(dans l'application, sur le PC : pas de notification sur le téléphone, décision du 01/12)</mark>
3. La solution doit l'avertir en tant et en heure pour qu'il puisse contester

**Informations manipulées :**  les relevé, les commandes, les mails, les sites web des fournisseurs

**Objectif lié :** Obj 3

### **US05 - **Trier les lignes de chaque relevé (commande, montant, commission) pouvoir les visualiser afin qu'il puisse vérifier

En tant que Marc, je veux pouvoir visualiser pourquoi on m'a signaler un écart de commission, afin que je puisse vérifier par moi même et rapidement l'information, pour pouvoir relancer mon fournisseur.

**Critères d'acceptation :**

1. L'information doit être précise et non erronée
2. Marc doit pouvoir y accéder facilement à son tableau
3. le tableau doit clairement permettre d'authentifier les écarts entre les relevés, les commandes et les commissions

**Informations manipulées :**  les relevé, les commandes, les mails, les sites web des fournisseurs

**Objectif lié :** Obj 3

## PLANTUML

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

*[Image du diagramme dans Notion]*

Mettre toutes les actions possibles dans le diagramme
