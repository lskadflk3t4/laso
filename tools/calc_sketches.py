#!/usr/bin/env python3
"""Sketches for calculations with fresh numbers: drawn under the worked solution after Check (assets/sketch.js).

    python3 tools/calc_sketches.py      # writes content/calc_sketches.json, then checks every expression

Each sketch is keyed by item id. Expressions use the calc grammar (tools/calcgen.py) with the item's
variables, `ans` (the answer) and, inside a curve, `X` (the abscissa). Kinds:
  curve  {x: [a, b], f, xl, yl, mx, my, mark?, ylog?, ymin?, ymax?}  one curve, point (mx, my) with guides
  dav    {ph, h, p?}                                        point on a mini Davenport diagram (p: PCO₂ isobar to stress)
  scale  {min, max, v, unit?, zones: [[a, b, label]], ticks?: [[v, label]]}   value on a graduated scale
  stack  {parts: [[label, expr]], total: label, unit}       stacked bar (parts add up to the total)
  gamble {cat: [[label, expr]], an: [[label, expr]], gap: label}   ionogram (cations vs anions)
  t22    {vp, fp, fn, vn, hl}                               2 × 2 table (hl: "se", "sp", "vpp" or "vpn")
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import calcgen  # noqa: E402

L = lambda fr, en, de=None: {"fr": fr, "en": en, "de": de or en}
T_H = L("temps (h)", "time (h)", "Zeit (h)")
A_PC = L("activité restante (%)", "activity left (%)", "verbleibende Aktivität (%)")
TR_PC = L("faisceau transmis (%)", "beam transmitted (%)", "durchgelassener Strahl (%)")
EP_MM = L("épaisseur (mm)", "thickness (mm)", "Dicke (mm)")
MV = L("potentiel d’équilibre (mV)", "equilibrium potential (mV)", "Gleichgewichtspotenzial (mV)")
PH_Z = [[6.8, 7.38, L("acidose", "acidosis", "Azidose")], [7.38, 7.42, L("normal", "normal", "normal")], [7.42, 7.8, L("alcalose", "alkalosis", "Alkalose")]]
HU = [[-1000, L("air", "air", "Luft")], [-100, L("graisse", "fat", "Fett")], [0, L("eau", "water", "Wasser")], [1000, L("os", "bone", "Knochen")]]
DB = [[0, L("seuil", "threshold", "Hörschwelle")], [30, L("chuchotement", "whisper", "Flüstern")], [60, L("conversation", "speech", "Gespräch")], [90, L("trafic", "traffic", "Verkehr")], [120, L("douleur", "pain", "Schmerz")]]

S = {
    # --- acid–base: the point on the Davenport diagram
    "biophysique-03-0037": {"k": "dav", "ph": "pH", "h": "H", "p": "ans"},
    "biophysique-03-0039": {"k": "dav", "ph": "pH", "h": "ans", "p": "40"},
    "biophysique-03-0045": {"k": "dav", "ph": "pH", "h": "0.03*ans*10^(pH-6.1)", "p": "ans"},
    "biophysique-03-0050": {"k": "dav", "ph": "pH", "h": "H", "line": "p", "be": "-ans"},
    "physio-41-0013": {"k": "dav", "ph": "ans", "h": "H", "p": "P"},
    "physio-41-0014": {"k": "dav", "ph": "ans", "h": "0.6*P", "p": "P"},
    "physio-41-0020": {"k": "dav", "ph": "ans", "h": "24-a", "p": "(1.2+a)/0.03"},
    "physio-41-0043": {"k": "dav", "ph": "pH", "h": "H", "p": "ans"},
    # --- radioactive decay
    "paces-qcm-13-0009": {"k": "curve", "x": [0, 30], "f": "A*0.5^(X/6)", "xl": T_H, "yl": L("activité (MBq)", "activity (MBq)", "Aktivität (MBq)"), "mx": "18", "my": "ans", "halves": "6"},
    "paces-qcm-20-0023": {"k": "curve", "x": [0, 30], "f": "A*0.5^(X/6)", "xl": T_H, "yl": L("activité (MBq)", "activity (MBq)", "Aktivität (MBq)"), "mx": "18", "my": "ans", "halves": "6"},
    "physio-02-0004": {"k": "curve", "x": [0, "t*1.25"], "f": "100*0.5^(X/6)", "xl": T_H, "yl": A_PC, "mx": "t", "my": "ans", "halves": "6"},
    "paces-qcm-13-0010": {"k": "curve", "x": [0, "3*Tp"], "f": "100*0.5^(X/ans)", "f2": "100*0.5^(X/Tp)", "f2l": L("décroissance physique seule", "physical decay alone", "nur physikalischer Zerfall"), "xl": T_H, "yl": A_PC, "mx": "ans", "my": "50"},
    "paces-qcm-21-0014": {"k": "curve", "x": [0, "2*T"], "f": "100*0.5^(X/T)", "xl": L("temps (ans)", "time (years)", "Zeit (Jahre)"), "yl": L("noyaux restants (%)", "nuclei left (%)", "verbleibende Kerne (%)"), "mx": "ans", "my": "80", "halves": "T"},
    "paces-qcm-13-0020": {"k": "curve", "x": [0, "ans*1.3"], "f": "100*exp(-l*X)", "xl": L("temps (j)", "time (days)", "Zeit (Tage)"), "yl": A_PC, "mx": "ans", "my": "10"},
    # --- attenuation of a photon beam
    "biophysique-22-0007": {"k": "curve", "x": [0, "x*1.3"], "f": "100*exp(-u*X)", "xl": L("épaisseur de muscle (cm)", "muscle thickness (cm)", "Muskeldicke (cm)"), "yl": TR_PC, "mx": "x", "my": "ans"},
    "paces-qcm-13-0004": {"k": "curve", "x": [0, "e*1.3"], "f": "100*0.5^(X/0.25)", "xl": EP_MM, "yl": TR_PC, "mx": "e", "my": "100/ans", "ylog": True, "halves": "0.25"},
    "paces-qcm-14-0005": {"k": "curve", "x": [0, "ans*1.2"], "f": "100*0.5^(X/c)", "xl": EP_MM, "yl": TR_PC, "mx": "ans", "my": "0.1", "ylog": True, "halves": "c"},
    "paces-qcm-20-0028": {"k": "curve", "x": [0, "max2(e,ans)*2.2"], "f": "100*0.5^(X/ans)", "xl": EP_MM, "yl": TR_PC, "mx": "e", "my": "t", "halves": "ans"},
    # --- membrane potentials
    "physio-05-0004": {"k": "curve", "x": [1, 20], "f": "26.7*ln(X/Ki)", "xl": L("[K⁺] extérieur (mM)", "outside [K⁺] (mM)", "äußeres [K⁺] (mM)"), "yl": MV, "mx": "Ko", "my": "ans", "xlog": True},
    "physio-05-0005": {"k": "curve", "x": [2, 60], "f": "26.7*ln(No/X)", "xl": L("[Na⁺] intérieur (mM)", "inside [Na⁺] (mM)", "inneres [Na⁺] (mM)"), "yl": MV, "mx": "Ni", "my": "ans", "xlog": True},
    "physio-05-0007": {"k": "curve", "x": [2, 60], "f": "-26.7*ln(Co/X)", "xl": L("[Cl⁻] intérieur (mM)", "inside [Cl⁻] (mM)", "inneres [Cl⁻] (mM)"), "yl": MV, "mx": "Ci", "my": "ans", "xlog": True},
    "physio-05-0041": {"k": "curve", "x": [1, 20], "f": "26.7*ln((X+r*140)/(140+r*Nai))", "f2": "26.7*ln(X/140)", "f2l": L("EK (Nernst)", "EK (Nernst)", "EK (Nernst)"), "xl": L("[K⁺] extérieur (mM)", "outside [K⁺] (mM)", "äußeres [K⁺] (mM)"), "yl": L("potentiel de repos (mV)", "resting potential (mV)", "Ruhepotenzial (mV)"), "mx": "Ko", "my": "ans", "xlog": True},
    # --- oxygen
    "physio-25-0026": {"k": "curve", "x": [0, 100], "f": "Hb*1.34*X/100+P*0.0225", "xl": L("SaO₂ (%)", "SaO₂ (%)", "SaO₂ (%)"), "yl": L("contenu en O₂ (mL/dL)", "O₂ content (mL/dL)", "O₂-Gehalt (mL/dL)"), "mx": "Sa", "my": "ans", "ymin": 0},
    "physio-34-0010": {"k": "curve", "x": [0, 100], "f": "Hb*1.34*X/100+0.3", "xl": L("saturation (%)", "saturation (%)", "Sättigung (%)"), "yl": L("contenu en O₂ (mL/dL)", "O₂ content (mL/dL)", "O₂-Gehalt (mL/dL)"), "mx": "Sa", "my": "ans", "ymin": 0},
    "biochimie-weinman-01-0033": {"k": "curve", "x": [0, "max2(ans*1.3,Kd*4)"], "f": "100*X/(Kd+X)", "xl": L("[ligand libre] (µM)", "[free ligand] (µM)", "[freier Ligand] (µM)"), "yl": L("sites occupés (%)", "sites occupied (%)", "besetzte Stellen (%)"), "mx": "ans", "my": "Y", "ymin": 0, "ymax": 100},
    # --- sound level, ventilation
    "biophysique-11-0011": {"k": "curve", "x": ["d1", "d2*1.3"], "f": "S_-20*log(X/d1)", "xl": L("distance (m)", "distance (m)", "Entfernung (m)"), "yl": L("niveau (dB)", "level (dB)", "Pegel (dB)"), "mx": "d2", "my": "ans", "xlog": True},
    "biophysique-11-0010": {"k": "curve", "x": [1, "n*1.5"], "f": "S_+10*log(X)", "xl": L("nombre de haut-parleurs", "number of loudspeakers", "Anzahl Lautsprecher"), "yl": L("niveau (dB)", "level (dB)", "Pegel (dB)"), "mx": "n", "my": "ans"},
    "physio-41-0022": {"k": "curve", "x": [1.5, 10], "f": "40*v1/X", "xl": L("ventilation alvéolaire (L/min)", "alveolar ventilation (L/min)", "alveoläre Ventilation (L/min)"), "yl": L("PaCO₂ (mmHg)", "PaCO₂ (mmHg)", "PaCO₂ (mmHg)"), "mx": "v2", "my": "ans", "ymin": 0, "ymax": 120, "ref": ["v1", "40"]},
    # --- scales
    "biophysique-11-0009": {"k": "scale", "min": 0, "max": 130, "v": "ans", "unit": "dB", "ticks": DB},
    "physio-05-0023": {"k": "scale", "min": 6.8, "max": 7.8, "v": "ans", "zones": PH_Z, "unit": "pH"},
    "physio-02-0026": {"k": "scale", "min": 6.8, "max": 7.8, "v": "pH", "zones": PH_Z, "unit": "pH"},
    "physio-41-0003": {"k": "scale", "min": 6.8, "max": 7.8, "v": "pH", "zones": PH_Z, "unit": "pH"},
    "biophysique-22-0031": {"k": "scale", "min": -1000, "max": 1000, "v": "ans", "unit": "UH", "ticks": HU},
    "biophysique-22-0032": {"k": "scale", "min": -1000, "max": 1600, "v": "H", "unit": "UH", "ticks": HU},
    # --- stacked bars
    "physio-28-0007": {"k": "stack", "parts": [[L("VTS", "ESV", "ESV"), "b"], [L("VES (éjecté)", "SV (ejected)", "SV (ausgeworfen)"), "a-b"]], "total": L("VTD", "EDV", "EDV"), "unit": "mL"},
    "physio-34-0001": {"k": "stack", "parts": [[L("espace mort", "dead space", "Totraum"), "VD"], [L("part alvéolaire", "alveolar part", "alveolärer Anteil"), "VT-VD"]], "total": L("volume courant", "tidal volume", "Atemzugvolumen"), "unit": "L"},
    "physio-33-0033": {"k": "stack", "parts": [[L("CRF", "FRC", "FRC"), "CRF"], [L("VT", "VT", "VT"), "VT"], [L("VRI", "IRV", "IRV"), "VRI"]], "total": L("CPT", "TLC", "TLK"), "unit": "L"},
    # --- ionogram
    "paces-qcm-20-0039": {"k": "gamble", "cat": [["Na⁺", "Na"], ["K⁺", "K"]], "an": [["Cl⁻", "Cl"], ["HCO₃⁻", "H"]]},
    "paces-qcm-21-0063": {"k": "gamble", "cat": [["Na⁺", "Na"], ["K⁺", "K"]], "an": [["Cl⁻", "Cl"], ["HCO₃⁻", "H"]]},
    "physio-41-0044": {"k": "gamble", "cat": [["Na⁺", "Na"]], "an": [["Cl⁻", "Cl"], ["HCO₃⁻", "H"]]},
    # --- 2 × 2 tables (per 1 000 people)
    "paces-qcm-26-0006": {"k": "t22", "vp": "1000*p/100*Se", "fn": "1000*p/100*(1-Se)", "fp": "1000*(1-p/100)*(1-Sp)", "vn": "1000*(1-p/100)*Sp", "hl": "vpn"},
    "paces-qcm-48-0008": {"k": "t22", "vp": "VP", "fn": "N-VP", "hl": "se"},
}

# max2(a,b) is written out for the shared grammar (no max function there)
def expand(e):
    e = str(e)
    while "max2(" in e:
        i = e.index("max2("); j, depth = i + 5, 1
        while depth:
            depth += {"(": 1, ")": -1}.get(e[j], 0); j += 1
        a, b = split_top(e[i + 5:j - 1])
        e = e[:i] + f"(({a})+({b})+abs(({a})-({b})))/2" + e[j:]
    return e


def split_top(s):
    depth = 0
    for k, c in enumerate(s):
        depth += {"(": 1, ")": -1}.get(c, 0)
        if c == "," and depth == 0:
            return s[:k], s[k + 1:]
    raise ValueError(s)


EXPR_KEYS = ("f", "f2", "mx", "my", "ph", "h", "p", "be", "line", "v", "vp", "fp", "fn", "vn", "halves")


def norm(spec):
    out = {}
    for k, v in spec.items():
        if k in EXPR_KEYS: out[k] = expand(v)
        elif k == "x": out[k] = [expand(a) for a in v]
        elif k in ("parts", "cat", "an"): out[k] = [[a, expand(b)] for a, b in v]
        elif k == "ref": out[k] = [expand(a) for a in v]
        else: out[k] = v
    return out


def main():
    items = {}
    for f in os.listdir(os.path.join(ROOT, "data", "items")):
        for it in json.load(open(os.path.join(ROOT, "data", "items", f), encoding="utf-8")):
            items[it["id"]] = it
    out, bad = {}, 0
    for iid, spec in S.items():
        it = items.get(iid)
        if not it or "gen" not in it:
            print("✗ not a fresh-number calc:", iid); bad += 1; continue
        sp = norm(spec); out[iid] = sp
        v = {n: s["v"] for n, s in it["gen"]["vars"].items()}
        v["ans"] = calcgen.evaluate(it["gen"]["expr"], v)
        try:
            for k in EXPR_KEYS:
                if k in sp and k not in ("f", "f2"): calcgen.evaluate(sp[k], v)
            for e in sp.get("x", []) + sp.get("ref", []): calcgen.evaluate(e, v)
            for _, e in sp.get("parts", []) + sp.get("cat", []) + sp.get("an", []): calcgen.evaluate(e, v)
            for k in ("f", "f2"):
                if k in sp:
                    lo = calcgen.evaluate(sp["x"][0], v); hi = calcgen.evaluate(sp["x"][1], v)
                    for t in (lo, (lo + hi) / 2, hi): calcgen.evaluate(sp[k], {**v, "X": t})
        except Exception as e:
            print("✗", iid, e); bad += 1
    json.dump(out, open(os.path.join(ROOT, "content", "calc_sketches.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(out)} sketches written, {bad} problem(s)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
