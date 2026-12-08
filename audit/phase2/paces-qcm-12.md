# paces-qcm-12
checked: 15 items solved independently (5 qcm, 3 tf, 1 order shuffled before solving, 6 calc), 6 calcs recomputed + lesson numbers recomputed in Python (v in water, i_lim 48.6° and tan 1.13, 683 lm/W note, reduced-eye example, PR/PP example, loupe SVG geometry), plus every book numeric answer (QCM 33 d 4π lm/W, 35 ≈ 10 cm, 36 3.2 cm, 43–44 f′ = −4 cm / −25 δ, 48 6.28 T, 57 R ≈ 5.2 mm, 58 61.27 δ / PR / PP).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key disagreed with my blind answers (15/15 matched). Keys below changed only because the items were rewritten with new options for originality:
- 0009 (diverging lens → now patient with −2.5 δ contact lenses) — `"correct": [0, 2, 3]` → `"correct": [0, 1, 2]` — new options.
- 0010 (ametropias → now image 0.5 mm behind the retina) — `"correct": [0, 2, 4]` → `"correct": [0, 1, 3]` — new options.
- 0013 (NMR → now 3 T vs 7 T scenario) — `"correct": [0, 2, 3]` → `"correct": [0, 3, 4]` — new options.
- 0001 kept `[0, 2, 4]` with new options; 0003, 0005 stay `false`, 0015 stays `true`; 0014 order now 6 own steps.

## Calculation fixes
- none (0002 10.5 lm/W, 0004 34.0 cm, 0006 15 cm, 0007 4 cm, 0008 16 cm, 0011 10 cm, 0012 1.257 T all correct; tol relative 0.02–0.03)

## Content fixes (lesson / keypoints / explanations vs source)
- S3 reduced-eye formula note used the book's own QCM 57 numbers (65 δ, retina 22.3 mm) → own example: "V = 64 δ … R ≈ 5,3 mm, f′ ≈ 20,9 mm ; rétine à 22,5 mm → myope" (fr/en/de).
- S3 accommodation formula note used QCM 58 numbers (excess 1.3 δ, A = 6 δ, PR −0.76 m, PP −14 cm) → own example: "excès de 2 δ → PR −0,50 m ; A = 4 δ → 1/PP = −6 δ → PP ≈ −17 cm".
- S4: the single combined erratum callout (QCM 51 + 49 + 50) split into three callouts, one per erratum entry, wording unchanged in substance.
- Rewritten for originality (same id/type/course point, new angle):
  - 0001 — options were QCM 42 b/c/d + QCM 33 c reworded; now a green laser in glass of index 1.5 (speed, frequency invariance, polarisation, photon energy, dispersion).
  - 0003 — was QCM 45 d (pumping → spontaneous emission) reworded; now laser-pointer eye hazard (QCM 45 a point); pumping moved to new card 0027.
  - 0005 — was QCM 55 (images between parallel mirrors) as tf; now right-angle mirrors (3 images) made parallel.
  - 0009 — options mirrored QCM 38 a/b/c; now a −2.5 δ contact-lens wearer.
  - 0010 — options mirrored QCM 34 a/b/d/e and QCM 53; now a hyperopic eye scenario.
  - 0013 — options mirrored QCM 47 and QCM 40; now 3 T → 7 T, ¹²C, ²³Na, line width/T₂.
  - 0014 — was the book's QCM 52 chronology (same 4 steps); now a 6-step patient pathway (multidisciplinary meeting … follow-up).
  - 0015 — was QCM 41 d reworded; now 60 kV → 120 kV numeric angle.
- `derived: true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) added to: 0001, 0002, 0004, 0005, 0006, 0007, 0008, 0009, 0010, 0011, 0012, 0013, 0014 and new items 0016–0026, 0028. Not derived: 0003 (correction 45 a), 0015 (correction 41 d), 0027 (correction 45 d: stimulated emission).
- From memory, not verified online (stable physics): ¹²⁵I decays by electron capture to ¹²⁵Te; electron critical energy in water ≈ 90 MeV (collision losses dominate at 1 MeV).

## Translation fixes
- none (fr/en/de agree; checked de terms: Brechkraft, Fernpunkt/Nahpunkt, Akkommodationsbreite, Bremsstrahlung, Besetzungsinversion)

## Coverage (items added: id — topic)
- 0016 — virtual object, γ = −1, diverging lens power (QCM 43–44 topic)
- 0017 — match: lens type + object position → nature of image (QCM 37, 43, 54 topic)
- 0018 — reduced eye: V = (n − 1)/R (QCM 57 topic)
- 0019 — compare f′ = n/V with retina position → hyperopia (QCM 57–58 topic)
- 0020 — excess power → far point (QCM 58 topic)
- 0021 — Silbermann f′ = D/4 (QCM 59 topic)
- 0022 — Badal f′ = −f₂′²/A′A″ (QCM 62 topic)
- 0023 — braking spectrum, characteristic lines, radiographic brightness and contrast (QCM 41, 51 topic)
- 0024 — electron capture (¹²⁵I), neutrino, X/Auger rearrangement (QCM 49 topic)
- 0025 — photon/electron interactions with energy, ionising threshold (QCM 46, 50 topic)
- 0026 — tesla unit conversions (QCM 39 topic)
- 0027 — card: role of pumping / population inversion (QCM 45 topic)
- 0028 — astigmatism, perpendicular lines (QCM 53 topic)

## Errata added (where — error — correct version)
- none new. All five existing errata verified against the written correction text and kept:
  - QCM 51 vs QCM 41 — 51's correction accepts "line spectrum always" and "braking from electron cloud" (contradicting 41's correction) and defines attenuation coefficient as out/in power ratio — braking spectrum continuous, from nuclei; lines optional; µ from I = I₀e^(−µx) (inconsistency).
  - QCM 53 c — correction rejects "lens sphericity defect" because it would be presbyopia — astigmatism is mostly corneal (error).
  - QCM 56 — "Newton relations for plane mirrors" — they apply to spherical mirrors (imprecise).
  - QCM 49 d — correction accepts gamma photons from electron rearrangement — these are X-ray fluorescence photons (imprecise).
  - QCM 50 d — correction accepts that 1 MeV electrons interact mainly by braking — collisions dominate in tissue (imprecise).
  Each now has exactly one matching callout (QCM 56 in S1, QCM 53 in S3, QCM 51/49/50 in S4).

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for paces-qcm-12 in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- QCM 37 — correction says the statement "requires" a converging lens, but the stem as converted only says "lentille mince"; for a diverging lens the answer would differ. The word may have been lost in conversion. Options: "imprecise" erratum, or nothing. Recommendation: nothing (conversion doubt); lesson table already separates converging/diverging cases.
- QCM 38 — correction text says "proposition d est exacte. C'est la définition de la vergence", but the definition of power is option e (d is "focal length = sum of proximities"). Likely a letter slip or conversion displacement. Recommendation: no erratum (letters/ticks unreliable in this conversion).
- QCM 58 — picture-text correction gives PR = 1/(−1.27) ≈ −0.76 m; 1/1.27 = 0.79 (0.76 matches an excess of 1.31 δ from the exact 59.96 δ emmetropic power). Answer choice unaffected. Recommendation: no erratum (picture text, minor).
- QCM 50 c — "pair production predominant above 10 MeV": true for heavy materials; in water/soft tissue Compton still dominates up to ~25–30 MeV. The correction text does not discuss c. Recommendation: no erratum; lesson already says "dominant at very high energies".
- QCM 46 d — 13.6 eV as the ionising threshold is the hydrogen ionisation energy, a French-course convention (some texts use ~10–12 eV). Recommendation: keep as taught.

## Third pass (blind solve of all new/reworded items)
solved: 20 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
