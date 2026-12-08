# biochimie-weinman-17
checked: 18 items solved independently (match/order shuffled), 2 calcs recomputed (0006: 18 acetyl CoA; 0007: 12 NADPH; both use 6 isoprenes per C30 squalene, tol 0.01 relative OK) + new calc 0023 (18 ATP) computed in Python
## Answer-key changes
- none (all 18 stored keys matched my blind answers)
- 0002 (glycerophospholipid synthesis), option 0 rewritten to stay consistent with a new erratum. Key [0,1,3] unchanged. BEFORE "Le CDP-diacylglycérol réagit avec la sérine ou l’inositol." → AFTER "Le CDP-diacylglycérol réagit avec l’inositol pour donner le phosphatidylinositol." why[0] BEFORE "Vrai : stratégie 1." → AFTER "Vrai : stratégie 1 (alcool libre + DAG activé)."
- 0013 (hormone ↔ site match) had two identical right-hand answers (PHASE2_PRE rule 6). Prompt BEFORE "Associez chaque hormone à son lieu de synthèse." → AFTER "Associez chaque hormone à son lieu de synthèse le plus précis." Pairs BEFORE "Aldostérone → corticosurrénale", "Sulfate de DHEA → corticosurrénale" → AFTER "Aldostérone → zone glomérulée de la corticosurrénale", "Sulfate de DHEA → zone réticulée de la corticosurrénale". Explanation now names the zones. Flagged derived: true because the book gives no zones.
## Calculation fixes
- none
## Content fixes (lesson / keypoints / explanations vs source)
- Item 0004 (cholesterol pathway order): lanosterol appears only in a figure, so the item is now derived: true with the clause.
- Item 0018 (isoprenoid match): dolichol right-hand side BEFORE "activation d’oses pour la glycosylation" → AFTER "transporteur d’oses pour la glycosylation des protéines" (matches the new erratum).
- §Triacylglycérols et glycérophospholipides, strategy table row 1: "sérine, inositol" → "inositol (PI) ; sérine chez les bactéries et levures". Keypoint 2 and summary line 2: "(CDP-DAG ; Ser, Ins)" → "(CDP-DAG ; Ins ; Ser chez les bactéries)".
- §Hormones stéroïdes paragraph: "Δ⁴-3-keto common to all steroid hormones except oestrogens" → "found in most steroid hormones (progesterone, corticoids, testosterone) but not in oestrogens". The book's version is kept in a new erratum callout.
- §Vitamines A, E, K table, dolichol row: "activent des oses pour glycolipides et glycoprotéines" → carriers of activated sugars for protein N-glycosylation. The book's version is kept in a new callout.
- Existing silent corrections now have erratum callouts so the book's statement stays visible: "accidents vasculaires cérébraux" (book: cerebral haemorrhage), "cycle à 6 atomes + éther" (book: six-carbon ring), "chaînes respiratoire et photosynthétique" (book: respiratory chains only).
## Translation fixes
- 0019 (new) de: stray soft hyphen removed. No other en/de problems found in the existing items or lesson.
## Coverage (items added)
- 0019: lipoprotein structure (core/shell, apoprotein roles, synthesis site, density order, LPL vs receptor endocytosis)
- 0020: leukotrienes in an asthma case (5-HPETE/lipoxygenase, LTC₄/D₄ bronchoconstriction, LTB₄ chemotaxis, aspirin does not block them, prednisone). derived: true
- 0021: prostaglandin nomenclature (subscript = number of C=C)
- 0022: physiological roles of androgens, progestagens, aldosterone, plus the site of oestrogen synthesis
- 0023: calc, ATP cost of mevalonate phosphorylations per squalene (18 ATP)
## Errata added
- §Glycérophospholipides (strategy 1): the book says CDP-DAG esterifies serine. True for inositol, but in mammals PS comes mainly from head-group exchange on PE/PC; the CDP-DAG + serine route is bacterial/yeast. Kind imprecise. From memory, not verified online.
- §Régulation (statins): the book blames atherosclerotic plaques for "hémorragies cérébrales". They mainly cause MI and ischaemic stroke; haemorrhage is mostly due to hypertension. Kind imprecise.
- §Hormones stéroïdes: the book says the Δ⁴-3-keto motif is common to all steroid hormones except oestrogens. DHT, which the book itself lists, and DHEA lack it. Kind inconsistency.
- §Eicosanoïdes (thromboxanes): the book says the ring has six carbons plus an ether. The six-membered ring is 5 C + 1 O (oxane). Kind imprecise.
- §Vitamines E, K, quinones: the book puts plastoquinone in respiratory chains. It belongs to the photosynthetic chain of chloroplasts. Kind imprecise.
- §Vitamines E, K, quinones: the book says dolichols activate sugars for glycolipids and glycoproteins. Dolichol-P serves protein (N-)glycosylation; glycolipids use nucleotide sugars, as the book itself says for cerebrosides. Kind inconsistency.
## Errata removed
- none. I verified all 3 existing ones against the source and kept them: TAG synthesis "essentially in the liver" (imprecise; adipose tissue and intestine are also major sites); all steroids via progesterone (imprecise; the Δ⁵ pathway via DHEA is predominant for human androgens); β-carotene → retinol → 11-cis-retinal → retinoic acid (cleavage gives all-trans-retinal; RA comes from all-trans-retinal). Each erratum now has exactly one callout (9/9).
## Watch-list lines rejected
- none (no lines for this slug in phase2_watch.md or derived.md)
## Open questions
- Statins: the book calls them structural analogues of mevalonate. Many texts say they mimic HMG-CoA, the substrate (competitive with HMG-CoA). Lehninger describes a resemblance to mevalonate, so I left it unchanged with no erratum. Options: leave it, or add a lesson note "competitive with HMG-CoA". Recommendation: leave it.
- "Tous les leukotriènes sont des agents contracturants": LTB₄ is mainly chemotactic and only weakly contractile. I left the book's statement as it is. Recommendation: no erratum unless a reviewer wants one.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
