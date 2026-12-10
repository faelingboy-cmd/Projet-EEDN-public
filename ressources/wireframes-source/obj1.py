import sys
from lib import *
from common import *

d = Doc(sys.argv[1], "Wireframes · Objectif 1 · Marc · v4", FOOT.format(n=1))

cover(d, "Objectif 1", "Réduire le temps de saisie des commandes le soir", [
    ("User stories couvertes", "US01 · Saisir une commande sur le téléphone de Marc\nUS02 · Classer automatiquement chaque ligne par fournisseur et en faire un récapitulatif"),
    ("Utilisateur", "Marc, commercial, seul utilisateur"),
    ("Appareils", "Téléphone Android (pendant les visites) · PC (le soir)"),
    ("Niveau", "Wireframes basse fidélité (structure et comportement, sans charte graphique)"),
    ("Données", "Fictives et neutres (« Garage A », « Réf. 0000 », « Fournisseur 1 »)"),
    ("Version", "v4 · 8 décembre 2026. Reprend la v3 du 7 décembre et les décisions prises avec les fiches et maquettes (docs/decisions.md, design-system/ecrans/) : D1 à D4 (date des lignes, « Remettre à saisir », boutons radio, temps de saisie), titre de page dans la page, engrenage « Réglages » dans l'en-tête PC et nouvel écran R1 « Réglages »."),
])

mode_emploi(d, [
    ("pin", "Pastille numérotée : renvoie à l'annotation du même numéro, à droite de l'écran."),
    ("bp", "Action principale (fond foncé ici ; jaune dans les maquettes, design-system/style-guide.md)."),
    ("bs", "Action secondaire (contour)."),
    ("champ", "Zone de saisie, toujours avec un libellé visible au-dessus."),
    ("msg", "Information ou alerte, toujours écrite en texte."),
    ("focus", "Contour épais autour d'un élément : état focus (token de focus, design-system/style-guide.md ; exemples page F)."),
    ("tap", "Pointillés autour d'une icône ou d'un lien : zone tactile agrandie, 48 × 48 px minimum (page F)."),
    ("theme", "Interrupteur de thème, en haut à droite de chaque écran : thème clair par défaut, thème sombre en option."),
    ("dialog", "Fenêtre de dialogue au-dessus de l'écran grisé."),
    ("var", "Valeur variable, volontairement non remplie : aucun chiffre n'est inventé."),
], [
    ("CdC", "Cahier des charges (S1 = story 1, ENF = exigences non fonctionnelles)"),
    ("ER", "Entités-relations, objectif 1"),
    ("ACT", "Diagramme d'activité, méthodologie objectif 1"),
    ("NC", "Note de cadrage"),
    ("PCo", "Plan de collaboration"),
    ("Déc. n", "Décision validée le 30/11 (questions 1 à 8)"),
    ("D02", "Décision du 02/12/2026 (docs/decisions.md)"),
    ("D07", "Décisions du 03/12 au 07/12/2026 (docs/decisions.md)"),
], "Accessibilité (RGAA) : principes de base appliqués (exigences non fonctionnelles du cahier des charges).")

# ---------- 01 vue d'ensemble ----------
d.text(28, H - 36, "01", "SB", 9); d.text(45, H - 36, "Vue d'ensemble", "S", 9)
d.text(28, H - 58, "Les deux tunnels de l'objectif 1", "SB", 15)
d.c.setLineWidth(1.2); d.c.line(28, H - 64, W - 28, H - 64)
d.text(28, H - 88, "Tunnel 1 · Saisir une commande pendant la visite", "SB", 9); d.rtext(W - 28, H - 88, "Téléphone", "S", 8)
y1 = H - 140
flow_chain(d, 28, y1, [("M1", "Déverrouiller"), ("M2", "Accueil commun (objectifs 1 et 2)"), ("M3", "Choisir le garage"),
                       ("M4", "Ajouter les lignes"), ("M6", "Résumé"), ("M7", "Confirmation")], step=130, w=104)
for x, sid, lab in [(28 + 130 * 2, "M3b", "Nouveau garage, si absent de la liste"), (28 + 130 * 3, "M5", "Choisir le fournisseur, si plusieurs ou inconnu"),
                    (28 + 130 * 4, "M6b", "Supprimer une ligne (fenêtre de dialogue)")]:
    flow_box(d, x, y1 - 62, sid, lab, w=104, dashed=True); d.arrow(x + 52, y1, x + 52, y1 - 24)
d.para(28, y1 - 80, "Depuis M7, « Nouvelle commande » renvoie vers M3 pour la visite suivante. Les écrans en pointillés n'apparaissent que dans certains cas : M3b s'ouvre depuis M3, M5 depuis M4, M6b depuis M6. M2 donne aussi accès aux demandes de prix (objectif 2).", "S", 7.5, W - 56, 10)
d.text(28, H - 290, "Tunnel 2 · Saisir les commandes sur les sites, le soir", "SB", 9); d.rtext(W - 28, H - 290, "PC", "S", 8)
y2 = H - 342
flow_chain(d, 28, y2, [("M1", "Déverrouiller (même écran)"), ("D1", "Récapitulatif par fournisseur"), ("D2", "Détail d'un fournisseur"), ("D4", "Tout est saisi")], step=130, w=104)
flow_box(d, 28 + 260, y2 - 62, "D3", "Modifier / supprimer une ligne (fenêtres)", w=104, dashed=True); d.arrow(28 + 260 + 52, y2, 28 + 260 + 52, y2 - 24)
d.para(28, y2 - 80, "Sur PC, l'application s'ouvre sur D1 (Déc. 4). Marc ouvre chaque fournisseur l'un après l'autre (D1 → D2 → D1), comme dans le diagramme d'activité (ACT). D3 s'ouvre depuis D2. Le menu commun à tous les écrans PC (D02) mène aussi aux commissions (objectif 3) et aux garages (G1, D07) ; l'engrenage « Réglages » de l'en-tête ouvre R1 (D07). La saisie sur le site du fournisseur se fait hors de l'outil : l'envoi automatique est exclu du MVP (CdC §2).", "S", 7.5, W - 56, 10)
d.footer("01"); d.page()

focus_page(d)

# ---------- M1 ----------
page_phone(d, "M1", "Tunnel 1 · Téléphone (et PC) · écran d'entrée commun aux deux tunnels", "Déverrouiller l'application",
           "Premier écran à chaque ouverture, sur le téléphone comme sur le PC.", "", [
    ("F", "Marc saisit un code pour ouvrir l'application.", "Déc. 5"),
    ("?", "Le mode de protection (code, empreinte…) reste à choisir avec Marc.", "Déc. 5"),
    ("D", "Protège les prix des garages et les commandes, données jugées confidentielles.", "NC §5 ; PCo (inquiétudes de Marc)"),
    ("A", "Clavier numérique ; libellé visible ; l'erreur est annoncée par un texte, pas seulement par une couleur ; focus visible sur PC.", "Déc. 3"),
], title="Déverrouiller", items=unlock_items())

# ---------- M2 ----------
page_phone(d, "M2", "Tunnel 1 · Téléphone · écran commun aux objectifs 1 et 2", "Accueil commun",
           "Écran d'accueil après déverrouillage : démarrer une commande ou une demande en un geste, voir ce qui attend.", "US01 · US02 · US03",
           accueil_ann("ER (statut de order_product) ; CdC S1", "CdC S2 ; Obj. 2 (T1)"),
           title="Accueil", title_pin=2, items=accueil_items(), bottom=ACCUEIL_BOTTOM)

# ---------- M3 ----------
page_phone(d, "M3", "Tunnel 1 · Téléphone", "Choisir le garage",
           "Première étape de la saisie : identifier le garage qui passe commande.", "US01", [
    ("F", "Recherche par nom : la liste se filtre pendant la frappe ; garages par ordre alphabétique. Sans résultat : « Aucun garage ne correspond à « [texte] ». » et « + Nouveau garage » ouvre M3b avec le nom déjà rempli.", "CdC S1 (garage) ; ER garage ; D07"),
    ("R", "Une commande est toujours passée par un seul garage : un appui sur un garage le sélectionne et passe à l'étape suivante.", "ER relation Garage – Order"),
    ("F", "« Nouveau garage » si le garage n'est pas encore enregistré (ouvre M3b).", "Déc. 6"),
    ("A", "Chaque garage occupe une ligne entière (grande zone tactile) ; l'étape en cours est écrite (« Étape 1 sur 3 »).", "Déc. 3"),
    ("F", "La même liste s'ouvre depuis « Changer » (M4) : titre « Changer de garage », sans étape, garage actuel marqué « (actuel) » ; elle revient à M4 avec les lignes.", "D02 (même composant) ; D07"),
], title="Nouvelle commande · Garage", back=True, items=garages_items("Étape 1 sur 3 · Garage") + [("pins", [5])],
   bottom=[("+ Nouveau garage", "s", 3, False)])

# ---------- M3b ----------
def m3b(err):
    first = [("label", "Nom du garage (obligatoire)", 1)]
    first += [("inputerr", ""), ("err", "Nom du garage : remplissez ce champ.", 6)] if err else [("input", "")]
    return dict(title="Nouveau garage", back=True, items=first + [
        ("label", "Adresse (facultatif)", 0 if err else 2), ("input", ""),
        ("label", "Téléphone (facultatif)"), ("input", "clavier téléphone"),
        ("label", "Email (facultatif)", 0 if err else 4), ("input", "clavier email"),
        ("msg", "ℹ", "Ces informations servent uniquement à Marc pour gérer les commandes de ce garage.", 0 if err else 3),
    ], bottom=[("Enregistrer le garage", "p", 0 if err else 5, False)])


page_two(d, "M3b", "Tunnel 1 · Téléphone · cas particulier · deux états", "Ajouter un nouveau garage",
         "S'ouvre depuis M3 uniquement si le garage n'existe pas encore. Cas B : exemple de champ en erreur, valable pour tous les formulaires.", "US01", [
    ("F", "Seul le nom est obligatoire, et c'est écrit dans le libellé, pas signalé par un simple astérisque.", "Déc. 6 ; ER garage"),
    ("D", "Adresse, téléphone et email sont facultatifs : on ne collecte que le nécessaire (minimisation).", "CdC ENF Données personnelles ; Déc. 6"),
    ("D", "Mention d'information : à quoi servent les données et qui y accède. Texte exact à rédiger et à valider avec Marc.", "CdC ENF Données personnelles ; Déc. 6"),
    ("A", "Libellés au-dessus des champs ; clavier adapté à chaque champ (téléphone, email) ; erreurs écrites en texte.", "Déc. 3"),
    ("F", "Enregistre le garage et revient à la commande avec ce garage déjà sélectionné. Téléphone et email vérifiés s'ils sont remplis ; nom déjà enregistré : « Un garage porte déjà ce nom : [nom]. » avec « Choisir ce garage ». Correction et effacement sur PC (G1).", "Déc. 6 ; D07"),
    ("A", "Cas B : si le nom est vide, le garage n'est pas enregistré. Le message est écrit sous le champ ; il nomme le champ, le problème et la solution ; le champ a une bordure épaisse et une icône, pas seulement une couleur ; le focus va sur le champ et le message est annoncé aux lecteurs d'écran. Modèle de message pour toutes les erreurs de saisie : « [Nom du champ] : [ce qu'il faut faire]. » (M4, M6, T3, C2, D3, C10, G1).", "checklists/rgaa.md (question 5) ; design-system/style-guide.md (section 6) ; D07"),
], [("Cas A · saisie", m3b(False)), ("Cas B · nom manquant", m3b(True))])

# ---------- M4 ----------
page_phone(d, "M4", "Tunnel 1 · Téléphone", "Ajouter les lignes de la commande",
           "Cœur de la saisie : Marc ajoute une ou plusieurs lignes, aussi vite qu'avec son carnet (CdC ENF Rapidité).", "US01 · US02", [
    ("F", "Rappel du garage choisi ; « Changer » rouvre la liste de garages (M3) et revient ici.", "CdC S1 ; D02 (même composant pour changer de garage)"),
    ("F", "Saisie de la référence de la pièce.", "CdC S1 (références) ; ER product"),
    ("F", "Quantité avec boutons − et +, ou saisie directe. Noms accessibles des boutons : « Diminuer la quantité » et « Augmenter la quantité ».", "CdC S1 (quantité de chaque pièce) ; ER order_product ; checklists/rgaa.md (question 4)"),
    ("R", "Si la référence n'existe que chez un seul fournisseur, l'outil le propose automatiquement. Sinon, ou si la référence est inconnue, M5 s'ouvre quand Marc touche « Ajouter la ligne » (pas pendant la frappe).", "CdC S1 (rattachement automatique) ; Déc. 1 ; D07"),
    ("F", "« Ajouter la ligne » : la ligne s'affiche dans la liste en dessous (« Ligne ajoutée : Réf. 0000 · qté [n] », focus revenu sur Référence). Erreurs : « Référence : remplissez ce champ. », « Quantité : indiquez au moins 1. ».", "CdC S1 ; ER Order – Order_product ; D07"),
    ("F", "« Terminer la commande » ouvre le résumé (M6). Liste vide : bouton inactif, avec la raison « Ajoutez au moins une ligne pour terminer. ».", "ACT ; D07"),
    ("R", "Aucun prix n'est affiché dans le MVP. L'information « fournisseur » est écrite, pas seulement signalée par une couleur.", "Déc. 2 ; Déc. 3"),
], title="Nouvelle commande · Lignes", back=True, items=[
    ("step", "Étape 2 sur 3 · Lignes"), ("rappel", "Garage A", 1),
    ("label", "Référence", 2), ("input", "Réf. 0000"),
    ("msg", "✓", "Fournisseur proposé : Fournisseur 1", 4),
    ("label", "Quantité", 3), ("qty",),
    ("btn", "+ Ajouter la ligne", "s", 5),
    ("h", "Lignes de la commande"),
    ("lline", "Réf. 0000 · qté [n] · Fournisseur 1"), ("lline", "Réf. 0000 · qté [n] · Fournisseur 2", 7),
], bottom=[("Terminer la commande", "p", 6, False)])

# ---------- M5 ----------
caseA = dict(title="Choisir le fournisseur", back=True, items=[
    ("msg", "", "La référence Réf. 0000 existe chez plusieurs fournisseurs.", 1),
    ("h", "Fournisseur pour cette ligne"),
    ("radio", False, "Fournisseur 1 · réf. fournisseur [réf.]", 2),
    ("radio", False, "Fournisseur 2 · réf. fournisseur [réf.]"),
    ("text", "Choisissez un fournisseur pour continuer."),
], bottom=[("Choisir ce fournisseur", "sd", 6, False)])
caseB = dict(title="Choisir le fournisseur", back=True, items=[
    ("msg", "⚠", "Référence inconnue : Réf. 0000. Choisissez le fournisseur.", 3),
    ("h", "Fournisseur pour cette ligne", 4),
    ("radio", False, "Fournisseur 1"), ("radio", False, "Fournisseur 2"), ("radio", False, "Fournisseur 3", 5),
], bottom=[("Choisir ce fournisseur", "p", 0, False)])
page_two(d, "M5", "Tunnel 1 · Téléphone · deux cas", "Choisir le fournisseur d'une ligne",
         "S'ouvre depuis M4 seulement quand le fournisseur ne peut pas être proposé automatiquement.", "US01 · US02", [
    ("R", "Cas A : la référence existe chez plusieurs fournisseurs. Marc choisit l'offre pour cette ligne.", "ER (supplier_product) ; Déc. 1"),
    ("F", "Chaque choix affiche le fournisseur et sa propre référence, qui peut différer d'un fournisseur à l'autre.", "ER supplier_product.reference_fournisseur"),
    ("R", "Cas B : la référence est inconnue. Un message le signale et Marc choisit parmi ses trois fournisseurs.", "CdC S1 (références inconnues signalées)"),
    ("A", "Choix sous forme de boutons radio, regroupés sous un intitulé ; le message d'alerte est écrit en texte, avec une icône.", "Déc. 3"),
    ("R", "Aucun fournisseur présélectionné : le bouton reste inactif tant que rien n'est choisi. Une référence inconnue est enregistrée avec le fournisseur choisi (corrigée en D3 ou dans la fenêtre « Modifier la ligne » de M6). Hors connexion, sans liste des références : cas B directement.", "D07"),
    ("F", "« Choisir ce fournisseur » rattache et ajoute la ligne, puis revient à M4 (« Ligne ajoutée »). Retour « ← » : M4 sans ajouter la ligne, rien perdu. Le bouton dit ce qu'il fait (plus de « Valider »).", "D02 (libellés de boutons) ; D07"),
], [("Cas A · plusieurs fournisseurs", caseA), ("Cas B · référence inconnue", caseB)])

# ---------- M6 ----------
m6_items = [
    ("step", "Étape 3 sur 3 · Résumé"), ("text", "Garage A · [date]", 1),
    ("oline", "Réf. 0000 · qté [n]", "Fournisseur 1", True, 3),
    ("oline", "Réf. 0000 · qté [n]", "Fournisseur 2", True),
    ("oline", "Réf. 0000 · qté [n]", "Fournisseur 1", True, 2),
    ("btn", "+ Ajouter une ligne", "t"), ("pins", [5]),
]
page_phone(d, "M6", "Tunnel 1 · Téléphone", "Résumé de la commande",
           "Dernière vérification avant d'enregistrer. Marc peut encore corriger.", "US01", [
    ("F", "Rappel du garage et de la date de la commande.", "ER order (date) ; Garage – Order"),
    ("F", "Chaque ligne : référence, quantité, fournisseur.", "ER order_product ; supplier_product"),
    ("F", "Modifier (✎) : fenêtre ancrée en bas « Modifier la ligne » (quantité, fournisseur, « Enregistrer la ligne » / « Annuler »). Supprimer (corbeille) : fenêtre de confirmation M6b. « + Ajouter une ligne » et « ← » reviennent à M4 avec toutes les lignes.", "CdC S1 (corriger ou supprimer une ligne) ; D07"),
    ("F", "« Enregistrer la commande » ouvre la confirmation (M7).", "ACT (enregistrer les commandes dans le système)"),
    ("A", "Boutons-icônes avec un nom accessible complet (« Supprimer la ligne Réf. 0000 ») et une zone tactile de 48 × 48 px minimum autour de l'icône (page F) ; la suppression demande une confirmation (M6b).", "Déc. 3 ; checklists/rgaa.md (question 7)"),
], title="Nouvelle commande · Résumé", back=True, items=m6_items, bottom=[("Enregistrer la commande", "p", 4, False)])

# ---------- M6b ----------
d.header("M6b", "Tunnel 1 · Téléphone · fenêtre de dialogue", "Supprimer une ligne de la commande",
         "S'ouvre depuis M6 (bouton « Supprimer » d'une ligne), au-dessus du résumé grisé.", "US01")
phone(d, PH_X, PH_Y, PH_W, PH_H, title="Nouvelle commande · Résumé", back=True,
      items=[it[:-1] if isinstance(it[-1], int) and not isinstance(it[-1], bool) and it[0] != "sp" else it for it in m6_items if it[0] != "pins"])
veil_rect(d, PH_X, PH_Y, PH_W, PH_H - 42, 14)
dialog(d, PH_X + 6, PH_Y + 6, PH_W - 12, 175, [
    ("h", "Supprimer cette ligne ?", 1), ("sp", 4),
    ("text", "Garage A · Réf. 0000 · quantité [n] · Fournisseur 1"),
    ("text", "Cette action est définitive.", 2), ("sp", 6),
    ("btn", "Supprimer la ligne", "s", 5),
    ("btn", "Annuler", "s", "focus"), ("pins", [3]),
], pins_x=PH_X + PH_W - 12)
d.pin(PH_X + PH_W - 7, PH_Y + PH_H - 60, 4)
d.annotations(300, [
    ("F", "Fenêtre de dialogue, version téléphone : ancrée en bas de l'écran, sur toute la largeur, au-dessus de M6 grisé. Les boutons sont empilés, à portée de pouce.", "D02 (fenêtre de dialogue sur téléphone) ; D3 (version PC)"),
    ("F", "Rappel de la ligne concernée et conséquence écrite, comme sur PC (D3). « Supprimer la ligne » est un bouton de suppression (contour ; rouge et corbeille dans les maquettes), jamais l'action principale.", "CdC S1 (supprimer une ligne) ; D3 ; D07"),
    ("A", "À l'ouverture, le focus va dans la fenêtre, sur « Annuler » (action sans risque) ; le titre est lu en premier. Le bouton retour du téléphone ou « Annuler » ferme la fenêtre, comme Échap sur PC. Le focus revient ensuite sur la ligne.", "CdC ENF Accessibilité ; D02 (focus)"),
    ("R", "Après suppression, M6 s'affiche sans la ligne et un message écrit, annoncé aux lecteurs d'écran, confirme : « Ligne supprimée ».", "CdC S1 ; CdC ENF Accessibilité"),
    ("R", "Si c'est la seule ligne : la fenêtre ajoute « C'est la dernière ligne : la commande sera vide. » ; après confirmation, retour à M4 « liste vide », garage gardé. Rien n'est enregistré, aucun numéro consommé.", "D07"),
], 500)
d.footer("M6b"); d.page()

# ---------- M7 ----------
page_phone(d, "M7", "Tunnel 1 · Téléphone", "Confirmation d'enregistrement",
           "Fin du tunnel 1. Marc peut repartir vers son prochain garage.", "US01", [
    ("F", "Message de confirmation clair.", "ACT"),
    ("R", "L'état d'enregistrement est toujours affiché : sur le téléphone (hors connexion) ou synchronisé ; il passe à « Commande synchronisée » si la connexion revient. Aucune commande ne doit être perdue.", "CdC ENF Hors connexion, Synchronisation, Sauvegarde ; D07"),
    ("F", "« Nouvelle commande » renvoie à M3 pour la visite suivante ; « Retour à l'accueil » et le retour du téléphone renvoient à M2 (pas de bouton ←). Titre du bandeau : « Nouvelle commande ».", "CdC S1 ; D07"),
    ("A", "Le message de confirmation est annoncé automatiquement aux lecteurs d'écran (zone de statut).", "Déc. 3"),
    ("R", "Les nouvelles lignes prennent le statut « à saisir » et apparaîtront dans le récapitulatif du soir.", "ER (statut de order_product)"),
], title="Nouvelle commande", items=[
    ("sp", 30), ("bigcheck",), ("ctext", "Commande enregistrée", "SB", 1), ("sp", 6),
    ("text", "Enregistrée sur le téléphone. Elle sera envoyée dès que la connexion revient.", 2),
    ("text", "ou, avec connexion : « Commande synchronisée »", "SI"), ("sp", 6),
    ("ctext", "[n] lignes ajoutées « à saisir » ce soir", "S", 5), ("pins", [4]),
], bottom=[("+ Nouvelle commande", "p", 3, False), ("Retour à l'accueil", "t", 0, False)])

# ---------- D1 ----------
cards = [dict(title=f"Fournisseur {i}", lines=["[n] lignes à saisir", "[n] garages", "dont [n] d'avant aujourd'hui" if i == 1 else ""], btn=("Ouvrir", "s"), pin=3 if i == 1 else 0) for i in (1, 2, 3)]
page_pc(d, "D1", "Tunnel 2 · PC", "Récapitulatif du soir, par fournisseur",
        "Point de départ de la soirée : Marc voit d'un coup d'œil ce qu'il reste à saisir chez chaque fournisseur.", "US02", [
    ("F", "Écran d'arrivée sur le PC, après le déverrouillage (même écran que M1). Le titre de la page est dans la page, plus dans le bandeau.", "Déc. 4 ; Déc. 5 ; D07 (D1)"),
    ("R", "Date et heure de la dernière synchronisation. Si le téléphone ne s'est pas synchronisé aujourd'hui : alerte « Le téléphone ne s'est pas synchronisé aujourd'hui : des commandes peuvent manquer. »", "CdC ENF Synchronisation ; D07 (D1)"),
    ("F", "Une carte par fournisseur, dans un ordre fixe : lignes à saisir, garages, « dont [n] d'avant aujourd'hui » (soirée sautée : rien ne se perd). « Ouvrir » (bouton secondaire) ouvre D2.", "CdC S1 ; ACT ; D07 (D1)"),
    ("F", "Avancement global : barre toujours doublée du texte « Lignes saisies : [n] sur [n] ». Sans ligne : « Rien à saisir ce soir. »", "ER (statut) ; ACT ; D07 (D1)"),
    ("A", "Chaque nom de fournisseur est un titre ; tout est utilisable au clavier, avec un focus visible ; l'avancement est écrit en texte, pas seulement par la barre.", "Déc. 3"),
    ("F", "Menu commun à tous les écrans PC (6 liens, page active en gras et soulignée) ; en haut à droite, engrenage « Réglages » (R1) et interrupteur de thème.", "D02 (menu commun) ; D07 (R1)"),
], "Récapitulatif du soir", [
    ("ptitle", "Récapitulatif du soir", "Dernière synchronisation : [date] [heure]", 1),
    ("pmsg", "⚠", "Le téléphone ne s'est pas synchronisé aujourd'hui : des commandes peuvent manquer. Ouvrez l'outil sur le téléphone avec du réseau.", 2),
    ("progress", "Lignes saisies : [n] sur [n]", 4), ("sp", 4), ("cards", cards), ("pins", [5]),
], active="Récapitulatif du soir", menu_pin=6)

# ---------- D2 ----------
act = "✎ Modifier · 🗑 Supprimer"
page_pc(d, "D2", "Tunnel 2 · PC", "Détail d'un fournisseur",
        "Marc travaille fournisseur par fournisseur, en gardant cet écran et le site du fournisseur côte à côte.", "US02", [
    ("F", "« Ouvrir le site de Fournisseur 1 (nouvel onglet) ↗ » : le libellé dit qu'un onglet s'ouvre.", "ER supplier.site_web ; ACT"),
    ("F", "Tableau : garage, date de la commande, référence fournisseur, quantité, statut. Lignes « À saisir » d'abord (par garage puis date), puis lignes « Saisie ».", "ER order_product ; CdC S1 ; D07 (D2)"),
    ("F", "Marc coche les lignes recopiées (« Tout sélectionner » ne coche que les lignes « À saisir ») puis « Marquer comme saisies ». Sans ligne cochée : bouton inactif, « Cochez au moins une ligne pour continuer. »", "ER (statut) ; ACT ; D07 (D2)"),
    ("F", "« ✎ Modifier » ou « Supprimer » une ligne « À saisir » (D3) ; « Remettre à saisir » une ligne « Saisie », sans fenêtre (l'action se défait).", "CdC S1 ; D07 (D2)"),
    ("R", "Plus aucune ligne à saisir : message « Fournisseur 1 : toutes les lignes sont saisies. » et « Retour au récapitulatif ». Retour à D1 : focus sur le « Ouvrir » du fournisseur.", "ER (statut) ; D07 (D2)"),
    ("A", "Vrai tableau avec en-têtes ; la ligne (garage et référence) sert de libellé à sa case ; actions nommées avec la ligne (« Modifier Garage A · Réf. [réf.] ») ; statut écrit.", "Déc. 3 ; checklists/rgaa.md (question 4)"),
], "Fournisseur 1", [
    ("link", "← Récapitulatif du soir"),
    ("ptitle", "Fournisseur 1", "Ouvrir le site de Fournisseur 1 (nouvel onglet) ↗", 1),
    ("text", "[n] lignes à saisir"),
    ("table", [("Tout", 4), ("Garage", 11), ("Date", 9), ("Réf. fournisseur", 13), ("Quantité", 8), ("Statut", 9), ("Actions", 22)], [
        ["[x]", "Garage A", "[date]", "[réf.]", "[n]", "À saisir", act], ["[x]", "Garage A", "[date]", "[réf.]", "[n]", "À saisir", act],
        ["[ ]", "Garage B", "[date]", "[réf.]", "[n]", "À saisir", act], ["—", "Garage C", "[date]", "[réf.]", "[n]", "Saisie ✓", "Remettre à saisir"]], 2),
    ("pins", [4, 5]),
    ("actions", "[n] lignes sélectionnées", [("Marquer comme saisies", "p")], 3), ("pins", [6]),
], active="Récapitulatif du soir")

# ---------- D3 ----------
def d3_after(y):
    veil_rect(d, BR_X, BR_Y, BR_W, BR_H - 22)
    dialog(d, BR_X + 14, BR_Y + 40, 262, 290, [
        ("h", "Modifier la ligne · Garage A · [réf.]"), ("sp", 2),
        ("label", "Référence (obligatoire)", 1), ("input", "[réf.]"),
        ("label", "Quantité"), ("qty",),
        ("label", "Fournisseur", 2),
        ("radio", True, "Fournisseur 1"), ("radio", False, "Fournisseur 2"), ("sp", 2),
        ("actions", "", [("Annuler", "s"), ("Enregistrer la ligne", "p")], 5),
    ], pins_x=BR_X + 14 + 262 - 10)
    dialog(d, BR_X + 290, BR_Y + 150, 245, 180, [
        ("h", "Supprimer cette ligne ?", 3), ("sp", 4),
        ("text", "Garage A · Réf. [réf.] · quantité [n] · Fournisseur 1"), ("text", "Cette action est définitive."),
        ("text", "[Si dernière ligne :] C'est la dernière ligne de la commande de Garage A : la commande sera supprimée.", "SI"), ("sp", 6),
        ("actions", "", [("Annuler", "s", "focus"), ("Supprimer la ligne", "s")], 4),
    ], pins_x=BR_X + 290 + 245 - 10)


page_pc(d, "D3", "Tunnel 2 · PC · fenêtres de dialogue", "Modifier ou supprimer une ligne",
        "Deux fenêtres qui s'ouvrent depuis D2, au-dessus du tableau (fond grisé).", "US02", [
    ("F", "Modifier la référence (modifiable sur le PC) et la quantité (« − », « + », saisie directe), comme M4. Erreurs sous le champ : « Référence : remplissez ce champ. », « Quantité : indiquez au moins 1. »", "CdC S1 ; D07 (D3)"),
    ("F", "Fournisseur en boutons radio, comme M5 et M6 (et non une liste déroulante). Référence inconnue : message et trois fournisseurs, aucun coché. Autre fournisseur : « Ligne déplacée vers Fournisseur 2 : … » avec « Voir Fournisseur 2 ».", "ACT (« Marc replace la commande dans le bon dossier ») ; D07 (D3)"),
    ("F", "Supprimer une ligne, avec une confirmation qui rappelle la ligne ; dernière ligne de la commande : phrase en plus, la commande est supprimée. « Supprimer la ligne » est un bouton de suppression, jamais l'action principale.", "CdC S1 ; D07 (D3)"),
    ("A", "À l'ouverture, le focus va dans la fenêtre (sur « Annuler » pour la suppression) ; Échap ou « Annuler » la ferme ; le focus revient sur le bouton de la ligne.", "Déc. 3 ; D02 (focus)"),
    ("F", "« Enregistrer la ligne » : inactif sans fournisseur coché (« Choisissez un fournisseur pour continuer. ») ; le libellé dit ce qui va se passer.", "D02 (libellés de boutons) ; D07 (D3)"),
], "Fournisseur 1 · fenêtre", [("ptitle", "Fournisseur 1", None)], active="Récapitulatif du soir", after=d3_after)

# ---------- D4 ----------
cards0 = [dict(title=f"Fournisseur {i}", lines=["0 ligne à saisir"], btn=("Ouvrir", "s"), pin=2 if i == 1 else 0) for i in (1, 2, 3)]
page_pc(d, "D4", "Tunnel 2 · PC", "Fin de soirée : tout est saisi", "Fin du tunnel 2.", "US02", [
    ("F", "Message de fin quand plus aucune ligne n'est « à saisir », en tête de page, annoncé ; le focus va dessus.", "ACT (« toutes ses commandes sont passées, il a fini sa journée ») ; D07 (D4)"),
    ("R", "Chaque fournisseur affiche « 0 ligne à saisir » ; « Ouvrir » reste disponible pour revoir les lignes saisies.", "ACT (vérifier que les dossiers sont vides) ; D07 (D1)"),
    ("A", "Le message de fin est annoncé aux lecteurs d'écran (zone de statut) et écrit en texte.", "Déc. 3"),
    ("R", "Temps de saisie mesuré dans l'outil, sans rien à démarrer : du premier « Ouvrir » de la soirée à la dernière ligne saisie, pauses retirées (seuil à définir). « Voir l'historique des soirées » ouvre R1.", "D07 (D4, annotation 4 tranchée) ; NC §2"),
], "Récapitulatif du soir", [
    ("ptitle", "Récapitulatif du soir", "Dernière synchronisation : [date] [heure]"),
    ("pmsg", "✓", "Toutes les lignes sont saisies sur les sites des fournisseurs.  Temps de saisie ce soir : [durée]", 1),
    ("link", "Voir l'historique des soirées", 4),
    ("progress", "Lignes saisies : [n] sur [n]"),
    ("cards", cards0), ("pins", [3]),
], active="Récapitulatif du soir")

# ---------- G1 ----------
gact = "✎ Modifier · Supprimer"
page_pc(d, "G1", "PC · menu commun · objectifs 1 et 2", "Garages",
        "Corriger les coordonnées d'un garage ou les effacer, sans casser l'historique. Écran ajouté au MVP le 07/12.", "MVP", [
    ("F", "Liste des garages par ordre alphabétique, avec le nombre de garages à droite.", "D07 ; ER garage"),
    ("F", "Tableau : garage, adresse, téléphone, email, historique (« [n] commandes · [n] demandes » ou « Aucune »). Une coordonnée absente s'écrit « — ».", "D07 ; ER garage ; ER Garage – Order"),
    ("F", "« ✎ Modifier » ouvre G1b ; « Supprimer » ouvre G1c (page suivante).", "D07"),
    ("D", "Droit de rectification et d'effacement : le téléphone et l'email peuvent désigner une personne (gérant d'un petit garage).", "CdC ENF Données personnelles ; checklists/rgpd.md ; D07"),
    ("A", "Vrai tableau avec en-têtes ; actions avec le nom du garage dans le nom accessible (« Modifier Garage A »).", "Déc. 3 ; checklists/rgaa.md (question 4)"),
    ("F", "Pas d'ajout de garage sur le PC : l'ajout se fait sur le téléphone (M3b).", "D07"),
], "Garages", [
    ("ptitle", "Garages", "[n] garages", 1), ("sp", 4),
    ("table", [("Garage", 10), ("Adresse", 11), ("Téléphone", 11), ("Email", 9), ("Historique", 17), ("Actions", 15)], [
        ["Garage A", "[adresse]", "[téléphone]", "[email]", "[n] commandes · [n] demandes", gact],
        ["Garage B", "[adresse]", "—", "—", "[n] commandes · [n] demandes", gact],
        ["Garage C", "—", "[téléphone]", "[email]", "[n] demandes", gact],
        ["Garage D", "[adresse]", "[téléphone]", "—", "Aucune", gact]], 2),
    ("pins", [3, 4, 5, 6]),
], active="Garages")


def g1_after(y):
    veil_rect(d, BR_X, BR_Y, BR_W, BR_H - 22)
    dialog(d, BR_X + 22, BR_Y + 60, 245, 260, [
        ("h", "Modifier le garage · Garage A", 1), ("sp", 4),
        ("label", "Nom du garage (obligatoire)"), ("input", "Garage A"),
        ("label", "Adresse (facultatif)"), ("input", "[adresse]"),
        ("label", "Téléphone (facultatif)"), ("input", "[téléphone]"),
        ("label", "Email (facultatif)"), ("input", "[email]"), ("sp", 6),
        ("actions", "", [("Annuler", "s"), ("Enregistrer le garage", "p")], 2),
    ], pins_x=BR_X + 22 + 245 - 10)
    dialog(d, BR_X + 285, BR_Y + 150, 245, 170, [
        ("h", "Effacer les coordonnées de Garage A ?", 3), ("sp", 4),
        ("text", "Garage A · [n] commandes · [n] demandes"),
        ("text", "Le nom reste dans l'historique. L'adresse, le téléphone et l'email sont effacés ; le garage disparaît de la liste du téléphone. Cette action est définitive.", 4), ("sp", 6),
        ("actions", "", [("Annuler", "s", "focus"), ("Effacer les coordonnées", "s")], 5),
    ], pins_x=BR_X + 285 + 245 - 10)


page_pc(d, "G1b · G1c", "PC · fenêtres de dialogue", "Modifier, effacer ou supprimer un garage",
        "Deux fenêtres qui s'ouvrent depuis G1, au-dessus du tableau (fond grisé).", "MVP", [
    ("F", "G1b : mêmes champs et mêmes messages d'erreur que M3b ; après « Enregistrer le garage » : « Garage modifié : Garage A ».", "D07 ; M3b"),
    ("A", "À l'ouverture, le focus va dans la fenêtre ; Échap ou « Annuler » la ferme ; le focus revient sur l'action de la ligne.", "Déc. 3 ; D02 (focus)"),
    ("R", "G1c, garage avec historique : les coordonnées sont effacées, le nom reste pour les récapitulatifs et les commissions ; le garage disparaît de G1 et de M3 (« Coordonnées effacées : Garage A »).", "D07 ; checklists/rgpd.md"),
    ("R", "G1c, garage sans historique : « Supprimer Garage D ? », « Ce garage n'a aucune commande ni demande : il est supprimé entièrement. » ; bouton « Supprimer le garage ».", "D07"),
    ("A", "Focus sur « Annuler » ; « Effacer les coordonnées » est un bouton de suppression (contour ; rouge et corbeille dans les maquettes).", "D07 ; design-system/style-guide.md"),
], "Garages · fenêtre", [], active="Garages", after=g1_after)

# ---------- R1 ----------
page_pc(d, "R1", "PC · engrenage « Réglages » de l'en-tête · objectifs 1, 2 et 3", "Réglages",
        "Changer le code d'accès et l'email de réinitialisation, suivre les indicateurs des trois objectifs. Écran ajouté au MVP le 07/12.", "MVP", [
    ("F", "Accès par l'engrenage « Réglages » de l'en-tête, sur tous les écrans PC (à gauche de l'interrupteur de thème) ; marqué comme page active sur R1, aucun lien du menu actif. Depuis D4, R1 s'ouvre sur « Temps de saisie du soir ».", "D07 (R1)"),
    ("F", "« Changer le code d'accès » et « Modifier l'email » ouvrent une fenêtre ; champs masqués, code actuel demandé. Le nouveau code vaut aussi sur le téléphone.", "D07 (R1) ; Déc. 5"),
    ("R", "Temps de saisie du soir : point de départ « Avant l'outil » (chronométrage à faire), puis une ligne par soirée, la plus récente en haut, 3 affichées. « Supprimer » une soirée, avec confirmation.", "D07 (R1, D4) ; roadmap « Situation de départ mesurée »"),
    ("R", "Indicateurs des objectifs 2 et 3 : demandes restées « À traiter » depuis plus de [délai à définir] (nombre seul : la liste est sur le téléphone) ; temps de contrôle des relevés par mois.", "D07 (R1, T5, C1)"),
    ("A", "Titres de section (niveau 2) ; boutons de section secondaires ; tableaux avec en-têtes ; « Supprimer » nommé avec la date de la soirée ; hors connexion, boutons inactifs avec la raison écrite.", "Déc. 3 ; D07 (R1)"),
    ("D", "Email en partie masqué (m•••@[domaine]) ; changement confirmé par un lien ; temps mesurés supprimables (droit d'effacement).", "checklists/rgpd.md ; D07 (R1)"),
], "Réglages", [
    ("ptitle", "Réglages", None),
    ("cols", [1, 1], [
        [("h", "Code d'accès", 2), ("text", "Le code sert à déverrouiller l'outil sur le téléphone et sur le PC."), ("btn", "Changer le code d'accès", "s"),
         ("h", "Email de réinitialisation"), ("text", "Adresse utilisée par « Code oublié ? » : m•••@[domaine]"), ("btn", "Modifier l'email", "s"),
         ("h", "Demandes sans réponse", 4), ("text", "Demandes restées « À traiter » depuis plus de [délai à définir] : [n]"), ("text", "Avant l'outil : [nombre mesuré]")],
        [("h", "Temps de saisie du soir", 3), ("text", "Avant l'outil : [durée mesurée] par soirée"),
         ("table", [("Date", 2), ("Lignes saisies", 2), ("Temps de saisie", 2), ("Actions", 2)], [
             ["[date]", "[n]", "[durée]", "Supprimer"], ["[date]", "[n]", "[durée]", "Supprimer"], ["[date]", "[n]", "[durée]", "Supprimer"]]),
         ("link", "Afficher les soirées précédentes"),
         ("h", "Temps de contrôle des relevés"), ("text", "Avant l'outil : [durée mesurée] par mois"),
         ("table", [("Mois", 2), ("Relevés contrôlés", 2), ("Temps de contrôle", 2)], [["[mois]", "[n]", "[durée]"]])],
    ]),
    ("pins", [5, 6]),
], active="Réglages")

synthese(d, [
    "M1 · Mode de déverrouillage : code, empreinte, autre ?",
    "M2 · Confirmer l'ordre des deux boutons (« + Nouvelle demande de prix » en bas, décidé le 07/12).",
    "M3b et G1 · Texte exact de la mention d'information RGPD.",
    "D4 · Seuil d'inactivité qui arrête la mesure du temps de saisie ; soirée qui passe minuit (à définir).",
    "R1 · Nombre de chiffres du code, nombre d'essais avant l'attente ; délai « sans réponse » des demandes (à définir).",
    "Général · Marc a-t-il du réseau chez tous ses garagistes ? (question déjà ouverte dans le plan de collaboration)",
], [
    "Envoi automatique des commandes sur les sites des fournisseurs (hors MVP, CdC §2).",
    "Affichage des prix (Déc. 2).",
    "Le détail des objectifs 2 et 3 (demandes de prix, commissions) : voir leurs wireframes. M2 et le menu PC y mènent.",
    "Charte graphique : réservée aux maquettes.",
], [
    "Libellé visible pour chaque champ ; champs obligatoires indiqués en texte.",
    "Aucune information donnée par la seule couleur (états, erreurs, statuts écrits).",
    "Grandes zones tactiles sur mobile.",
    "Messages de confirmation et d'erreur annoncés aux lecteurs d'écran.",
    "Navigation au clavier et gestion du focus dans les fenêtres (PC et téléphone) ; focus toujours visible.",
    "Confirmation avant toute action définitive, focus sur « Annuler » (M6b, D3).",
    "Erreur de saisie : message sous le champ qui nomme le champ, le problème et la solution (M3b, cas B).",
    "Zones tactiles de 48 × 48 px minimum ; un exemple de focus par composant (page F).",
    "Modèle unique des messages d'erreur : « [Nom du champ] : [ce qu'il faut faire]. ».",
    "Tableaux avec en-têtes ; liens vers un nouvel onglet signalés.",
], [
    "Accès protégé à l'application (M1).",
    "Minimisation : seul le nom du garage est obligatoire (M3b).",
    "Information sur l'usage des coordonnées (M3b).",
    "Rectification et effacement des coordonnées des garages (G1, G1b, G1c).",
    "Données fictives uniquement dans le prototype (PCo).",
], notes=["✓ Le RGAA figure dans les exigences non fonctionnelles du cahier des charges (ajouté le 01/12)."])
d.save()
