# biophysique-20
checked: 29 items solved independently (all qcm/tf/order/match/card + 13 calcs; order/match solved shuffled; all matched the stored keys), 13 item calcs + 1 new calc recomputed in Python. Also recomputed: the book's keys 20-3 (LMH = 2σ√(2 ln 2) ≈ 2.355σ) and 20-4 (60 images, 1 966 080 bytes); the storage example (16 000 × 512² × 2 B = 8.39 × 10⁹ B ≈ 8.5 GB); the DO examples (1 → B₀/10, 2 → B₀/100); and the scale values from Fig. 20-6 (78/60/3).
Note: chapter 20 is lines 268–703 of the source plus the key at lines 829–857. No 20-opening.md exists.

## Answer-key changes
- none (all 29 stored keys confirmed).

## Calculation fixes
- none (0002 0.20, 0003 0.10, 0007 0.94 mm, 0010 0.35, 0011 0.25 mm, 0012 2.0 %, 0013 0.75, 0017 983 ko, 0018 4096, 0020 1.5 mm, 0022 75, 0023 50, 0029 ≈ 2 000 were all correct).

## Content fixes (lesson / keypoints / explanations vs source)
- Added "derived": true and the clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) to every calc with invented numbers: 0002, 0003, 0007, 0010, 0011, 0012, 0013, 0017, 0018, 0020, 0022, 0023, 0029, and the new 0032.
- S3 first paragraph. BEFORE: "Le film radiologique est aujourd’hui la seule image analogique médicale…" AFTER: "Selon le livre, le film radiologique est la seule image analogique médicale… Depuis, la radiologie numérique l’a très largement remplacé." (fr/en/de)
- 0027 explain: now gives the book's lossless-only rule and the current guidelines (lossy compression allowed up to a maximum ratio per exam type). The key (False) is unchanged.
- Erratum "Corrigé 20-2" reworded: the precise problem is the single β in the denominator (it should be 2β). The old wording ("constant term β/α") was less precise. The new claim/fix also follows the rule of paraphrasing in a few words.
- Originality: 0017 (dynamic scintigraphy memory) follows the method of exercise 20-4 but with different numbers (64², 15 s, 30 min). 0007 applies the result of exercise 20-3 to a numeric σ. Both were kept: they are not the same example with the same numbers.

## Translation fixes
- S0 timeline: the French-only date strings "XXe s." and "Aujourd’hui" were changed to the neutral "1900–2000" and "2000 →".
- S3 sensitometric SVG: the hard-coded "DO" axis label now comes from labels (fr DO / en OD / de OD).
- No other meaning differences. The automatic number comparison fr/en/de found only thousand-separator differences.

## Coverage (items added: id — topic)
- 0030 — types of image series (spatial / dynamic / other acquisition parameter)
- 0031 — drawbacks of digital transfer: encryption, hacking risk, in-hospital bandwidth, courier vs network, DICOM
- 0032 — visual contrast from two optical densities (B = B₀·10^(−DO), C_L ≈ 0.60)

## Errata added (where — error — correct version)
- § Inconvénients de l’image numérique (compression) — book says only lossless compression (×2–3) is usable for liability reasons — current guidelines (RCR/DRG/CAR; ESR position paper 2011) accept "diagnostically acceptable" irreversible compression with maximum ratios per exam type (about 5–30); originals are still needed for quantitative work and radiotherapy planning. kind imprecise; callout in S7. Verified online (ESR paper, PMC3259360).
- New callout for the existing "Corrigé 20-2" entry, which had none (placed in S1 after the linear-response paragraph).

## Errata removed (where — why)
- none. All 5 existing errata checked against the source and kept:
  - 2¹⁶ "65 636" vs 65 536, given correctly later (error).
  - Gamma curve: text says "convexe" for γ < 1, key says concave. x^γ is concave for γ < 1, so the key is right (inconsistency).
  - Sampling formula uses (c + ½), although pixels are defined on [Δ(c−1), Δc], so the centre is Δ(c − ½). The equation number (20-8) is also reused (imprecise).
  - 200–250 grey levels seen by the eye vs 30–60 distinct on an analogue image (inconsistency).
  - Key 20-2, missing factor 2 on β (imprecise, reworded). This rests on formula text in picture blocks, but the missing 2 shows up the same way in two separate lines, so it is not a single OCR slip.
- Each erratum now has exactly one callout.

## Watch-list lines rejected (reason)
- none. The only relevant line is the general "biophysique-*: recompute all calc items / flag derived". It was confirmed and done.

## Open questions (location — options — recommendation)
- Erratum "Corrigé 20-2" depends partly on equation text from `<!-- picture text -->` blocks. Options: (a) keep it, since the same missing factor appears in two separate lines; (b) drop it if the coordinator distrusts picture-block formulas. Recommendation: (a).
- Other dated statements were left as "at the time of the book" without errata: the 8.5 GB optical disc, ADSL, and the Harvard image-database URL. They are not meaning-changing. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
