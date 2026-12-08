# paces-qcm-20
checked: 40 items solved independently (Phase 1: 17 qcm, 3 tf, 3 match, 17 calc; every key agreed with my blind answers), 17 calcs + all lesson worked examples recomputed in Python; 25 items added (8 calcs, recomputed)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key disagreed with my blind solving. Keys below changed only because the item was rewritten for originality (same id, type and course point; new stem/options):
- 0001 hydrogen bonds — BEFORE `"correct": [0]` → AFTER `"correct": [0, 1, 4]`. Old options = QCM 216 a–d.
- 0002 water density tf — BEFORE `"answer": true` (1 L = 1 kg at 4 °C) → AFTER `"answer": false` (density "keeps rising from 10 °C to 2 °C"). Old statement = QCM 217b.
- 0003 molar mobility — BEFORE `"correct": [1, 2]` → AFTER `"correct": [0, 1, 2]` (molecules of radius r and 2r). Old options = QCM 213.
- 0009 concentrations — BEFORE `"correct": [0, 2, 4]` → AFTER `"correct": [2, 3, 4]` (options 0 and 3 replaced: molality "per kg of solution" false; 5 % glucose ≈ 0.28 mol/L true). Old options 0/3 = QCM 92c/94a.
- 0010 isotonic solutions — BEFORE `"correct": [0, 3]` → AFTER `"correct": [0, 2, 4]` (KCl 11 g/L, urea 18 g/L, glucose 54 g/L, NaCl 4.5 g/L, CaCl₂ 11.1 g/L). Old options = QCM 222.
- 0011 plasma osmolarity — BEFORE `"correct": [0, 2, 3]` → AFTER `"correct": [0, 1, 2]` (numeric osmolal-gap case, gap 40). Old options = QCM 214.
- 0013 gases — BEFORE `"correct": [0, 3]` → AFTER `"correct": [0, 2, 3]` (rigid N₂ container). Old options = QCM 215.
- 0017 eye — BEFORE `"correct": [0, 1]` → AFTER `"correct": [0, 1, 3]` (myope with far point 50 cm, −2 D). Old options = mock exam QCM 7.
- 0021 photon — BEFORE `"correct": [0, 1, 3]` → AFTER `"correct": [0, 1, 2]` (500 nm photon, 3.96 × 10⁻¹⁹ J, 2.5 eV). Old options ≈ QCM 50.
- 0029 X-ray tube — BEFORE `"correct": [0, 1, 4]` → AFTER `"correct": [0, 1, 3]` (fate of the electron energy). Old options ≈ QCM 42.
- 0030 radiosensitivity tf — BEFORE `"answer": true` (brain most resistant) → AFTER `"answer": false` ("marrow more resistant than adult nervous tissue"). Old ≈ QCM 13.
- 0033 ultrasound — BEFORE `"correct": [2, 3]` → AFTER `"correct": [0, 2, 3]` (3.5 → 10 MHz probe). Old options 0/1 = QCM 16a/b.
- 0040 fever — BEFORE `"correct": [0, 1]` → AFTER `"correct": [0, 1, 3]` (onset phase of fever). Old options ≈ QCM 58.

## Calculation fixes
- none in answers. Recomputed: 0005 300 mosmol/L; 0006 0.2 Eq/L; 0007 150 g/L; 0008 1.88 %; 0012 180 g/mol; 0014 0.4 atm; 0015 54.3 °C; 0018 0.25 m; 0019 1.72°; 0020 0.871; 0023 100 MBq; 0024 2378 y; 0027 32 µm; 0028 5.83 mm; 0031 63.9 MHz; 0035 0.96 W; 0039 28 mmol/L. Lesson examples (balloon 87 °C, eye 18 cm, slit 2.9°, T = 0.87, λ = 0.069 h⁻¹, t = 0.19 T, photoelectric 2.06 eV / 1.65 × 10⁻¹⁹ J, µ 0.112 mm⁻¹ / CDA 6.2 mm, 50 µm / 147 000 ionisations, R 1.6 × 10⁸ / 1.1 W, osmolalities 0.26) all correct.
- Wording: 0019 steps and lesson §5 note said "sin θ = 0.03 rad / 0.05 rad" → "sin θ = 0.03, so θ ≈ 0.03 rad" (sine has no unit).

## Content fixes (lesson / keypoints / explanations vs source)
- Phase 1 had silently corrected many book errors (0 errata): 18 errata + callouts now added (below), so the book's statements are visible.
- §2 worked example: its results (Na⁺ 0.2 Eq/L, Cl⁻ 0.4 Eq/L, 0.9 osmol/L) equalled QCM 218's option values → new numbers (urea 18 g, NaCl 8.775 g, CaCl₂ 5.55 g → 0.15 / 0.1 / 0.25 Eq/L, 0.75 osmol/L).
- §7: linear accelerator example used the book's QCM 34 numbers (20 × 500 V = 10 keV) → 30 × 400 V = 12 keV; concrete/lead equivalence used QCM 46's 15 cm → 12 cm; dose line now also gives 1.14 × 10⁻⁴ mSv/h.
- §6: electrostatic equilibrium example was the book's QCM 20 (α + proton, x = r/(1+√2)) → lithium nucleus + proton, x = r/(1+√3).
- §5: lens index "≈ 1.42" → "1.42–1.44 depending on model; 1.437 in the book" (source value).
- §0: added hydrogen-bond facts (4 neighbours in ice, high boiling point) and water's thermal conductivity rising with T.
- §2: added weak-electrolyte bullet (α depends on dilution and pH; Ka constant).
- §3: added trap callout iso-osmotic ≠ isotonic (urea).
- §9: added Poiseuille / viscosity (Pl, Newtonian fluid, blood non-Newtonian) / Bernoulli–Venturi list (QCM 78, 80, 81 were untaught); calcium-channel bullet now places T channels in late diastolic depolarisation and says they are generally absent from ventricles.
- §10: added body-water bullet (% of weight vs % of total water, 50 mL/kg plasma) and fever-phases bullet.
- `derived: true` + clause (fr/en/de) on 54 items (all own-number calcs, rewritten items, items resting on general knowledge or tick-mark-only QCMs); the 19 derived.md items already had the flag but lacked the clause — added.

## Translation fixes
- none needed (fr/en/de compared by script for numbers; edited blocks written in all three).

## Coverage (items added: id — topic)
- 0041 calc — osmolality per kg water (QCM 221), derived
- 0042 calc — Henry's law dissolved O₂ (mock 26–28), derived
- 0043 tf — van der Waals covolume (mock 31)
- 0044 calc — mean arterial pressure (mock 76), derived
- 0045 calc — pressure vs depth (mock 79), derived
- 0046 qcm — Poiseuille r⁴, Pl, Newtonian, Venturi (mock 78, 80, 81), derived
- 0047 qcm — ECG leads / Wilson terminal / QRS (mock 53, 54, 84), derived
- 0048 qcm — L vs T calcium channels (mock 95), derived
- 0049 tf — homeotherm metabolism rises in cold (mock 90), derived
- 0050 qcm — gastroenteritis dehydration (mock 89), derived
- 0051 card — ADH stimuli and site (mock 100)
- 0052 tf — Ostwald dilution (mock 63), derived
- 0053 qcm — P/V/F ATPases (mock 92), derived
- 0054 tf — water thermal conductivity (mock 91), derived
- 0055 calc — photoelectric work function (mock 21), derived
- 0056 calc — MRI 90° pulse duration (mock 17), derived
- 0057 tf — public dose limit as dose rate (mock 48), derived
- 0058 qcm — nuclear reaction notation, cyclotron (mock 41), derived
- 0059 qcm — X vs γ origin, µ/ρ unit, Hounsfield (mock 40, 47), derived
- 0060 tf — resting Na⁺ permeability not zero (mock 99)
- 0061 calc — ΔH vs ΔU of a heated gas (mock 3–4), derived
- 0062 calc — aortic blood velocity (mock 64), derived
- 0063 tf — hyperkalaemia and resting potential (mock 82)
- 0064 qcm — body-water compartments (mock 56, 75), derived
- 0065 tf — melting point at altitude (mock 91a)

## Errata added (where — error — correct version)
- QCM 214 corr. e — urea "not osmotically active" — urea is an osmole, only ineffective; normal gap not due to urea/glucose (imprecise).
- Mock 1, QCM 4 — "ΔH = ΔU" then ΔH 1.463 > ΔU 1.254 kcal — ΔH = ΔU + nRΔT (inconsistency).
- Mock 1, QCM 5 — foam liquid / emulsion gas-like — reversed (error).
- Mock 1, QCM 11 — I-125 also decays by β⁺ — Q ≈ 0.19 MeV < 1.022 MeV, 100 % EC (error).
- Mock 1, QCM 18 remark — PET tracer "par voie vénérienne" — intravenous (error/typo).
- Mock 1, QCM 19 — Compton "globally produces no electron" — recoil electron ejected (inconsistency).
- Mock 2, QCM 48 — 1.14 × 10⁻⁴ mGy/h = 0.114 × 10⁻⁴ µGy/h — = 0.114 µSv/h; limit in Sv (error).
- Mock 3, QCM 56 b/c — 80 × 40 % = 3.2 L; 12 + 4 written as 12 + 6 = 18 L — 32 L; 16 L (error).
- Mock 3, QCM 63 b — weak-electrolyte α constant whatever the solution — α varies with dilution/pH; Ka constant (error).
- Mock 3, QCM 75 b/e — "teneur en eau" for fat; interstitium 15 % of total water — 15 % of body weight ≈ ¼ of TBW (imprecise).
- Mock 4, QCM 78 e — viscosity rises with temperature (contradicts QCM 213) — falls for liquids (error).
- Mock 4, QCM 88 c — pH 7.35–7.54 — 7.35–7.45 (error/typo).
- Mock 4, QCM 90 a/c — homeotherm metabolism independent of environment; "fusion" for shivering — metabolism rises in cold; shivering (key). Confirms watch-list line.
- Mock 4, QCM 91 c — water thermal conductivity decreases 37–41 °C — increases (key).
- Mock 4, QCM 92 a — P-type ATPases carry a single ion — Na⁺/K⁺ and H⁺/K⁺ exchange two species (error).
- Mock 4, QCM 94 e — P_O₂ = 22 × 1 = 22 atm — 0.22 atm (error).
- Mock 4, QCM 95 c — nodal cells use T- not L-type Ca channels — nodal upstroke is L-type; T-type late diastolic (key). Confirms watch-list line.
- Mock 4, QCM 100 a/d — ADH "increases intestinal water reabsorption"; fall in osmolality stimulates ADH — renal collecting duct; rise in osmolality / fall in volume (error).
(Mock-exam numbering: QCM 1–25 = n° 1, 26–50 = n° 2, 51–75 = n° 3, 76–100 = n° 4.) All from memory/established science, no online check needed (no laws/fees/epidemiology involved).

## Errata removed (where — why)
- none (Phase 1 had no errata).

## Watch-list lines rejected (reason)
- none: "lesson contradicts book key (nodal L-type Ca, homeotherm metabolism)" confirmed → errata for mock QCM 95c and 90a with callouts; lesson kept the correct science. derived.md lines (0005–0039 own numeric examples, 0016 dispersed states) confirmed; clause added.

## Open questions (location — options — recommendation)
- QCM 221 correction: writes water = 1000 − 50 − 6 = 944 g yet gives 0.398 osmol/kg (0.378/0.944 = 0.400; 0.398 matches 950 g of water). Same answer letter either way. Options: erratum (inconsistency) / leave. Recommend leave (no effect on the key).
- QCM 215 and 216 corrections reuse a wrong option letter (second "d" for e; second "c" for d) — likely book typos, verdicts clear from context. Recommend leave.
- Mock QCM 29/30/32/61 corrections are in garbled picture text (totals 0.23 osmol, M "340 g·L⁻¹", ε units, lactate M = 27) — could be errors but the statements are absent and the OCR is unreliable. Recommend leave.
- Mock QCM 57: normal kalaemia given as 3.5–4.5 mmol/L (lesson follows); many references use 3.5–5.0. Recommend leave (accepted French teaching range).

## Coordinator cleanup (errata de-duplication)
The four UE3 mock exams (QCM 1–100) belong to paces-qcm-21, so their errata now live only there.
- Removed from lesson.errata (17): Concours 1 QCM 4, 5, 11, 18, 19; Concours 2 QCM 48; Concours 3 QCM 56, 63, 75; Concours 4 QCM 78, 88, 90, 91, 92 (really QCM 97 a: the ATPase correction text sits after the QCM 92 picture in the source), 94, 95, 100.
- Removed their 17 `erratum` callouts: §0 (91c), §1 (78e), §2 (63b), §4 (4, 94e, 5), §6 (11), §7 (19, 48), §8 (18), §9 (95c), §10 (97a, 56, 75, 88, 100, 90). The teaching text of every section was already correct (conductivity rises with T, α varies with dilution/pH, ΔH > ΔU, dispersed states, β⁺ threshold, Compton recoil electron, 1 mSv/yr limit, IV PET tracer, nodal L-type Ca, body-water percentages, homeotherm metabolism); nothing else changed.
- Added one `tip` callout in §9 and one in §10 pointing to the "UE3 — Concours blancs" chapter for the corrections.
- Kept: QCM 214 corr. e erratum (unit 20's own) and its callout in §3. Errata now 1.
- Merged into -21 (see its notes): QCM 48 (limit in sieverts), QCM 63 (claim wording, pH dependence), QCM 95c (T channels late diastole); added to -21: QCM 75 e (15 % is of body weight ≈ ¼ of total water). Not merged: the -20 QCM 56 version (said "12 + 4 = 16 L") was wrong — the gain is 86 − 80 = 6 kg, as -21 says.
- check_doc.py ✓ (11 sections, 21 visuals, 65 items, 1 erratum). Script: work_dedupe20/dedupe.py.

## Third pass (blind solve of all new/reworded items)
solved: 38 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none (minor: 0033 option d is true because reflection at muscle/bone depends on impedances, not frequency; 0041 needs solvent mass = 1000 − 31,5 g, both matched the stored key)
