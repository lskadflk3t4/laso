# physio-36
checked: 29 items solved independently (21 qcm/tf/order/match solved blind with order steps and match right-hand sides shuffled; 4 cards + 2 calcs reviewed), plus the 7 added items re-solved; 3 calcs recomputed (0005, 0026, new 0032) plus every lesson number (6 L/min × 1440 = 8640 L → 86 mL at 10 ppm; 5.1 kPa ≈ 38 mmHg; 12.5 kPa ≈ 94 mmHg; 10.8 kPa ≈ 81 mmHg; 8 kPa = 60 mmHg; 7 kPa = 52.5 mmHg; 40 kPa ≈ 300 mmHg)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none for keys: every stored correct/answer/order matched my blind answers (the source has no answer key; its self-test is online only).
- physio-36-0020 (match: situation ↔ type of hypoxia): key unchanged in meaning, right-hand answers reworded because two were identical. BEFORE "Intoxication au cyanure" → "Histotoxique"; "Intoxication au monoxyde de carbone" → "Anémique"; "Mains exposées au froid" → "De stase"; "Ascension en haute altitude" → "Hypoxique"; "Hémorragie" → "Anémique". AFTER "Intoxication au cyanure" → "Histotoxique : enzymes oxydatives bloquées"; "Intoxication au monoxyde de carbone" → "Anémique : Hb occupée par un autre gaz"; "Mains exposées au froid" → "De stase : débit sanguin local ralenti"; "Ascension en haute altitude" → "Hypoxique : PO₂ inspirée basse"; "Hémorragie" → "Anémique : masse d'hémoglobine diminuée". Reason: duplicate right-hand answer "Anémique" made the match ambiguous (fr/en/de all updated).

## Calculation fixes
- none (0005 = 7 × 1440 × 2×10⁻⁶ L = 20.16 mL, tol 0.03; 0026 = 8 × 7.5 = 60 mmHg; lesson formula note 86 mL — all confirmed in Python)

## Content fixes (lesson / keypoints / explanations vs source)
- §3 BPCO paragraph: "VEMS inférieur à 70 % de la capacité vitale" → "rapport VEMS/CV (indice de Tiffeneau) inférieur à 70 %" (fr/en/de) + erratum callout; summary line updated the same way.
- §6 formula: "PaCO₂ > 7 kPa (≈ 52–55 mmHg)" (Phase 1 had blurred the book's mismatch) → "(≈ 52,5 mmHg)" + erratum callout showing the book's 55 mmHg.
- §6 SDRA paragraph: "plus de la moitié des cas sont mortels" → "mortalité élevée (≈ 35–45 % dans les grandes séries récentes ; le livre indique plus de la moitié)" + erratum callout; summary "mortalité > 50 %" → "mortalité élevée (≈ 40 %)"; keypoint 11 "souvent mortelle" → "à mortalité élevée". Verified online (LUNG SAFE, JAMA 2016: hospital mortality 40.0 %; 34.9 / 40.3 / 46.1 % mild/moderate/severe).
- §5 hypoxia: two erratum callouts added (definition of hypoxia; O₂-therapy summary vs hyperbaric O₂ for CO), teaching text already correct.
- Derived clause ("Réponse déduite du cours (pas de corrigé dans le livre).", fr/en/de) appended to the explanation of the 3 items already marked derived (0005, 0016, 0025).

## Translation fixes
- none (whole lesson, keypoints and all items read in fr/en/de; meaning, numbers and medical terms agree — e.g. Stauungshypoxie, periziliäre Schicht, Lippenbremse, Tiffeneau-Index)

## Coverage (items added: id — topic)
- physio-36-0030 — qcm: dyspnoea (subjective, can be physiological) and the three families of ventilatory disorders
- physio-36-0031 — qcm: oxygen therapy (hypoxic hypoxia, newborn ≈ 40 kPa limit, hyperbaric dissolved O₂, central vs peripheral cyanosis)
- physio-36-0032 — calc: PaCO₂ 58 mmHg → 7.73 kPa vs 7 kPa threshold (own numbers, derived)
- physio-36-0033 — qcm: COPD components, FEV₁/VC < 0.7 criterion, PEF, ipratropium, infection prevention (derived; reinforces erratum)
- physio-36-0034 — tf: mucociliary clearance of radiolabelled particles within ~24 h
- physio-36-0035 — qcm: normal arterial blood gases, age decline of PaO₂, PaO₂ depends on inspired PO₂, 8 kPa threshold
- physio-36-0036 — tf: untreated chronic asthma → irreversible obstruction

## Errata added (where — error — correct version)
- §36.3 BPCO — FEV₁ "well below normal, i.e. < 70 % of VC" — the 70 % cut-off is the FEV₁/VC (Tiffeneau) ratio after bronchodilator; FEV₁ % predicted grades severity [imprecise; watch list confirmed; from memory]
- §36.5 diagnostic criteria — PaCO₂ > 7 kPa given as 55 mmHg — 7 kPa ≈ 52.5 mmHg (55 mmHg ≈ 7.3 kPa); many references use 50 mmHg ≈ 6.7 kPa [inconsistency; watch list confirmed; 50 mmHg/6.7 kPa threshold verified online (Wikipedia "Respiratory failure")]
- §36.5 SDRA — more than half of cases fatal — ≈ 40 % hospital mortality (LUNG SAFE 2016, 35–46 % by severity) [imprecise/outdated; verified online]
- §36.4 summary — O₂ of no benefit in non-hypoxic hypoxias — contradicts the chapter's own hyperbaric O₂ for CO poisoning (anaemic hypoxia); high-concentration O₂ is the key CO treatment [inconsistency]
- §36.4 summary — hypoxia defined as "reduction of PO₂" — true only for hypoxic hypoxia; PaO₂ normal in anaemic/stagnant, venous PO₂ high in histotoxic [imprecise]

## Watch-list lines rejected (reason)
- none (both physio-36 lines confirmed)

## Open questions (location — options — recommendation)
- §36.3 mucoviscidose — the book says Na⁺ and Cl⁻ secretion are reduced; the classic airway model stresses reduced Cl⁻ secretion plus Na⁺ hyper-absorption (ENaC) — options: leave / add erratum — recommendation: leave (Na⁺ does follow Cl⁻ paracellularly, so not clearly wrong at this level).
- §36.3 asthme — the book keeps vital capacity "normal" during an attack; in severe attacks VC is often reduced as RV rises — recommendation: leave (book statement is a reasonable simplification; lesson and item 0007 follow it).
- §36.3 emphysème/BPCO comparison table — shows FEV₁/PEF "↓" vs "↓↓" in asthma attack, which may suggest COPD is milder; the book says COPD FEV₁ is "markedly" low — recommendation: optional tweak to "↓ (durable)", left unchanged as not a factual error.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
