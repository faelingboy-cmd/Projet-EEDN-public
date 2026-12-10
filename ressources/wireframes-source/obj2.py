import sys
from lib import *
from common import *

d = Doc(sys.argv[1], "Wireframes · Objectif 2 · Marc · v4", FOOT.format(n=2))

cover(d, "Objectif 2", "Ne plus laisser de demande de prix sans réponse", [
    ("User story couverte", "US03 · Noter une demande de prix en quelques secondes pendant la visite\nStory 2 du cahier des charges · prendre des notes rapidement sur les demandes des clients, afin de ne plus les oublier"),
    ("Utilisateur", "Marc, commercial, seul utilisateur"),
    ("Appareil", "Téléphone Android uniquement (pendant les visites et pour le traitement)"),
    ("Niveau", "Wireframes basse fidélité (structure et comportement, sans charte graphique)"),
    ("Données", "Fictives et neutres (« Garage A », « Réf. 0000 », « Fournisseur 1 »)"),
    ("Version", "v4 · 8 décembre 2026. Reprend la v3 du 7 décembre et les décisions du 7 décembre prises avec les fiches et maquettes de N3 à T5 (docs/decisions.md, design-system/ecrans/) : quantité facultative, « À compléter » étiquette et non statut, ordre de T1, objet de l'email, « Remettre à traiter », réponse sans choix coché au départ, indicateur dans R1."),
])

mode_emploi(d, [
    ("pin", "Pastille numérotée : renvoie à l'annotation du même numéro, à droite de l'écran."),
    ("bp", "Action principale (fond foncé ici ; jaune dans les maquettes, design-system/style-guide.md)."),
    ("bs", "Action secondaire (contour)."),
    ("champ", "Zone de saisie, toujours avec un libellé visible au-dessus."),
    ("msg", "Information ou alerte, toujours écrite en texte."),
    ("toggle", "Interrupteur : son état est écrit (« Oui » / « Non »)."),
    ("badge", "Étiquette écrite en toutes lettres, pas seulement une couleur."),
    ("focus", "Contour épais autour d'un élément : état focus (token de focus, design-system/style-guide.md ; exemples page F)."),
    ("tap", "Pointillés autour d'une icône ou d'un lien : zone tactile agrandie, 48 × 48 px minimum (page F)."),
    ("theme", "Interrupteur de thème, en haut à droite de chaque écran : thème clair par défaut, thème sombre en option."),
    ("var", "Valeur variable, volontairement non remplie : aucun chiffre n'est inventé ([n], [date], [prix])."),
], [
    ("CdC S2", "Cahier des charges, story 2 (ENF = exigences non fonctionnelles)"),
    ("ER", "Entités-relations, objectif 2 (version du 01/12)"),
    ("ACT", "Diagramme d'activité, méthodologie objectif 2"),
    ("MVP", "Page « Le MVP », objectif 2"),
    ("NC", "Note de cadrage"),
    ("Qn", "Décision validée le 01/12 (questions 1 à 8)"),
    ("Obj1", "Repris des wireframes de l'objectif 1 (écran ou décision « Déc. n » du 30/11)"),
    ("D02", "Décision du 02/12/2026 (docs/decisions.md)"),
    ("D07", "Décisions du 03/12 au 07/12/2026 (docs/decisions.md)"),
], "Accessibilité (RGAA) : principes de base appliqués (exigences non fonctionnelles du cahier des charges).")

# ---------- 01 ----------
d.text(28, H - 36, "01", "SB", 9); d.text(45, H - 36, "Vue d'ensemble", "S", 9)
d.text(28, H - 58, "Les deux tunnels de l'objectif 2", "SB", 15)
d.c.setLineWidth(1.2); d.c.line(28, H - 64, W - 28, H - 64)
d.text(28, H - 88, "Tunnel 1 · Noter une demande pendant la visite", "SB", 9); d.rtext(W - 28, H - 88, "Téléphone", "S", 8)
y1 = H - 140
flow_chain(d, 28, y1, [("N1", "Déverrouiller (= M1, obj. 1)"), ("N2", "Accueil commun (= M2, obj. 1)"), ("N3", "Choisir le garage"),
                       ("N4", "Saisir la demande"), ("N5", "Confirmation")], step=150, w=110)
flow_box(d, 28 + 300, y1 - 62, "M3b", "Nouveau garage (écran de l'obj. 1)", w=110, dashed=True); d.arrow(28 + 355, y1, 28 + 355, y1 - 24)
d.para(28, y1 - 80, "Depuis N5, « Nouvelle demande » renvoie vers N3. M3b (« Nouveau garage ») est l'écran dessiné pour l'objectif 1 : il n'est pas redessiné ici. Les écrans en pointillés n'apparaissent que dans certains cas.", "S", 7.5, W - 56, 10)
d.text(28, H - 290, "Tunnel 2 · Traiter les demandes plus tard", "SB", 9); d.rtext(W - 28, H - 290, "Téléphone", "S", 8)
y2 = H - 342
flow_chain(d, 28, y2, [("N2", "Accueil commun : « Voir les demandes »"), ("T1", "Liste des demandes"), ("T2", "Détail d'une demande"),
                       ("T3", "Enregistrer la réponse"), ("T5", "Tout est traité")], step=150, w=110)
flow_box(d, 28 + 300, y2 - 62, "T4", "Compléter ou modifier", w=110, dashed=True); d.arrow(28 + 355, y2, 28 + 355, y2 - 24)
d.para(28, y2 - 80, "Marc traite les demandes une par une (T1 → T2 → T3 → T1), comme dans le diagramme d'activité (ACT). Le contact avec le garagiste (appel ou email) se fait depuis T2 mais dans l'application Téléphone ou Messagerie du téléphone, hors de l'outil. T4 s'ouvre depuis T2. T5 est l'état de T1 quand plus rien n'est à traiter. Tout se fait sur le téléphone (Q7).", "S", 7.5, W - 56, 10)
d.footer("01"); d.page()

focus_page(d)

# ---------- N1 ----------
page_phone(d, "N1", "Tunnel 1 · Téléphone · écran commun aux objectifs 1 et 2 (identique à M1)", "Déverrouiller l'application",
           "Premier écran à chaque ouverture de l'application.", "", [
    ("F", "Marc saisit un code pour ouvrir l'application. C'est le même écran que pour les commandes.", "Obj1 M1 ; Obj1 Déc. 5"),
    ("?", "Le mode de protection (code, empreinte…) reste à choisir avec Marc.", "Obj1 Déc. 5"),
    ("D", "Protège les demandes et les prix donnés aux garages. Marc craint qu'un client voie les prix des autres.", "MVP (risque 3) ; NC §5 ; CdC ENF Accès protégé"),
    ("A", "Clavier numérique ; libellé visible ; l'erreur est annoncée par un texte, pas seulement par une couleur.", "CdC ENF Accessibilité"),
], title="Déverrouiller", items=unlock_items())

# ---------- N2 ----------
page_phone(d, "N2", "Tunnels 1 et 2 · Téléphone · écran commun aux objectifs 1 et 2 (identique à M2)", "Accueil commun",
           "Écran d'accueil après déverrouillage. Il donne accès aux deux tunnels de l'objectif 2 et à la saisie des commandes.", "US03 · Story 2",
           accueil_ann("Obj1 M2", "CdC S2 (voir les demandes en cours) ; MVP ; Q2 ; Q5 ; ACT"),
           title="Accueil", title_pin=2, items=accueil_items(), bottom=ACCUEIL_BOTTOM)

# ---------- N3 ----------
page_phone(d, "N3", "Tunnel 1 · Téléphone", "Choisir le garage",
           "Première étape : identifier le garage qui fait la demande. Même principe que M3 (objectif 1).", "US03 · Story 2", [
    ("F", "Recherche par nom : la liste se filtre pendant la frappe.", "ER garage"),
    ("R", "Le garage est obligatoire : chaque demande est faite par un seul garage. Un appui sur un garage le sélectionne et passe à l'étape 2.", "CdC S2 (chaque demande est référencée sur le bon garage) ; ER garage – request ; Q5"),
    ("F", "« Nouveau garage » ouvre l'écran M3b de l'objectif 1 (seul le nom est obligatoire), puis revient ici avec le garage sélectionné.", "Obj1 M3b ; Obj1 Déc. 6"),
    ("A", "Chaque garage occupe une ligne entière (grande zone tactile) ; l'étape en cours est écrite (« Étape 1 sur 2 »).", "CdC ENF Accessibilité"),
    ("F", "La même liste s'ouvre depuis « Changer » (N4, T4) pour changer de garage ; elle revient alors à l'écran d'où Marc vient.", "D02 (même composant pour changer de garage)"),
], title="Nouvelle demande · Garage", back=True, items=garages_items("Étape 1 sur 2 · Garage") + [("pins", [5])],
   bottom=[("+ Nouveau garage", "s", 3, False)])

# ---------- N4 ----------
page_phone(d, "N4", "Tunnel 1 · Téléphone", "Saisir la demande",
           "Cœur de la saisie : aussi rapide qu'avec le carnet (CdC ENF Rapidité). Une seule demande par saisie.", "US03 · Story 2", [
    ("F", "Rappel du garage choisi ; « Changer » rouvre la liste de garages (N3) et revient ici.", "CdC S2 (bon garage) ; D02"),
    ("R", "La référence est facultative : si le garagiste ne la connaît pas, Marc enregistre quand même la demande. Le libellé dit « facultatif » en toutes lettres.", "Q5 ; CdC S2 (demandes floues) ; ER product |o–o{ request"),
    ("R", "Quantité facultative (vide au départ ; « + » met 1, « − » sur 1 revient à vide). Il faut au moins une référence ou une note, sinon : « Indiquez une référence ou une note pour enregistrer la demande. »", "ER request.quantite ; D07 (N4, annotation 3 tranchée)"),
    ("F", "Note libre, saisie au clavier. Marc peut utiliser le micro intégré au clavier de son téléphone ; l'outil n'a pas de dictée à lui.", "Q1 ; ER request.note"),
    ("R", "Interrupteur « Demande urgente », sur « Non » au départ : une demande urgente apparaît en premier dans la liste. Son état est écrit (« Oui » / « Non »).", "Q2 ; ACT ; ER request.urgence ; D07 (N4)"),
    ("R", "Le message n'apparaît que si la référence est vide et la note remplie. Sans référence, la demande porte l'étiquette « À COMPLÉTER » (une étiquette, pas un statut).", "Q5 ; CdC S2 ; D07 (T4)"),
    ("F", "« Enregistrer la demande » : la date et l'heure sont ajoutées automatiquement et le statut devient « À traiter ».", "ACT (horodatage) ; ER request.date_demande, statut ; Q4"),
    ("D", "Le garagiste peut voir l'écran : il n'affiche aucune autre demande ni aucun prix d'un autre garage. La note ne doit contenir que l'utile à la demande (minimisation).", "MVP (risque 3) ; CdC ENF Données personnelles"),
    ("A", "Libellés au-dessus des champs ; « facultatif » écrit dans le libellé ; interrupteur avec état écrit et nom accessible ; boutons − et + nommés « Diminuer la quantité » et « Augmenter la quantité ».", "CdC ENF Accessibilité ; checklists/rgaa.md (question 4)"),
], title="Nouvelle demande · Détail", back=True, items=[
    ("step", "Étape 2 sur 2 · Demande"), ("rappel", "Garage A", 1),
    ("label", "Référence de la pièce (facultatif)", 2), ("input", "Réf. 0000"),
    ("label", "Quantité (facultatif)", 3), ("qty",),
    ("label", "Note (facultatif)", 4), ("input", "Texte libre · 🎤 micro du clavier"),
    ("toggle", "Demande urgente", "Non", 5),
    ("msg", "ℹ", "Sans référence, la demande sera enregistrée « À compléter ».", 6), ("pins", [8, 9]),
], bottom=[("Enregistrer la demande", "p", 7, False)])

# ---------- N5 ----------
page_phone(d, "N5", "Tunnel 1 · Téléphone", "Confirmation d'enregistrement",
           "Fin du tunnel 1. Marc reprend sa visite ou part vers le garage suivant.", "US03 · Story 2", [
    ("F", "Message de confirmation clair, avec le garage, le statut « À traiter » et l'étiquette « URGENT » si elle a été choisie. Bandeau « Nouvelle demande », sans ← (comme M7) : la demande se modifie en T4.", "CdC S2 ; Q2 ; Q4 ; D07 (N5)"),
    ("R", "L'état d'enregistrement est toujours affiché : sur le téléphone (hors connexion) ou synchronisé. Aucune demande ne doit être perdue.", "CdC ENF Hors connexion, Sauvegarde"),
    ("R", "Rappel affiché seulement pour une demande sans référence. « À compléter » est une étiquette, pas un statut : pas d'étiquette en plus, le rappel le dit.", "Q5 ; D07 (N5, T4)"),
    ("F", "« Nouvelle demande » renvoie à N3 (un autre garage, ou le même) ; « Retour à l'accueil » renvoie à N2.", "CdC S2"),
    ("A", "Le message de confirmation est annoncé automatiquement aux lecteurs d'écran (zone de statut).", "CdC ENF Accessibilité"),
], title="Nouvelle demande", items=[
    ("sp", 24), ("bigcheck",), ("ctext", "Demande enregistrée", "SB", 1),
    ("cbadge", "Garage A · statut « À traiter »", "URGENT"), ("sp", 4),
    ("text", "Enregistrée sur le téléphone. Elle sera envoyée dès que la connexion revient.", 2),
    ("text", "ou, avec connexion : « Demande synchronisée »", "SI"), ("sp", 4),
    ("msg", "", "Cette demande est « À compléter » : la référence manque.", 3), ("pins", [5]),
], bottom=[("+ Nouvelle demande", "p", 4, False), ("Retour à l'accueil", "t", 0, False)])

# ---------- T1 ----------
TABS = [("À traiter ([n])", True), ("Répondues", False), ("Non disponibles", False)]
page_phone(d, "T1", "Tunnel 2 · Téléphone", "Liste des demandes à traiter",
           "Point d'entrée du traitement, quand Marc a un moment. Il ouvre les demandes une par une.", "US03 · Story 2", [
    ("F", "Trois onglets, un par statut : « À traiter », « Répondues », « Non disponibles ». Le nombre de demandes à traiter est écrit. Les libellés ne sont jamais abrégés : si les onglets ne tiennent pas sur un petit écran, la barre d'onglets défile.", "Q4 ; CdC S2 (classer ses demandes) ; ER request.statut ; D02 (un libellé par statut)"),
    ("R", "Les demandes urgentes sont en tête de liste.", "Q2 ; ACT (demande urgente ? → Marc la traite)"),
    ("R", "Une demande sans référence porte l'étiquette « À COMPLÉTER ».", "Q5 ; CdC S2 (demandes floues signalées)"),
    ("R", "Chaque demande affiche sa date : Marc voit depuis quand elle attend. Le rappel automatique (« timer ») est hors MVP.", "Q3 ; CdC §2 et NC §3 (relances hors MVP)"),
    ("R", "Dans chaque groupe (urgentes, puis les autres) : de la plus ancienne à la plus récente. Onglets « Répondues » et « Non disponibles » : de la plus récente à la plus ancienne.", "D07 (T1, annotation 5 tranchée)"),
    ("A", "Les étiquettes sont des mots (« URGENT », « À COMPLÉTER »), pas seulement des couleurs ; chaque ligne entière est une zone tactile ; l'onglet actif est annoncé et marqué par un trait épais et un texte en gras.", "CdC ENF Accessibilité"),
], title="Demandes de prix", back=True, items=[
    ("tabs", TABS, 1),
    ("req", "Garage B", ["URGENT"], "Réf. 0000 · qté [n]", 2),
    ("req", "Garage A", ["URGENT", "À COMPLÉTER"], "Sans référence · qté [n]", 3),
    ("req", "Garage C", [], "Réf. 0000 · qté [n]", 4),
    ("req", "Garage A", [], "Réf. 0000 · qté [n]"), ("pins", [5, 6]),
])

# ---------- T2 ----------
def t2(active):
    it = [("text", "Demandée le [date] · statut « À traiter »"), ("badges", ["URGENT"]),
          ("kv", "Garage", "Garage A"), ("kv", "Référence", "Réf. 0000"), ("kv", "Quantité", "[n]"), ("kv", "Note", "[texte de la note]"), ("sp", 6)]
    if active:
        it += [("contact", "📞 Appeler le garage", True, 1), ("contact", "✉ Écrire un email", True, 2)]
    else:
        it += [("contact", "📞 Appeler · numéro non renseigné", False, 5), ("contact", "✉ Écrire un email · email non renseigné", False),
               ("btn", "Ajouter les coordonnées du garage", "t", 3)]
    it = [("text", "Demandée le [date] · statut « À traiter »"), ("badges", ["URGENT", "À COMPLÉTER"] if not active else ["URGENT"])] + it[2:]
    return dict(title="Demande · Garage A", back=True, items=it,
                bottom=[("Enregistrer la réponse", "p", 4 if active else 0, False), ("Compléter ou modifier", "s", 0, False)])


page_two(d, "T2", "Tunnel 2 · Téléphone · deux cas", "Détail d'une demande",
         "Marc relit la demande, se renseigne sur les sites des fournisseurs (hors de l'outil), puis contacte le garagiste.", "US03 · Story 2", [
    ("F", "« Appeler le garage » ouvre l'application Téléphone avec le numéro du garage. L'appel se fait hors de l'outil.", "Q6 ; ACT (Marc appelle le garagiste) ; ER garage.telephone"),
    ("F", "« Écrire un email » ouvre la messagerie avec l'adresse du garage et l'objet prérempli « Demande de prix · Réf. [réf.] » (ou « Demande de prix » sans référence). Marc écrit et envoie lui-même.", "Q6 ; MVP ; ER garage.email ; D07 (T2, annotation 6 tranchée)"),
    ("R", "Cas B : téléphone et email facultatifs. S'ils manquent, les boutons sont inactifs et le disent ; « Ajouter les coordonnées du garage » ouvre M3b en mode « Compléter le garage », puis revient ici.", "Obj1 Déc. 6 ; CdC ENF Données personnelles ; D07 (T2)"),
    ("F", "« Enregistrer la réponse » ouvre T3. « Compléter ou modifier » ouvre T4.", "ACT (il entre les prix) ; CdC S2 (corriger ses demandes)"),
    ("A", "Un bouton inactif reste lisible et dit pourquoi il est inactif ; les boutons qui ouvrent une autre application le signalent dans leur nom accessible.", "CdC ENF Accessibilité"),
    ("R", "Demande « Répondue » ou « Non disponible » (ouverte depuis ces onglets) : réponse donnée et date, et un bouton « Remettre à traiter » ; la réponse précédente reste visible.", "D07 (T3, annotation 5 tranchée)"),
], [("Cas A · coordonnées renseignées", t2(True)), ("Cas B · coordonnées absentes", t2(False))])

# ---------- T3 ----------
caseA = dict(title="Enregistrer la réponse", back=True, items=[
    ("text", "Garage A · Réf. 0000 · qté [n]"), ("h", "Réponse donnée au garagiste", 1),
    ("radio", True, "Pièce disponible"), ("label", "Prix donné au garagiste (obligatoire)", 2), ("input", "[prix] €"),
    ("radio", False, "Pièce non disponible"),
    ("text", "Date de la réponse : aujourd'hui, ajoutée automatiquement", "SI", 3),
], bottom=[("Enregistrer · statut « Répondue »", "p", 0, False)])
caseB = dict(title="Enregistrer la réponse", back=True, items=[
    ("text", "Garage A · Réf. 0000 · qté [n]"), ("h", "Réponse donnée au garagiste"),
    ("radio", False, "Pièce disponible"), ("radio", True, "Pièce non disponible", 4),
    ("text", "Date de la réponse : aujourd'hui, ajoutée automatiquement", "SI"), ("pins", [5, 6]),
], bottom=[("Enregistrer · statut « Non disponible »", "p", 0, False)])
page_two(d, "T3", "Tunnel 2 · Téléphone · deux cas", "Enregistrer la réponse",
         "Après le contact avec le garagiste, Marc enregistre ce qu'il a répondu. La demande quitte alors l'onglet « À traiter ».", "US03 · Story 2", [
    ("F", "Deux choix exclusifs : « Pièce disponible » ou « Pièce non disponible ». Aucun choix coché au départ (comme M5).", "ACT ; Q4 ; D07 (T3)"),
    ("F", "Cas A : prix donné, obligatoire ; vide : « Prix donné au garagiste : indiquez le prix. » Le champ n'apparaît que pour une pièce disponible. Format du prix : à définir.", "ER request.prix_donne ; ACT ; D07 (T3)"),
    ("R", "La date de la réponse est enregistrée automatiquement.", "ER request.date_reponse"),
    ("R", "Cas B : la demande passe en « Non disponible » (l'ancien « à remplacer »).", "Q4 ; CdC S2"),
    ("R", "Revenir sur une réponse : depuis T2, « Remettre à traiter » (la réponse précédente reste visible).", "D07 (T3, annotation 5 tranchée)"),
    ("A", "Boutons radio regroupés sous un intitulé ; le champ prix a un libellé visible ; la confirmation est annoncée aux lecteurs d'écran.", "CdC ENF Accessibilité"),
], [("Cas A · pièce disponible", caseA), ("Cas B · pièce non disponible", caseB)])

# ---------- T4 ----------
page_phone(d, "T4", "Tunnel 2 · Téléphone", "Compléter ou modifier une demande",
           "S'ouvre depuis T2. Sert à compléter une demande floue ou à corriger une erreur de saisie.", "US03 · Story 2", [
    ("R", "Le message n'apparaît que pour une demande sans référence. Il dit précisément ce qui manque.", "Q5 ; CdC S2 (compléter avec la bonne référence)"),
    ("F", "Tous les champs de la saisie sont modifiables, y compris le garage s'il a été mal choisi. Le garage se change avec « Changer » : la liste de garages (N3) s'ouvre, puis revient ici avec le garage choisi. Même composant qu'en M4 et N4.", "CdC S2 (corriger ses demandes ; le bon garage) ; D02 (même composant pour changer de garage)"),
    ("F", "Marc peut changer l'urgence d'une demande.", "Q2"),
    ("R", "Dès qu'une référence est ajoutée, l'étiquette « À COMPLÉTER » disparaît ; le statut ne change pas (« À compléter » est une étiquette). « Annuler » ou ← : retour à T2 sans confirmation, rien n'est enregistré.", "Q5 ; Q4 ; D07 (T4)"),
    ("A", "Mêmes règles que N4 : libellés visibles, « facultatif » écrit, état de l'interrupteur écrit, boutons − et + nommés, message annoncé aux lecteurs d'écran. « Changer » a un nom accessible complet (« Changer le garage, actuellement Garage A ») ; au retour, le focus revient sur « Changer ».", "CdC ENF Accessibilité"),
], title="Compléter ou modifier", back=True, items=[
    ("msg", "", "Cette demande est « À compléter » : ajoutez la référence.", 1),
    ("rappel", "Garage A", 2),
    ("label", "Référence de la pièce (facultatif)"), ("input", "Réf. 0000"),
    ("label", "Quantité (facultatif)"), ("qty",),
    ("label", "Note (facultatif)"), ("input", "[texte de la note]"),
    ("toggle", "Demande urgente", "Non", 3), ("pins", [5]),
], bottom=[("Enregistrer les modifications", "p", 4, False), ("Annuler", "s", 0, False)])

# ---------- T5 ----------
page_phone(d, "T5", "Tunnel 2 · Téléphone", "Fin : tout est traité",
           "Fin du tunnel 2 : l'objectif « ne plus laisser de demande sans réponse » est atteint pour ce jour.", "US03 · Story 2", [
    ("F", "Message de fin quand plus aucune demande n'est « À traiter ».", "ACT (Marc est à jour dans le traitement des demandes)"),
    ("R", "Les demandes traitées ne disparaissent pas : elles restent consultables par statut.", "ER (la demande est archivée dans l'application) ; Q4"),
    ("A", "Le message de fin est annoncé aux lecteurs d'écran (zone de statut) et écrit en texte.", "CdC ENF Accessibilité"),
    ("R", "Indicateur de l'objectif 2 : les demandes restées « À traiter » depuis plus de [délai à définir] sont comptées dans l'outil et affichées dans R1 « Réglages » (PC), nombre seul.", "D07 (T5, annotation 4 tranchée) ; NC §2"),
], title="Demandes de prix", back=True, items=[
    ("tabs", [("À traiter (0)", True), ("Répondues", False), ("Non disponibles", False)]),
    ("sp", 30), ("bigcheck",), ("ctext", "Aucune demande à traiter", "SB", 1),
    ("ctext", "Toutes vos demandes ont reçu une réponse."),
    ("ctext", "Les demandes traitées restent dans « Répondues » et « Non disponibles ».", "S", 2), ("pins", [3, 4]),
], bottom=[("Retour à l'accueil", "s", 0, False)])

synthese(d, [
    "N1 · Mode de déverrouillage : code, empreinte, autre ? (déjà ouvert à l'objectif 1)",
    "N2 · Ordre des deux boutons de l'accueil commun (question partagée avec l'objectif 1).",
    "T3 · Format du prix (décimales, séparateur).",
    "T5 · Délai à partir duquel une demande compte « sans réponse » (R1).",
], [
    "Rappel automatique (« timer ») : relances hors MVP (Q3).",
    "Dictée intégrée à l'outil (Q1).",
    "Envoi automatique de la réponse au garagiste (Q6 ; MVP).",
    "Bouton « Transformer en commande » (Q8) : évolution possible.",
    "Écran PC (Q7).",
    "Suppression d'une demande : non prévue par le cahier des charges (story 2 : corriger, pas supprimer).",
    "Consultation des sites des fournisseurs : hors de l'outil.",
], [
    "Libellé visible pour chaque champ ; « facultatif » écrit dans le libellé.",
    "Aucune information donnée par la seule couleur : statuts, « URGENT », « À COMPLÉTER » écrits ; libellés d'onglets jamais abrégés.",
    "Interrupteurs avec état écrit ; boutons inactifs qui disent pourquoi.",
    "Zones tactiles de 48 × 48 px minimum ; un exemple de focus par composant (page F).",
    "Erreur de saisie : message sous le champ qui nomme le champ, le problème et la solution (modèle : objectif 1, M3b cas B).",
    "Messages de confirmation et d'erreur annoncés aux lecteurs d'écran.",
], [
    "Accès protégé à l'application (N1).",
    "Minimisation : téléphone et email du garage facultatifs ; l'outil fonctionne sans eux (T2, cas B).",
    "Écran de saisie sans données d'autres garages, car le garagiste peut voir l'écran (N4).",
    "Note libre limitée à l'utile (N4).",
    "Données fictives uniquement dans le prototype.",
], notes=["✓ Le RGAA figure dans les exigences non fonctionnelles du cahier des charges (ajouté le 01/12)."])
d.save()
