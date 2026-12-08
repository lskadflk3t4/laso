# biophysique-21
checked: 19 items solved independently (qcm/tf/order/match solved blind, order/match shuffled; cards checked), 6 calcs recomputed (+1 added) plus the lesson's 3 × 3 example, back-projection sums and πN/2 scale values

## Answer-key changes
- none (all 19 stored keys matched my blind answers). One option was reworded so its key is no longer ambiguous:
  - biophysique-21-0016 (iterative methods), option 4: "ont théoriquement une solution exacte dès que T ≥ N." → "s’appuient sur un système linéaire qui, en théorie, est soluble dès que T × N ≥ N² avec des équations indépendantes, soit T ≥ N." Key unchanged (still correct). Reason: as first written, the option said the iterative *methods* give an exact solution. The source states the T ≥ N criterion for the algebraic system, and only when the equations are independent.

## Calculation fixes
- Lesson §3, scale "Nombre minimal théorique de projections (πN/2)": values 101 / 201 / 402 / 804 → 101 / 202 / 403 / 805. "At least πN/2" means rounding up: πN/2 = 100.5, 201.06, 402.12, 804.25.
- All item calcs verified correct: 0003 = 8 cm, 0007 = 15, 0010 = 29, 0012 = 503, 0014 = 16 384.

## Content fixes (lesson / keypoints / explanations vs source)
- §3 FFT paragraph: added the source's figure, that the FFT is about 60 times faster than direct computation for a 512 × 512 image (it matches N/log₂N ≈ 57).
- §4 algebraic paragraph: added one sentence saying that T ≥ N (counting equations) and πN/2 (filtered back-projection) are different criteria. This replaces the removed pseudo-erratum.
- SVG "Géométrie d’une projection": line W did not pass through point R (it was about 16 px away). Redrawn through R, still perpendicular to D.
- Timeline: the last event now mentions that the first X-ray CT scanners appeared in the early 1970s. This is from memory (general history, Hounsfield) and was not checked online.

## Translation fixes
- Timeline dates "Ensuite" and "Ère des ordinateurs" were French words in a field shared by all languages. Replaced with neutral "1917 → …" and "≈ 1970".
- Formula expr "ℛθ(ρ) = ∫ A(x,y) dl  (le long de W)" had French text inside the shared expression. It is now "ℛθ(ρ) = ∫_W A(x,y) dl", and W has a trilingual legend entry.

## Coverage (items added: id — topic)
- biophysique-21-0020 — slice planes, ultrasound slices, CT vs SPECT/PET share reconstruction, first mechanical tomography (derived for plane definitions)
- biophysique-21-0021 — sinogram symmetry of an OY-symmetric image (derived; the book's worked answer is wrong)
- biophysique-21-0022 — Fourier transform: convolution→product, F(1/r) = 1/d, low frequencies, invertibility, central slice theorem
- biophysique-21-0023 — interpolation of the Radon transform gets worse away from the origin
- biophysique-21-0024 — the 180° projection is the 0° projection reversed
- biophysique-21-0025 — calc: number of equations T × N compared with N² unknowns
- biophysique-21-0026 — why emission tomography reconstruction is harder (counting efficiency, γ attenuation, fan/cone collimators)

## Errata added (where — error — correct version)
- Corrigé 21-2 (rewritten, kind imprecise → key; it now has its own callout in §0). The book says only rotation-invariant images have a symmetric sinogram, so an OY-symmetric image need not have a sinogram axis of symmetry. Correct version: mirroring about OY gives ℛ(180°−θ)(ρ) = ℛθ(ρ), so the sinogram is always symmetric about the line θ = 90°. Verified numerically in Python with an OY-symmetric set of point sources. The previous Phase-1 "fix", ℛ(180°−θ)(−ρ) with a centre of symmetry, was itself wrong.
- The Exercice 21-1 erratum (value 1 outside the disc should be 0) was kept. Its text was moved into a callout of its own (the two errata used to share one callout).
- The § Rétroprojection filtrée discrète erratum ("comme dans le cas discret" should be "continu") was kept.

## Errata removed (where — why)
- § Qualité / § Approche algébrique, "πN/2 vs T ≥ N inconsistency". The source is not inconsistent: these are two separate lower bounds from different reasoning, and its own "fix" admitted this. It had no callout. The teaching point now sits in the §4 paragraph.

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- none

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
