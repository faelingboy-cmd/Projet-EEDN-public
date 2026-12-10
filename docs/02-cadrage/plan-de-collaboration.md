# Plan de collaboration

Source : page Notion « 1 Plan de collaboration ».

## 1. Parties prenantes

| Partie prenante | Rôle | Attentes | Inquiétudes | Moment d'intervention | Contact |
| --- | --- | --- | --- | --- | --- |
| Marc | Client et utilisateur ; exprime son besoin ; valide les jalons | Passer moins de temps à saisir ses commandes le soir ; ne plus oublier de demande de prix ; contrôler ses commissions sans erreur | Un outil plus lent que son carnet ; des données confidentielles qui fuient ; un coût qui dépasse 50 € par mois | Pendant les tests et quand il travaille avec l'outil | Téléphone ou email |
| Le Product Builder | Porteur : étudie, conçoit, teste le projet et le présente à Marc | Produire le MVP à temps ; respecter les besoins de Marc | La lecture des relevés ; la retranscription des commandes et des notes | Pendant tout le projet | — |
| Les 3 fournisseurs | Fournissent les relevés de commissions ; gèrent les commandes ; écoutent Marc quand il réclame un écart | Recevoir des commandes justes, bien référencées | Plus de réclamations pour des erreurs commises par Marc | Après que Marc a vérifié ses relevés | Contactés par Marc |
| Les clients garagistes | Passent les commandes et font des demandes de prix, qui passent par l'outil de Marc | Des réponses plus rapides ; des commandes sans erreur ; plus d'oubli | Une commande mal passée ; une demande mal ou pas traitée ; des coordonnées mal protégées | Pendant les visites de Marc | Par l'intermédiaire de Marc |

## 2. Modalités de collaboration

- **Qui décide et valide** : Marc valide les jalons. Le Product Builder propose l'outil et le fait valider par Marc.
- **Comment on échange** : un point par semaine avec Marc, bref (téléphone, email, message), car il est souvent en tournée.
- **Où sont les documents** : dans ce dépôt Git, dans Notion et dans la base de données. Marc reçoit par email les documents à lire et à valider.
- **Données réelles de Marc** : utilisées seulement une fois la protection des données vérifiée. La maquette utilise des données fictives.
- **Désaccord ou changement de besoin** : après discussion avec Marc, on met à jour le cahier des charges.

## 3. Outils par phase

- **Cadrage** : Notion, dépôt Git, Claude. Avec Marc : téléphone pour communiquer, email pour récupérer ses relevés et fichiers Excel et pour transmettre les décisions.
- **Conception** : PlantUML, Excalidraw, Claude.
- **Développement** : Claude ; une interface mobile utilisable sur le téléphone Android de Marc, même sans connexion ; une base de données ; des automatisations (classement des commandes par fournisseur, lecture des relevés, calcul des écarts). Dans la limite de 50 € par mois.
- **Déploiement** : installation sur le téléphone et le PC de Marc, et test avec lui.

## 4. Environnement du client

- **Appareils** : un téléphone Android pour les tournées, un PC pour le soir.
- **Connexion** : Marc a-t-il du réseau chez tous ses garagistes ? (à vérifier)
- **Sites des fournisseurs** : chaque site demande-t-il un compte ? Marc doit-il tout saisir à la main ? (à vérifier)
- **Relevés de commissions** : en PDF, par email ou sur un portail.
- **Références** : les références des fournisseurs dont Marc dispose.

## 5. Accessibilité de la communication

- Un compte rendu par email après chaque point.
- Des documents de validation lisibles sur téléphone, le soir ou entre deux tournées.
- Les décisions prises par téléphone sont consignées par écrit (`docs/decisions.md`).

## 6. Questions ouvertes

- Qui d'autre pourrait utiliser l'outil de Marc ?
- Marc utilisera-t-il encore son carnet après la mise en service ?
- Marc utilisera-t-il encore son fichier Excel pour contrôler ses commissions ?
