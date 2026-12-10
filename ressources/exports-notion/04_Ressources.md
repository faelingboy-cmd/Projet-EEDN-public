# Ressources

> Source Notion : https://app.notion.com/p/41e7c2c226318098af95fafbbf45b084

# Rappel des US

### **US01 - **Saisir une commande sur le téléphone de Marc

En tant que Marc, je veux que mes commandes soient saisie sur mon téléphone pour que je puisse les retranscrire rapidement, le soir, sur le site des fournisseur

**Critères d'acceptation :**

1. Marc peut accéder facilement aux commandes sur son téléphone
2. Les retranscriptions des commandes correspondent exactement à ce que le client à commander
3. Les commandes sont suffisamment clair pour que Marc puisse les retranscrire

**Informations manipulées :** Commande, téléphone

**Objectif lié :** Obj 1.

### **US02 - **Classer automatiquement chaque ligne de commande par fournisseur et lui faire un récapitulatif

En tant que Marc, je veux que mes commandes soient classées et qu'un récap soit fait pour chaque fournisseurs, afin de me faire gagner de temps quand je les passe les soirs

**Critères d'acceptation :**

1. Les données doivent être triées correctement afin que Marc doit pas passer d'un site à l'autre
2. Marc doit pouvoir accéder facilement à son outil de saisie
3. Marc doit pouvoir lire clairement le résumé des données séparées et le afin qu'il puisse passer sur chaque site pour les effectuer

**Informations manipulées :** Commande, téléphone, site web fournisseur

**Objectif lié :** Obj 1.

### **US03 - **Noter une demande de prix en quelques secondes pendant la visite

En tant que Marc, je veux que mes demandes de prix soient retranscrites en quelques secondes sur mon téléphone pendant que j'effectue mes visite, afin qu'elles ne soient pas perdu et facilement accessible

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
2. Marc doit pouvoir y accéder facilement à ses notifications
3. La solution doit l'avertir en tant et en heure pour qu'il puisse contester

**Informations manipulées :**  les relevé, les commandes, les mails, les sites web des fournisseurs

**Objectif lié :** Obj 3

### **US05 - **Trier les lignes de chaque relevé (commande, montant, commission) afin qu'il puisse vérifier

En tant que Marc, je veux pouvoir visualiser pourquoi on m'a signaler un écart de commission, afin que je puisse vérifier par moi même et rapidement l'information, pour pouvoir relancer mon fournisseur.

**Critères d'acceptation :**

1. L'information doit être précise et non erronée
2. Marc doit pouvoir y accéder facilement à son tableau
3. le tableau doit clairement permettre d'authentifier les écarts entre les relevés, les commandes et les commissions

**Informations manipulées :**  les relevé, les commandes, les mails, les sites web des fournisseurs

**Objectif lié :** Obj 3

# Ressources

*[Base Notion : Liste des ressources]*

# Faisabilité

### Besoin :

Marc à besoin de gagner du temps, le soir, pour entrer les commandes de ses clients, dans les sites web de ses différents fournisseurs

Marc veut prendre des notes simplement, pour répondre rapidement et efficacement aux demandes de ses clients, sans rien oublier

Marc veut contrôler ses commissions rapidement et rigoureusement afin de ne plus perdre de temps, d'argent et être payé en temps et en heures

**Objectif 1 : Réduire le temps de saisie des commandes le soir**

**Objectif 2 : Ne plus laisser de demande de prix sans réponse**

**Objectif 3  : Contrôler ses commissions plus vite, sans laisser passer d'erreur**

## Ressources

- Marc, ses clients et ses fournisseurs
- Compétences de réalisation ou de configuration à trouver.
- Matériel, connexion Internet, carnet, factures, commandes, relevés, fichier Excel à vérifier.
- Solution interne de prise de note, solution de tri des données enregistré, solution de traduction et triage de données de PDFs
- Budget de 25€ par mois, temps de réalisation à définir.

## User stories Must du MVP

**US01 - **Saisir une commande sur le téléphone de Marc

**US02 - **Classer automatiquement chaque ligne de commande par fournisseur et lui faire un récapitulatif

**US03 - **Noter une demande de prix en quelques secondes pendant la visite

**US04 - **Signaler les écarts

**US05 - **Trier les lignes de chaque relevé (commande, montant, commission) pouvoir les visualiser afin qu'il puisse vérifier

*[Base Notion : Faisabilité]*

## RETOUR CLAUDE

J'ai tout relu : le rappel des user stories, le tableau des ressources, le texte « Faisabilité » et le tableau de faisabilité. Voici mes remarques, chacune avec sa raison en une phrase.

### 1. Les ressources qui me semblent oubliées

| Ressource | Catégorie | Phase | Pourquoi |
| --- | --- | --- | --- |
| Correspondance entre chaque référence et son fournisseur | Données | Cadrer, Développer | Sans elle, l'US02 ne peut pas classer automatiquement une ligne de commande chez le bon fournisseur. |
| Règles de calcul des commissions de chaque fournisseur | Données | Cadrer | Sans elles, l'outil peut afficher des lignes (US05), mais pas dire si un montant est faux. |
| Données de test fictives (garages, commandes, relevés) | Données | Développer | C'est ta règle de départ, « besoins réels, données fictives », et elle évite de manipuler les données confidentielles de Marc pendant les tests. |
| Outil de saisie et de stockage des commandes et des demandes | Technologique | Développer, Déployer | Ton texte parle d'une « solution interne de prise de note », mais elle n'apparaît pas dans le tableau. |
| Outil capable de lire le contenu des PDF | Technologique | Développer | Ton texte parle de « traduction et triage de données de PDF », mais le tableau n'en dit rien, alors que les US04 et US05 en dépendent. |
| Moyen de signaler un écart à Marc | Technologique | Développer | L'US04 demande un signal, mais aucune ressource ne permet de l'émettre. |
| Identifiants de Marc pour les portails fournisseurs | Technique | Cadrer, Développer | Ils sont nécessaires pour observer les portails et télécharger le relevé du troisième fournisseur. |
| Budget | Financière | Cadrer | Il est cité dans ton texte, mais absent du tableau, et la catégorie « Financière » n'existe pas dans ton tableau. |

### 2. Les hypothèses qui me semblent fragiles

- **« Son outil est accessible et simple à utiliser » (US01)** : la vérification compte les erreurs de saisie, ce qui ne mesure pas la simplicité.
- **« Il ne devra pas changer de site web à chaque fois » (US02)** : avec trois portails, Marc changera forcément de site ; le récapitulatif lui évite seulement de passer de l'un à l'autre en désordre.
- **« Ses commandes vont plus rapidement à saisir » (US02)** : la saisie sur les portails reste manuelle, donc le gain dépend de la part de temps que prennent aujourd'hui la relecture et le tri, une part qu'on ne connaît pas.
- **« Marc regarde ses notes et se souvient qu'il doit rappeler » (US03)** : l'hypothèse repose sur sa mémoire, qui est justement la cause du problème, et aucun rappel ne fait partie du périmètre.
- **« Un signalement est envoyé à Marc » (US04)** : elle suppose que les relevés sont lisibles et comparables, deux points qu'on n'a jamais vérifiés.
- **« Marc corrige l'écart » (US04)** : Marc ne corrige pas l'écart, puisque l'erreur vient du fournisseur ; il le réclame.
- **« Marc ne se sert plus de son fichier Excel… pour calculer ses commissions »** : le MVP compare les relevés à ses commandes, il ne calcule rien, et les règles de calcul sont inconnues.

### 3. Les niveaux qui me paraissent discutables

- **« Le téléphone de Marc est bien paramétré et l'outil est fonctionnel » en confiance Forte** : l'outil n'est même pas encore choisi, donc rien ne permet d'avoir une forte confiance.
- **« Un signalement est envoyé à Marc » en confiance Moyenne** : elle dépend entièrement des formats des relevés, qu'on n'a jamais vus.
- **« Marc corrige l'écart » classé Technique** : c'est une question d'usage, donc de dimension opérationnelle.
- **Ressource « Marc », manquant : non** : sa présence est acquise, mais sa disponibilité pour tester ne l'est pas.
- **Ressource « Les relevés des fournisseurs », à vérifier** : on ne les a jamais vus, alors qu'ils conditionnent deux Must.
- **Ressource « Les 3 fournisseurs », phase Déployer seulement** : leurs relevés sont nécessaires dès le cadrage.
- **Ressource « Un carnet de notes », classé Technologique** : c'est un support matériel, pas une technologie.

### 4. Les incohérences entre le périmètre et les ressources

- **Budget de 25 € dans le texte** : ce chiffre ne correspond pas au plafond donné par Marc pendant l'entretien.
- **« Compétences de réalisation à trouver » dans le texte**, mais **« Le Product Builder, manquant : non »** dans le tableau : les deux disent le contraire.
- **« Les factures fournisseurs en PDF »** : Marc ne reçoit pas de factures, ce sont les fournisseurs qui facturent les garages ; il reçoit des relevés de commissions.
- **« Les clients garagistes » en ressource** : aucune user story Must ne les concerne, donc leur rôle dans le MVP n'est pas clair.
- **« Les demandes enregistrées », pour permettre de faire les relances** : la relance n'est pas dans le périmètre Must.
- **Les US04 et US05 listent « mails » et « sites web » dans les informations manipulées** : tu as exclu la récupération automatique des relevés du MVP.
- **Le besoin dit « être payé en temps et en heure »** : Marc a parlé d'un oubli de paiement, jamais d'un retard.

---

# Retour Claude

## Faisabilité corrigée

> 🎨 Les cellules **marquées ★** sont mes corrections ou mes ajouts (en bleu dans Notion). Les cellules sans marque sont reprises telles quelles. La dernière colonne explique chaque correction. À toi de décider ce que tu gardes, et pourquoi.

| Point à regarder | Dimension | Hypothèse | Confiance | Comment la vérifier | Pourquoi la correction |
| --- | --- | --- | --- | --- | --- |
| Marc peut saisir une commande simplement sur son téléphone (US01) | Opérationnelle | Son outil est accessible et simple à utiliser | ★ fort | ★ Lui faire utiliser l'outil pendant ses tournées, puis vérifier s'il continue à s'en servir plutôt que de son carnet | ★ Compter les erreurs ne mesure pas la simplicité ; et il a déjà abandonné un CRM, donc la confiance ne peut pas être moyenne. |
| Marc note les commandes aussi vite que quand il les écrit dans son carnet (US01) | Opérationnelle | Les prises de notes sur téléphone sont aussi rapides qu'avec le carnet | Moyen | Chronométrer les commandes prises sur téléphone et sur papier | Rien à corriger : c'est l'hypothèse la plus importante, et elle est bien vérifiée. |
| Le téléphone de Marc enregistre bien les commandes (US01) | Technique | ★ L'outil choisi fonctionne sur le smartphone Android de Marc | ★ fort | ★ Installer l'outil choisi sur son téléphone et saisir des commandes de test | ★ L'outil n'est pas encore choisi : une confiance forte n'est pas justifiable. |
| Marc gagne du temps le soir avec le récapitulatif (US02) | Opérationnelle | ★ Avec le récapitulatif, Marc passe moins de temps sur ses commandes, même si la saisie sur les portails reste manuelle | Moyenne | ★ Chronométrer plusieurs soirées avant le MVP, puis après | ★ La saisie sur les portails reste manuelle : le gain n'est pas acquis, il faut le prouver par une mesure avant / après. |
| Les commandes clients sont triées et classées pour chaque fournisseur (US02) | Technique | ★ Chaque référence peut être reliée automatiquement au bon fournisseur | Moyenne | ★ Saisir des commandes de test et vérifier que chaque ligne arrive chez le bon fournisseur | ★ Avec trois portails, Marc changera forcément de site : la vraie question technique est de savoir si le classement est juste. |
| Marc se sert de la solution pour prendre une note rapidement (US03) | Opérationnelle | Il se sert de la solution pour aller plus vite | fort | ★ Lui demander si le système lui convient, et compter les demandes notées | ★ Le ressenti seul ne suffit pas : un comptage permet de vérifier s'il l'utilise vraiment. |
| Marc se sert de la solution pour rappeler son client (US03) | Opérationnelle | Marc regarde ses notes et se souvient qu'il doit rappeler son client | fort | ★ Compter les demandes notées et celles restées sans réponse | ★ Lui demander de mémoire combien il a rappelé de clients repose sur sa mémoire, qui est justement le problème. |
| Marc voit qu'un écart est signalé dans ses commissions (US04) | ★ Technique | ★ Les relevés peuvent être lus et comparés aux commandes, et l'outil signale les écarts | ★ moyen | ★ Récupérer un vrai relevé de chaque fournisseur, le comparer à la main au fichier Excel, puis vérifier que l'outil trouve les mêmes écarts | ★ Compter les notifications ne dit pas si elles sont justes ; et les relevés n'ont jamais été vus. |
| ★ Marc réclame l'écart au fournisseur quand la solution le signale (US04) | ★ Opérationnelle | ★ Marc se sert du signalement pour réclamer au fournisseur | Moyenne | ★ Lui demander combien d'écarts il a réclamés grâce à la solution | ★ Marc ne corrige pas l'écart, l'erreur vient du fournisseur : il le réclame. C'est une question d'usage, donc opérationnelle. |
| ★ Marc se sert de la solution pour contrôler ses commissions (US05) | Opérationnelle | ★ Marc fait confiance au détail des écarts et ne revérifie plus tout sur son fichier Excel | moyen | ★ Comparer le résultat de l'outil avec son fichier Excel sur un relevé complet, puis lui demander s'il a encore besoin de tout revérifier | ★ Le MVP compare les relevés aux commandes, il ne calcule pas les commissions ; et la ligne n'était rattachée à aucune user story. |
| ★ Les règles de calcul des commissions sont connues (US05) | ★ Technique | ★ Marc sait comment chaque fournisseur calcule sa commission | ★ Fort | ★ Demander à Marc comment il sait ce qu'il doit toucher, puis le vérifier sur un relevé | ★ Ajout : sans ces règles, Marc voit les lignes mais ne peut pas savoir si un montant est faux. |
| ★ La solution respecte son budget | ★ Économique | ★ L'ensemble des outils reste sous le plafond mensuel donné par Marc | ★ Moyenne | ★ Additionner le prix des outils choisis et comparer avec son plafond | ★ Ajout : aucune ligne ne vérifie le budget, alors que c'est une contrainte forte de Marc. |
| ★ Les données restent confidentielles | ★ Juridique / données | ★ Les prix des garages et les relevés de commissions ne sont visibles que par Marc | ★ fort | ★ Vérifier qui a accès à chaque donnée dans l'outil choisi | ★ Ajout : ce sont des données sensibles, et c'est un risque que tu as toi-même identifié. |
| ★ Marc a le temps de tester | ★ Organisationnelle | ★ Marc peut consacrer du temps aux tests et au chronométrage | ★ Moyenne | ★ Lui demander directement et fixer les moments de test ensemble | ★ Ajout : presque toutes les vérifications dépendent de lui, et sa disponibilité n'est pas acquise. |

## **4. Bilan de faisabilité**

Répartition des niveaux de confiance

- **0** — Forte
- **7** — Moyenne
- **7** — Faible

| Dimension | Bilan |
| --- | --- |
| Opérationnelle | Incertain, Cela dépendra de la capacité de Marc à se servir des outils proposés et à consulter son téléphone |
| Technique | . |
| Organisationnelle |  |
| Conformité | Jugée réalisable, avec des vérifications à effectuer avant la mise en service. |

### **Conclusion de faisabilité**

> Le projet est **faisable sous conditions**, à condition de vérifier que le bénévole peut maintenir le planning à jour, de confirmer les ressources mobilisables et de valider la solution technique ainsi que les exigences de conformité, avant le jalon de validation du MVP.
