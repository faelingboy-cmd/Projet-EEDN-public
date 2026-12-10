import sys
from lib import *
from common import *

d = Doc(sys.argv[1], "Wireframes · Objectif 3 · Marc · v4", FOOT.format(n=3))
ACC = "CdC ENF Accessibilité"

cover(d, "Objectif 3", "Contrôler ses commissions plus vite, sans laisser passer d'erreur", [
    ("User stories couvertes", "US04 · Signaler les écarts\nUS05 · Trier les lignes de chaque relevé (commande, montant, commission) pour pouvoir les vérifier\nStory 3 du cahier des charges"),
    ("Utilisateur", "Marc, commercial, seul utilisateur"),
    ("Appareil", "PC uniquement"),
    ("Niveau", "Wireframes basse fidélité (structure et comportement, sans charte graphique)"),
    ("Données", "Fictives et neutres (« Fournisseur 1 », « Commande [n°] », « [montant] »)"),
    ("Version", "v4 · 8 décembre 2026. Reprend la v3 du 7 décembre et les décisions des 7 et 8 décembre prises avec les fiches et maquettes de C1 à C10 (docs/decisions.md, .claude/skills/projet-eedn-code/ecrans/) : statuts « Contrôlé hors de l'outil » et « Réglé », règles de C4, C8, C9, C10, titre de page dans la page, engrenage « Réglages » (R1) dans l'en-tête PC. Révision du 9 décembre : retours vers la liste des écarts et vers la vérification du relevé (docs/decisions.md)."),
])

mode_emploi(d, [
    ("pin", "Pastille numérotée : renvoie à l'annotation du même numéro, à droite de l'écran."),
    ("bp", "Action principale (fond foncé ici ; jaune dans les maquettes, design-system/style-guide.md)."),
    ("bs", "Action secondaire (contour)."),
    ("champ", "Zone de saisie, toujours avec un libellé visible au-dessus."),
    ("msg", "Information ou alerte, toujours écrite en texte."),
    ("badge", "Statut écrit en toutes lettres, pas seulement une couleur."),
    ("focus", "Contour épais autour d'un élément : état focus (token de focus, design-system/style-guide.md ; exemples page F)."),
    ("tap", "Pointillés autour d'une icône ou d'un lien : zone tactile agrandie, 48 × 48 px minimum (page F)."),
    ("theme", "Interrupteur de thème, en haut à droite de chaque écran : thème clair par défaut, thème sombre en option."),
    ("dialog", "Fenêtre de dialogue au-dessus de l'écran grisé."),
    ("var", "Valeur variable, volontairement non remplie : aucun chiffre n'est inventé ([n], [n°], [montant], [taux])."),
], [
    ("CdC S3", "Cahier des charges, story 3 (ENF = exigences non fonctionnelles)"),
    ("ER", "Entités-relations, objectif 3 (version du 01/12)"),
    ("ACT", "Diagramme d'activité, méthodologie objectif 3 (version du 01/12)"),
    ("MVP", "Page « Le MVP » (objectif 3, US04, US05)"),
    ("ENT", "Entretien avec Marc (transcription)"),
    ("NC · PCo", "Note de cadrage · Plan de collaboration"),
    ("Qn", "Décision validée le 01/12 (questions 1 à 9)"),
    ("Obj1", "Repris des wireframes de l'objectif 1"),
    ("D02", "Décision du 02/12/2026 (docs/decisions.md)"),
    ("D07", "Décisions du 03/12 au 07/12/2026 (docs/decisions.md)"),
    ("D08", "Décisions du 08/12/2026 (docs/decisions.md)"),
], "Accessibilité (RGAA) : principes de base appliqués (cahier des charges, exigences non fonctionnelles).")

# ---------- 01 ----------
d.text(28, H - 36, "01", "SB", 9); d.text(45, H - 36, "Vue d'ensemble", "S", 9)
d.text(28, H - 58, "Les tunnels de l'objectif 3 (tout sur PC)", "SB", 15)
d.c.setLineWidth(1.2); d.c.line(28, H - 64, W - 28, H - 64)
d.text(28, H - 86, "Tunnel 1 · Ajouter les relevés du mois", "SB", 9); d.rtext(W - 28, H - 86, "PC", "S", 8)
y1 = H - 134
flow_chain(d, 28, y1, [("P1", "Déverrouiller (= M1)"), ("D1", "Récapitulatif du soir (arrivée, obj. 1)"), ("C1", "Commissions du mois (menu)"),
                       ("C2", "Ajouter un relevé"), ("C3", "Vérifier les lignes lues"), ("C4", "Rapport du relevé")], step=130, w=106)
flow_box(d, 28 + 520, y1 - 58, "C3b", "Relevé illisible ou incomplet", w=106, dashed=True); d.arrow(28 + 573, y1, 28 + 573, y1 - 20)
d.para(28, y1 - 72, "Sur PC, l'application s'ouvre sur le récapitulatif du soir (D1, Déc. 4) ; Marc passe aux commissions par le menu commun (D02). Il ajoute les relevés un par un (un par fournisseur et par mois). C3b n'apparaît que si le fichier ne peut pas être lu : Marc dépose alors un autre fichier (retour à C2).", "S", 7.5, W - 56, 10)
d.text(28, H - 262, "Tunnel 2 · Contrôler et réclamer les écarts", "SB", 9); d.rtext(W - 28, H - 262, "PC", "S", 8)
y2 = H - 310
flow_chain(d, 28, y2, [("C4", "Rapport du relevé"), ("C5", "Détail d'un écart"), ("C6", "Réclamer l'écart (fenêtre)"),
                       ("C7", "Liste des écarts"), ("C8", "Relevé contrôlé")], step=130, w=106)
flow_box(d, 28 + 130, y2 - 58, "C5b", "Marquer « Non fondé » (fenêtre)", w=106, dashed=True); d.arrow(28 + 183, y2, 28 + 183, y2 - 20)
d.para(28, y2 - 72, "Pour chaque écart, Marc décide (Q4) : il le réclame (C6, l'appel ou l'email se fait hors de l'outil), ou il le marque « Non fondé » depuis C5, après confirmation (C5b). Quand le fournisseur a régularisé, Marc marque l'écart « Réglé » depuis C7.", "S", 7.5, W - 56, 10)
d.text(28, H - 430, "Menu commun à tous les écrans PC", "SB", 9)
d.para(28, H - 446, "Récapitulatif du soir (D1, objectif 1) · Commissions (C1) · Écarts (C7) · Historique des relevés (C9) · Règles de commission (C10) · Garages (G1, objectif 1). C10 est rempli une fois par fournisseur, avant le premier contrôle.", "S", 7.5, W - 56, 10)
d.footer("01"); d.page()

focus_page(d)

# ---------- P1 ----------
def p1_items():
    return [("sp", 20), ("ctext", "[nom de l'outil]", "SB", 3), ("sp", 10), ("label", "Code d'accès", 1), ("input", "••••"),
            ("msg", "⚠", "Code incorrect. Réessayez.", 4), ("btn", "Déverrouiller", "p"),
            ("ctext", "Mode de déverrouillage à confirmer", "S", 2)]


def p1_after(y):
    render(d, p1_items(), BR_X + 170, y, 210, pins_x=BR_X + 395)


page_pc(d, "P1", "Tunnel 1 · PC · écran commun aux trois objectifs (identique à M1)", "Déverrouiller l'application",
        "Premier écran à chaque ouverture, sur le PC.", "", [
    ("F", "Marc saisit son code pour ouvrir l'application. C'est le même écran que pour les commandes et les demandes. Ensuite, l'application s'ouvre sur le récapitulatif du soir (D1) ; les commissions s'ouvrent par le menu.", "Obj1 M1 ; Obj1 Déc. 4 ; CdC ENF Accès protégé"),
    ("?", "Le mode de protection (code, empreinte…) reste à choisir avec Marc.", "Obj1 Déc. 5"),
    ("D", "Protège les relevés de commissions, données jugées confidentielles par Marc.", "NC §5 ; PCo (inquiétudes de Marc)"),
    ("A", "Libellé visible ; l'erreur est annoncée par un texte ; tout est utilisable au clavier (touche Entrée pour valider), avec un focus visible.", ACC),
], "Déverrouiller", [], menu=False, after=p1_after)

# ---------- C1 ----------
c1cards = [
    dict(title="Fournisseur 1", lines=["Relevé : À contrôler · ajouté le [date]", "[n] écarts à vérifier", ""], btn=("Ouvrir le rapport", "s"), pin=2),
    dict(title="Fournisseur 2", lines=["Relevé : Contrôlé ✓ · ajouté le [date]", "[n] écarts réclamés,", "en attente de régularisation"], btn=("Ouvrir le rapport", "s"), pin=4),
    dict(title="Fournisseur 3", lines=["Pas encore de relevé", "", ""], btn=("+ Ajouter le relevé", "s"), pin=3),
]
page_pc(d, "C1", "Tunnel 1 · PC", "Commissions du mois",
        "Point de départ du contrôle mensuel. Marc voit quels relevés manquent et où sont les écarts.", "US04 · Story 3", [
    ("F", "Un mois à la fois, avec « ← Mois précédent » et « Mois suivant → ». À l'ouverture : le plus ancien mois où un relevé manque ou reste « À contrôler » ; sinon le mois en cours.", "ER (un relevé par mois) ; ENT (« une fois par mois ») ; D07 (C1)"),
    ("F", "Un bloc par fournisseur : état du relevé et écarts. Relevé contrôlé : « [n] écarts réclamés, en attente de régularisation » ou « Aucun écart en attente ».", "CdC S3 ; D07 (C1)"),
    ("F", "Si le relevé n'est pas encore ajouté, « + Ajouter le relevé » ouvre C2 avec ce fournisseur et ce mois déjà choisis.", "CdC S3 (ajouter le relevé) ; Q3"),
    ("R", "L'état du relevé est écrit avec les mêmes mots partout (C8, C9) : « À contrôler », « Contrôlé ✓ », « Contrôlé hors de l'outil » (relevé illisible contrôlé à la main, C3b), « Pas encore de relevé ».", "Q8 ; ER commission_statement.statut ; D07 (C3b)"),
    ("R", "Les écarts sont signalés ici, dans l'application : pas de notification sur le téléphone.", "Q6 ; CdC S3 ; US04"),
    ("F", "Menu commun à tous les écrans PC ; engrenage « Réglages » (R1) et interrupteur de thème en haut à droite.", "CdC S3 ; Q7 ; Q8 ; D02 (menu commun) ; D07 (R1)"),
    ("A", "Chaque nom de fournisseur est un titre ; les états sont écrits en texte ; tout est utilisable au clavier ; le menu indique la page active (gras et trait).", ACC),
    ("R", "Le temps de contrôle est mesuré dans l'outil : de l'ouverture du rapport (C4) à la confirmation « Contrôlé » (C8). L'historique est dans R1 (Réglages).", "D07 (annotation 8 tranchée) ; D08 (C8)"),
], "Commissions du mois", [
    ("ptitle", "Commissions · [mois]", "← Mois précédent · Mois suivant →", 1),
    ("text", "Écarts à vérifier ce mois-ci : [n]", "SB", 5), ("sp", 4),
    ("cards", c1cards), ("pins", [7, 8]),
], active="Commissions", menu_pin=6)

# ---------- C2 ----------
page_pc(d, "C2", "Tunnel 1 · PC", "Ajouter un relevé", "S'ouvre depuis C1. Un relevé à la fois.", "US05 · Story 3", [
    ("F", "Fournisseur et mois, déjà remplis si Marc vient de C1 ; modifiables.", "ER commission_statement.mois ; supplier – commission_statement"),
    ("F", "Marc dépose le fichier PDF reçu par email ou téléchargé sur le portail. Fichier refusé (pas un PDF, trop lourd) : message sous la zone, sans fenêtre. Taille maximale : à définir.", "Q3 ; ENT ; D07 (C2)"),
    ("F", "« Lire le relevé » : inactif tant qu'aucun fichier n'est choisi (raison écrite) ; l'outil lit les lignes et ouvre C3 (ou C3b si la lecture échoue).", "CdC S3 ; PCo ; D07 (C2)"),
    ("D", "Mention d'information sur la conservation du relevé. Texte exact à valider avec Marc.", "NC §5 ; CdC ENF Accès protégé"),
    ("A", "La zone de dépôt a aussi un bouton « Choisir un fichier » : on peut tout faire au clavier, sans glisser-déposer.", ACC),
    ("R", "Relevé déjà présent pour ce fournisseur et ce mois : s'il n'est pas contrôlé, fenêtre « Remplacer le relevé de [mois] ? » ; s'il est contrôlé, refus écrit sous les listes et lien vers l'historique (C9).", "D07 (C2, annotation 6 tranchée)"),
], "Ajouter un relevé", [
    ("ptitle", "Ajouter un relevé de commissions", None), ("sp", 4),
    ("cols", [1, 1.3], [
        [("label", "Fournisseur", 1), ("select", "Fournisseur 3"), ("label", "Mois du relevé"), ("select", "[mois]")],
        [("label", "Fichier du relevé (PDF)", 2), ("drop",), ("text", "Fichier choisi : [nom du fichier].pdf")],
    ]),
    ("pmsg", "ℹ", "Le relevé contient vos commissions : il est conservé dans l'outil, accessible uniquement après déverrouillage.", 4),
    ("actions", "", [("Annuler", "s"), ("Lire le relevé", "p")], 3), ("pins", [5, 6]),
], active="Commissions")

# ---------- C3 ----------
L = ["Commande [n°]", "[montant]", "[commission]"]
page_pc(d, "C3", "Tunnel 1 · PC", "Vérifier les lignes lues",
        "Étape de contrôle de la lecture : Marc voit ce que l'outil a compris du PDF avant toute comparaison.", "US05 · Story 3", [
    ("F", "Nombre de lignes lues dans le PDF, pour que Marc vérifie que rien ne manque. Le tableau défile, en-têtes fixes, sans pagination.", "CdC S3 (relevé incomplet) ; D07 (C3)"),
    ("R", "Les lignes sont toujours présentées de la même façon : commande, montant, commission versée. Pas de modification des lignes : le PDF du fournisseur fait foi.", "CdC S3 ; US05 ; ER statement_line ; D07 (C3)"),
    ("R", "« Total du relevé » seulement si le relevé a des totaux ; si la somme des lignes diffère, alerte écrite (la comparaison reste possible). Présence de totaux : à vérifier sur un relevé réel.", "D07 (C3, annotation 3)"),
    ("F", "« Ce n'est pas le bon fichier » (bouton secondaire) renvoie à C2 ; « Les lignes ne correspondent pas au PDF » (bouton texte) ouvre C3b. Rien n'est enregistré avant « Comparer ».", "Q3 ; D07 (C3)"),
    ("F", "« Comparer à mes commandes » enregistre le relevé et ouvre C4. Si la règle manque, le bouton est inactif et l'alerte mène à C10. Une fois la règle enregistrée, Marc peut reprendre le relevé en cours.", "CdC S3 ; D08 (C10) ; D09 (retours)"),
    ("A", "Vrai tableau avec en-têtes de colonnes ; montants alignés et écrits avec leur unité.", ACC),
], "Vérifier les lignes lues", [
    ("ptitle", "Vérifier les lignes lues", "[n] lignes lues", 1),
    ("text", "Relevé · Fournisseur 3 · [mois]", "SB"),
    ("table", [("Commande", 3), ("Montant", 2), ("Commission versée", 2)], [L, L, L, L], 2),
    ("text", "Total du relevé : [montant] · [commission]", 3), ("sp", 6),
    ("actions", "", [("Les lignes ne correspondent pas au PDF", "t"), ("Ce n'est pas le bon fichier", "s"), ("Comparer à mes commandes", "p")]), ("pins", [4, 5, 6]),
], active="Commissions")

# ---------- C3b ----------
page_pc(d, "C3b", "Tunnel 1 · PC · cas d'erreur", "Relevé illisible ou incomplet", "Remplace C3 quand le PDF ne peut pas être lu, ou quand Marc signale une lecture fausse.", "Story 3", [
    ("R", "Un relevé mal retranscrit ou incomplet affiche un message d'erreur, écrit en texte. Venu de C3, le titre devient « Lecture incorrecte ».", "CdC S3 (message d'erreur) ; ACT ; D07 (C3)"),
    ("F", "Le message dit pourquoi : fichier illisible, incomplet, colonnes introuvables, ou lecture incorrecte signalée. Causes exactes : à définir avec le format réel des relevés.", "PCo ; Roadmap ; D07 (C3b)"),
    ("F", "« Déposer un autre fichier » renvoie à C2 (fournisseur et mois gardés). Pas de saisie manuelle des lignes dans le MVP.", "Q3"),
    ("R", "Rien n'est enregistré tant que la lecture n'a pas réussi : pas de relevé à moitié comparé.", "CdC ENF Sauvegarde ; Q3"),
    ("A", "Le message d'erreur est annoncé aux lecteurs d'écran et le focus est placé dessus.", ACC),
    ("R", "« Contrôlé hors de l'outil » (bouton texte) : après confirmation, la carte C1 passe à « Contrôlé hors de l'outil » et le mois ne compte plus comme manquant. Aucune ligne enregistrée ; le relevé peut encore être ajouté plus tard.", "D07 (C3b)"),
], "Relevé illisible", [
    ("ptitle", "Relevé illisible", None),
    ("text", "Relevé · Fournisseur 3 · [mois]", "SB"),
    ("pmsg", "⚠", "Le relevé n'a pas pu être lu entièrement.", 1),
    ("text", "Cause : [fichier illisible · fichier incomplet · colonnes « montant » ou « commission » introuvables · lecture incorrecte signalée]", 2),
    ("text", "Aucune ligne n'a été enregistrée. Vérifiez que vous avez déposé le bon relevé, complet, au format PDF."), ("sp", 8),
    ("text", "Pas de relevé lisible ? Contrôlez ce relevé vous-même, puis indiquez-le :"),
    ("link", "Contrôlé hors de l'outil", 6),
    ("actions", "", [("Annuler", "s"), ("Déposer un autre fichier", "p")], 3), ("pins", [4, 5]),
], active="Commissions")

# ---------- C4 ----------
page_pc(d, "C4", "Tunnels 1 et 2 · PC", "Rapport du relevé",
        "Résultat de la comparaison. C'est le « rapport de commission fait par l'outil » du diagramme d'activité.", "US04 · US05 · Story 3", [
    ("F", "Filtre : toutes les lignes, ou seulement les écarts. À l'ouverture : « écarts seulement » s'il y a un écart ; écarts d'abord, puis lignes conformes, par numéro de commande. Changement de filtre annoncé.", "US05 ; CdC S3 ; D07 (C4)"),
    ("R", "Résumé par type d'écart : les trois types du modèle de données, avec les mêmes mots que dans le tableau.", "ER gap.type"),
    ("F", "Résultat écrit : « Conforme ✓ » ou type + état (« À vérifier », « Réclamé », « Réglé », « Non fondé »). « Voir » ouvre le détail (C5).", "CdC S3 ; US05 ; D07 (C4) ; D08 (Réglé)"),
    ("R", "Commission attendue = règle du fournisseur (C10) × montant de la ligne du relevé. Commande absente du relevé : montant et commission attendue inconnus (« — »).", "D07 (Q5, annotation 4 tranchée) ; ER commission_rule"),
    ("?", "Rapprocher une ligne du relevé d'une commande de Marc : la commande de l'outil n'a pas le numéro du fournisseur. On attend un vrai relevé (nom du garage, références ?).", "Q5 ; ER statement_line.reference_commande ; D07"),
    ("A", "Vrai tableau avec en-têtes ; le résultat est un texte, l'icône ne suffit jamais seule ; chaque « Voir » est nommé avec la commande ; « — » lu « non présent ».", ACC),
    ("R", "« Marquer le relevé comme contrôlé » (C8) inactif tant qu'il reste un écart « À vérifier », raison écrite. Les montants ne sont visibles qu'après déverrouillage.", "D07 (C4) ; NC §5"),
], "Rapport du relevé", [
    ("ptitle", "Rapport du relevé", "Afficher : ○ toutes les lignes · ● écarts seulement", 1),
    ("text", "Rapport · Fournisseur 1 · [mois]", "SB"),
    ("text", "Commission différente : [n]   ·   Commande absente du relevé : [n]   ·   Ligne inconnue : [n]", 2), ("sp", 2),
    ("table", [("Commande", 2.6), ("Montant (relevé)", 2.2), ("Commission attendue", 2.4), ("Commission versée", 2.2), ("Résultat", 4.6)], [
        ["Commande [n°]", "[montant]", "[commission]", "[commission]", "⚠ Commission différente · À vérifier · Voir"],
        ["Commande [n°]", "—", "—", "—", "⚠ Commande absente du relevé · Réclamé · Voir"],
        ["Commande [n°]", "[montant]", "—", "[commission]", "⚠ Ligne inconnue · Non fondé · Voir"],
        ["Commande [n°]", "[montant]", "[commission]", "[commission]", "Conforme ✓"]], 3),
    ("pins", [4, 5]),
    ("actions", "[n] écarts à vérifier · Traitez les [n] écarts à vérifier pour terminer.", [("Marquer le relevé comme contrôlé", "sd")], 7), ("pins", [6]),
], active="Commissions")

# ---------- C5 ----------
c5_cols = ("cols", [1, 1, 1], [
    [("h", "Cas A · Commission différente", 2), ("kv", "Votre commande", "[n°] · [date]"), ("kv", "Ligne du relevé", "[n°] · [montant]"),
     ("kv", "Règle appliquée", "[description] · [taux]"), ("kv", "Attendue", "[commission]"), ("kv", "Versée", "[commission]"), ("kv", "Différence", "Il manque [montant]")],
    [("h", "Cas B · Commande absente du relevé", 3), ("kv", "Votre commande", "[n°] · [date]"), ("kv", "Ligne du relevé", "aucune trouvée"),
     ("kv", "Attendue", "inconnue (pas de montant)"), ("kv", "Versée", "aucune")],
    [("h", "Cas C · Ligne inconnue", 4), ("kv", "Votre commande", "aucune trouvée"), ("kv", "Ligne du relevé", "[n°] · [montant]"),
     ("kv", "Attendue", "sans objet"), ("kv", "Versée", "[commission]")],
])
c5_items = [
    ("link", "← Retour au rapport", 7),
    ("ptitle", "Détail d'un écart", "Statut : À vérifier", 1),
    ("text", "Écart · Fournisseur 1 · [mois]", "SB"),
    c5_cols, ("sp", 10),
    ("actions", "", [("Marquer « Non fondé »", "s"), ("Réclamer cet écart", "p")]), ("pins", [6, 5]),
]
page_pc(d, "C5", "Tunnel 2 · PC", "Détail d'un écart (trois cas)",
        "Un seul écran, dont le contenu change selon le type d'écart. Les trois cas sont montrés côte à côte.", "US05 · Story 3", [
    ("R", "Un nouvel écart a le statut « À vérifier », écrit en texte (« Statut : … »), sans étiquette.", "Q4 ; ER gap.statut ; D08 (C5)"),
    ("F", "Cas A : votre commande et la ligne du relevé, avec la règle appliquée. Différence écrite en mots : « Il manque [montant] » ou « Versé en trop : [montant] ».", "US05 ; ER gap, commission_rule ; D08 (C5)"),
    ("F", "Cas B : la commande de Marc n'apparaît pas dans le relevé (comme les « environ 300 € » de l'entretien). Commission attendue « inconnue » : la commande n'a pas de montant dans l'outil.", "ER order – statement_line ; ENT ; D08 (C5)"),
    ("F", "Cas C : le relevé contient une ligne qui ne correspond à aucune commande de Marc ; commission attendue « sans objet ».", "ER statement_line – gap ; D08 (C5)"),
    ("F", "« Réclamer cet écart » ouvre C6. Après traitement : « Réclamé le [date] » avec « Marquer comme « Réglé » » ; « Non fondé » annulable (« Annuler « Non fondé » »).", "Q4 ; CdC S3 ; D08 (C5, C7)"),
    ("R", "« Non fondé » : Marc décide, après confirmation (C5b). Relevé contrôlé : seuls les écarts « Réclamé » peuvent encore passer « Réglé ».", "Q4 ; D02 ; D08 (C5)"),
    ("A", "Paires libellé / valeur lisibles par les lecteurs d'écran ; boutons explicites. Depuis C4, « ← Retour au rapport » rend le focus au lien « Voir ». Depuis C7, « ← Retour à la liste des écarts » (libellé proposé) retrouve la liste avec ses filtres.", ACC + " ; D07 (C4) ; D09 (retours)"),
], "Détail d'un écart", c5_items, active="Commissions")

# ---------- C5b ----------
def c5b_after(y):
    veil_rect(d, BR_X, BR_Y, BR_W, BR_H - 22)
    dialog(d, BR_X + 85, BR_Y + 100, 380, 215, [
        ("h", "Marquer cet écart « Non fondé » ?", 1), ("sp", 6),
        ("text", "Fournisseur 1 · Commande [n°] · [mois]", 2),
        ("text", "Type : commission différente · Différence : il manque [montant] (cas B : inconnue ; cas C : sans objet)"), ("sp", 4),
        ("text", "Le statut passera de « À vérifier » à « Non fondé ». L'écart ne sera plus compté dans les [n] écarts à vérifier.", 3),
        ("text", "Vous pourrez annuler « Non fondé » depuis le détail de l'écart.", 5), ("sp", 8),
        ("actions", "", [("Annuler", "s", "focus"), ("Marquer « Non fondé »", "p")], 4),
    ], pins_x=BR_X + 85 + 380 - 10)


page_pc(d, "C5b", "Tunnel 2 · PC · fenêtre de dialogue", "Marquer un écart « Non fondé »",
        "S'ouvre depuis C5 (bouton « Marquer « Non fondé » »), au-dessus du détail de l'écart grisé.", "US05 · Story 3", [
    ("R", "C'est Marc qui décide qu'un écart n'est pas une erreur ; une confirmation est demandée avant de changer le statut.", "C5 ; Q4"),
    ("F", "Rappel de l'écart concerné avec les mots de C5 : fournisseur, commande, mois, type et différence (« inconnue » ou « sans objet » pour les cas B et C).", "C6 ; D08 (C5b)"),
    ("F", "Conséquence écrite : statut d'avant et d'après. Le bouton dit exactement ce qu'il fait.", "Q4 ; ER gap.statut ; design-system/SKILL.md"),
    ("A", "Focus sur « Annuler » à l'ouverture ; Échap ou « Annuler » ferme ; le focus revient sur le bouton de C5. Après confirmation, message écrit et annoncé : « Écart marqué « Non fondé ». »", ACC + " ; D02 (focus)"),
    ("R", "« Non fondé » est annulable depuis C5 (« Annuler « Non fondé » »), sans confirmation : l'action est sans perte. À confirmer avec Marc.", "D08 (C5, C5b ; annotation 5 tranchée)"),
], "Détail d'un écart", [("ptitle", "Détail d'un écart", "Statut : À vérifier"), ("text", "Écart · Fournisseur 1 · [mois]", "SB"), c5_cols],
        active="Commissions", after=c5b_after)

# ---------- C6 ----------
def c6_after(y):
    veil_rect(d, BR_X, BR_Y, BR_W, BR_H - 22)
    dialog(d, BR_X + 50, BR_Y + 45, 450, 290, [
        ("h", "Réclamer l'écart", 1), ("sp", 2),
        ("text", "Fournisseur 1 · Commande [n°] · [mois] · Type : commission différente · Différence : il manque [montant]"), ("sp", 4),
        ("text", "Contacter Fournisseur 1", "SB"),
        ("kv", "Téléphone", "[numéro] · appel depuis votre téléphone", 2),
        ("kv", "Email", "[email]"),
        ("actions", "", [("✉ Écrire un email (ouvre votre messagerie)", "s")], 3),
        ("text", "Coordonnée manquante : le champ s'affiche ici.", 4),
        ("label", "Téléphone de Fournisseur 1 (non renseigné)"), ("input", ""),
        ("hr",),
        ("text", "Avez-vous réclamé cet écart au fournisseur ?", "SB", 5),
        ("actions", "", [("Annuler", "s"), ("Marquer comme « Réclamé »", "p")], 6),
    ], pins_x=BR_X + 50 + 450 - 10)


page_pc(d, "C6", "Tunnel 2 · PC · fenêtre de dialogue", "Réclamer l'écart",
        "Fenêtre ouverte depuis C5, au-dessus du détail grisé.", "Story 3", [
    ("F", "Rappel de l'écart concerné : fournisseur, commande, mois, type, différence.", "CdC S3 (réclamer ce qui manque au bon fournisseur)"),
    ("F", "Le téléphone est affiché, sans bouton « Appeler » : sur PC, l'outil ne peut pas appeler ; Marc appelle depuis son téléphone.", "Q4 ; Q9 ; ER supplier.telephone ; D08 (C6)"),
    ("F", "« Écrire un email (ouvre votre messagerie) » : adresse, objet et texte préremplis (texte à définir). Marc relit et envoie lui-même : aucun envoi automatique.", "Q4 ; MVP ; ER supplier.email ; D08 (C6)"),
    ("R", "Téléphone ou email manquant : le champ s'affiche dans la fenêtre, avec « Enregistrer » (fiche du fournisseur). Aucun écran ne permet de modifier un fournisseur.", "Q9 ; D08 (C6)"),
    ("R", "Le statut passe à « Réclamé » seulement quand Marc le confirme, même sans coordonnées (il a pu réclamer autrement).", "Q4 ; CdC S3 ; ER gap.statut"),
    ("A", "Focus dans la fenêtre à l'ouverture ; Échap ou « Annuler » ferme ; le bouton qui ouvre la messagerie le dit ; libellé visible sur chaque champ.", ACC),
], "Réclamer l'écart", [("ptitle", "Détail d'un écart", "Statut : À vérifier")], active="Commissions", after=c6_after)

# ---------- C7 ----------
rows7 = [["Fournisseur 1", "[mois]", "[n°]", "Commission différente", "Il manque [montant]", "Réclamé le [date]", "Marquer comme « Réglé » · Voir"],
         ["Fournisseur 1", "[mois]", "[n°]", "Commande absente du relevé", "inconnue", "Réclamé le [date]", "Marquer comme « Réglé » · Voir"],
         ["Fournisseur 2", "[mois]", "[n°]", "Ligne inconnue", "sans objet", "Réclamé le [date]", "Marquer comme « Réglé » · Voir"]]
page_pc(d, "C7", "Tunnel 2 · PC", "Liste des écarts par fournisseur",
        "Vue de suivi : tous les écarts, tous mois confondus. Accessible depuis le menu.", "US04 · Story 3", [
    ("F", "Un onglet par statut, nombre écrit : « À vérifier », « Réclamés », « Réglés », « Non fondés ». Ouverture sur « À vérifier », du plus ancien au plus récent.", "Q4 ; ER gap.statut ; D08 (C7)"),
    ("F", "Filtres par fournisseur et par mois (« Tous » par défaut) : Marc voit ce qu'il doit réclamer à chaque fournisseur.", "CdC S3 ; ER supplier – gap"),
    ("R", "Onglet « Réclamés » : « Marquer comme « Réglé » » sur chaque ligne, sans fenêtre ; message « Écart marqué « Réglé » » avec « Annuler ».", "CdC S3 (« réclamé », puis « réglé ») ; ACT ; D08 (C7)"),
    ("R", "Pas de total des sommes réclamées dans le MVP : les différences des commandes absentes du relevé sont inconnues. À confirmer avec Marc.", "D08 (C7, annotation 4)"),
    ("F", "« Voir » ouvre C5. En revenant à la liste des écarts, Marc retrouve ses filtres.", "D09 (retours)"),
    ("A", "Vrai tableau avec en-têtes ; onglet actif annoncé ; statut écrit ; chaque bouton nommé avec la commande. Mots identiques à C4 et C5.", ACC),
], "Écarts", [
    ("ptitle", "Écarts par fournisseur", "Fournisseur : Tous ▾ · Mois : Tous ▾", 2),
    ("ptabs", [("À vérifier ([n])", False), ("Réclamés ([n])", True), ("Réglés ([n])", False), ("Non fondés ([n])", False)], 1),
    ("table", [("Fournisseur", 2.6), ("Mois", 1.6), ("Commande", 1.8), ("Type d'écart", 3.8), ("Différence", 2.8), ("Statut", 2.8), ("Actions", 3.6)], rows7, 3),
    ("pins", [4, 5]),
], active="Écarts")

# ---------- C8 ----------
def c8_after(y):
    veil_rect(d, BR_X, BR_Y + 100, BR_W, BR_H - 122)
    dialog(d, BR_X + 60, BR_Y + 170, 430, 150, [
        ("h", "Marquer le relevé comme contrôlé ?", 1), ("sp", 4),
        ("text", "Fournisseur 1 · [mois] · [n] lignes · [n] écarts réclamés · [n] non fondés", 2),
        ("text", "C'est la fin du contrôle de ce relevé. Il sera classé dans l'historique ; ses écarts réclamés pourront encore être marqués « Réglé »."), ("sp", 6),
        ("actions", "", [("Annuler", "s", "focus"), ("Marquer comme contrôlé", "p")]),
    ], pins_x=BR_X + 60 + 430 - 10)
    d.text(BR_X + 14, BR_Y + 86, "Après confirmation (retour à C4) :", "SI", 7, G1)
    render(d, [("pmsg", "✓", "Relevé contrôlé. Il est classé dans l'historique : Fournisseur 1 · [mois]. [Tous les relevés de [mois] sont contrôlés.]  Voir l'historique des relevés", 3), ("pins", [4, 5])],
           BR_X + 14, BR_Y + 78, BR_W - 44, pins_x=BR_X + BR_W - 14)


page_pc(d, "C8", "Tunnel 2 · PC · fenêtre de dialogue", "Fin : relevé contrôlé",
        "Fin du tunnel 2. Quand tous les relevés du mois sont contrôlés, Marc a fini son contrôle mensuel.", "Story 3", [
    ("F", "Marc marque le relevé comme contrôlé, avec une confirmation. C'est la fin du contrôle pour ce fournisseur et ce mois ; la mesure du temps de contrôle s'arrête.", "Q8 ; ACT ; ER commission_statement.statut ; D08 (C8)"),
    ("R", "Rappel sans « encore à vérifier » : le bouton de C4 n'est actif qu'à 0 écart à vérifier.", "D07 (C4) ; D08 (C8, annotation 2 tranchée)"),
    ("R", "Le relevé est classé par mois et par fournisseur (C9), consultable ; message avec le lien « Voir l'historique des relevés ». Dernier relevé du mois : « Tous les relevés de [mois] sont contrôlés. »", "Q8 ; ACT ; D08 (C8)"),
    ("A", "Dans la fenêtre, le focus arrive sur « Annuler ». Le message de fin est annoncé aux lecteurs d'écran (zone de statut) et écrit en texte.", ACC + " ; D02 (focus)"),
    ("R", "Sur C1, le bloc du fournisseur indique « Relevé : Contrôlé ✓ ». Pas de retour à « À contrôler » dans le MVP.", "Q8 ; D02 ; D08 (C8)"),
], "Rapport du relevé", [("ptitle", "Rapport du relevé", "Relevé : À contrôler")], active="Commissions", after=c8_after)

# ---------- C9 ----------
page_pc(d, "C9", "Consultation · PC", "Historique des relevés", "Archive des relevés. Les statuts sont ceux de C1 et C8.", "Story 3", [
    ("F", "Accessible depuis le menu, et depuis C2 et C8 (« Voir l'historique des relevés »).", "Q8 ; D07 (C2) ; D08 (C8)"),
    ("R", "Relevés classés par mois et par fournisseur, filtrables, du plus récent au plus ancien. Statuts identiques à C1, dont « Contrôlé hors de l'outil » (écarts et fichier « — »).", "Q8 ; ACT ; CdC ENF Stockage ; D08 (C9)"),
    ("F", "Un lien par ligne : « Ouvrir le rapport » (C4) et « Ouvrir le PDF (nouvel onglet) ». Pas de ligne cliquable (inaccessible au clavier). Colonne « Écarts » : nombre total.", "ER commission_statement.fichier ; D08 (C9)"),
    ("?", "Durée de conservation des relevés : à fixer avec Marc avant la mise en service (RGPD). La phrase sous le titre l'affichera.", "CdC ENF Données personnelles ; Roadmap ; D08 (C9)"),
    ("A", "Vrai tableau avec en-têtes ; liens nommés avec le fournisseur et le mois ; le lien PDF dit qu'il ouvre un nouvel onglet.", ACC),
], "Historique des relevés", [
    ("ptitle", "Historique des relevés", "Fournisseur : Tous ▾ · Année : [année] ▾", 2),
    ("text", "Les relevés sont conservés [durée à définir].", 4),
    ("table", [("Mois", 1.6), ("Fournisseur", 2.4), ("Ajouté le", 1.8), ("Statut", 3.6), ("Écarts", 1.2), ("Actions", 4.4)], [
        ["[mois]", "Fournisseur 1", "[date]", "Relevé : Contrôlé ✓", "[n]", "Ouvrir le rapport · Ouvrir le PDF (nouvel onglet)"],
        ["[mois]", "Fournisseur 2", "[date]", "Relevé : À contrôler", "[n]", "Ouvrir le rapport · Ouvrir le PDF (nouvel onglet)"],
        ["[mois]", "Fournisseur 3", "—", "Relevé : Contrôlé hors de l'outil", "—", "—"],
        ["[mois]", "Fournisseur 3", "—", "Pas encore de relevé", "—", "—"]], 3),
    ("pins", [5]),
], active="Historique des relevés", menu_pin=1)

# ---------- C10 ----------
rule = [("label", "Description de la règle"), ("input", "[description]"), ("label", "Taux (%)"), ("input", "[taux]")]
c10cards = [dict(title="Fournisseur 1", items=rule, pin=2),
            dict(title="Fournisseur 2", items=rule),
            dict(title="Fournisseur 3", items=[("msg", "⚠", "Aucune règle : la commission attendue ne peut pas être calculée.", 4), ("label", "Description de la règle"), ("input", ""), ("label", "Taux (%)"), ("input", "")])]
page_pc(d, "C10", "Paramétrage · PC", "Règles de commission", "Écran de paramétrage, à remplir avant le premier contrôle.", "Story 3", [
    ("F", "Accessible depuis le menu, et depuis C3 quand un fournisseur n'a pas de règle. Rempli une fois par fournisseur, modifié seulement si la règle change.", "Q7 ; D08 (C10)"),
    ("F", "Une carte par fournisseur (trois aujourd'hui) : description et taux. Un taux modifié s'applique aux relevés ajoutés ensuite ; les relevés déjà comparés gardent leur règle.", "ER commission_rule ; D08 (C10)"),
    ("R", "Une seule règle par fournisseur dans le MVP : commission_rule n'a aucun critère pour choisir entre plusieurs règles. « + Ajouter une règle » retiré.", "ER supplier – commission_rule ; D08 (C10)"),
    ("R", "Sans règle, l'outil le dit en texte : la commission attendue ne peut pas être calculée ; C3 bloque la comparaison.", "CdC S3 ; D08 (C10)"),
    ("?", "Les vraies règles ne sont pas encore connues : une description et un taux suffiront-ils ? Plusieurs règles par fournisseur : sur quel critère ? Format du taux : à définir.", "Roadmap ; NC §6 ; D08 (décisions en attente)"),
    ("A", "Libellés visibles au-dessus des champs ; unité (%) écrite dans le libellé ; l'alerte est un texte ; erreur écrite sous le champ. Le bouton dit ce qu'il fait.", ACC + " ; D02"),
    ("F", "Après l'enregistrement, C10 affiche « Règles enregistrées. ». Depuis C3, « Reprendre la vérification » (libellé proposé) ramène au relevé en cours.", "D09 (retours)"),
], "Règles de commission", [
    ("ptitle", "Règles de commission par fournisseur", None),
    ("text", "Une règle par fournisseur. Un taux modifié s'applique aux relevés ajoutés ensuite ; les relevés déjà comparés gardent leur règle.", 3),
    ("cards", c10cards),
    ("actions", "", [("Enregistrer les règles", "p")]), ("pins", [5, 6]),
    ("text", "Après enregistrement depuis C3", "SB"),
    ("pmsg", "✓", "Règles enregistrées.", 7),
    ("link", "Reprendre la vérification"),
], active="Règles de commission", menu_pin=1)

synthese(d, [
    "C4 · Le plus important : comment rapprocher une ligne de relevé d'une commande de Marc, et avec quel montant de commande comparer celui du relevé. On attend un vrai relevé (Q5).",
    "C10 · Les règles réelles des trois fournisseurs : une description et un taux suffisent-ils ? Plusieurs règles par fournisseur : sur quel critère ? Format du taux.",
    "C9 · Durée de conservation des relevés (RGPD) : à fixer avant la mise en service.",
    "P1 · Mode de déverrouillage (déjà ouvert à l'objectif 1).",
    "C3 · Les relevés réels ont-ils des totaux ? Causes exactes d'échec de lecture (C3b).",
    "C5b · « Non fondé » annulable : à confirmer.",
    "C7 · Pas de total réclamé par fournisseur : à confirmer.",
    "C6 · Texte de l'email prérempli. C2 · Taille maximale du fichier. Textes « Hors connexion » (propositions).",
], [
    "Récupération automatique des relevés (email, portail).",
    "Saisie manuelle des lignes d'un relevé (Q3).",
    "Envoi automatique d'une réclamation (MVP).",
    "Notifications sur le téléphone ; écrans sur téléphone (Q2, Q6).",
    "Factures : gérées par les fournisseurs, pas par Marc (Q1).",
], [
    "Libellé visible pour chaque champ ; unités écrites.",
    "Aucune information par la seule couleur ou la seule icône : résultats et statuts écrits, avec un seul libellé par statut.",
    "Vrais tableaux avec en-têtes de colonnes ; liens et boutons nommés avec la ligne concernée.",
    "Navigation complète au clavier, y compris le dépôt de fichier ; focus toujours visible ; menu avec page active écrite.",
    "Gestion du focus dans les fenêtres ; Échap pour fermer ; confirmation avant toute action définitive, focus sur « Annuler » ; actions annulables sans fenêtre (« Réglé », « Annuler « Non fondé » »).",
    "Messages d'erreur et de confirmation annoncés aux lecteurs d'écran ; erreur de saisie écrite sous le champ.",
    "Un exemple de focus par composant (page F).",
], [
    "Accès protégé à l'application (P1).",
    "Relevés conservés dans l'outil, visibles seulement après déverrouillage (C2, C4).",
    "Durée de conservation à fixer (C9) : bloquant avant la mise en service.",
    "Coordonnées des fournisseurs facultatives, saisies seulement si elles manquent (C6).",
    "Données fictives uniquement dans le prototype (PCo).",
])
d.save()
