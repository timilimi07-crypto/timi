# -*- coding: utf-8 -*-
"""Verkleinert die Schriften für die Website (Fix-Runde 1, W-4).
Quelle: material/prototyp-handgemacht/fonts (Fontsource, SIL OFL 1.1). Ziel: website/fonts.
- Fraunces: SOFT fest auf 100 (nur dieser Wert wird genutzt), Gewicht 400–700, Zeichensatz Latin-1 + Typografie.
- Bricolage: Breite fest 100, Gewicht 400–700, gleicher Zeichensatz.
- Nanum Pen: nur Zeichensatz.
Aufruf: python3 schriften.py   (braucht: pip install fonttools brotli)"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.join(HIER, "..", "prototyp-handgemacht", "fonts")
ZIEL = os.path.join(HIER, "..", "..", "website", "fonts")
UNI = list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2026, 0x2022, 0x20AC, 0x2192, 0x2198, 0x2009, 0x202F]

def bauen(src, dst, achsen=None):
    f = TTFont(os.path.join(QUELLE, src))
    opt = subset.Options(); opt.flavor = "woff2"; opt.layout_features = ["*"]; opt.name_IDs = ["*"]
    s = subset.Subsetter(opt); s.populate(unicodes=UNI); s.subset(f)
    if achsen:
        f = instancer.instantiateVariableFont(f, achsen)
    out = os.path.join(ZIEL, dst); f.flavor = "woff2"; f.save(out)
    print(dst, os.path.getsize(out) // 1024, "KB")

bauen("fraunces-latin-full-normal.woff2", "fraunces-normal-sub.woff2", {"SOFT": 100, "wght": (400, 700)})
bauen("fraunces-latin-full-italic.woff2", "fraunces-italic-sub.woff2", {"SOFT": 100, "wght": (400, 700)})
bauen("bricolage-grotesque-latin-standard-normal.woff2", "bricolage-sub.woff2", {"wdth": 100, "wght": (400, 700)})
bauen("nanum-pen-script-latin-400-normal.woff2", "nanum-pen-sub.woff2")


# ---------------------------------------------------------------------------
# Nanum Pen hat KEINE Umlaute, kein ß, kein „·“ usw. (koreanische Schrift mit
# Grund-Latein). Ohne Ergänzung springt der Browser bei „Südstadt“, „Gäste“, „süß“
# auf eine Ersatzschrift (auf iPhone/Windows oft Comic Sans o. Ä.).
# Wir setzen die fehlenden Zeichen aus vorhandenen Strichen zusammen (Komposit-Glyphen).
# ---------------------------------------------------------------------------
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
import math

def pen_ergaenzen(datei):
    f = TTFont(datei)
    glyf, hmtx, cmap = f["glyf"], f["hmtx"], f.getBestCmap()
    def bbox(n):
        g = glyf[n]; g.recalcBounds(glyf) if hasattr(g, "recalcBounds") else None
        return (g.xMin, g.yMin, g.xMax, g.yMax) if g.numberOfContours else (0, 0, 0, 0)
    def comp(name, x=0, y=0, sx=1.0, sy=None, rot=0.0):
        c = GlyphComponent(); c.glyphName = name; c.x = int(round(x)); c.y = int(round(y)); c.flags = 0
        sy = sx if sy is None else sy
        if rot:
            a = math.radians(rot); c.transform = [[sx * math.cos(a), sx * math.sin(a)], [-sy * math.sin(a), sy * math.cos(a)]]
        elif sx != 1 or sy != 1:
            c.transform = [[sx, 0], [0, sy]]
        return c
    def neu(name, code, teile, breite):
        g = Glyph(); g.numberOfContours = -1; g.components = teile
        glyf.glyphs[name] = g; f.glyphOrder = f.getGlyphOrder() + [name] if name not in f.getGlyphOrder() else f.getGlyphOrder()
        f.setGlyphOrder(f.glyphOrder); hmtx[name] = (breite, 0); neue.append(name)
        for t in f["cmap"].tables:
            if t.isUnicode(): t.cmap[code] = name
    neue = []
    px0, py0, px1, py1 = bbox("period"); pw = px1 - px0
    xh = bbox("x")[3]; ch = bbox("H")[3]; base = bbox("x")[1]
    def dots(base, hoch, s=0.8):
        bx0, _, bx1, _ = bbox(base); mitte = (bx0 + bx1) / 2; abst = max(pw * 1.6, (bx1 - bx0) * 0.26)
        y = hoch + (ch * 0.10) - py0 * s
        return [comp(base), comp("period", mitte - abst / 2 - (px0 + pw / 2) * s, y, s), comp("period", mitte + abst / 2 - (px0 + pw / 2) * s, y, s)]
    for b, code in (("a", 0xE4), ("o", 0xF6), ("u", 0xFC)):
        neu(b + "dieresis", code, dots(b, xh), hmtx[b][0])
    for b, code in (("A", 0xC4), ("O", 0xD6), ("U", 0xDC)):
        neu(b + "dieresis", code, dots(b, ch, 0.85), hmtx[b][0])
    # ß: schmales B mit Unterlänge (Handschrift-ß)
    bx0, by0, bx1, by1 = bbox("B")
    neu("germandbls", 0xDF, [comp("B", 0, -(ch * 0.18), 0.82, 1.0), comp("l", bx0 * 0.82 - bbox("l")[0] - 4, -(ch * 0.28), 0.9, 0.42)], int(hmtx["B"][0] * 0.86))
    # ê / é / è
    cx0, cy0, cx1, cy1 = bbox("asciicircum"); ex0, _, ex1, _ = bbox("e")
    s = 0.75; neu("ecircumflex", 0xEA, [comp("e"), comp("asciicircum", (ex0 + ex1) / 2 - (cx0 + cx1) / 2 * s, xh + ch * 0.08 - cy0 * s, s)], hmtx["e"][0])
    qx0, qy0, qx1, qy1 = bbox("quotesingle")
    def akzent(name, code, winkel):
        sc = 0.8; a = math.radians(winkel)
        m = [[sc * math.cos(a), sc * math.sin(a)], [-sc * math.sin(a), sc * math.cos(a)]]
        qcx, qcy = (qx0 + qx1) / 2, (qy0 + qy1) / 2
        # fontTools: transformierter Punkt = (px*m00 + py*m10, px*m01 + py*m11)
        mx = qcx * m[0][0] + qcy * m[1][0]; my = qcx * m[0][1] + qcy * m[1][1]
        hoehe = (qy1 - qy0) * sc
        tx = (ex0 + ex1) / 2; ty = xh + ch * 0.04 + hoehe / 2
        c = GlyphComponent(); c.glyphName = "quotesingle"; c.x = int(round(tx - mx)); c.y = int(round(ty - my)); c.flags = 0; c.transform = m
        neu(name, code, [comp("e"), c], hmtx["e"][0])
    akzent("eacute", 0xE9, -35)
    akzent("egrave", 0xE8, 35)
    # · Mittelpunkt
    neu("periodcentered", 0xB7, [comp("period", 0, (base + xh) / 2 - (py0 + py1) / 2)], hmtx["period"][0])
    # – Halbgeviertstrich
    hx0, _, hx1, _ = bbox("hyphen")
    neu("endash", 0x2013, [comp("hyphen", -hx0 * 1.5 + hx0, 0, 1.5, 1.0)], int(hmtx["hyphen"][0] * 1.5))
    # „ (deutsches Anführungszeichen unten) = ” auf die Grundlinie
    d0 = bbox("quotedblright")
    neu("quotedblbase", 0x201E, [comp("quotedblright", 0, base - d0[3] + (d0[3] - d0[1]) * 0.25)], hmtx["quotedblright"][0])
    # ‚
    s0 = bbox("quoteright")
    neu("quotesinglbase", 0x201A, [comp("quoteright", 0, base - s0[3] + (s0[3] - s0[1]) * 0.25)], hmtx["quoteright"][0])
    # ²
    t0 = bbox("two")
    neu("twosuperior", 0xB2, [comp("two", 0, ch - (t0[3] * 0.55), 0.55)], int(hmtx["two"][0] * 0.6))
    for n in neue:
        glyf[n].recalcBounds(glyf); hmtx[n] = (hmtx[n][0], glyf[n].xMin)
    f.flavor = "woff2"; f.save(datei)
    print("Nanum Pen ergänzt:", "ä ö ü Ä Ö Ü ß é è ê · – „ ‚ ²")

pen_ergaenzen(os.path.join(ZIEL, "nanum-pen-sub.woff2"))
