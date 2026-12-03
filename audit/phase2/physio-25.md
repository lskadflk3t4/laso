# physio-25
checked: 56 items solved independently (38 qcm/tf + 7 calc answers + 6 order + 5 match; 4 cards read against the source), 7 calcs recomputed (+2 new calcs), plus the lesson's worked numbers (O₂ dissolved 0.225 × 13.33, 250/3 L/min, 15 × 1.34 × 0.97 + 0.3, anaemia example, CO₂ dissolved 5.3/6.12 × 0.526, CO₂ sums 49/54, kPa↔mmHg pairs, 2²⁰, iron shares)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my independent answers)

## Calculation fixes
- none (0002, 0006, 0020, 0026, 0027, 0033, 0037 recomputed with Python: answers, tolerances, units and step numbers correct)

## Content fixes (lesson / keypoints / explanations vs source)
- §3 table, lymphocyte row: B cells "mûrissent dans les tissus lymphoïdes" → "mûrissent dans la moelle osseuse puis gagnent les tissus lymphoïdes" (book contradicts itself; erratum).
- §3 paragraph on large lymphocytes: "sont des lymphocytes B activés, les plasmocytes" → activated lymphocytes or NK cells; plasma cells stay mostly in marrow/lymphoid tissue (erratum).
- §3 platelet α granules: "facteur V et un autre facteur de la coagulation" → "facteurs V et XIII" (Phase 1 had silently dodged the book's "XII"; erratum added).
- §4 EPO source: "probablement par l'endothélium des capillaires péritubulaires" → peritubular fibroblast-like interstitial cells (erratum; from memory, not verified online).
- §4 B12 paragraph and §8 anaemia paragraph/table: "anémie pernicieuse" now reserved for lack of intrinsic factor; general term "anémie mégaloblastique"; "mégaloblastes > 110 fL" → "souvent > 110 fL dans les formes mégaloblastiques" (erratum).
- §4 maturation table, monocyte row: "(après ≈ 8 h de circulation)" → "(après environ 1 à 3 jours de circulation)" (book gives 2 days and 8 h in two places; erratum; 1–3 days from memory).
- §7 carbamino paragraph: "(de l'ordre d'un tiers selon le texte source)" → "Environ un tiers du CO₂ capté … (1,5 des ≈ 5 mL/dL échangés)" — the book's "one third" is consistent with its own arterial/venous table once read as a share of the CO₂ exchanged.
- §9 serum: "(= plasma sans facteurs de coagulation)" → "(= plasma privé de fibrinogène et des facteurs consommés)" (erratum).
- §10 vWF paragraph: "temps de saignement allongé, comme dans les hémophilies" → bleeding time normal in haemophilia, clotting time prolonged (erratum; general knowledge).
- §11 transfusion reaction: "l'excès de bilirubine altère la filtration glomérulaire" → free Hb and hypotension damage the kidney (erratum; general knowledge).
- svg "Courbe de dissociation de l'oxyhémoglobine": x-axis was not to scale (arterial point drawn at ≈ 120–140 mmHg relative to the P50 and venous points). Arterial point moved onto the curve at 100 mmHg, P50 guide lines moved to where the curve crosses 50 %, venous point put on the curve, tick "100" added.
- svg "Effet Haldane": points a and v did not sit on their curves (a floated between the two curves). a now on the oxygenated curve, v on the deoxygenated curve.
- Item 0039 (match): right side of "Anémie pernicieuse" BEFORE "Manque de B12 → grandes hématies (mégaloblastes)" → AFTER "Défaut de facteur intrinsèque → carence en B12 → très grandes hématies". Pairing unchanged.
- Derived notes added to explanations (derived: true kept): 0002, 0006, 0020, 0026, 0027, 0033, 0037 (original numerical examples); 0004 (free-fraction option), 0031 (no cooperativity / hyperbolic curve).

## Translation fixes
- none (fr/en/de compared by script for numbers, arrows and symbols over lesson, keypoints and items, and read for the blocks edited; only German "AB0/0" notation and ordinals differ, which is correct)

## Coverage (items added: id — topic)
- 0061 — distribution of the 5 L blood volume, plasma ≈ 4 % of body mass (qcm)
- 0062 — diapedesis vs chemotaxis (tf)
- 0063 — vitamin B12, intrinsic factor, strict meaning of pernicious anaemia (qcm, linked to erratum, derived)
- 0064 — cyanosis threshold 5 g/dL deoxyhaemoglobin (tf)
- 0065 — carbamino share of the CO₂ exchanged, 1.5/5 = 30 % (calc, derived)
- 0066 — O₂ delivery = arterial content × cardiac output, 18 mL/dL × 6 L/min = 1080 mL/min (calc, derived)
- 0067 — calcium in clotting, citrate/EDTA, no bleeding from hypocalcaemia in vivo (qcm)
- 0068 — protein C / thrombomodulin / protein S / TFPI (qcm, linked to erratum)
- 0069 — bleeding time normal in haemophilia (tf, linked to erratum, derived)
- 0070 — group O Rh−: antigens, antibodies, universal donor, 15 % Rh− (qcm, linked to erratum)
- 0071 — deep vein thrombosis and pulmonary embolism (qcm)
- 0072 — megakaryocytes against the marrow sinuses (tf)
All original: the chapter prints no QCMs or exercises (self-test is online only). 0065 uses the chapter's arterial/venous CO₂ figures for a calculation the book does not do.

## Errata added (where — error — correct version)
- §25.2 acute renal failure — "créatine" raised in plasma — creatinine (error). Watch line confirmed.
- §25.3 platelet α granules — factors V and XII — V and XIII, as the book itself says in §25.8 (inconsistency). Watch line confirmed.
- §25.3 vs §25.4 B-cell maturation — lymphoid tissues (§25.3) vs bone marrow (§25.4) — bone marrow (inconsistency).
- §25.3 large lymphocytes — said to be activated B cells = plasma cells — plasma cells are nearly absent from normal blood; large circulating lymphocytes are activated lymphocytes/NK cells (imprecise; general knowledge).
- §25.4 red marrow — 1.5 kg said to be 3.5–3.6 % of body weight — 1.5/70 ≈ 2 % (inconsistency). Watch line confirmed.
- §25.4 EPO source — "probably" peritubular capillary endothelium — peritubular fibroblast-like interstitial cells (imprecise/outdated; from memory).
- §25.4 and §25.7 pernicious anaemia — any B12 or folate macrocytosis called pernicious, circulating cells called megaloblasts — megaloblastic anaemia in general; pernicious = intrinsic-factor deficiency; megaloblasts are marrow precursors (imprecise). Watch line confirmed.
- §25.3 vs §25.4 monocytes — reach tissues "within 2 days" vs circulate "about 8 hours" (inconsistency). Watch line confirmed. Current estimate 1–3 days given from memory.
- §25.6 summaries / key-terms list — "Bohr effect" extended to 2,3-DPG and temperature — Bohr = CO₂/H⁺ only (imprecise). Watch line confirmed.
- §25.8 clot retraction — serum = plasma without the clotting factors — plasma without fibrinogen and consumed factors (imprecise).
- §25.8 endogenous anticoagulants list — protein C inhibits Va and VIIa — Va and VIIIa (book text and fig. 25.20 legend) (inconsistency). Watch line confirmed.
- §25.8 von Willebrand disease — bleeding time prolonged "like haemophilia A and B" — bleeding time is normal in haemophilia (imprecise; general knowledge).
- §25.9 transfusion reaction — excess bilirubin impairs glomerular filtration — renal injury is due to free Hb and hypotension (imprecise; general knowledge, from memory).
- §25.9 ABO text — group O has "neither antigen nor anti-A and anti-B antibodies" — O has both antibodies, as in the book's Table 25.5 (error).
- Key-terms list, blood groups — incompatible blood agglutinates the recipient's red cells — mainly the transfused (donor) cells, as §25.9 says (inconsistency).

## Watch-list lines rejected (reason)
- §25.3 eosinophils 1–5 % (text) vs 1–6 % (Table 25.2): two rounded approximate ranges, not meaning-changing; lesson keeps 1–5 %.
- §25.6 carbamino "about one third" vs 2.3/49 mL/dL: not an inconsistency — the third refers to CO₂ taken up in the tissues, and the book's own figures give (3.8 − 2.3)/(54 − 49) = 30 %. Lesson text now says so; new calc 0065.

## Open questions (location — options — recommendation)
- §25.8 heparin as an endothelial anticoagulant "present in plasma and on endothelial cells" (lesson §10 repeats it): strictly the endothelial surface carries heparan sulfate; heparin itself comes from mast cells. Options: add an "imprecise" erratum / leave. Recommendation: leave (common textbook simplification).
- §25.8 scurvy explained by "lack of adhesion between endothelial cells" (lesson repeats "mauvaise cohésion endothéliale"): the accepted mechanism is defective collagen synthesis. Options: erratum / leave. Recommendation: add a short "imprecise" erratum in a later pass if wanted; not done because the book's wording is an older but not strictly wrong description.
- §25.7 sickle-cell P50 "≥ 50 mmHg" (lesson and item 0040 why[1]): direction (right shift) is correct, the figure looks high (values around 30–45 mmHg are usually quoted). Could not settle from the source. Recommendation: leave.
- §25.6 CO half-life: the book's "about 4 h at ambient pressure" is ambiguous (room air vs 100 % O₂ at 1 atm); the lesson reads it as room air, which matches usual figures. Recommendation: leave.
- §25.2 table: fasting glucose range 2.9–4.8 mmol/L with mean 4.5 looks low/odd (usual 3.9–5.5); the lesson only uses ≈ 4.5. Recommendation: leave.
- Lesson §6 exam callout reuses the book's anaemia example value (Hb 7.5 g/dL → ≈ 10 mL/dL) as teaching text (no item uses it). Recommendation: leave.
- No online verification was done; all corrections beyond the book's own internal contradictions are standard physiology/haematology stated from memory.

## Third pass (blind solve of all new/reworded items)
solved: 13 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
