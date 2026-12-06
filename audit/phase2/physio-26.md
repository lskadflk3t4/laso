# physio-26
checked: 50 items solved independently (35 qcm/tf + 7 order + 7 match with steps/right sides shuffled + 3 calc answers; 6 cards read against the source) — 0 disagreements; 3 calcs recomputed with Python (40×25×6 × 40×5 = 1 200 000; 8×10⁹ × 0.005 = 40×10⁶/L; 150 × 0.80 = 120) plus the lesson's numbers (40×10⁶/L basophils ÷ 0.5 % ⇒ 8×10⁹/L leucocytes, consistent; 1.9×10⁴ genes; 10¹³ MHC variants; 10¹⁵ antibodies)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my blind answers; keys of the reworded items below are unchanged)

## Calculation fixes
- none (0001, 0019, 0057: answers, relative tol 0.01/0.02/0.01, units and step numbers correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Phase 1 had silently corrected several book errors (MALT, epidermis, IgA dimer, IgG subclasses, MHC I lysosomes, HIV receptor). The corrected teaching text is kept and an erratum callout now sits in each place (see Errata).
- §5 NK paragraph: "Une cellule qui a perdu son CMH I (souvent une cellule tumorale) ou dont le CMH I est modifié par une infection virale active la NK." → "Une cellule qui a perdu son CMH I ou en exprime trop peu active la NK : c’est souvent une cellule tumorale, ou une cellule infectée dont le virus a fait baisser le CMH I." (+ "Celle-ci" → "La NK"). NK svg label ko2 "CMH I absent ou modifié" → "CMH I absent ou diminué"; keypoint and summary "CMH I absent ou altéré" → "absent ou diminué"; §14 NK/CTL table "CMH I absent ou anormal" → "CMH I absent ou diminué ; molécules de stress".
- §11 IgG paragraph: "n’ont pas toutes la même capacité à activer le complément" → "IgG3 et IgG1 l’activent bien, IgG2 faiblement, IgG4 pratiquement pas".
- §13 MHC I paragraph and table: "découpées en peptides" → proteasome in the cytosol + TAP into the ER; table cells "Découpage en peptides dans la cellule" → "Protéasome (dans le cytosol)", "Réticulum endoplasmique" → "… (entrée par le transporteur TAP)".
- §16 type I: added a flow block (sensitisation → IgE on mast cells → cross-linking on re-exposure → degranulation → inflammation); the book's four steps were not taught before.
- §17 HIV: "(la molécule CD4)" → "(la molécule CD4, aidée d’un corécepteur CCR5 ou CXCR4)".
- §18: second graft "rejetée d’emblée" → "rejetée bien plus vite (rejet accéléré, en quelques jours)"; table row "Rejet immédiat (mémoire)" → "Rejet accéléré, en quelques jours (mémoire)"; exam callout "rejet immédiat" → "rejet accéléré". Survival paragraph now gives the book's "near half" for liver plus the current ≈ 80 %; scale bar Foie 50 → 80 with retitled scale.
- §12 timeline: date "1ʳᵉ indication" (French text in every language) → "1986" (muromonab-CD3 approval year, from memory, not verified online).
- Item 0014 option 1: "Une cellule infectée au CMH I modifié" → "Une cellule infectée dont le virus a fait chuter le CMH I" (still correct; old wording echoed the book's error); why[1] "Vrai." → "Vrai : CMH I diminué = « soi manquant »."; derived note added.
- Item 0056 why[2]: "Faux : elle est rejetée immédiatement (mémoire)." → "Faux : elle est rejetée plus vite (rejet accéléré, mémoire)."; explanation notes the book's "immédiatement".
- Item 0033 right side for IgE: "Se fixe aux mastocytes, vers et allergies" → "Fixée sur les mastocytes ; vers et allergie" (EN read "binds … worms and allergies"). Pairing unchanged.
- Item 0021 explanation: FR "b = bound … a = alarme" aligned with the lesson mnemonic ("b comme bouclier collé … a comme alarme"), DE "b wie gebunden".
- Derived notes added to explanations (derived: true): 0001, 0019, 0057 (own numbers), 0035 ("only" Ig crossing the placenta), 0014.

## Translation fixes
- DE §1 commensalism: "Die Verbindung nützt und schadet dem Wirt nicht" (ambiguous) → "Die Verbindung nützt dem Wirt weder, noch schadet sie ihm."
- Timeline date string "1ʳᵉ indication" showed French in EN/DE → "1986".
- Items 0021 and 0033 (see above). Lesson, keypoints and items otherwise read in full in fr/en/de: consistent.

## Coverage (items added: id — topic)
- 0058 — epidermis stratified, not pseudostratified (tf, erratum-linked, derived)
- 0059 — MALT as umbrella term, GALT, BALT, secondary organ (qcm, erratum-linked, derived)
- 0060 — IgG subclasses: abundance order vs complement activation (qcm, erratum-linked, derived)
- 0061 — secretory IgA = 4 heavy + 4 light chains (tf, erratum-linked, derived)
- 0062 — MHC I pathway: proteasome, TAP, ER, CD8 (qcm, erratum-linked, derived)
- 0063 — HIV: CD4, CCR5/CXCR4, retrovirus (qcm, erratum-linked, derived)
- 0064 — graft rejection: hyperacute antibody (type II) vs T-cell (type IV) (qcm, erratum-linked, derived)
- 0065 — T-cell-mediated vs autoantibody-mediated autoimmune diseases (qcm)
- 0066 — plasma cell vs resting B cell (card)
- 0067 — foreign peptide on MHC I is read by CTLs, not NK cells (tf, erratum-linked, derived)
All original: the chapter prints no QCMs (self-test is online only).

## Errata added (where — error — correct version)
- §26.1–26.2 — MALT = respiratory-mucosa lymphoid tissue only, distinct from GALT — MALT = all mucosal lymphoid tissue; box 26.2 itself puts GALT inside MALT (inconsistency). Watch line confirmed.
- §26.3 — epidermis "pseudostratifié" — keratinised stratified squamous (error). Watch line confirmed.
- §26.5 — NK activated by MHC I carrying a foreign peptide — that is CTL recognition; NK sense missing/reduced MHC I and stress ligands (error). Watch line confirmed.
- §26.7 IgA — dimer = two IgA heavy chains + J chain — two complete IgA monomers + J chain (error). Watch line confirmed.
- §26.7 IgG — IgG1 and IgG4 best complement activators — IgG3 > IgG1; IgG4 almost none (error). Watch line confirmed.
- §26.7 MHC I presentation — cytosolic proteins degraded by lysosomes — proteasome, then TAP into ER (error). Watch line confirmed.
- §26.8 type I steps 2 and 4 — IgE binds mast cells only after re-exposure; degranulation from IgE binding its receptor — IgE binds during sensitisation; allergen cross-linking triggers degranulation (imprecise). New.
- §26.8 type II vs §26.9 — graft rejection listed as type II, skin allograft rejection as type IV — both exist (hyperacute antibody-mediated vs T-cell first-set rejection) (inconsistency). Watch line confirmed.
- §26.8 HIV — binds the TCR — binds CD4 + CCR5/CXCR4 (error). Watch line confirmed.
- §26.9 — second graft from same donor rejected "immediately" — accelerated (days); immediate = hyperacute, needs preformed antibodies (imprecise). New.
- §26.9 — liver transplant: near half alive at 5 years — about 80 % in adults (imprecise/outdated). VERIFIED ONLINE: OPTN/SRTR 2022 Annual Data Report, Liver (srtr.hrsa.gov/adr/2022/Liver): 5-year patient death 19.8 % for adult deceased-donor recipients.
- Other corrections (stratified epidermis, missing-self, IgG3, proteasome/TAP, CD4/CCR5/CXCR4, second-set rejection) are standard immunology stated from memory, not verified online.

## Watch-list lines rejected (reason)
- none (all 8 physio-26 lines confirmed)

## Open questions (location — options — recommendation)
- §26.5 eosinophils said to secrete "perforines" (lesson §6 and table repeat it): eosinophils are better known for pore-forming cationic protein (ECP) than for perforin. Options: erratum / leave. Recommendation: leave (not clear-cut; no item depends on it).
- §26.6 rheumatoid arthritis "the most common autoimmune disease (~1 %)" (lesson §9 repeats it): debatable (autoimmune thyroiditis is often cited as more common). Recommendation: leave.
- §26.8 self-tolerance: T cells reacting with "unchanged self MHC" are destroyed (lesson §17, item 0053 option 0 keyed true): simplified; negative selection removes cells reacting strongly to self MHC + self peptide, while weak recognition of self MHC is required (positive selection). Options: imprecise erratum + reword 0053 / leave. Recommendation: leave for first-year level, or add a short "imprecise" erratum in a later pass.
- §26.5 complement: "C3 convertase cleaves C5" once C3b binds — strictly the C3 convertase + C3b forms a C5 convertase. Recommendation: leave (lesson says "the convertase cuts C5", acceptable).
- §26.5 mannose/fucose "not normally present" on mammalian cells (lesson §7): simplification (mammalian glycans contain mannose but not in the repeated exposed patterns MBL binds). Recommendation: leave; lesson already says "in repeated patterns".
- §26.8 lupus complexes cause "acute" renal failure: lupus nephritis can be acute or chronic. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
