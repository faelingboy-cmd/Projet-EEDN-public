"""Bibliothèque de dessin des wireframes basse fidélité (projet EEDN)."""
import math
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import black, white, HexColor

import os
# Dossier des polices DejaVu : variable d'environnement EEDN_FONTS, sinon dossier Linux habituel.
FONTS = os.environ.get("EEDN_FONTS", "/usr/share/fonts/truetype/dejavu")
pdfmetrics.registerFont(TTFont("S", os.path.join(FONTS, "DejaVuSans.ttf")))
pdfmetrics.registerFont(TTFont("SB", os.path.join(FONTS, "DejaVuSans-Bold.ttf")))
pdfmetrics.registerFont(TTFont("SI", os.path.join(FONTS, "DejaVuSans-Oblique.ttf")))

W, H = landscape(A4)
G1 = HexColor("#333333")
G2 = HexColor("#777777")
G3 = HexColor("#BBBBBB")
G4 = HexColor("#E8E8E8")
VEIL = HexColor("#9A9A9A")
ICONS = "🔍📞🎤🗑"


class Doc:
    def __init__(self, path, title, foot):
        self.c = canvas.Canvas(path, pagesize=(W, H))
        self.c.setTitle(title)
        self.foot = foot

    # ---------- texte ----------
    def sw(self, s, f="S", size=8):
        n = sum(1 for ch in s if ch in ICONS)
        s2 = "".join(ch for ch in s if ch not in ICONS)
        return pdfmetrics.stringWidth(s2, f, size) + n * size * 1.1

    def text(self, x, y, s, f="S", size=8, col=black):
        c = self.c
        if not any(ch in ICONS for ch in s):
            c.setFont(f, size); c.setFillColor(col); c.drawString(x, y, s)
            return
        buf = ""
        for ch in s:
            if ch in ICONS:
                if buf:
                    c.setFont(f, size); c.setFillColor(col); c.drawString(x, y, buf)
                    x += pdfmetrics.stringWidth(buf, f, size); buf = ""
                self.icon(ch, x, y, size); x += size * 1.1
            else:
                buf += ch
        if buf:
            c.setFont(f, size); c.setFillColor(col); c.drawString(x, y, buf)

    def rtext(self, x, y, s, f="S", size=8, col=black):
        self.text(x - self.sw(s, f, size), y, s, f, size, col)

    def ctext(self, x, y, s, f="S", size=8, col=black):
        self.text(x - self.sw(s, f, size) / 2, y, s, f, size, col)

    def icon(self, ch, x, y, size):
        c = self.c; k = size / 8.0
        c.setStrokeColor(black); c.setLineWidth(0.7)
        if ch == "🔍":
            c.circle(x + 3 * k, y + 3.5 * k, 2.5 * k, fill=0); c.line(x + 4.8 * k, y + 1.7 * k, x + 7 * k, y - 0.5 * k)
        elif ch == "🗑":
            c.rect(x + 1 * k, y - 0.5 * k, 5.5 * k, 6.5 * k, fill=0); c.line(x, y + 6.5 * k, x + 7.5 * k, y + 6.5 * k)
            c.line(x + 2.8 * k, y + 1 * k, x + 2.8 * k, y + 5 * k); c.line(x + 4.7 * k, y + 1 * k, x + 4.7 * k, y + 5 * k)
        elif ch == "🎤":
            c.roundRect(x + 2.3 * k, y + 2 * k, 3 * k, 5 * k, 1.5 * k, fill=0)
            c.line(x + 3.8 * k, y + 2 * k, x + 3.8 * k, y - 0.5 * k)
        elif ch == "📞":
            c.setFont("S", size); c.setFillColor(black); c.drawString(x, y, "☎")

    def wrap(self, s, f, size, width):
        out = []
        for part in s.split("\n"):
            words, cur = part.split(" "), ""
            for w in words:
                t = (cur + " " + w).strip()
                if self.sw(t, f, size) <= width or not cur:
                    cur = t
                else:
                    out.append(cur); cur = w
            out.append(cur)
        return out

    def para(self, x, y, s, f="S", size=8, width=200, lead=None, col=black, align="l"):
        lead = lead or size * 1.35
        lines = self.wrap(s, f, size, width)
        for i, l in enumerate(lines):
            if align == "c":
                self.ctext(x + width / 2, y - i * lead, l, f, size, col)
            else:
                self.text(x, y - i * lead, l, f, size, col)
        return y - len(lines) * lead

    # ---------- éléments ----------
    def pin(self, x, y, n):
        c = self.c
        c.setFillColor(black); c.circle(x, y, 5.5, fill=1, stroke=0)
        self.ctext(x, y - 2.6, str(n), "SB", 7, white)

    def btn(self, x, y, w, h, label, kind="p", focus=False, size=7.5, disabled=False):
        c = self.c
        if focus:
            c.setStrokeColor(black); c.setLineWidth(2); c.roundRect(x - 3, y - 3, w + 6, h + 6, 5, fill=0)
        c.setLineWidth(1)
        lines = self.wrap(label, "SB", size, w - 8)
        ty = y + h / 2 - 2.8 + (len(lines) - 1) * size * 0.6
        if kind == "p":
            c.setFillColor(G1); c.setStrokeColor(G1); c.roundRect(x, y, w, h, 3, fill=1)
            for i, l in enumerate(lines):
                self.ctext(x + w / 2, ty - i * size * 1.2, l, "SB", size, white)
        elif kind == "s":
            c.setFillColor(white); c.setStrokeColor(G2 if disabled else black)
            if disabled:
                c.setDash(2, 1.5)
            c.roundRect(x, y, w, h, 3, fill=1); c.setDash()
            for i, l in enumerate(lines):
                self.ctext(x + w / 2, ty - i * size * 1.2, l, "S" if disabled else "SB", size, G1 if disabled else black)
        else:  # lien texte
            for i, l in enumerate(lines):
                self.ctext(x + w / 2, ty - i * size * 1.2, l, "S", size)
                lw = self.sw(l, "S", size)
                c.setStrokeColor(black); c.setLineWidth(0.5)
                c.line(x + w / 2 - lw / 2, ty - i * size * 1.2 - 1.5, x + w / 2 + lw / 2, ty - i * size * 1.2 - 1.5)

    def ring(self, x, y, w, h, r=4):
        """Contour de focus : plein, 2 pt, séparé du composant par un espace."""
        c = self.c
        c.setStrokeColor(black); c.setLineWidth(2); c.roundRect(x - 3.5, y - 3.5, w + 7, h + 7, r, fill=0)
        c.setLineWidth(1)

    def box(self, x, y, w, h, dashed=False, fill=None, lw=0.8):
        c = self.c
        if dashed:
            c.setDash(2, 1.5)
        c.setStrokeColor(black); c.setLineWidth(lw)
        if fill is not None:
            c.setFillColor(fill)
        c.rect(x, y, w, h, fill=1 if fill is not None else 0); c.setDash()

    def badge(self, x, y, lab, dashed=False, size=5.8):
        c = self.c
        w = self.sw(lab, "SB", size) + 6
        if dashed:
            c.setDash(1.5, 1); c.setStrokeColor(black); c.setLineWidth(0.7); c.rect(x, y - 2, w, size + 3.5, fill=0); c.setDash()
            self.text(x + 3, y, lab, "SB", size)
        else:
            c.setFillColor(G1); c.rect(x, y - 2, w, size + 3.5, fill=1, stroke=0); self.text(x + 3, y, lab, "SB", size, white)
        return x + w + 4

    def radio(self, x, y, on):
        c = self.c; c.setStrokeColor(black); c.setLineWidth(0.8); c.circle(x, y, 3.5, fill=0)
        if on:
            c.setFillColor(black); c.circle(x, y, 1.8, fill=1, stroke=0)

    def check(self, x, y, on):
        c = self.c; c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x, y, 7, 7, fill=0)
        if on:
            c.setLineWidth(1.2); c.line(x + 1.3, y + 3.5, x + 3, y + 1.5); c.line(x + 3, y + 1.5, x + 5.8, y + 5.8)

    def arrow(self, x1, y1, x2, y2):
        c = self.c
        c.setStrokeColor(black); c.setLineWidth(0.8); c.line(x1, y1, x2, y2)
        a = math.atan2(y2 - y1, x2 - x1)
        p = c.beginPath(); p.moveTo(x2, y2)
        p.lineTo(x2 - 5 * math.cos(a - 0.4), y2 - 5 * math.sin(a - 0.4))
        p.lineTo(x2 - 5 * math.cos(a + 0.4), y2 - 5 * math.sin(a + 0.4)); p.close()
        c.setFillColor(black); c.drawPath(p, fill=1, stroke=0)

    # ---------- page ----------
    def header(self, sid, where, title, sub, tag):
        c = self.c
        c.setFillColor(black); c.roundRect(28, H - 40, 8 + self.sw(sid, "SB", 9), 13, 2, fill=1, stroke=0)
        self.text(32, H - 36, sid, "SB", 9, white)
        self.text(42 + self.sw(sid, "SB", 9), H - 36, where, "S", 7.5, G1)
        self.text(28, H - 58, title, "SB", 15)
        if tag:
            tw = self.sw(tag, "S", 7) + 14
            c.setStrokeColor(black); c.setLineWidth(0.8); c.roundRect(W - 28 - tw, H - 58, tw, 13, 6.5, fill=0)
            self.ctext(W - 28 - tw / 2, H - 54, tag, "S", 7)
        c.setLineWidth(1.2); c.setStrokeColor(black); c.line(28, H - 64, W - 28, H - 64)
        if sub:
            self.text(28, H - 76, sub, "SI", 7.5, G1)

    def footer(self, sid):
        c = self.c
        c.setStrokeColor(G3); c.setLineWidth(0.5); c.line(28, 26, W - 28, 26)
        self.text(28, 16, self.foot + sid, "S", 6, G2)

    def annotations(self, x, items, width, top=H - 92):
        c = self.c
        self.text(x, top, "Annotations", "SB", 9)
        y = top - 18
        for i, it in enumerate(items):
            kind, body, src = it
            n = i + 1
            self.pin(x + 5, y + 3, n)
            if kind == "?":
                c.setDash(2, 1.5)
            c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x + 14, y - 2, 10, 10, fill=0); c.setDash()
            self.ctext(x + 19, y, kind, "SB", 6.5)
            size = 7.3 if width > 300 else 7
            yy = self.para(x + 30, y, body, "S", size, width - 30, size + 2.4)
            yy = self.para(x + 30, yy, "Source : " + src, "S", 6, width - 30, 7.6, G2)
            c.setStrokeColor(G3); c.setDash(2, 2); c.setLineWidth(0.5); c.line(x, yy + 2, x + width, yy + 2); c.setDash()
            y = yy - 11

    def page(self):
        self.c.showPage()

    def save(self):
        self.c.save()


# ============ rendu d'une liste d'éléments (téléphone ou PC) ============
def render(d, items, x, y, w, pins_x=None):
    """Dessine les éléments de haut en bas à partir de y ; renvoie le y final."""
    c = d.c
    px = pins_x if pins_x is not None else x + w + 8

    def P(it, yy):
        if isinstance(it[-1], int) and not isinstance(it[-1], bool) and 0 < it[-1] <= 12 and it[0] not in ("sp", "pins"):
            d.pin(px, yy, it[-1])

    for it in items:
        t = it[0]
        if t == "sp":
            y -= it[1]
        elif t == "step":
            c.setFillColor(G4); c.rect(x, y - 12, w, 14, fill=1, stroke=0)
            d.text(x + 4, y - 8, it[1], "S", 6.5); P(it, y - 5); y -= 20
        elif t == "msg":
            icon, s = it[1], it[2]
            lines = d.wrap((icon + " " if icon else "") + s, "S", 6.8, w - 12)
            h = 8 + 9.5 * len(lines)
            c.setStrokeColor(black); c.setLineWidth(0.6); c.setFillColor(G4); c.rect(x, y - h, w, h, fill=1)
            for i, l in enumerate(lines):
                d.text(x + 6, y - 11 - i * 9.5, l, "S", 6.8)
            P(it, y - h / 2); y -= h + 8
        elif t == "label":
            d.text(x, y - 7, it[1], "S", 7); P(it, y - 4); y -= 12
        elif t == "input":
            h = 17
            c.setStrokeColor(black); c.setLineWidth(0.8); c.setFillColor(white); c.rect(x, y - h, w, h, fill=1)
            d.text(x + 6, y - h + 5.5, it[1], "S", 7, G1); P(it, y - h / 2); y -= h + 9
        elif t == "inputerr":  # champ en erreur : bordure épaisse
            h = 17
            c.setStrokeColor(black); c.setLineWidth(1.8); c.setFillColor(white); c.rect(x, y - h, w, h, fill=1)
            d.text(x + 6, y - h + 5.5, it[1], "S", 7, G1); d.rtext(x + w - 6, y - h + 5.5, "⚠", "S", 8)
            P(it, y - h / 2); y -= h + 4
        elif t == "err":  # message d'erreur sous le champ
            yy = d.para(x, y - 8, "⚠ " + it[1], "SB", 6.8, w, 9)
            P(it, y - 5); y = yy - 6
        elif t == "select":
            h = 17
            c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x, y - h, w, h, fill=0)
            d.text(x + 6, y - h + 5.5, it[1], "S", 7); d.rtext(x + w - 6, y - h + 5.5, "▾", "S", 8)
            P(it, y - h / 2); y -= h + 9
        elif t == "textarea":
            h = it[2] if len(it) > 2 and isinstance(it[2], int) and it[2] > 12 else 28
            c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x, y - h, w, h, fill=0)
            d.text(x + 6, y - 11, it[1], "S", 7, G1); P(it, y - h / 2); y -= h + 9
        elif t == "note":
            d.text(x + 2, y - 7, it[1], "SI", 6.3, G2); y -= 12
        elif t == "h":
            yy = d.para(x, y - 8, it[1], "SB", 8, w - 12, 10); P(it, y - 5); y = yy - 4
        elif t == "row":
            d.text(x, y - 7, it[1], "S", 7); d.rtext(x + w, y - 7, it[2], "S", 7); P(it, y - 4); y -= 13
        elif t == "garage":
            c.setStrokeColor(G3); c.setLineWidth(0.5); c.line(x, y - 22, x + w, y - 22)
            d.text(x + 4, y - 13, it[1], "SB", 7.5); d.rtext(x + w - 4, y - 14, "›", "S", 10)
            P(it, y - 11); y -= 24
        elif t == "rappel":
            c.setFillColor(G4); c.rect(x, y - 17, w, 18, fill=1, stroke=0)
            d.text(x + 6, y - 11, it[1], "SB", 7.5)
            lw = d.sw("Changer", "S", 7.5)
            d.text(x + w - 8 - lw, y - 11, "Changer", "S", 7.5)
            c.setStrokeColor(black); c.setLineWidth(0.5); c.line(x + w - 8 - lw, y - 13, x + w - 8, y - 13)
            P(it, y - 8); y -= 26
        elif t == "qty":
            c.setStrokeColor(black); c.setLineWidth(0.8)
            c.rect(x, y - 17, 26, 17, fill=0); d.ctext(x + 13, y - 12.5, "−", "SB", 9)
            d.ctext(x + w / 2, y - 12, "[n]", "S", 7)
            c.rect(x + w - 26, y - 17, 26, 17, fill=0); d.ctext(x + w - 13, y - 12.5, "+", "SB", 9)
            P(it, y - 8); y -= 26
        elif t == "toggle":
            c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x, y - 20, w, 20, fill=0)
            d.text(x + 6, y - 13, it[1], "S", 7.5)
            on = it[2] == "Oui"
            c.roundRect(x + w - 58, y - 15, 22, 11, 5.5, fill=0)
            if on:
                c.setFillColor(black); c.circle(x + w - 41.5, y - 9.5, 4, fill=1, stroke=0)
            else:
                c.circle(x + w - 52.5, y - 9.5, 4, fill=0)
            d.text(x + w - 30, y - 13, it[2], "SB", 7.5); P(it, y - 10); y -= 28
        elif t == "radio":
            on, s = it[1], it[2]
            lines = d.wrap(s, "S", 7, w - 30)
            h = max(20, 8 + 9 * len(lines))
            c.setStrokeColor(black); c.setLineWidth(1.4 if on else 0.6); c.rect(x, y - h, w, h, fill=0)
            d.radio(x + 10, y - h / 2, on)
            for i, l in enumerate(lines):
                d.text(x + 20, y - h / 2 - 2.5 - (i - (len(lines) - 1) / 2) * 9, l, "S", 7)
            P(it, y - h / 2); y -= h + 6
        elif t == "tabs":
            xx = x
            for lab, act in it[1]:
                tw = d.sw(lab, "SB" if act else "S", 6.5) + 10
                c.setStrokeColor(black); c.setLineWidth(1.6 if act else 0.6); c.rect(xx, y - 15, tw, 16, fill=0)
                d.text(xx + 5, y - 10, lab, "SB" if act else "S", 6.5); xx += tw + 3
            c.setLineWidth(1); P(it, y - 7); y -= 24
        elif t == "req":
            g, bs, l2 = it[1], it[2], it[3]
            d.text(x + 2, y - 8, g, "SB", 7.5)
            bx = x + 8 + d.sw(g, "SB", 7.5)
            for b in bs:
                bx = d.badge(bx, y - 8, b, b == "À COMPLÉTER")
            d.text(x + 2, y - 19, l2, "S", 6.5); d.text(x + 2, y - 29, "Demandée le [date]", "S", 6.5)
            d.rtext(x + w - 4, y - 19, "›", "S", 10)
            c.setStrokeColor(G3); c.setLineWidth(0.5); c.line(x, y - 35, x + w, y - 35)
            P(it, y - 18); y -= 40
        elif t == "oline":  # ligne de commande
            d.text(x + 4, y - 9, it[1], "S", 7); d.text(x + 4, y - 19, it[2], "S", 7)
            if it[3]:
                d.text(x + w - 30, y - 15, "✎", "S", 8.5); d.icon("🗑", x + w - 16, y - 16, 8.5)
            c.setStrokeColor(G3); c.setLineWidth(0.5); c.line(x, y - 25, x + w, y - 25)
            P(it, y - 13); y -= 28
        elif t == "lline":  # ligne simple encadrée
            c.setStrokeColor(black); c.setLineWidth(0.6); c.rect(x, y - 16, w, 16, fill=0)
            d.text(x + 5, y - 11, it[1], "S", 6.8); P(it, y - 8); y -= 20
        elif t == "kv":
            if d.sw(it[1], "S", 7) + d.sw(it[2], "S", 7) + 10 > w:
                d.text(x, y - 8, it[1], "S", 7, G1); d.rtext(x + w, y - 18, it[2], "S", 7)
                c.setStrokeColor(G3); c.setLineWidth(0.4); c.line(x, y - 22, x + w, y - 22)
                P(it, y - 5); y -= 26
            else:
                d.text(x, y - 8, it[1], "S", 7, G1); d.rtext(x + w, y - 8, it[2], "S", 7)
                c.setStrokeColor(G3); c.setLineWidth(0.4); c.line(x, y - 12, x + w, y - 12)
                P(it, y - 5); y -= 16
        elif t == "kvl":  # paire libellé / valeur, valeur à gauche décalée
            d.text(x, y - 8, it[1], "S", 7, G1); d.para(x + it[3], y - 8, it[2], "S", 7, w - it[3], 9)
            c.setStrokeColor(G3); c.setLineWidth(0.4); c.line(x, y - 13, x + w, y - 13)
            y -= 18
        elif t == "bigcheck":
            c.setStrokeColor(black); c.setLineWidth(1.2); c.circle(x + w / 2, y - 18, 16, fill=0)
            d.ctext(x + w / 2, y - 24, "✓", "SB", 18); y -= 44
        elif t == "ctext":
            f = it[2] if len(it) > 2 and isinstance(it[2], str) else "S"
            size = 10 if f == "SB" else 7
            yy = d.para(x, y - size, it[1], f, size, w, size + 3, align="c")
            P(it, (y + yy) / 2 + 3); y = yy - 4
        elif t == "text":
            f = it[2] if len(it) > 2 and isinstance(it[2], str) else "S"
            size = 7
            yy = d.para(x, y - 8, it[1], f, size, w, 9.5)
            P(it, y - 5); y = yy - 3
        elif t == "keypad":
            kw, kh = w / 3, 22
            keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"]
            for i, k in enumerate(keys):
                r, col = divmod(i, 3)
                if k:
                    d.ctext(x + col * kw + kw / 2, y - r * kh - 14, k, "S", 9)
            y -= 4 * kh + 4
        elif t == "contact":
            lab, active = it[1], it[2]
            d.btn(x, y - 22, w, 22, lab, "s", disabled=not active, size=7)
            P(it, y - 11); y -= 30
        elif t == "btn":
            kind = it[2]; h = 22 if kind != "t" else 14
            d.btn(x, y - h, w, h, it[1], kind, focus=(len(it) > 3 and it[3] == "focus"), size=7)
            P(it, y - h / 2); y -= h + 8
        elif t == "pins":
            xx = x + w
            for n in reversed(it[1]):
                d.pin(xx - 6, y - 7, n); xx -= 15
            y -= 16
        elif t == "badges":
            bx = x
            for b in it[1]:
                bx = d.badge(bx, y - 8, b, b == "À COMPLÉTER")
            P(it, y - 5); y -= 14
        elif t == "cbadge":
            tw = d.sw(it[1], "S", 7) + 6 + d.sw(it[2], "SB", 5.8) + 6
            x0 = x + (w - tw) / 2
            d.text(x0, y - 8, it[1], "S", 7); d.badge(x0 + d.sw(it[1], "S", 7) + 6, y - 8, it[2])
            P(it, y - 5); y -= 16
        elif t == "hr":
            c.setStrokeColor(G3); c.setLineWidth(0.5); c.line(x, y - 4, x + w, y - 4); y -= 10
        # ---------- PC ----------
        elif t == "link":  # lien ou bouton texte souligné, aligné à gauche
            lw = d.sw(it[1], "S", 7)
            d.text(x, y - 8, it[1], "S", 7); c.setStrokeColor(black); c.setLineWidth(0.5); c.line(x, y - 9.5, x + lw, y - 9.5)
            P(it, y - 5); y -= 15
        elif t == "ptitle":
            d.text(x, y - 10, it[1], "SB", 9.5)
            if it[2]:
                d.rtext(x + w, y - 10, it[2], "S", 6.5)
            P(it, y - 7); y -= 20
        elif t == "pbadge_title":
            d.text(x, y - 10, it[1], "SB", 9.5)
            d.badge(x + d.sw(it[1], "SB", 9.5) + 14, y - 10, it[2], size=6.2)
            P(it, y - 7); y -= 20
        elif t == "progress":
            c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x, y - 8, w * 0.68, 6, fill=0)
            c.setFillColor(G2); c.rect(x, y - 8, w * 0.25, 6, fill=1, stroke=0)
            d.rtext(x + w, y - 8, it[1], "S", 6.5); P(it, y - 5); y -= 16
        elif t == "rline":
            d.rtext(x + w, y - 8, it[1], "S", 6.5); P(it, y - 5); y -= 14
        elif t == "cards":
            cards = it[1]; n = len(cards); gap = 10
            cw = (w - gap * (n - 1)) / n
            hmax = 0
            for i, cd in enumerate(cards):
                cx = x + i * (cw + gap)
                hh = render_card(d, cd, cx, y, cw)
                hmax = max(hmax, hh)
            for i, cd in enumerate(cards):
                cx = x + i * (cw + gap)
                c.setStrokeColor(black); c.setLineWidth(0.8); c.roundRect(cx, y - hmax, cw, hmax, 3, fill=0)
                if cd.get("pin"):
                    d.pin(cx + cw - 8, y - 9, cd["pin"])
            y -= hmax + 10
        elif t == "table":
            cols, rows = it[1], it[2]
            tot = sum(cw for _, cw in cols)
            xs = [x]
            for _, cw in cols:
                xs.append(xs[-1] + cw / tot * w)
            for i, (hd, _) in enumerate(cols):
                d.para(xs[i] + 3, y - 8, hd, "SB", 6.5, xs[i + 1] - xs[i] - 6, 8)
            c.setStrokeColor(black); c.setLineWidth(0.8); c.line(x, y - 18, x + w, y - 18)
            y -= 20
            for r in rows:
                rh = 16
                for i, cell in enumerate(r):
                    cx = xs[i] + 3
                    if cell in ("[x]", "[ ]"):
                        d.check(cx, y - 11, cell == "[x]")
                    elif cell.startswith("!"):
                        d.para(cx, y - 9, cell[1:], "SB", 6.5, xs[i + 1] - xs[i] - 6, 8)
                    else:
                        ll = d.wrap(cell, "S", 6.5, xs[i + 1] - xs[i] - 6)
                        rh = max(rh, 8 + 8 * len(ll))
                        d.para(cx, y - 9, cell, "S", 6.5, xs[i + 1] - xs[i] - 6, 8)
                c.setStrokeColor(G3); c.setLineWidth(0.4); c.line(x, y - rh, x + w, y - rh)
                y -= rh
            P(it, y + 10); y -= 8
        elif t == "actions":
            left, btns = it[1], it[2]
            if left:
                d.text(x, y - 14, left, "S", 7)
            bx = x + w
            for lab, kind, *rest in reversed(btns):
                bw = max(70, d.sw(lab, "SB", 7) + 20) if kind != "t" else d.sw(lab, "S", 7) + 22
                bx -= bw
                if kind == "sd":  # bouton secondaire inactif (raison écrite à côté)
                    d.btn(bx, y - 20, bw, 20, lab, "s", size=7, disabled=True)
                else:
                    d.btn(bx, y - 20, bw, 20, lab, kind, focus=("focus" in rest), size=7)
                bx -= 10
            P(it, y - 10); y -= 30
        elif t == "pmsg":
            icon, s = it[1], it[2]
            lines = d.wrap((icon + " " if icon else "") + s, "S", 7, w - 14)
            h = 8 + 10 * len(lines)
            c.setStrokeColor(black); c.setLineWidth(0.6); c.setFillColor(G4); c.rect(x, y - h, w, h, fill=1)
            for i, l in enumerate(lines):
                d.text(x + 7, y - 11.5 - i * 10, l, "S", 7)
            P(it, y - h / 2); y -= h + 10
        elif t == "ptabs":
            xx = x
            for lab, act in it[1]:
                tw = d.sw(lab, "SB" if act else "S", 7) + 14
                c.setStrokeColor(black); c.setLineWidth(1.6 if act else 0.6); c.rect(xx, y - 16, tw, 16, fill=0)
                d.text(xx + 7, y - 11, lab, "SB" if act else "S", 7); xx += tw + 4
            c.setLineWidth(1); P(it, y - 8); y -= 26
        elif t == "cols":
            ws, blocks = it[1], it[2]; gap = 14
            tot = sum(ws); avail = w - gap * (len(ws) - 1)
            xx, ymin = x, y
            for wi, blk in zip(ws, blocks):
                bw = wi / tot * avail
                yy = render(d, blk, xx, y, bw, pins_x=xx + bw - 4)
                ymin = min(ymin, yy); xx += bw + gap
            y = ymin
        elif t == "frame":  # bloc encadré contenant des éléments
            inner, dashed = it[1], (len(it) > 2 and it[2] == "dashed")
            yy = render(d, inner, x + 8, y - 8, w - 16, pins_x=x + w - 8)
            d.box(x, yy - 2, w, y - yy + 2, dashed=dashed)
            y = yy - 10
        elif t == "drop":
            h = 46
            c.setDash(3, 2); c.setStrokeColor(black); c.setLineWidth(0.8); c.rect(x, y - h, w, h, fill=0); c.setDash()
            d.ctext(x + w / 2, y - 18, "Glissez le fichier PDF ici", "S", 7)
            d.ctext(x + w / 2, y - 30, "ou choisissez un fichier sur l'ordinateur", "S", 7)
            lw = d.sw("ou choisissez un fichier sur l'ordinateur", "S", 7)
            c.setLineWidth(0.5); c.line(x + w / 2 - lw / 2 + 12, y - 32, x + w / 2 + lw / 2, y - 32)
            P(it, y - h / 2); y -= h + 8
    return y


def render_card(d, cd, x, y, w):
    yy = y - 8
    d.text(x + 8, yy - 8, cd["title"], "SB", 8); yy -= 18
    if cd.get("items"):
        yy = render(d, cd["items"], x + 8, yy, w - 16)
    for l in cd.get("lines", []):
        d.text(x + 8, yy - 7, l, "S", 7); yy -= 12
    if cd.get("btn"):
        lab, kind = cd["btn"]
        yy -= 4
        d.btn(x + 8, yy - 18, w - 16, 18, lab, kind, size=7); yy -= 22
    return y - yy + 4


# ============ cadres ============
def gear_button(d, cx, cy, r=6.5):
    """Bouton « Réglages » (engrenage) de l'en-tête PC, à gauche de l'interrupteur de thème (décision du 07/12, R1)."""
    c = d.c
    c.setStrokeColor(black); c.setLineWidth(0.8); c.setFillColor(white); c.circle(cx, cy, r, fill=1)
    d.ctext(cx, cy - 2.8, "⚙", "S", 8)


def theme_toggle(d, cx, cy, r=6.5):
    """Interrupteur de thème (décision du 03/12) : cercle avec une lune, en haut à droite du bandeau."""
    c = d.c
    c.setStrokeColor(black); c.setLineWidth(0.8); c.setFillColor(white); c.circle(cx, cy, r, fill=1)
    d.ctext(cx, cy - 2.6, "☾", "S", 7.5)


def phone(d, x, y, w, h, title, back=False, items=(), bottom=(), veil=None, title_pin=0):
    """Cadre de téléphone ; bottom = boutons empilés en bas (label, kind, pin, focus)."""
    c = d.c
    c.setStrokeColor(black); c.setLineWidth(1.2); c.setFillColor(white); c.roundRect(x, y, w, h, 14, fill=1)
    top = y + h
    d.text(x + 14, top - 15, "[heure]", "S", 6, G2)
    d.rtext(x + w - 14, top - 15, "Hors connexion · ▮▮▮", "S", 6, G2)
    if title:
        tt = ("← " if back else "") + title
        ts = 9.5
        while ts > 7 and d.sw(tt, "SB", ts) > w - 28 - 22:
            ts -= 0.25
        d.text(x + 14, top - 34, tt, "SB", ts)
        theme_toggle(d, x + w - 26, top - 31)
        if title_pin:
            d.pin(x + w - 7, top - 31, title_pin)
    render(d, list(items), x + 14, top - 46, w - 28, pins_x=x + w - 7)
    by = y + 12
    for lab, kind, pin, focus in reversed(list(bottom)):
        hh = 24 if kind != "t" else 14
        dis = kind == "sd"
        d.btn(x + 14, by, w - 28, hh, lab, "s" if dis else kind, focus=focus, size=7.3, disabled=dis)
        if pin:
            d.pin(x + w - 7, by + hh / 2, pin)
        by += hh + 8
    return top


def browser(d, x, y, w, h, title, menu_active="__none__", items=(), menu=True, menu_pin=0):
    c = d.c
    c.setStrokeColor(black); c.setLineWidth(1); c.setFillColor(white); c.roundRect(x, y, w, h, 6, fill=1)
    top = y + h
    d.text(x + 8, top - 13, "●●●", "S", 7, G2)
    c.setStrokeColor(G3); c.roundRect(x + 40, top - 17, 150, 11, 5, fill=0)
    d.text(x + 46, top - 14, "[adresse de l'application]", "S", 6, G2)
    c.setStrokeColor(black); c.line(x, top - 22, x + w, top - 22)
    # v4 : le titre de la page est dans la page (élément « ptitle »), plus dans le bandeau (décision du 07/12).
    d.text(x + 10, top - 38, "Outil du commercial", "SB", 8.5)
    gear_button(d, x + w - 38, top - 35)
    if menu_active == "Réglages":  # R1 : l'engrenage est la page active (trait dessous)
        c.setStrokeColor(black); c.setLineWidth(2); c.line(x + w - 46, top - 44, x + w - 30, top - 44); c.setLineWidth(1)
    theme_toggle(d, x + w - 20, top - 35)
    c.setStrokeColor(G3); c.line(x + 6, top - 46, x + w - 6, top - 46)
    yy = top - 52
    if menu:
        mitems = ["Récapitulatif du soir", "Commissions", "Écarts", "Historique des relevés", "Règles de commission", "Garages"]
        xx = x + 10
        for it in mitems:
            act = it == menu_active
            mw = d.sw(it, "SB" if act else "S", 7) + 12
            if act:
                c.setStrokeColor(black); c.setLineWidth(1); c.rect(xx, yy - 14, mw, 14, fill=0)
                c.setLineWidth(2); c.line(xx, yy - 14, xx + mw, yy - 14); c.setLineWidth(1)
            d.text(xx + 6, yy - 10, it, "SB" if act else "S", 7)
            xx += mw + 6
        if menu_pin:
            d.pin(x + w - 12, yy - 7, menu_pin)
        yy -= 26
    return yy


def veil_rect(d, x, y, w, h, r=0):
    c = d.c
    c.setFillColor(VEIL); c.setFillAlpha(0.55)
    if r:
        c.roundRect(x, y, w, h, r, fill=1, stroke=0)
    else:
        c.rect(x, y, w, h, fill=1, stroke=0)
    c.setFillAlpha(1)


def dialog(d, x, y, w, h, items, pins_x=None):
    c = d.c
    c.setFillColor(white); c.setStrokeColor(black); c.setLineWidth(1.2); c.roundRect(x, y, w, h, 7, fill=1)
    return render(d, items, x + 14, y + h - 10, w - 28, pins_x=pins_x if pins_x else x + w - 8)


# ============ pages communes ============
def cover(d, obj, title, rows):
    d.text(28, H - 60, "PROJET FIL ROUGE · FORMATION PRODUCT BUILDER", "S", 7.5, G1)
    d.text(28, H - 120, "Wireframes", "SB", 28)
    d.text(28, H - 150, obj, "SB", 18)
    d.text(28, H - 172, title, "S", 11, G1)
    y = H - 215
    for k, v in rows:
        d.c.setStrokeColor(G3); d.c.setLineWidth(0.5)
        yy = d.para(220, y, v, "S", 8.5, 560, 11)
        d.text(32, y, k, "SB", 8.5)
        d.c.line(28, yy + 4, W - 28, yy + 4)
        y = yy - 10
    d.page()


def mode_emploi(d, conventions, sources, note_a):
    d.text(28, H - 36, "00", "SB", 9); d.text(45, H - 36, "Mode d'emploi", "S", 9)
    d.text(28, H - 58, "Comment lire ce document", "SB", 15)
    d.c.setLineWidth(1.2); d.c.line(28, H - 64, W - 28, H - 64)
    d.text(28, H - 84, "Ce qu'est un wireframe", "SB", 8.5)
    d.para(28, H - 98, "Un wireframe montre ce qu'il y a sur chaque écran et comment on passe d'un écran à l'autre. Il ne montre ni couleurs, ni logo, ni police définitive : c'est le rôle des maquettes, livrable suivant.", "S", 7.5, 380, 10)
    d.text(28, H - 140, "Les conventions", "SB", 8.5)
    y = H - 160
    for kind, lab in conventions:
        if kind == "pin":
            d.pin(45, y + 3, 1)
        elif kind == "bp":
            d.btn(28, y - 4, 40, 14, "Bouton", "p", size=6)
        elif kind == "bs":
            d.btn(28, y - 4, 40, 14, "Bouton", "s", size=6)
        elif kind == "focus":
            d.btn(31, y - 3, 34, 12, "Bouton", "s", focus=True, size=6)
        elif kind == "champ":
            d.box(28, y - 4, 40, 14); d.text(32, y, "Champ", "S", 6.5)
        elif kind == "msg":
            d.box(28, y - 4, 40, 14, fill=G4); d.text(31, y, "Message", "S", 6.5)
        elif kind == "badge":
            d.badge(30, y, "URGENT" if "Étiquette" in lab else "À VÉRIFIER")
        elif kind == "toggle":
            d.text(32, y, "Oui", "SB", 7)
        elif kind == "theme":
            theme_toggle(d, 48, y + 3)
        elif kind == "var":
            d.text(30, y, "[n], [date]", "S", 6.5)
        elif kind == "tap":
            d.c.setDash(1.5, 1.5); d.c.setStrokeColor(G2); d.c.rect(36, y - 7, 24, 20, fill=0); d.c.setDash()
            d.icon("🗑", 44, y - 1, 8)
        elif kind == "dialog":
            d.box(28, y - 4, 40, 14, fill=VEIL); d.box(36, y - 2, 24, 10, fill=white)
        d.para(90, y, lab, "S", 7.3, 300, 9.5)
        y -= 22
    x2 = 470
    d.text(x2, H - 84, "Les types d'annotations", "SB", 8.5)
    ann = [("F", "Fonction : ce que l'élément permet de faire."),
           ("R", "Règle métier : comportement imposé par le besoin ou le modèle de données."),
           ("A", note_a),
           ("D", "Données (RGPD) : protection et limitation des données personnelles."),
           ("?", "À confirmer avec Marc : choix provisoire, à valider.")]
    y = H - 102
    for k, lab in ann:
        if k == "?":
            d.c.setDash(2, 1.5)
        d.c.setStrokeColor(black); d.c.setLineWidth(0.8); d.c.rect(x2, y - 3, 12, 12, fill=0); d.c.setDash()
        d.ctext(x2 + 6, y, k, "SB", 7)
        y = d.para(x2 + 24, y, lab, "S", 7.3, 320, 9.5) - 8
    d.text(x2, y - 6, "Les sources citées", "SB", 8.5)
    y -= 24
    for k, lab in sources:
        d.text(x2, y, k, "SB", 7.3)
        y = d.para(x2 + 54, y, lab, "S", 7.3, 290, 9.5) - 5
    d.footer("00")
    d.page()


def synthese(d, questions, hors, rgaa, rgpd, notes=()):
    d.text(28, H - 36, "S", "SB", 9); d.text(40, H - 36, "Synthèse", "S", 9)
    d.text(28, H - 58, "Points à valider et conformité", "SB", 15)
    d.c.setLineWidth(1.2); d.c.line(28, H - 64, W - 28, H - 64)
    d.text(28, H - 84, "À confirmer avec Marc", "SB", 9)
    y = H - 100
    for i, q in enumerate(questions):
        y = d.para(28, y, f"{i + 1}. {q}", "S", 7.5, 400, 10) - 4
    y -= 10
    d.text(28, y, "Hors du périmètre de ces wireframes", "SB", 9); y -= 16
    for h_ in hors:
        y = d.para(40, y, h_, "S", 7.5, 380, 10) - 3
    x2 = 470
    d.text(x2, H - 84, "RGAA · principes appliqués", "SB", 9)
    y2 = H - 100
    for r in rgaa:
        y2 = d.para(x2, y2, r, "S", 7.5, 330, 10) - 3
    for n in notes:
        y2 = d.para(x2, y2 - 6, n, "S", 7.5, 330, 10) - 3
    y2 -= 12
    d.text(x2, y2, "RGPD · principes appliqués", "SB", 9); y2 -= 16
    for r in rgpd:
        y2 = d.para(x2, y2, r, "S", 7.5, 330, 10) - 3
    d.footer("Synthèse")
    d.page()


def flow_box(d, x, y, sid, lab, w=96, dashed=False):
    d.box(x, y, w, 38, dashed=dashed)
    d.text(x + 6, y + 26, sid, "SB", 8.5)
    for i, l in enumerate(d.wrap(lab, "S", 6.8, w - 12)[:2]):
        d.text(x + 6, y + 15 - i * 8.5, l, "S", 6.8)


def flow_chain(d, x0, y, items, step=118, w=96):
    for i, it in enumerate(items):
        flow_box(d, x0 + i * step, y, *it, w=w)
        if i:
            d.arrow(x0 + (i - 1) * step + w, y + 19, x0 + i * step, y + 19)


# ============ gabarits de page ============
PH_X, PH_Y, PH_W, PH_H = 40, 50, 215, 410


def page_phone(d, sid, where, ptitle, sub, tag, ann, **ph):
    d.header(sid, where, ptitle, sub, tag)
    phone(d, PH_X, PH_Y, PH_W, PH_H, **ph)
    d.annotations(300, ann, 500)
    d.footer(sid)
    d.page()


def page_two(d, sid, where, ptitle, sub, tag, ann, cases):
    d.header(sid, where, ptitle, sub, tag)
    for i, (cap, ph) in enumerate(cases):
        x = 36 + i * 228
        d.ctext(x + 100, H - 92, cap, "SB", 7.5)
        phone(d, x, PH_Y, 205, PH_H - 12, **ph)
    d.annotations(500, ann, 312)
    d.footer(sid)
    d.page()


BR_X, BR_Y, BR_W, BR_H = 28, 50, 548, 420


def page_pc(d, sid, where, ptitle, sub, tag, ann, btitle, items=(), active="__none__", menu=True, menu_pin=0, after=None):
    d.header(sid, where, ptitle, sub, tag)
    y = browser(d, BR_X, BR_Y, BR_W, BR_H, btitle, active, menu=menu, menu_pin=menu_pin)
    render(d, list(items), BR_X + 14, y, BR_W - 44, pins_x=BR_X + BR_W - 14)
    if after:
        after(y)
    d.annotations(592, ann, 222)
    d.footer(sid)
    d.page()
