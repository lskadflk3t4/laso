# physio-27
checked: 20 items solved independently before looking at the key (8 qcm, 6 tf, 3 order, 2 match + 1 calc; order steps and match right-hand sides shuffled with a seeded script), 3 cards read against the source; 1 calc recomputed in Python (0002: 1 ms × (1000)² = 1000 s ≈ 16.7 min, tol 0.02 relative → 980–1020 s OK; realism check t = x²/2D with D = 10⁻⁹ m²/s gives 0.5 ms / 500 s, same order). Lesson numbers checked against the source (sizes, % wall composition, 0.3 mm arteriole limit, 0.5 μm capillary wall, 20 μm post-capillary venule, T1–T5, T4). The source has no QCMs or answer key of its own (self-assessment is online only), so every key was checked against the course text and general knowledge. Lesson, keypoints, summary and items read in full in fr, en and de. Match items 0006 and 0015 have five/four distinct right-hand answers (no duplicates or equivalents).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 20 stored keys matched my blind answers)
- physio-27-0010 option 1 (great vessels QCM, brachiocephalic trunk): key unchanged (true) but option made unambiguous because of the new erratum. BEFORE "Le tronc brachiocéphalique donne la carotide commune et la sous-clavière" / why "Vrai." → AFTER "Le tronc brachiocéphalique donne la carotide commune droite et la sous-clavière droite" / why "Vrai : à gauche, carotide commune et sous-clavière naissent directement de la crosse." (en/de likewise). Correct set stays [0, 1, 4].

## Calculation fixes
- none (0002 = 1000 s confirmed)

## Content fixes (lesson / keypoints / explanations vs source)
- §3 (systemic circulation) paragraph: "le tronc brachiocéphalique, qui se partage en artère carotide commune et artère sous-clavière" → "… en artère carotide commune droite et artère sous-clavière droite ; à gauche, la carotide commune et la sous-clavière naissent directement de la crosse"; aortic origin "en arrière et à droite du tronc pulmonaire" → "un peu plus bas, en arrière et à droite" (source says "en bas et à droite"). Flow step "Tronc brachiocéphalique (→ carotide commune + sous-clavière)" → "(→ carotide commune + sous-clavière droites)". Erratum callout added after the flow.
- §4 muscular arteries: paragraph "(de l’ordre du millimètre au centimètre)" → "(de quelques dixièmes de millimètre à environ 1 cm)"; summary table cell "~0,3–1 cm" → "~0,3 mm – 1 cm" (Phase 1 had kept the book's two conflicting ranges, one in the text and one in the table). Erratum callout added after the paragraph.
- §4 veins: Phase 1 had silently dropped the book's claim that veins have a smaller overall diameter; erratum callout added after the venule/vein paragraph so the book's statement stays visible.
- §2 endocardium paragraph (fr): grammar "L’intérieur des cavités et les valves est tapissé" → "sont tapissés".
- physio-27-0002 explanation: derived clause appended ("Exemple chiffré original, résolu avec la règle du cours (pas de corrigé dans le livre)." fr/en/de); `derived: true` kept (derived.md line confirmed: the t ∝ distance² rule and numbers are not in the source).

## Translation fixes
- Table "Circulation systémique / pulmonaire", row "Retour" (de): "Rückfluss" (reads as reflux/backflow) → "Venöser Rückstrom".
- Vessel summary table, vein role (de): "Rückfluss und Speicher" → "Rückstrom und Speicher".

## Coverage (items added: id — topic)
- physio-27-0024 — order: sequence of systemic vessel types, aorta → … → inferior vena cava (the lesson's vessel sequence had no item)
- physio-27-0025 — qcm: orders of magnitude (capillary 5–8 μm and 0.2–1 mm long, wall 0.5 μm, arteriole < 0.3 mm, post-capillary venule ≈ 20 μm)
- physio-27-0026 — qcm: which arteries are elastic (aorta, pulmonary arteries) vs muscular (brachial, cerebral, popliteal)
- physio-27-0027 — tf: fenestrated vs discontinuous capillary locations
All original (`source: gen`), answers taken directly from the course text (not derived).

## Errata added (where — error — correct version)
- §27.2 systemic circulation — brachiocephalic artery said to form "the" common carotid and subclavian arteries (both sides) — it gives only the right common carotid and right subclavian; the left ones arise from the aortic arch [imprecise; standard anatomy, from memory]
- §27.3 muscular arteries — text 1 mm–1 cm vs table 27.1 0.3–1.0 cm, with arteriole limit 0.3 mm leaving a gap — ranges disagree; boundaries arbitrary, ≈ 0.3 mm–1 cm [inconsistency; watch list confirmed]
- §27.3 veins — veins said to have a smaller overall diameter than arteries — the book's own table gives veins 0.5–3 cm vs muscular arteries 0.3–1 cm; companion veins usually have a wider lumen; it is the wall that is thinner [inconsistency; watch list confirmed]

## Watch-list lines rejected (reason)
- none (both phase2_watch.md lines for physio-27 confirmed; derived.md line 0002 confirmed)

## Open questions (location — options — recommendation)
- Table 27.1, muscular artery column — composition sums to 85 % (10 + 40 + 10 + 25) while every other column sums to 100 % — possibly a misprint or a conversion loss; the lesson only uses "smooth muscle ~40 %" — recommendation: no erratum (cannot tell which value is wrong).
- §27.4 cardiac sympathetic supply "from the superior, middle and inferior cervical ganglia" — anatomy texts also list thoracic cardiac nerves from the upper thoracic ganglia (T1–T4/5); the book's statement is incomplete rather than wrong — recommendation: leave, or add an "imprecise" erratum if the coordinator wants anatomical completeness.
- §27.3 capillaries described as surrounded by an "adventice" made of "la lame basale" — the basal lamina is an extracellular layer, not an adventitia of connective tissue; the lesson already says only "entourée d’une lame basale" — recommendation: no erratum (wording issue; lesson correct).
- §27.3 fenestrated capillaries located in "exocrine glands and kidney" — standard lists also give endocrine glands, intestinal mucosa and choroid plexus; not wrong, incomplete — recommendation: leave.
- Nothing time-sensitive was added or relied on; no online verification needed.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
