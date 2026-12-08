# biochimie-weinman-05
checked: 19 items solved independently (match/order shuffled), 7 calcs recomputed in Python (0005: 90 µmol/min; 0006: 2.0 mM; 0008: 4 mM; 0010: 200 s⁻¹, 1/kcat = 5 ms; 0012: 40; 0016: 52.9 kJ/mol; new 0021: 750 nkat; new 0022: 1.5 × 10⁸) — all tol 0.01–0.02 relative, OK. Lesson numbers rechecked: Table 5.1 ratios (AChE 1.56 × 10⁸, CA 8.3 × 10⁷ / 1.5 × 10⁷, catalase 3.6 × 10⁷ ≈ 4 × 10⁷, crotonase 2.85 × 10⁸, fumarase 1.6 × 10⁸ / 3.6 × 10⁷, TPI 9.1 × 10⁶ ≠ 2.4 × 10⁸ → erratum), 1 U = 16.7 nkat.
## Answer-key changes
- none (all 19 stored keys matched my blind answers)
- 0014 (two-substrate mechanisms matching) rewritten because two right-hand answers were identical (PHASE2_PRE rule 6), key logic unchanged: prompt "Associez chaque réaction à son mécanisme." → "Associez chaque enzyme à la particularité de son mécanisme à deux substrats."; rights BEFORE "séquentiel ordonné", "séquentiel aléatoire", "ping-pong", "ping-pong" → AFTER "séquentiel ordonné : le coenzyme se fixe obligatoirement en premier", "séquentiel aléatoire : l’un ou l’autre substrat peut se fixer d’abord", "ping-pong via une enzyme portant un groupe amine (E–NH₃⁺)", "ping-pong via un intermédiaire acyl-enzyme (liaison covalente)"; level 2 → 3; derived: true (acyl-enzyme not in the book).
## Calculation fixes
- none
## Content fixes (lesson / keypoints / explanations vs source)
- §5 KM/kcat table: kcat order of magnitude "souvent 10² à 10⁴ s⁻¹" → "very variable (≈ 1 to > 10⁶ s⁻¹); median ≈ 10 s⁻¹ (the book: 10² to 10⁴)" + erratum.
- SVG label overlaps fixed: §3 Michaelis–Menten "region B" label sat on the curve; §4 Lineweaver–Burk slope and "extrapolate" labels crossed the line; §10 energy profile "without enzyme" label overlapped the curve and "with enzyme" label ran off the right edge.
- Items 0001 (EC class of trypsin, hexokinase, pyruvate carboxylase: general knowledge), 0003 ([S] ≈ initial value during V₀: reasoning), 0014 (see above), 0018 (sign of ΔS‡ — answer follows the erratum, not the book) flagged derived: true + explanation clause fr/en/de.
## Translation fixes
- §4 Lineweaver–Burk and Eadie–Hofstee formula legends used French words as symbols in all languages ("pente", "ordonnée à l’origine", "abscisse à l’origine") → language-neutral symbols (KM/Vmax, 1/Vmax, −1/KM; −KM, Vmax, Vmax/KM) with trilingual explanations.
- §6 formula expr contained French "(à [A] = [B])" → "([A] = [B])".
- 0019 de: options referred to "ein Enzym" with "Sie …" → "Es …" (and "indem sie" → "indem es").
## Coverage (items added)
- 0020 — the two stages of an enzymatic reaction (stereospecific complex: selection + orientation, then catalytic activation) and practical uses (diagnosis/prognosis; kinetics came before structural studies)
- 0021 — enzyme activity units: U → nkat conversion (calc, derived)
- 0022 — computing kcat/KM from kcat and KM and placing it against the diffusion limit (calc, original numbers)
## Errata added
- § Signification physique de kcat — "most enzymes have kcat 10²–10⁴ s⁻¹" — median kcat ≈ 10 s⁻¹, median kcat/KM ≈ 10⁵ M⁻¹·s⁻¹ (Bar-Even et al., Biochemistry 2011) (imprecise; callout in §5; VERIFIED online via BioNumbers entries 111411/111412 citing Bar-Even 2011).
- Tableau 5.1 / § kcat/KM — TPI listed with kcat 4.3 × 10³ s⁻¹, KM 4.7 × 10⁻⁴ M and kcat/KM 2.4 × 10⁸: these give ≈ 9 × 10⁶; 2.4 × 10⁸ matches KM ≈ 1.8 × 10⁻⁵ M for the unhydrated aldehyde form; also text puts carbonic anhydrase in 10⁸–10⁹ while the table gives 8.3 × 10⁷ (inconsistency; callout in §6; arithmetic run in Python, the 1.8 × 10⁻⁵ M aldehyde-form KM is from memory, not verified online).
## Errata removed
- none. Verified both existing ones:
  - enzyme unit "one mole of product per unit time" vs U = 1 µmol/min, katal = 1 mol/s (1 U ≈ 16.7 nkat, recomputed) — kept (imprecise).
  - transition-state formulas written with ΔH‡ where ΔG‡ is needed and e^(−ΔS‡/R) instead of e^(+ΔS‡/R) — kept (error). The book's own prose speaks of ΔG‡ and then substitutes ΔH‡ = ΔG‡ + TΔS‡, which only makes sense if the previous formula had ΔG‡; the explicit minus sign before ΔS‡ appears twice. See open question.
  Each of the 4 errata now has exactly one callout (§2, §5, §6, §9).
## Watch-list lines rejected
- none (no lines for this slug in phase2_watch.md or derived.md)
## Open questions
- §9 Eyring erratum — the book's formulas survive only as OCR picture text ("S‡ = S° e –ΔH/RT", "k = Qe –ΔS/R e –ΔH/RT"). Options: (a) keep as an "error" erratum (a minus sign added twice is unlikely to be OCR noise, and the ΔH-for-ΔG swap is repeated); (b) remove it as possible conversion noise. Recommendation: (a) keep, but if anyone has the printed p. 103 at hand, confirm the sign of the ΔS‡ term.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
