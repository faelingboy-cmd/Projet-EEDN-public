"""Écrans partagés entre objectifs : déverrouillage, accueil commun, liste de garages."""
from lib import *

FOOT = "Wireframes basse fidélité · Objectif {n} · Données fictives · "


def unlock_items():
    return [
        ("sp", 14), ("ctext", "[nom de l'outil]", "SB", 3), ("sp", 10),
        ("label", "Code d'accès", 1), ("input", "••••"),
        ("msg", "⚠", "Code incorrect. Réessayez.", 4),
        ("keypad",),
        ("btn", "Déverrouiller", "p"),
        ("ctext", "Mode de déverrouillage à confirmer", "S", 2),
    ]


def accueil_items():
    return [
        ("msg", "⊘", "Hors connexion : vos commandes et demandes sont enregistrées sur le téléphone.", 3),
        ("h", "Ce soir", 4),
        ("row", "Fournisseur 1", "[n] lignes à saisir"), ("row", "Fournisseur 2", "[n] lignes à saisir"),
        ("row", "Fournisseur 3", "[n] lignes à saisir"), ("sp", 6),
        ("h", "Demandes de prix", 5),
        ("row", "À traiter", "[n]"), ("row", "dont urgentes", "[n]"), ("row", "dont à compléter", "[n]"), ("sp", 4),
        ("btn", "Voir les demandes", "s"),
        ("text", "Dernière synchronisation : [date] [heure]"),
        ("pins", [6]),
    ]


ACCUEIL_BOTTOM = [("+ Nouvelle commande", "p", 1, False), ("+ Nouvelle demande de prix", "p", 7, False)]


def accueil_ann(src_m, src_n):
    return [
        ("F", "« + Nouvelle commande » et « + Nouvelle demande de prix » ont le même niveau : deux boutons principaux identiques, en bas, à portée de pouce, chacun sur toute la largeur. Marc lance l'un ou l'autre en un geste pendant la visite.",
         "D02 (accueil commun) ; CdC S1 ; CdC S2 ; CdC ENF Rapidité"),
        ("R", "Un seul accueil pour le téléphone, commun aux objectifs 1 et 2. « Nouvelle commande » ouvre M3, « Nouvelle demande de prix » ouvre N3, « Voir les demandes » ouvre T1.",
         "D02 (accueil commun)"),
        ("R", "L'état de la connexion est écrit. Sans réseau, commandes et demandes restent sur le téléphone et partent dès que la connexion revient.",
         "CdC ENF Hors connexion, Synchronisation"),
        ("F", "« Ce soir » : nombre de lignes encore « à saisir » par fournisseur (lecture seule, sans action). Sans ligne à saisir : « Rien à saisir ce soir. » (D07).", src_m),
        ("F", "« Demandes de prix » : compteurs écrits (à traiter, dont urgentes, dont à compléter). « Voir les demandes » ouvre la liste (T1) : c'est l'entrée du tunnel 2 de l'objectif 2. Sans demande : « Aucune demande à traiter. » (D07).", src_n),
        ("A", "Grandes zones tactiles ; compteurs et état de connexion écrits en texte, pas seulement par une icône ou une pastille ; titre d'écran présent ; les deux boutons se distinguent par leur libellé.",
         "CdC ENF Accessibilité"),
        ("R", "Ordre décidé : « + Nouvelle demande de prix » tout en bas, là où le pouce arrive le plus facilement (une demande se note en quelques secondes). À faire confirmer par Marc au premier test.",
         "D07 (docs/decisions.md, 07/12) ; US03"),
    ]


def garages_items(step):
    return [
        ("step", step), ("label", "Rechercher un garage", 1), ("input", "🔍 Tapez le nom du garage"),
        ("garage", "Garage A", 2), ("garage", "Garage B"), ("garage", "Garage C"), ("garage", "Garage D", 4),
    ]


# ============ page « États focus et zones tactiles » ============
def focus_page(d, sid="F"):
    d.header(sid, "Tous les écrans · téléphone et PC", "États focus et zones tactiles",
             "Un exemple de focus par composant. Le même contour sert partout ; il n'est jamais supprimé.", "RGAA")
    phone(d, 36, PH_Y, 205, PH_H, title="Exemples sur téléphone")
    x, w = 50, 177
    y = PH_Y + PH_H - 60
    # champ
    d.text(x, y, "Référence", "S", 7); y -= 22
    d.box(x, y, w, 17); d.text(x + 6, y + 5.5, "Réf. 0000", "S", 7, G1); d.ring(x, y, w, 17, 2); d.pin(x + w + 12, y + 8, 1)
    y -= 34
    # ligne de liste
    d.text(x + 4, y + 7, "Garage A", "SB", 7.5); d.rtext(x + w - 4, y + 6, "›", "S", 10)
    d.ring(x, y, w, 22, 2); d.pin(x + w + 12, y + 11, 2)
    y -= 36
    # lien texte avec zone tactile agrandie
    d.c.setFillColor(G4); d.c.rect(x, y, w, 20, fill=1, stroke=0)
    d.text(x + 6, y + 7, "Garage A", "SB", 7.5)
    lw = d.sw("Changer", "S", 7.5)
    d.text(x + w - 10 - lw, y + 7, "Changer", "S", 7.5)
    d.c.setStrokeColor(black); d.c.setLineWidth(0.5); d.c.line(x + w - 10 - lw, y + 5, x + w - 10, y + 5)
    d.c.setDash(1.5, 1.5); d.c.setStrokeColor(G2); d.c.rect(x + w - 18 - lw, y - 6, lw + 16, 32, fill=0); d.c.setDash()
    d.ring(x + w - 18 - lw, y - 6, lw + 16, 32, 2); d.pin(x + w + 12, y + 10, 3)
    y -= 48
    # onglets
    xx = x
    for lab, act, foc in [("À traiter ([n])", True, False), ("Répondues", False, True), ("Non disponibles", False, False)]:
        tw = d.sw(lab, "SB" if act else "S", 6.5) + 10
        d.c.setStrokeColor(black); d.c.setLineWidth(1.6 if act else 0.6); d.c.rect(xx, y, tw, 16, fill=0)
        d.text(xx + 5, y + 5, lab, "SB" if act else "S", 6.5)
        if foc:
            d.ring(xx, y, tw, 16, 2)
        xx += tw + 6
    d.pin(x + w + 12, y + 8, 4)
    y -= 40
    # bouton-icône avec zone tactile
    d.text(x + 4, y + 10, "Réf. 0000 · qté [n]", "S", 7)
    d.icon("🗑", x + w - 22, y + 4, 9)
    d.c.setDash(1.5, 1.5); d.c.setStrokeColor(G2); d.c.rect(x + w - 35, y - 9, 34, 34, fill=0); d.c.setDash()
    d.ring(x + w - 35, y - 9, 34, 34, 2); d.pin(x + w + 12, y + 8, 5)
    # boutons du bas
    d.btn(50, PH_Y + 48, w, 24, "Bouton principal", "p", focus=True, size=7.3)
    d.btn(50, PH_Y + 14, w, 24, "Bouton secondaire", "s", size=7.3)
    d.pin(x + w + 12, PH_Y + 60, 6)
    # PC
    bx, by, bw, bh = 262, 150, 300, 300
    d.c.setStrokeColor(black); d.c.setLineWidth(1); d.c.setFillColor(white); d.c.roundRect(bx, by, bw, bh, 6, fill=1)
    d.text(bx + 10, by + bh - 18, "Exemples sur PC", "SB", 9)
    yy = by + bh - 46
    xx = bx + 12
    for it, act, foc in [("Récapitulatif du soir", True, False), ("Commissions", False, True), ("Écarts", False, False)]:
        mw = d.sw(it, "SB" if act else "S", 7) + 12
        if act:
            d.c.setStrokeColor(black); d.c.setLineWidth(1); d.c.rect(xx, yy, mw, 14, fill=0)
            d.c.setLineWidth(2); d.c.line(xx, yy, xx + mw, yy); d.c.setLineWidth(1)
        d.text(xx + 6, yy + 4, it, "SB" if act else "S", 7)
        if foc:
            d.ring(xx, yy, mw, 14, 2)
        xx += mw + 8
    d.pin(bx + bw - 12, yy + 7, 7)
    yy -= 44
    d.check(bx + 16, yy + 4, True); d.ring(bx + 16, yy + 4, 7, 7, 1)
    d.text(bx + 36, yy + 4, "Garage A", "S", 7); d.text(bx + 100, yy + 4, "[réf.]", "S", 7); d.text(bx + 150, yy + 4, "À saisir", "S", 7)
    d.c.setStrokeColor(G3); d.c.setLineWidth(0.4); d.c.line(bx + 12, yy - 6, bx + bw - 24, yy - 6)
    d.pin(bx + bw - 12, yy + 7, 8)
    yy -= 44
    d.text(bx + 12, yy + 19, "Fournisseur", "S", 7)
    d.box(bx + 12, yy - 6, 150, 17); d.text(bx + 18, yy - 0.5, "Fournisseur 1", "S", 7); d.rtext(bx + 156, yy - 0.5, "▾", "S", 8)
    d.ring(bx + 12, yy - 6, 150, 17, 2); d.pin(bx + bw - 12, yy + 2, 9)
    yy -= 50
    d.btn(bx + 12, yy, 90, 20, "Annuler", "s", focus=True, size=7)
    d.btn(bx + 112, yy, 120, 20, "Supprimer la ligne", "s", size=7)
    d.pin(bx + bw - 12, yy + 10, 10)
    d.annotations(580, [
        ("A", "Champ : contour de focus autour du champ, en plus de sa bordure.", "design-system/style-guide.md (Focus) ; checklists/rgaa.md (question 6)"),
        ("A", "Ligne de liste : toute la ligne prend le focus et toute la ligne est tactile.", "checklists/rgaa.md (questions 6 et 7)"),
        ("A", "Lien texte (« Changer », « Retour à l'accueil ») : la zone tactile (pointillés) est agrandie autour du texte, 48 × 48 px minimum ; le focus entoure cette zone.", "style-guide.md (zones tactiles) ; checklists/rgaa.md (question 7)"),
        ("A", "Onglet : le focus (contour) se distingue de l'onglet actif (gras et trait épais).", "checklists/rgaa.md (questions 3 et 6)"),
        ("A", "Bouton-icône (crayon, corbeille) : icône petite, zone tactile de 48 × 48 px minimum, nom accessible complet.", "style-guide.md (zones tactiles) ; Obj1 M6"),
        ("A", "Boutons : le contour est séparé du bouton par un espace de la couleur du fond ; il reste visible autour d'un bouton foncé.", "style-guide.md (focus-decalage)"),
        ("A", "Lien de menu : le focus (contour) se distingue de la page active (gras et trait).", "checklists/rgaa.md (question 6)"),
        ("A", "Case à cocher : le contour entoure la case ; la ligne du tableau (garage et référence) lui sert de libellé.", "Obj1 D2 ; checklists/rgaa.md (question 4)"),
        ("A", "Liste déroulante : même contour que les champs.", "style-guide.md (Focus)"),
        ("A", "Fenêtre de confirmation : le focus arrive sur « Annuler ». Une suppression est un bouton de suppression (contour, rouge et corbeille dans les maquettes), jamais l'action principale. Ordre de Tab : de haut en bas, de gauche à droite.", "style-guide.md (Focus, bouton de suppression) ; checklists/rgaa.md (question 6)"),
    ], 232)
    d.footer(sid)
    d.page()
