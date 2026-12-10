# 1 Plan de collaboration

> Source Notion : https://app.notion.com/p/4227c2c226318098a469d0d555173f89

## 1. Parties prenantes

| Partie prenante | Rôle | Attentes | Inquiétudes | Moment d'intervention | Contact |
| --- | --- | --- | --- | --- | --- |
| Marc | Client utilisateur ; exprime son besoin ; valide les jalons | Passer moins de temps à saisir ses commandes le soir ; Ne plus oublier de demande de prix ; Contrôler ses commissions sans faire d'erreur | Un outil plus lent que son carnet ; Des données confidentielles qui fuient ; Un coût qui dépasse 25 € par mois | Pendant le test et quand il travaille et qu'il essaye | Par téléphone ou par email |
| Le Product Builder | Porteur ; étudie le projet ; conçoit le projet ; test le projet ; Le présente à Marc | Produire le MVP à temps ; Respecter les besoins de Marc | La lecture des relevés compliqués ; La retranscription des commandes et des notes | Pendant tout le projet |  |
| Les 3 fournisseurs | Fournissent les relevés de commissions ; Gèrent les commandes ; Ecoutent Marc quand il réclame un écart | Recevoir les bonnes commandes, bien référencées | Plus de réclamations pour des erreurs commises par Marc | Après que Marc ait vérifié ses relevés | Contactés par Marc |
| Les clients garagistes | Passe les commandes ; Font des demandes de prix ; Leurs commandes et leurs demandes de prix passent par l'outil | Des réponses plus rapides à leurs demandes de prix ; Des commandes sans erreur ; Plus d'oublie de Marc | Que leur commande soient mal passé ; Que leur demandes soient mal ou pas traitées ; Que leurs coordonnées soient mal protégées | Pendant les visites de Marc | Par l'intermédiaire de Marc |

## 2. Modalités de collaboration

- **Qui décide et valide :** Marc valide les jalons. Le Product Builder propose l'outil et le fait valider par Marc
- **Comment on échange :** Faire le point toutes les semaines avec Marc, souvent au téléphone, email, message, et échange bref car il travaille beaucoup et il est souvent en tournée ou sur la route.
- **Où sont les documents :** Dans un dépôt Git, dans Notion, dans la base de données. Marc reçoit par email les documents qu'il doit voir et qu'il doit valider
- **Données réelles de Marc :** elles seront utilisées qu'une fois la protection des données vérifiée. La maquette sera faite avec des données fictives.
- **Désaccord ou changement de besoin :** Après discussion avec Marc, on met à jour le cahier des charges.

## 3. Outils par phase

- **Cadrage :** Notion, dépôt Git, Claude.

**Avec Marc** : téléphone (pour communiquer) et email (pour récupérer ses relevés, ses fichiers Excel et transmettre les décisions ou modification du projet)

- **Conception :** PlantUML, Excalidraw, Claude.
- **Build (développement) :** Claude, une interface (IHM) mobile utilisable sur le téléphone Android de Marc, même sans connexion, une abstraction de la base de données, et la mise en place d'automatisations (classement des commandes par fournisseur, lecture des relevés, calcul des écarts). Dans la limite de 25 € par mois.
- **Déployer :** installation sur le téléphone et le PC de Marc et test avec lui.

## 4. Environnement du client

- **Appareils** : un téléphone Android pour les tournées, un PC pour le soir.
- **Connexion** : Marc a-t-il du réseau chez tous ses garagistes ?
- **Sites des fournisseurs** : chaque site demande-t-il un compte de connexion ? Marc doit-il tout saisir à la main ?
- **les relevés de commissions :** en PDF ou email
- **Références** : Les référence des fournisseur que Marc possèdent

## 5. Accessibilité de la communication

- Un compte rendu par email après chaque point.
- Les documents de validation du projet pour que Marc puisse les lire le soir ou entre deux tournées.
- Documents lisibles sur téléphone pour Marc.
- Document des décisions prisent par téléphone .

## 6. Questions ouvertes

- Qui d'autre pourrait utiliser l'outil de Marc ?
- Est-ce que Marc utilisera encore son carnet après la mise en service ?
- Est-ce que Marc utilisera encore son fichier Excel pour contrôler ses commissions ?
