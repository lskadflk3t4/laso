# biophysique-26
checked: 29 items solved independently (order and match solved from shuffled printouts with keys hidden; all 29 stored keys matched), 12 calcs recomputed in Python (+1 new calc), plus the lesson numbers (65 536 / 128 = 512) and the book's own corrections of exercises 26-1 to 26-5 (operation counts for K = 2, 3, 4; median example; erosion/dilation/median counter-example). The morphology claims of the new item 0031 were checked by simulation (scipy.ndimage).
## Answer-key changes
- none. All 29 stored keys matched my blind answers.
- 0006 and 0010 were rewritten for originality (see Content fixes), so their keys changed with the new content: 0006 BEFORE `"correct": [0, 2, 4]` → AFTER `"correct": [0, 3, 4]`. 0010 (match) now has five new kernel→effect pairs. These are new questions, not fixes of wrong keys.
## Calculation fixes
- none needed. All 12 calc answers, tol (relative) and steps were correct: 0002 1 024; 0003 30; 0005 1 %; 0008 20; 0009 160; 0011 49; 0013 11; 0014 90; 0022 3; 0023 50 %; 0024 71.7 %; 0027 204.8 ko.
- Book's exercise 26-2 / 26-5 recomputed: correct direct cost N²·(2(2K + 1)² − 1) = 1.02 × 10⁸ for N = 1 024, K = 3 (the book says ≈ 50 million); correct separable gain 97/26 = 3.73 (the book says 1.8). This confirms the existing erratum.
## Content fixes (lesson / keypoints / explanations vs source)
- Item 0006 (which transformations are linear) used the same four transformations as the book's exercise 26-1: 3 × 3 sum, 3 × 3 sup, row + column sums, a·I + b. Rewritten in place with new transformations: mean with the right-hand neighbour (linear), squaring (not linear), absolute difference of neighbours (not linear), vertical flip (linear), subtracting the image mean (linear). Key [0, 3, 4].
- Item 0010 (kernel ↔ effect match) used the book's exercise 26-3 kernels (identity, upper-left shift, the same diagonal derivative, and near-copies of the 1/13 low-pass and 1/4 high-pass). Rewritten in place with new kernels: right-neighbour shift (image moves left), (1 2 1 / 2 4 2 / 1 2 1)/16 Gaussian-like smoothing, (0 −1 0 / −1 5 −1 / 0 −1 0) sharpening, vertical Sobel (horizontal edges), centre-only 2 (no effect after dividing by s). All five right-hand answers are distinct.
- Missing callout: the existing erratum "§ Convolution ; exercice 26-5 et son corrigé" (wrong cross-references 25-5 / 25-2 / (25-6)) had no matching `erratum` callout. Added one in §La convolution, after the computing-cost callout.
- `derived: true` + explanation clause added to: all 12 calc items (0002, 0003, 0005, 0008, 0009, 0011, 0013, 0014, 0022, 0023, 0024, 0027; « Exemple numérique original, résultat calculé (pas de corrigé dans le livre). ») and to the reasoning items 0006, 0010 and 0025 (the source does not say whether the uncorrected EF is under- or overestimated) (« Réponse déduite du cours (pas de corrigé dans le livre). »). Plus the new items 0030 and 0031.
## Translation fixes
- none needed. The automatic fr/en/de number comparison found no mismatch. I read the German lesson in full; it was faithful.
## Coverage (items added: id — topic)
- 0030 — calc: speed gain of a separable Gaussian convolution, 9 × 9 kernel (topic of exercise 26-5; own K = 4 → 161/34 ≈ 4.74)
- 0031 — qcm: erosion, dilation, median and opening on a binary image with a 5 × 5 square and an isolated pixel (topic of exercise 26-6; own image)
- 0032 — tf: parametric images from a fitted exponential model (maps of a and λ). Had no item before.
- The other exercises were already covered: 26-1 → 0006 (rewritten), 26-2 → 0011, 26-3 → 0010 (rewritten), 26-4 → 0015 option 4 and the lesson callout.
## Errata added (where — error — correct version)
- none new. The book's errors I found (op count, separable gain, SNR wording, interpolation weights, marching-cubes case count, cross-references) were all already recorded.
## Errata verified (kept)
- § Nature du bruit — 1/√ν called the "signal/noise ratio" — it is the noise/signal ratio; SNR = √ν. Confirmed (the source line is OCR-garbled, but the scintigraphy statement reads "rapport signal/bruit égal à 1/√ν"). Kept.
- Légende figure 26-4 — interpolation as a barycentre weighted by the distances themselves — confirmed in the legend text, not only in figure OCR (d(x,a) = 5 is the smallest distance, yet it would get the smallest weight). Kept.
- Légende figure 26-16 — "seize cas possibles" for marching cubes — the classical algorithm has 256 configurations reduced to 15 base cases. Kept.
- Corrigés 26-2 / 26-5 (key) — confirmed by computation (see Calculation fixes). Kept.
- Cross-references 25-5 / 25-2 / (25-6) instead of 26-5 / 26-2 / (26-6) (inconsistency) — confirmed in the source (lines 189, 538, 907, 928). Kept; its missing callout was added.
## Errata removed (where — why)
- none
## Watch-list lines rejected (reason)
- none. The only relevant line ("Pre-Phase-1 calc items with invented numbers not flagged derived: … biophysique-*") was confirmed and fixed: all calc items were recomputed and flagged derived.
## Open questions (location — options — recommendation)
- § Nature du bruit, digital radiology — the source line is garbled (« σ proportionnel à ν … le rapport signal/bruit varie comme 1 ν »). If σ ∝ ν, the SNR would be constant, so the intended statement is unclear (perhaps σ ∝ √ν). The lesson does not repeat this sentence. Options: add an erratum or leave it. Recommendation: leave it, because the OCR cannot settle it.
- Lesson table §La convolution uses the standard kernels (−1 −1 −1 / −1 9 −1 / −1 −1 −1) and Sobel (−1 0 1 / −2 0 2 / −1 0 1), which also appear in the book's figures. They are universal textbook kernels, not the book's own creation. Recommendation: keep them.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
