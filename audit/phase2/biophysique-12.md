# biophysique-12
checked: 60 items solved independently (order and match solved from shuffled printouts), 12 calcs recomputed in Python (+3 new calcs), plus the lesson's numbers (photon energies, 683·Vλ example, reduced-eye focal length, accommodation example, AMA table) and the book's corrections (QCM 12-1 to 12-5, exercises 12-1 to 12-5)
## Answer-key changes
- none. All 60 stored keys matched my blind answers. My first reading of 0058 option 1 differed; on rereading, the stored key [0,2] is correct: an observer short of the far point sees the reflex move in the same direction.
- 0010 (Vλ QCM): the key is unchanged ([0,1]), but option 2 was a notation trap ("En scotopique, il est maximal vers 510 nm", judged false only because the scotopic coefficient is named V′λ). BEFORE: « En scotopique, il est maximal vers 510 nm. » → AFTER: « En vision scotopique, on garde le même coefficient Vλ, avec un maximum toujours vers 555 nm. » This is clearly false. why[2] updated.
## Calculation fixes
- none in items. All 12 answers, tol and steps were correct (0001 2.07 eV; 0002 0.125; 0007 0.3; 0011 341.5 lux; 0021 0.4; 0032 61.3 δ; 0034 64 δ; 0036 25 cm; 0037 12.5 cm; 0039 −2 δ; 0040 0.4; 0042 2.14 δ).
- 0040: the prompt asked for the acuity « en dixièmes, sous forme décimale, ex. 0,4 ». This contradicted itself, and the example was the answer. Now reads « sous forme décimale (par exemple 0,5 pour 5/10) ». fr/en/de.
- Book corrections recomputed: ex 12-1 (4.62 × 10¹⁴ Hz, 1.91 eV ✓); ex 12-2 (foyer 16.7 mm ✓, image 23.05 mm ✓, retina 22.28 mm ✓, spot: exact 0.16 mm vs book 0.17 mm; the book's formula is wrong, see errata); ex 12-3 table ✓; ex 12-4 (δ = 2.87 µm ✓, angle wrong, see errata); ex 12-5 (R = 200 mm, d = 400 mm ✓); QCM 12-3 (1.98 δ ✓).
## Content fixes (lesson / keypoints / explanations vs source)
- §Optique de l'œil, scale "Puissance des dioptres oculaires": removed the bar "Face postérieure de la cornée 5 δ". The source gives no value, and this surface is diverging (≈ −6 δ), so a +5 δ bar was wrong.
- §Luminance: the claim "plus sensible au bleu qu'au rouge" and "cônes et bâtonnets de jour" are now attributed to the book (new erratum on photopic receptors; see also Open questions).
- §Ordres de grandeur: "2 à 5 photons sur un bâtonnet" is now attributed to the book (new erratum).
- §Pigments: rhodopsin M ≈ 270 000 is now attributed to the book (new erratum).
- Item 0018 (card, photons at the absolute threshold): BEFORE « 2 à 5 photons arrivant presque simultanément sur un même bâtonnet » → AFTER « environ 5 à 10 absorbés presque en même temps par des bâtonnets différents… (le livre parle de 2 à 5 photons sur un même bâtonnet) ».
- Item 0027 (match): the right-hand answers repeated "bâtonnets" ×2 and "cônes" ×3. Rewritten so every answer is unique: number of rods / number of cones / rod pigment / cone pigments / only receptors active in scotopic vision.
- Item 0049 (match): the right-hand answers repeated "X" ×2 and "Y" ×2. Rewritten as feature → description (X response tonic; Y response phasic; X receptive field small with strong antagonism; Y detect moving and new stimuli).
- Item 0052 (QCM) mirrored the book's QCM 12-2: an emmetropic eye with a sphere + cylinder in front, then classify it as simple/compound/with-the-rule/myopic/hyperopic. Rewritten in place with a new angle: the eye's meridian powers are given (D_min^H = D_Rétine + 1.5, D_min^V = D_Rétine − 1). Options: mixed / with the rule / degree 2.5 δ / horizontal focal line behind the retina / one spherical lens is enough. Key [0,1,2].
- `derived: true` + explanation clause added: all 15 calc items and the reasoning QCMs 0043 and 0052.
- Erratum callout §Voies nerveuses: it said the book refers to the « figure de l'œil réduit », but the book's figure 12-16 is the oriented refracting surface. Corrected.
- Three errata entries had no callout: Figure 12-21, ex 12-4 and ex 12-2. Callouts were added in §Premier codage, §Acuité and §Œil réduit, so each erratum now has exactly one callout.
## Translation fixes
- none needed. Numbers agree across fr/en/de (automatic check). The en/de text read consistently (German uses "0,9" Visus for "9/10", which is equivalent).
## Coverage (items added: id — topic)
- 0061 — calc: image position of an object at 1 m in the reduced eye (topic of exercise 12-2; own numbers)
- 0062 — calc: angle subtended by two neighbouring foveal cones, measured from the optical centre (topic of exercise 12-4; own approach)
- 0063 — calc: radius of curvature of a +2 δ plano-cylindrical lens (topic of exercise 12-5, toric/cylindrical lenses)
## Errata added (where — error — correct version)
- §Luminance (vision photopique) — the book says photopic vision involves cones and rods — at photopic levels rods are saturated, so day vision and Vλ rest on cones (the book itself later ties colour vision to cones). kind imprecise.
- §Ordres de grandeur (minimum minimorum) — 2–5 photons arriving simultaneously on the same rod — a single rod responds to one photon; the perception threshold is ≈ 5–10 photons absorbed by different rods (Hecht, Shlaer & Pirenne 1942). kind error. From memory.
- §Pigments (rhodopsine) — M ≈ 270 000 — rhodopsin is a ~350-residue protein of ≈ 40 kDa. kind error. From memory.
- Corrigé QCM 12-2 — hyperopia justified by "the vertical focal line is behind the retina", right after saying it is on the retina — it is the horizontal focal line that lies behind. The answers (c, d, g) are unchanged. kind inconsistency.
- Corrigé exercice 12-5 (d) — the toric lens is given +3 δ in the horizontal meridian and +1 δ in the vertical — by parts (a)–(c) it is +3 δ vertical and +1 δ horizontal; the radii are unchanged. kind inconsistency.
## Errata verified / adjusted
- Kept as they were: R = 5.6 × 10⁻⁶ m; P_R/P_P sign convention (the formula and Table 12-VIII contradict the text); deuteranope "lost the cyanolabe gene"; "11-trans" (→ all-trans); macula "only cones"; Figure 12-21 bipolar firing; surgical terms; reference to figure 12-16. All confirmed in the source.
- Corrigé exercice 12-4: kept, fix sharpened. The book writes 1.3 × 10⁻⁴ rad for 0.0058/22 (that is δ, not 2δ). In addition, angles in the reduced eye are measured from the optical centre (17 mm), giving ≈ 1.2′ → ≈ 9/10 (computed: 2δ/22 mm → 0.90′; 2δ/17 mm → 1.16′).
- Corrigé exercice 12-2: kept, but kind error/key → imprecise and the fix corrected. The Phase 1 "correct" value 0.21 mm came only from rounded distances (23/22 mm). With exact distances (image 23.05 mm, retina 22.28 mm, pupil 4 mm) the spot is 0.16 mm. So the book's 0.17 mm is close, although its formula (ratio taken from the vertex) is wrong.
## Errata removed (where — why)
- none
## Watch-list lines rejected (reason)
- none. The only relevant line ("biophysique-* calc items not flagged derived") was confirmed and fixed.
## Open questions (location — options — recommendation)
- §Luminance — the book says the eye is "plus sensible au bleu qu'au rouge". In photopic vision this depends on which wavelengths are compared: V(450) ≈ 0.04 < V(650) ≈ 0.11, but V(470) ≈ 0.09 vs V(700) ≈ 0.004. In scotopic vision it is true. Options: (1) erratum; (2) attribute it to the book. Recommendation: (2), which is now applied, with no erratum.
- §Voies optiques — the book says reflex pathways for accommodation, iris constriction and convergence start from the cortex and relay in the superior colliculi. That holds for the near response, but not for the pupillary light reflex (pretectal, no cortex). Recommendation: leave it, because the book's sentence concerns the near triad as a whole.
- §Image lumineuse — "réflexion diffuse … prédominant pour les courtes longueurs d'onde" is dubious but cannot be settled from the source. Left as is in the lesson.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
