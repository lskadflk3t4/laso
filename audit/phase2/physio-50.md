# physio-50
checked: 60 items solved independently (28 qcm, 11 tf, 6 order, 7 match blind with shuffled steps/right-hand sides, 4 cards read against source → all stored qcm/tf keys and all order/match sequences reproduced; 0049 was ambiguous, see below), 4 calcs recomputed in Python (plus lesson numbers: 2¹⁰ = 1024, bone blood-flow units vs 12 % of cardiac output, 5–7 %/week vs 5–20 %/year, growth-spurt arithmetic)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- physio-50-0040 (tf, corticosteroids and growth): statement "Une corticothérapie prolongée chez l'enfant accélère la maturation squelettique et réduit ainsi le potentiel de croissance." with key `true` → statement rewritten in place as "Un excès prolongé de corticoïdes chez l'enfant (syndrome de Cushing, corticothérapie au long cours) freine la croissance." (key stays `true`). Reason: the old true key encoded the book's claim, which is wrong for steroid therapy (prolonged exogenous corticosteroids delay rather than advance bone age; see erratum 11). Explanation now states the book's version and the correction (fr/en/de).
- physio-50-0049 (match, tissue ↔ growth category): no key change, but as stored the right-hand sides "Renouvellement continu" (intestinal epithelium) and "Renouvellement à partir d'une zone germinative" (blood) were equivalent, so both tissues could go with either. Rewritten in place: prompt "…sa caractéristique de croissance"; pairs now CNS neurons → non-regenerating, division stops very early; intestinal epithelium → continuous renewal of short-lived cells (enterocytes); liver → stable cells, regeneration after injury; red bone marrow (was "Sang") → germinal zone that constantly produces blood cells. Explanation updated.
- No other disagreements.

## Calculation fixes
- none. 0009: 1200/0.99 − 1200 = 12.12 g (stored 12.1, tol 0.03 ✓); 0026: 0.10 × 11 × 3 = 3.3 kg ✓; 0044: 178 − 167 = 11 cm ✓; 0053: 2¹² = 4096 ✓. Units and tolerances fine.
- Lesson: 2¹⁰ = 1024 ✓. Book's bone blood flow recomputed: 2–3 ml/100 g/min × 10–12 kg = 200–360 ml/min = 4–7 % of 5 L/min (book says 12 %); per 100 mg it would be ≈ 200 L/min → erratum 2.

## Content fixes (lesson / keypoints / explanations vs source)
- §2 long bone paragraph: "L'os s'allonge par dépôt de cartilage neuf du côté métaphysaire…" (copied the book's slip; contradicted §5 of the lesson) → cartilage is produced in the plate and replaced by bone on the metaphyseal side (fr/en/de) + erratum callout.
- §4 ossification table: membrane bones cell now "voûte du crâne, os de la face, mandibule, clavicules (le livre y ajoute à tort l'omoplate et le bassin)"; endochondral cell adds "most other bones (scapula, hip bone, ribs, vertebrae…)". Summary + keypoint line "Os plats : ossification intramembraneuse…" (overgeneralised; scapula, ribs, sternum, hip bone are flat but endochondral) → "Os du crâne et de la face, mandibule, clavicule : … ; os longs, courts et la plupart des autres : endochondrale". Item 0017 explanation no longer lists the scapula as a membrane bone.
- §5 exam callout: removed "Le livre donne 5–20 % par an dans le texte" hedge (now an erratum callout on the 5–7 %/week key term).
- §7 trap callout on the "inorganic" cartilage matrix converted into an erratum callout.
- §8 achondroplasia row: cause now "activating FGFR3 mutation (the book speaks of a lack of other local factors)". §8 Sotos paragraph no longer states the GH-hyperresponse mechanism as fact. Item 0036 Sotos right-hand side "Réponse tissulaire excessive à la GH" → "Grande taille congénitale sans excès de GH (gigantisme cérébral)" (pairing unchanged) + explanation note.
- §9 hormone table, cortisol row: "maturation squelettique accélérée → potentiel de croissance réduit" → "croissance freinée (le livre ajoute une maturation squelettique accélérée, voir erratum)".
- Timeline §0: date "≈ 10 dernières semaines" was French in all three languages → "≈ S30–S40", legend "(S = semaine de gestation / week of gestation / Schwangerschaftswoche)" added to the title, event text starts with "roughly the last 10 weeks".
- Timeline §8: dates "Fœtus", "Naissance → enfance", "Puberté", "Fin de puberté", "Adulte, sénescence" were untranslated French in en/de → language-neutral age ranges (< 0, 0 → ≈ 10, ≈ 10–16, ≈ 15–18, > 20; legend in the title), phase names moved into the trilingual event text.
- Item 0056 option 0: garbled "Une tumeur bénigne métastase rarement mais souvent" (same in en/de) → "Une tumeur bénigne métastase fréquemment" (still false; key unchanged).
- Item 0058 explanation: "v-sis et v-erbB … formes mutées de c-sis et c-erbB" → retroviral versions (v- = viral), book's wording flagged.
- Derived items: 0009, 0026, 0044, 0053 got "Exemple chiffré original (pas de corrigé dans le livre)." and 0035 "Raisonnement clinique déduit du cours (pas de corrigé dans le livre)." (fr/en/de); all keep derived:true.
- Note: the source unit has no QCMs or exercises (self-assessment is online only), so no item can mirror a book question; no originality rewrites needed.

## Translation fixes
- Timeline dates §0 and §8 (see above) were French in en/de.
- §11 key callout (de): "Apoptose = „saubere“, programmierte Zelltod" → "„sauberer“, programmierter Zelltod" (gender agreement).
- Item 0041 why[4] (de): "Sie hemmt sie" (Calcitonin is neuter) → "Es hemmt sie (senkt das Calcium)".
- Numbers compared automatically across fr/en/de for all 1035 strings: only thousand-separator / "XXᵉ siècle" vs "20th century" differences. Lesson read in full in fr, en and de; items read in full in fr and de, en spot-checked.

## Coverage (items added: id — topic)
- none — document already at the 60-item maximum (BOOK_TASK). Every section has items. Taught in the lesson but not drilled separately: fetal ultrasound measurements, thymus involution, granulation tissue, GH from cadaver pituitaries/CJD (only in 0038's explanation), IGF-2 and cancer.

## Errata added (where — error — correct version)
1. §51.2 composition — hydroxyapatite written Ca5(PO4)3 (no OH) — Ca₁₀(PO₄)₆(OH)₂ / Ca₅(PO₄)₃OH (error). [watch-list, confirmed]
2. §51.2 blood supply — "2–3 ml per 100 mg tissue/min" and 12 % of cardiac output — must be per 100 g; even then ≈ 4–7 % of 5 L/min, not 12 % (error; recomputed). [watch-list, confirmed]
3. §51.2 long-bone structure — growth plate called a "bony region", metaphysis cartilaginous during growth, new cartilage laid down at the metaphysis — plate is cartilage made on the epiphyseal side, metaphysis is the bone replacing it (imprecise; book's own §51.3 says so).
4. §51.3 + summary — scapula and pelvis (and "flat and irregular bones" in general) intramembranous — scapula, hip bone, ribs, sternum, vertebrae are endochondral; membrane bones = skull vault/face, mandible, most of clavicle (error; standard anatomy, from memory). [watch-list confirmed and extended to the scapula]
5. §51.3 remodelling — retraction of "cellules de la muqueuse" — bone lining cells (mistranslation of "lining cells") (error).
6. Key terms vs text — 5–7 % of bone mass recycled per week — 5–20 % per year (inconsistency; weekly figure would be 260–360 %/yr). [watch-list, confirmed]
7. §51.4 IGF actions — chondroitin sulphate + collagen = "inorganic" matrix — organic matrix (error). [watch-list, confirmed]
8. Key terms vs text — GH essential "from about age 3" — needed from birth (inconsistency). [watch-list, confirmed]
9. §51.4 — achondroplasia due to a lack of other local growth factors — activating FGFR3 mutation (imprecise). VERIFIED ONLINE: NCBI ClinVar VCV000016327 (FGFR3 p.Gly380Arg, main cause of achondroplasia, gain-of-function functional data).
10. §51.4 — Sotos syndrome = excessive tissue response to GH — genetic overgrowth syndrome, mainly NSD1 mutations (imprecise). VERIFIED ONLINE: MedlinePlus Genetics "Sotos syndrome" (NSD1 up to 90 % of cases); "GH axis not the cause" is from memory.
11. §51.5 — corticosteroid excess accelerates skeletal maturation — growth is slowed; prolonged exogenous steroids delay bone age; endogenous childhood Cushing's: bone age mostly normal, advanced in a minority (imprecise). VERIFIED ONLINE: PMC3963265 (study of 124 children with Cushing syndrome: 76 % normal, 21 % advanced, 3 % delayed bone age; introduction states exogenous corticosteroids cause delayed skeletal maturation).
12. §51.8 — saccharin a well-known carcinogen — IARC Group 3 (1999), removed from the US NTP Report on Carcinogens (2000) (imprecise/outdated). VERIFIED ONLINE: OEHHA (California) saccharin delisting notice. Rat-specific bladder mechanism stated from memory. [watch-list, confirmed]
13. §51.8 — v-sis / v-erbB called the "mutated forms" of c-sis / c-erbB — v- = viral (retroviral copies of cellular genes); activated human proto-oncogenes keep the c- prefix (imprecise; from memory).

## Watch-list lines rejected (reason)
- none rejected (all 7 physio-50 lines confirmed; the pelvis line extended to the scapula and to the summary's "flat and irregular bones").
- derived.md lines 0009, 0026, 0044, 0053 (own numeric examples) and 0035 (clinical scenario) confirmed and now stated in the explanations.

## Open questions (location — options — recommendation)
- §51.2 composition: "60 % hydroxyapatite … et 25 % du tissu restant est du collagène … eau ≈ 15 %, le reste étant cellules et protéines". Read as 25 % of total, the three figures already sum to 100 % (nothing left for cells/proteins); read as 25 % of the remaining 40 % (= 10 %), it is consistent but implausibly low for collagen. Lesson scale and item 0007 use 60/25/15. Options: inconsistency erratum / leave. Recommendation: leave (approximate figures; collagen ≈ 90 % of an organic fraction of ≈ 25 % by weight is physiologically reasonable).
- §51.8 cancer figures (> 250 000 new cases/yr in the UK, ≈ 400 000 in France, ≈ 20 % of people in wealthy countries die of cancer): dated. From memory (NOT verified online) the UK is now ≈ 385 000/yr and France ≈ 430 000/yr, and cancer causes ≈ 25–30 % of deaths in high-income countries. "More than 250 000" is still literally true. Recommendation: leave, or add an "imprecise (outdated)" erratum after online verification.
- §51.3 remodelling rates (≈ 5 %/yr cortical, 10–20 %/yr trabecular): classic values are closer to 2–5 % and ≈ 25 %; book's figures are within textbook spread. Recommendation: leave.
- §51.3 exercise sentence in the book ("normal exercise helps maintain bone density but does not significantly affect density") is self-contradictory as worded; lesson already phrases it coherently (maintains without increasing). Recommendation: no erratum.
- §51.3 "les ostéoclastes dans l'œuf" (translation slip for "in the bud") — no teaching impact, not recorded.

## Third pass (blind solve of all new/reworded items)
solved: 4 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
