# Méthodologie objectif 2

> Source Notion : https://app.notion.com/p/4237c2c22631802c85c9e2e291baf5ec

### **Méthodologie diagramme d'activité**

#### **point de départ, ma story :**

En tant que Marc, je veux prendre des notes sur mon téléphone, pour les demandes de mes clients, afin de pouvoir les traiter plus tard et y répondre

### **réflexion :**

acteurs : Marc, Les garagistes, les fournisseurs, le système qui prend les notes et les classes

déclencheur : Marc ouvre son application prise de notes de commandes

étapes :

Ouvrir l'application de prise de note

~~Dicter~~ <mark>Saisir au clavier</mark> ses notes à l'application, préciser les urgences <mark>(le micro du clavier du téléphone peut servir pour la note)</mark>

l'application classe les notes par garage, urgence et effectue un horodatage

Marc va sur son application quand il a le temps

il visualise ses notes et va voir les prix et la disponibilité des pièce sur les sites web des fournisseurs

Il entre les prix dans son application <mark>(ou indique « Non disponible »)</mark>

soit il à le temps de rappeler son client pour lui transmettre les prix

soit il ~~programme un envoi de mail via pour informer son client via l'application~~ <mark>écrit un email à son client depuis l'application (sa messagerie s'ouvre ; pas d'envoi programmé ni automatique)</mark>

Fin :

Marc a traité toutes ses demandes, il est à jour

### **code plantuml :**

```plantuml
@startuml
title Traiter les demandes
start
:ouvrir l'application de prise de note;
:Saisir les demandes des garagistes;
:l'application de prise de note enregistre les demandes;
if (demande urgente?) then (oui)
  :Marc le précise dans la demande;
else (non)
  :l'application l'a classe comme demande normale;
endif
:marc ouvre son application pour traiter les demandes;
:marc consulte les demandes enregistrées;
if (demande urgente?) then (oui)
:marc traite la demande urgente;
else (non)
:marc planifie le traitement de la demande;
endif
:marc va se renseigner sur la disponibilité et le prix des pièces;
if (pièces disponibles?) then (oui)
  if (il arrive à joindre le garagiste?) then (oui)
    :marc appelle le garagiste pour lui communiquer le prix et la disponibilité des pièces;
  else (non)
    :marc laisse un message vocal au garagiste et lui envoie un email;
  endif
  :marc enregistre le prix donné (statut « Répondue »);
  if (le garagiste accepte?) then (oui)
    :marc passe la commande des pièces;
  else (non)
  endif
else (non)
  :marc informe le garagiste que les pièces ne sont pas disponibles;
  :marc enregistre la demande (statut « Non disponible »);
endif
:marc est à jour dans le traitement des demandes;
stop
@enduml
```

*[Image du diagramme dans Notion]*

---

## Mise en cohérence avec les wireframes (01/12/2026)

> 🔵 Textes surlignés en bleu : ajoutés. Textes barrés : remplacés. Le reste n'a pas été modifié.

- **Dicter → saisir au clavier** (Q1) : Marc a dit que la dictée « marche à moitié » (41).
- **Email programmé → email écrit par Marc depuis l'application** (Q6) : ta page MVP exclut l'envoi automatique.
- **Code PlantUML, deux corrections de logique :**
  - Dans ton code, la branche « il n'arrive pas à joindre le garagiste » affichait « les pièces ne sont pas disponibles », et le message vocal était dans la branche « le garagiste n'accepte pas ». Les deux actions étaient inversées ; je les ai remises à leur place.
  - Ajout de l'enregistrement de la réponse (« Répondue » ou « Non disponible ») et du `start` manquant.
- **À faire de ton côté :** régénérer l'image du diagramme, car l'image affichée est l'ancienne version.
