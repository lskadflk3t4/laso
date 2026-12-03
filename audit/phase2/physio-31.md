# physio-31
checked: 32 items solved independently before looking at the keys (11 qcm judged option by option, 10 tf, 4 match and 1 order solved from a shuffled print, 6 calc) + 3 cards read against the source; 6 calcs recomputed in Python (plus lesson numbers: Starling worked example +3.7 / +0.7 / Pc = 0, all kPa↔mmHg pairs, oncotic split 1.6 + 0.5 + 1.3, 0.5 mmol/l ↔ 1.3 kPa by van't Hoff, 0.1–0.2 % of 4000 l, albumin/glucose permeability ratio 6000, SVG coordinates of the filtration-pressure graph)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 21 qcm/tf keys, 6 calc answers, 4 match pairings and the order sequence matched my independent answers)

## Calculation fixes
- none in items (20 %; 12 mg/min; 2.9 kPa; −0.8 kPa; 6 l/j; 144.1 mmol/l [exact 144.06] all confirmed; tolerances and units fine).
- Lesson §5 worked example: Pf at Pc = 0 was taught as "de l'ordre de −1,5 kPa" (the book's figure); with the table's own values it is −1.3 kPa → text now "≈ −1,3 kPa avec les valeurs du tableau" + erratum callout (see errata 4).

## Content fixes (lesson / keypoints / explanations vs source)
- §3 scale "Surface capillaire par gramme": lung bar 35000 cm²/g (label "≈ 3–4 m²/g") → 3500 cm²/g (label "≈ 0,35 m²/g") + erratum callout (errata 1). Item 0010: prompt widened ("densité capillaire ou surface d'échange"), lung pair "≈ 3–4 m² de surface par gramme" → "≈ 3 500 cm² de surface par gramme, la plus grande", explanation mentions the book's figure. Pairing unchanged.
- §3 brain paragraph: "y sont transportés activement" → "franchissent l'endothélium grâce à des transporteurs spécifiques (diffusion facilitée par GLUT1 pour le glucose)" + erratum callout (errata 2). Item 0011 statement "transport actif/spécifique" → "transporteur spécifique", explanation extended; item 0006 why[4] "(transports actifs)" → "(transporteurs spécifiques)". Keys unchanged.
- §5 SVG "Pression nette de filtration le long d'un capillaire cutané": WRONG DRAWING — the Pc − Pi line ended at y = 150, i.e. below the dashed oncotic line (y = 125), showing absorption at the venular end and contradicting the caption and the text (+0.7 kPa). Redrawn to scale from the two tick labels (5.2 kPa at y = 50, 1.5 kPa at y = 125 → 2.2 kPa at y = 111); polygon adjusted, "2,2" tick added at the venular end, the "πp − πi" label moved under the dashed line.
- §5 gravity: lesson already said "debout immobile" (silent correction of the book's "au repos") → erratum callout added (errata 3).
- §6 oncotic pressure: "≈ 25 mmHg" → "≈ 26 mmHg" so that §5 table and §6 agree (3.5 kPa = 26.3 mmHg) + erratum callout (errata 8); item 0025 why[0] aligned.
- §7: lesson already said "chylifères" (silent correction of "lactates") → erratum callout added (errata 5). Last sentence "Le cerveau et la moelle n'ont pas de lymphatiques" → "Le tissu du cerveau et de la moelle ne contient pas de lymphatiques" + erratum callout on meningeal lymphatics (errata 7). Item 0031 statement was "Le cerveau possède un réseau lymphatique classique drainé vers les ganglions cervicaux" (ambiguous, since meningeal lymphatics do drain to cervical nodes) → reworded to "Le tissu du cerveau et de la moelle épinière contient des capillaires lymphatiques, comme la plupart des autres tissus" (still False); explanation mentions the 2015 finding.
- §9 medulla: "des cellules productrices d'anticorps et des macrophages" (silent correction) → "des plasmocytes (cellules qui sécrètent les anticorps) et des macrophages" + erratum callout (errata 6).
- Items 0013, 0014, 0017, 0018, 0023, 0026 (derived: true): added "Réponse déduite du cours (exemple chiffré original, pas de corrigé dans le livre)." (fr/en/de).
- Note: the source unit contains no QCMs or exercises (self-assessment is online only), so no item can mirror a book question; no originality rewrites needed. The worked Starling example in §5 uses the book's finger-capillary values as taught data; the calc items use their own numbers.

## Translation fixes
- §9 first paragraph (fr): "une artériole" vs en "an artery" / de "eine Arterie" / source "petite artère" → fr "une petite artère".
- Numbers compared automatically across fr/en/de for all 661 strings: no mismatch (only "ten"/"10" in one new erratum). German and English lesson text read in full against the French: medical terms agree.

## Coverage (items added: id — topic)
- physio-31-0036 — qcm: Fick's law of diffusion (area, gradient, molecular size, distance, passive)
- physio-31-0037 — calc: effective driving pressure with the reflection coefficient σ (own numbers → 1.4 kPa)
- physio-31-0038 — qcm: the three functions of the lymphatic system
- physio-31-0039 — calc: daily balance, share reabsorbed in the nodes vs efferent lymph (own numbers → 2 l/j)
- physio-31-0040 — qcm: lymph-node structure (hilum, afferents via capsule, plasma cells, size, swelling) — derived: true for the plasma-cell option
- physio-31-0041 — tf: passive exchange, venous concentration cannot fall below interstitial
- physio-31-0042 — qcm: red cells in capillaries (size, single file, umbrella shape)
- physio-31-0043 — card: probable role of vasomotion in tissue fluid balance
- All eight are original (source "gen"); the two new calcs were recomputed in Python.

## Errata added (where — error — correct version)
1. §31.3 — lung exchange surface "3 to 4 m² per gram" — ten times too large; ≈ 3500 cm²/g ≈ 0.35 m²/g (error). Basis: order-of-magnitude check (3–4 m²/g × a few hundred g of lung > 1000 m² vs a pulmonary capillary surface of the order of 100 m²) and the 3500 cm²/g figure of Levick's table, quoted from memory — NOT verified online. The neighbouring values (500 and 100 cm²/g) are consistent with that table.
2. §31.3 — glucose (with ions, amino acids) "actively transported" across brain endothelium — glucose crosses by GLUT1 facilitated diffusion, i.e. carrier-mediated but passive (imprecise; from memory, standard physiology).
3. §31.4 — toe capillary pressure ≈ 13 kPa "au repos" — it is the standing value; lying ≈ 4 kPa (error, translation slip). [watch-list, confirmed]
4. Box 31.3 — Pf ≈ −1.5 kPa when Pc = 0 — −1.3 kPa with the box's own Pi = −0.2 and πp − πi = 1.5 (inconsistency; recomputed). [watch-list, confirmed]
5. §31.5 — fat absorption via the "lactates" of the small intestine (twice) — lacteals / chylifères (error, mistranslation). [watch-list, confirmed]
6. §31.5 — medulla contains "macrophages sécrétant des anticorps" — antibodies are secreted by plasma cells (error). [watch-list, confirmed]
7. §31.5 — brain and spinal cord have no lymphatic drainage — true for the parenchyma but outdated: meningeal (dural) lymphatic vessels described in 2015 drain to the deep cervical nodes; glymphatic pathway (imprecise). Existence of the 2015 papers checked online (WebSearch: Louveau et al., "Structural and functional features of central nervous system lymphatic vessels", Nature 2015; Wikipedia "Meningeal lymphatic vessels"); the details given are from memory.
8. Box 31.2 vs box 31.3 — 3.5 kPa given as 25 mmHg in one box and 26 mmHg in the other — 3.5 kPa = 26.3 mmHg (inconsistency; recomputed).

## Watch-list lines rejected (reason)
- none (all four watch-list lines confirmed; the six derived.md lines 0013/0014/0017/0018/0023/0026 confirmed as own numeric examples and now stated in the explanations)

## Open questions (location — options — recommendation)
- Fig. 31.1 labels "34 cmH₂O (env. 330 Pa)" and "15 cmH₂O (env. 150 Pa)": the Pa equivalents are a factor 10 too small (34 cmH₂O ≈ 3.3 kPa), but they come from garbled figure text only → no erratum per the rules. The lesson SVG shows only the cmH₂O values. Recommendation: leave.
- Share of filtrate reabsorbed in lymph nodes: "half to two-thirds" (§31.4) vs "half" (§31.5, experimental). Lesson gives both in their places. Recommendation: leave, compatible approximations.
- §31.3 "outside the brain, solute exchange is entirely passive" while protein passage is attributed to vesicular transport (which needs cell energy): kept as the book's simplification (lesson and item 0006 option 4). Options: add an "imprecise" erratum / leave. Recommendation: leave.
- Germinal centres described as containing "memory B cells" (they are sites of B-cell proliferation and selection that generate memory and plasma cells): lesson and item 0035 follow the book. Recommendation: leave (acceptable first-year simplification).
- Erratum 1 relies on a remembered reference value; if the coordinator prefers, downgrade its kind from "error" to "imprecise" — the order-of-magnitude argument stands either way.

## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
