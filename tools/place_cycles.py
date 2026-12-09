#!/usr/bin/env python3
"""Add cycle diagrams for key cycles that the chapters describe in text but did not draw.

    python3 tools/place_cycles.py      # idempotent: skipped if the section already has a cycle with that title

Each cycle goes right after the first block of the section matching its hint (after the next block if
that is a sub-heading). Step wording follows the chapter's own terms and figures. All cycles can be replayed
step by step in the app ("Pas à pas").
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda fr, en, de: {"fr": fr, "en": en, "de": de}

CARDIAC = {"t": "cycle", "title": L("Le cycle cardiaque en 5 phases (cœur gauche)", "The cardiac cycle in 5 phases (left heart)", "Der Herzzyklus in 5 Phasen (linkes Herz)"), "steps": [
    L("Remplissage passif : valves AV ouvertes, le sang veineux remplit les ventricules", "Passive filling: AV valves open, venous blood fills the ventricles", "Passive Füllung: AV-Klappen offen, venöses Blut füllt die Ventrikel"),
    L("Systole atriale : +10 à 20 % de remplissage → volume télédiastolique (VTD)", "Atrial systole: +10–20 % filling → end-diastolic volume (EDV)", "Vorhofsystole: +10–20 % Füllung → enddiastolisches Volumen (EDV)"),
    L("Contraction isovolumique : valves AV fermées (B1), toutes les valves closes, la pression monte", "Isovolumic contraction: AV valves close (S1), all valves shut, pressure rises", "Isovolumetrische Kontraktion: AV-Klappen schließen (1. Herzton), alle Klappen zu, Druck steigt"),
    L("Éjection : P ventricule > P aorte, valves sigmoïdes ouvertes, sortie du VES", "Ejection: ventricular P > aortic P, semilunar valves open, stroke volume leaves", "Austreibung: Ventrikeldruck > Aortendruck, Taschenklappen offen, Schlagvolumen wird ausgeworfen"),
    L("Relaxation isovolumique : valves sigmoïdes fermées (B2), la pression chute jusqu’à rouvrir les valves AV", "Isovolumic relaxation: semilunar valves close (S2), pressure falls until the AV valves reopen", "Isovolumetrische Relaxation: Taschenklappen schließen (2. Herzton), Druck fällt, bis die AV-Klappen wieder öffnen"),
]}

MENSTRUAL = {"t": "cycle", "title": L("Le cycle menstruel (≈ 28 jours)", "The menstrual cycle (≈ 28 days)", "Der Menstruationszyklus (≈ 28 Tage)"), "steps": [
    L("Règles (J1–J5) : chute de la progestérone, desquamation de l’endomètre", "Menses (D1–D5): progesterone falls, the endometrium is shed", "Menstruation (T1–T5): Progesteronabfall, Abstoßung des Endometriums"),
    L("Phase folliculaire : FSH → follicule dominant → estradiol (E2) ↑, l’endomètre prolifère", "Follicular phase: FSH → dominant follicle → oestradiol (E2) ↑, the endometrium proliferates", "Follikelphase: FSH → dominanter Follikel → Östradiol (E2) ↑, das Endometrium proliferiert"),
    L("Pic de LH (rétrocontrôle positif de l’E2) → ovulation vers J14", "LH surge (positive feedback by E2) → ovulation around D14", "LH-Peak (positive Rückkopplung durch E2) → Ovulation um T14"),
    L("Phase lutéale : corps jaune → progestérone (P4), endomètre sécrétoire, température ↑", "Luteal phase: corpus luteum → progesterone (P4), secretory endometrium, temperature ↑", "Lutealphase: Gelbkörper → Progesteron (P4), sekretorisches Endometrium, Temperatur ↑"),
    L("Sans fécondation : lutéolyse, P4 et E2 chutent, la FSH remonte → nouvelles règles", "No fertilisation: luteolysis, P4 and E2 fall, FSH rises → next menses", "Keine Befruchtung: Luteolyse, P4 und E2 fallen, FSH steigt → nächste Menstruation"),
]}

OVARIAN = {"t": "cycle", "title": L("La boucle hormonale du cycle ovarien", "The hormonal loop of the ovarian cycle", "Der Hormonkreislauf des Ovarialzyklus"), "steps": [
    L("La FSH, remontée en fin de cycle précédent, recrute une cohorte de follicules", "FSH, risen at the end of the previous cycle, recruits a cohort of follicles", "FSH, am Ende des vorigen Zyklus angestiegen, rekrutiert eine Follikelkohorte"),
    L("Sélection du follicule dominant ; E2 et inhibine B ↑ → FSH ↓ (rétrocontrôle négatif)", "Dominant follicle selected; E2 and inhibin B ↑ → FSH ↓ (negative feedback)", "Auswahl des dominanten Follikels; E2 und Inhibin B ↑ → FSH ↓ (negative Rückkopplung)"),
    L("E2 > ≈ 200 pg/mL pendant 36 à 48 h → rétrocontrôle positif : pic de LH", "E2 > ≈ 200 pg/mL for 36–48 h → positive feedback: LH surge", "E2 > ≈ 200 pg/ml für 36–48 h → positive Rückkopplung: LH-Peak"),
    L("Ovulation ≈ 32 à 36 h après le début du pic ; ovocyte II bloqué en métaphase II", "Ovulation ≈ 32–36 h after the surge begins; secondary oocyte arrested in metaphase II", "Ovulation ≈ 32–36 h nach Beginn des Peaks; sekundäre Oozyte in Metaphase II arretiert"),
    L("Corps jaune : progestérone, E2 et inhibine A → FSH et LH restent basses", "Corpus luteum: progesterone, E2 and inhibin A → FSH and LH stay low", "Gelbkörper: Progesteron, E2 und Inhibin A → FSH und LH bleiben niedrig"),
    L("Sans grossesse : lutéolyse, les hormones chutent, la FSH remonte → nouveau cycle", "No pregnancy: luteolysis, hormones fall, FSH rises → new cycle", "Keine Schwangerschaft: Luteolyse, Hormone fallen, FSH steigt → neuer Zyklus"),
]}

KREBS = {"t": "cycle", "title": L("Le cycle de Krebs (matrice mitochondriale)", "The Krebs cycle (mitochondrial matrix)", "Der Citratzyklus (Mitochondrienmatrix)"), "steps": [
    L("Acétyl-CoA (2C) + oxaloacétate (4C) → citrate (6C) — citrate synthase", "Acetyl-CoA (2C) + oxaloacetate (4C) → citrate (6C) — citrate synthase", "Acetyl-CoA (2C) + Oxalacetat (4C) → Citrat (6C) — Citrat-Synthase"),
    L("Citrate → isocitrate (aconitase)", "Citrate → isocitrate (aconitase)", "Citrat → Isocitrat (Aconitase)"),
    L("Isocitrate → α-cétoglutarate (5C) + CO₂ + NADH", "Isocitrate → α-ketoglutarate (5C) + CO₂ + NADH", "Isocitrat → α-Ketoglutarat (5C) + CO₂ + NADH"),
    L("α-Cétoglutarate → succinyl-CoA (4C) + CO₂ + NADH", "α-Ketoglutarate → succinyl-CoA (4C) + CO₂ + NADH", "α-Ketoglutarat → Succinyl-CoA (4C) + CO₂ + NADH"),
    L("Succinyl-CoA → succinate + GTP", "Succinyl-CoA → succinate + GTP", "Succinyl-CoA → Succinat + GTP"),
    L("Succinate → fumarate + FADH₂ (succinate déshydrogénase = complexe II)", "Succinate → fumarate + FADH₂ (succinate dehydrogenase = complex II)", "Succinat → Fumarat + FADH₂ (Succinat-Dehydrogenase = Komplex II)"),
    L("Fumarate + H₂O → malate", "Fumarate + H₂O → malate", "Fumarat + H₂O → Malat"),
    L("Malate → oxaloacétate + NADH : prêt pour un nouveau tour", "Malate → oxaloacetate + NADH: ready for another turn", "Malat → Oxalacetat + NADH: bereit für die nächste Runde"),
]}

CORI = {"t": "cycle", "title": L("Le cycle de Cori (lactate ↔ glucose)", "The Cori cycle (lactate ↔ glucose)", "Der Cori-Zyklus (Lactat ↔ Glucose)"), "steps": [
    L("Muscle en effort intense : glycolyse anaérobie, glucose → 2 lactate (+ 2 ATP)", "Muscle in intense exercise: anaerobic glycolysis, glucose → 2 lactate (+ 2 ATP)", "Muskel bei intensiver Belastung: anaerobe Glykolyse, Glucose → 2 Lactat (+ 2 ATP)"),
    L("Le lactate passe dans le sang et gagne le foie", "Lactate enters the blood and reaches the liver", "Lactat gelangt ins Blut und zur Leber"),
    L("Foie : lactate → pyruvate → glucose par néoglucogenèse (coût : 6 ATP)", "Liver: lactate → pyruvate → glucose by gluconeogenesis (cost: 6 ATP)", "Leber: Lactat → Pyruvat → Glucose durch Gluconeogenese (Kosten: 6 ATP)"),
    L("Le glucose repart vers le muscle par le sang", "Glucose travels back to the muscle in the blood", "Glucose gelangt über das Blut zurück zum Muskel"),
]}

AP = {"t": "cycle", "title": L("Le potentiel d’action, phase par phase", "The action potential, phase by phase", "Das Aktionspotenzial, Phase für Phase"), "steps": [
    L("Repos ≈ −70 mV : canaux Na⁺ voltage-dépendants fermés mais activables", "Rest ≈ −70 mV: voltage-gated Na⁺ channels closed but ready to open", "Ruhe ≈ −70 mV: spannungsgesteuerte Na⁺-Kanäle geschlossen, aber aktivierbar"),
    L("Seuil franchi : les canaux Na⁺ s’ouvrent, le Na⁺ entre massivement", "Threshold crossed: Na⁺ channels open, Na⁺ rushes in", "Schwelle überschritten: Na⁺-Kanäle öffnen, Na⁺ strömt massiv ein"),
    L("Dépolarisation : le potentiel s’inverse jusqu’à ≈ +30 mV", "Depolarisation: the potential reverses to ≈ +30 mV", "Depolarisation: Das Potenzial kehrt sich bis ≈ +30 mV um"),
    L("Repolarisation : canaux Na⁺ inactivés, canaux K⁺ ouverts, le K⁺ sort", "Repolarisation: Na⁺ channels inactivated, K⁺ channels open, K⁺ leaves", "Repolarisation: Na⁺-Kanäle inaktiviert, K⁺-Kanäle offen, K⁺ strömt aus"),
    L("Hyperpolarisation : des canaux K⁺ lents restent ouverts ; période réfractaire relative", "Hyperpolarisation: slow K⁺ channels stay open; relative refractory period", "Hyperpolarisation: Langsame K⁺-Kanäle bleiben offen; relative Refraktärzeit"),
    L("Retour au repos ; la Na⁺/K⁺-ATPase entretient les gradients", "Back to rest; the Na⁺/K⁺-ATPase maintains the gradients", "Zurück zur Ruhe; die Na⁺/K⁺-ATPase erhält die Gradienten"),
]}

# (document id, section index, cycle, hint regex for where to insert)
PLACES = [
    ("physio-28", 2, CARDIAC, r"valves AV se ferment|valves AV"),
    ("embryologie-fiche-01-introduction-et-fecondation", 10, MENSTRUAL, r"phase lutéale"),
    ("paces-qcm-10", 14, MENSTRUAL, r"200 pg/mL|pic"),
    ("physio-ch48", 8, OVARIAN, r"corps jaune"),
    ("paces-qcm-05", 11, KREBS, r"cycle de Krebs"),
    ("paces-qcm-05", 11, CORI, r"lactate déshydrogénase"),
    ("physio-38", 1, CORI, r"reconverti en glucose"),
    ("paces-qcm-18", 3, AP, r"Seuil franchi"),
]


def main():
    added = 0
    for doc, si, cyc, hint in PLACES:
        path = os.path.join(ROOT, "content", "docs", doc + ".json")
        d = json.load(open(path, encoding="utf-8"))
        blocks = d["lesson"]["sections"][si]["blocks"]
        if any(b.get("t") == "cycle" and b.get("title", {}).get("fr") == cyc["title"]["fr"] for b in blocks):
            continue
        rx = re.compile(hint, re.I)
        at = next((j for j, b in enumerate(blocks) if rx.search(json.dumps(b, ensure_ascii=False))), None)
        if at is None:
            at = max(j for j, b in enumerate(blocks) if b.get("t") == "p")
        if blocks[at].get("t") == "h" and at + 1 < len(blocks):
            at += 1
        blocks.insert(at + 1, json.loads(json.dumps(cyc)))
        open(path, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
        print(f"+ {doc} §{si} → «{cyc['title']['fr']}» after block {at} ({blocks[at]['t']})")
        added += 1
    print(f"{added} cycle(s) added")


if __name__ == "__main__":
    main()
