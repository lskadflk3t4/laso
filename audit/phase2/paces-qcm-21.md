# paces-qcm-21
checked: 35 existing items solved independently before reading the keys (16 qcm/tf, 1 order solved after shuffling, 1 match solved with shuffled right-hand sides, 20 calc); all 35 stored keys matched. 20 calc items + every worked number in the lesson recomputed in Python (balloon 318 K, CO₂ 1.32/1.54 kcal, gas 0.64 atm, near point 20 cm, slit 5.0°, ε 20 / T 0.79, 0.47 MeV, λ 0.099 h⁻¹, I-131 1.2 d, photoelectric 4.1 eV / 8.5 × 10⁵ m·s⁻¹, α 80 µm / 212 000, µ 0.325 mm⁻¹ / HVL 2.1 mm / 0.29 cm²·g⁻¹, 0.114 µSv·h⁻¹, 1250 V, MRI 2.9 µs, urea 1.06 mol, mixing 80 g·L⁻¹, aorta 0.20 m·s⁻¹ / Re 1265 / R 1.45 × 10⁸, PV loop 12 kPa / 60 %). The 7 new calc items (0039, 0044–0048, 0063) were also computed in Python.

Note on the source: unit 21 contains only the question papers ("énoncés"). The book's written corrections for these 100 QCMs are at the end of `units/paces-qcm/20.md` (lines ~226–880). I read them in full and used them as this unit's correction text for keys and errata.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none from error: all 35 stored keys matched my blind answers.
- Keys changed only because the item was rewritten for originality (new stem/options, see Content fixes):
  - 0006 (dispersed systems) — "correct": [0] → [0, 2]
  - 0007 (water on melting/freezing) — "answer": false → false (new statement: frozen bottle bursts because ice is denser)
  - 0009 (converging lens f' = +20 cm) — "correct": [2, 4] → [0, 1, 4]
  - 0012 (waves from a small lamp) — "correct": [0, 1, 2] → [0, 2, 3]
  - 0015 (Q = 0.0004 u, proton excess) — "correct": [0, 2] → [0, 2]
  - 0019 (proton/neutron in B field, cyclotron) — "correct": [1, 2, 3] → [0, 1, 3]
  - 0021 (CT/ultrasound) — "correct": [0, 1, 3] → [0, 1, 2, 4]
  - 0024 (quantity–unit pairs) — "correct": [1] → [0, 2, 3]
  - 0027 (arteriole radius halved) — "correct": [0, 2, 4] → [0, 1, 3]
  - 0028 (12-lead ECG) — "correct": [1, 2, 3] → [0, 1, 2]
  - 0030 (what hyperpolarises a neuron) — "correct": [0, 2, 3] → [0, 1]
  - 0032 (60 kg patient, oedema) — "correct": [0, 1, 2, 4] → [0, 2, 3]
  - 0033 (anuria: what accumulates) — "correct": [1, 2, 4] → [0, 1, 4]
  - 0034 (when ADH rises) — "correct": [1, 2, 3] → [1, 2]

## Calculation fixes
- 0002 steps: "T = 288 × 1.225 / 1.075 = 328.2 K = 55.2 °C" (328.2 K is 55.05 °C) → "T = 288.15 × 1.225 / 1.075 = 328.4 K, i.e. 55.2 °C" (answer 55.2 unchanged, fr/en/de).
- 0010 steps/explain: "sin θ = … = 0.07 rad" (a sine has no unit) → "sin θ = 0.07, so θ ≈ 0.070 rad; … = 4.0°"; explain now says θ ≈ sin θ = λ/a in radians (fr/en/de). Answer 4.0° unchanged.
- All other calc answers, units and relative tolerances (0.02–0.03) checked correct.

## Content fixes (lesson / keypoints / explanations vs source)
- Originality rewrites (same id, type and course point; new stem, new options/numbers, fr/en/de):
  - 0006: was QCM 6's option list (Indian ink / gelatine / whipped cream / milk / water-ethanol) → mayonnaise, shaving foam, fog, salt water, air.
  - 0007: was QCM 2 e reworded (rule/exception on melting) → frozen-bottle statement.
  - 0009: was QCM 9 options reworded → applied question on a +20 cm lens (vergence, focal rays, n = c/v, lens shape).
  - 0012: was QCM 49 a–e reworded → small-lamp scenario.
  - 0015: same structure as QCM 11 (mass difference, three energy options, EC/β) → now tests the 1.022 MeV β⁺ threshold, EC with X/Auger, Z − 1.
  - 0019: was QCM 25 a–c + accelerator → proton vs neutron in a B field, cyclotron frequency f = qB/(2πm).
  - 0021: was QCM 15/16 options → new numbers and angles (60 × 2.5 mm, frequency vs depth, sinogram rows, speed-of-sound assumption).
  - 0024: was QCM 92 options reworded → quantity–unit pairs incl. Ca²⁺ mEq and 0.5 mol of entities.
  - 0027: was QCM 78/80 options reworded → arteriole radius halved (r⁴), R independent of flow.
  - 0028: was QCM 53/84 options reworded → aVR/aVL/aVF plane, lead II, V5–V6, U wave, QRS width.
  - 0030: was QCM 82 almost verbatim (same −70 mV set-up, same four changes) → which manipulations hyperpolarise a neuron.
  - 0032: was QCM 56 with new numbers but the same propositions → ECF 20 %, inulin, interstitium by difference, venous pressure, total water.
  - 0033: was QCM 88 options reworded → what accumulates in anuria (K⁺, fixed acids, water).
  - 0034: was QCM 100 options reworded → situations that raise ADH.
- `derived: true` + clause added (fr/en/de): "Réponse déduite du cours (pas de corrigé dans le livre)." on 0001, 0006, 0009, 0015, 0019, 0021, 0024, 0027, 0028, 0032, 0033, 0034. For own-number calcs, the clause is "Valeurs originales : réponse calculée ici (pas de corrigé dans le livre)." on 0002, 0003, 0004, 0005, 0008, 0010, 0011, 0013, 0014, 0016, 0017, 0018, 0020, 0022, 0023, 0025, 0026, 0029, 0031. Not derived (settled by the written correction): 0007, 0012, 0030, 0035.
- Lesson: these changes add correct science where the book's corrections are wrong, and add notions the papers test that the lesson lacked:
  - §1 dispersed states: aerosol (fog) and mayonnaise added, with the phase rule (liquid/liquid, gas/liquid, liquid/gas).
  - §3: new bullet on the β⁺ threshold (> 1.022 MeV, otherwise EC only; I-125 ≈ 0.19 MeV).
  - §4 X-rays bullet: what the cathode and anode emit, and the ≈ 1 % yield.
  - §5 table: three rows added (water = 0 HU / air −1000; short T1 bright on T1 and long T2 bright on T2; T2* < T2).
  - §6 "water and ions": K⁺ more mobile than Na⁺, H⁺/OH⁻ most mobile, α of a weak electrolyte grows on dilution, water's thermal conductivity rises with T.
  - §7: BP measured seated or lying with the cuff at heart level; liquid vs gas viscosity vs T; Poiseuille R = 8ηL/(πr⁴) independent of flow; new table row for ion concentrations (K⁺, Na⁺, Ca²⁺).
  - §8: calculated vs effective osmolarity (glucose counts, urea does not); homeotherm adapts metabolism (shivering, thermogenesis); ADH acts on the collecting duct and is suppressed by low osmolality; Ca-channel row (L-type also in nodal cells, T in nodal + atrial); ATPase row (P = phosphorylated intermediate).
  - Keypoints and summary: radioactivity line ("β⁺ only if > 1.022 MeV") and clinical-cases line ("effective osmolarity ≈ 2 × Na⁺ + glucose").
- No other lesson statement contradicted the source or the science. Old lesson statements on "effective osmolarity = 2 × Na" and "excess protons → EC or β⁺" were incomplete; they are now completed (above).

## Translation fixes
- none needed. I read the lesson, keypoints and all items in fr/en/de, and a script checked that numbers match across languages. The only differences it flagged are deliberate wording differences (D1/D2 vs I/II; "divisé par 2" vs "halved"; "37 % of 37 %").

## Coverage (items added: id — topic)
- 0036 — Compton vs photoelectric vs pair production (QCM 19, 50)
- 0037 — X-ray tube: cathode/anode, ≈1 % yield, focal spot, Hounsfield scale (QCM 40, 42)
- 0038 — MRI T1/T2 weighting with own tissue values, TE/TR, T2* (QCM 43, 44)
- 0039 — calc: transverse magnetisation e^(−t/T2), 13.5 % (QCM 44 c–e)
- 0040 — PET-CT: emission vs transmission, both ionising (QCM 18)
- 0041 — tf: radiosensitivity, marrow vs brain (QCM 13)
- 0042 — nuclear stability, N/Z, decay mode by excess (QCM 35)
- 0043 — nuclear reaction notation ¹⁸O(p,n)¹⁸F, needs a cyclotron (QCM 41)
- 0044 — calc: prism at grazing incidence, N = 1.465 (QCM 37–38)
- 0045 — calc: van der Waals pressure of CO₂, 22.4 bar (QCM 31)
- 0046 — calc: cryoscopic molar mass, 216 g·mol⁻¹ (QCM 30)
- 0047 — calc: Beer-Lambert transmittance, 50.1 % (QCM 33)
- 0048 — calc: Reynolds number, 1656 (QCM 65)
- 0049 — Bernoulli in a narrowing (QCM 81)
- 0050 — tf: viscosity vs temperature, liquid vs gas (QCM 78 e)
- 0051 — Fick / Stokes-Einstein factors (QCM 55, 86, 87)
- 0052 — card: serum protein electrophoresis mobility (QCM 85)
- 0053 — match: GLUT1–5 (QCM 73)
- 0054 — match: P/V/F ATPases and inhibitors (QCM 97)
- 0055 — cardiac Ca channels L/T, TTX (QCM 95)
- 0056 — order: ventricular action potential phases (QCM 70–71)
- 0057 — electrotonic potentials (QCM 96)
- 0058 — facilitated diffusion properties (QCM 72)
- 0059 — direction of ion gradients and concentration values (QCM 74, 98–99)
- 0060 — body water vs age, sex and fat; compartments (QCM 75)
- 0061 — thermoregulation and fever (QCM 58, 90)
- 0062 — water and ion properties: mobility, Ostwald, freezing point, conductivity (QCM 62, 63, 91)
- 0063 — calc: anion gap, 28 mmol·L⁻¹ (QCM 57 e)
- 0064 — hypertonic dehydration (QCM 89)
- 0065 — blood-pressure measurement (QCM 51)
All 30 are `source: gen` and use their own scenarios and numbers. Total is now 65 items (under the ~70 limit).

## Errata added (where — error — correct version)
Each erratum below has exactly one `erratum` callout, placed in the section that teaches the topic. All come from the written correction text in 20.md, not from tick marks.
- QCM 4 (corrigé) — says ΔH = ΔU for the ideal gas, then uses m c_p ΔT — ΔH = ΔU + nRΔT (inconsistency) [§1]
- QCM 5 (corrigé) — foam and emulsion descriptions swapped — foam = gas in liquid; emulsion = liquid in liquid (error) [§1]
- QCM 32 (corrigé) — ε = 40 cm²·mol⁻¹, so "other answer" — 40 L·mol⁻¹·cm⁻¹ = 4 × 10⁴ cm²·mol⁻¹, which was one of the options (key) [§2]
- QCM 11 (corrigé) — I-125 → Te-125 also possible by β⁺ — Q ≈ 0.19 MeV < 1.022 MeV, so EC only (key) [§3]
- QCM 41 (corrigé) — written as ²⁰¹Tl(p;n), one neutron — ²⁰³Tl(p,3n)²⁰¹Pb, three neutrons (key) [§3]
- QCM 19 (corrigé) — Compton "produces no electron overall" — a Compton (recoil) electron is ejected (imprecise) [§4]
- QCM 40 (corrigé) — X-rays have a "thermoelectric" origin — their origin is electronic (braking, shell rearrangement) (imprecise) [§4]
- QCM 48 (corrigé) — 1.14 × 10⁻⁴ mGy·h⁻¹ = "0.114 × 10⁻⁴ µGy·h⁻¹" — 0.114 µGy·h⁻¹ (error, factor 10⁴) [§4]
- QCM 18 (corrigé) — PET tracer given by the "vénérienne" route — intravenous (imprecise, meaning-changing typo) [§5]
- QCM 29 (corrigé) — osmolarity 230 mosm·L⁻¹ — 280 mosm·L⁻¹ with the book's own data (key) [§6]
- QCM 59–61 (statement and correction) — lactate M = 27 Da — real value ≈ 89 g·mol⁻¹ (imprecise) [§6]
- QCM 63 (corrigé) — α of a weak electrolyte does not depend on concentration — α grows on dilution; Ka is the constant (key) [§6]
- QCM 91 c (corrigé) — water's thermal conductivity falls between 37 and 41 °C — it rises (≈ 0.60 → 0.63 W·m⁻¹·K⁻¹ from 20 to 40 °C) (key) [§6]. Value from memory, not checked online.
- QCM 91 d (corrigé) — Na⁺ more mobile than K⁺ marked true — K⁺ is more mobile (≈ 7.6 vs 5.2 × 10⁻⁸ m²·V⁻¹·s⁻¹) (key) [§6]
- QCM 94 e (corrigé) — P_O₂ = 22 × 1 = 22 atm — 0.22 atm (imprecise; the option itself was right) [§6]
- QCM 51 (corrigé) — BP measured standing with arms hanging, never lying — seated or lying, cuff at heart level; supine is routine (error) [§7]. Measurement-position guidance (ESH/AHA) is from memory, not checked online.
- QCM 78 e (corrigé) — viscosity increases with temperature (no distinction) — liquids decrease, gases increase (imprecise) [§7]
- QCM 80 d (corrigé) — Poiseuille resistance inversely proportional to flow — R = 8ηL/(πr⁴) is independent of flow (key) [§7]
- QCM 95 c (corrigé) — nodal cells have only T-type, not L-type Ca channels — nodal cells have L-type (it carries phase 0) and T-type (key) [§8]
- QCM 56 (corrigé) — 80 × 40 % = 3.2 L; gain 4 L then +6 L; 18 L used to validate 18.8 L — 32 L; gain 6 L; 18 L at 15 % or 18.8 L at 16 % (inconsistency) [§8]
- QCM 57 (corrigé) — total osmolarity 260; effective osmolarity = sodium only — 265; effective = 2Na + glucose = 255 (error) [§8]
- QCM 75 b (corrigé) — "if water content increases…" — should read fat content (imprecise typo) [§8]
- QCM 88 c (corrigé) — normal pH 7.35–7.54 — 7.35–7.45 (imprecise typo) [§8]
- QCM 90 a/c (corrigé) — homeotherm metabolism independent of the surroundings; "fusion" — metabolism adapts (the correction itself admits ×5 in the cold); the word should be shivering (key/inconsistency) [§8]
- QCM 97 a (corrigé) — P-type ATPases carry a single ion — Na⁺/K⁺ and H⁺/K⁺ are P-type; P = phosphorylated intermediate (imprecise) [§8]
- QCM 100 (corrigé) — ADH increases intestinal water absorption; a fall in osmolality stimulates it — renal collecting duct; a rise in osmolality stimulates it (key) [§8]
Total: 26 errata (there were none before).

## Errata removed (where — why)
- none (the document had no errata before this audit)

## Watch-list lines rejected (reason)
- none: phase2_watch.md has no line for paces-qcm-21. The derived.md lines for paces-qcm-21 (0001–0032, "own numeric example" etc.) were confirmed, and those items now carry `derived: true` and the clause.
- Related: phase2_watch.md's paces-qcm-20 line ("lesson contradicts book key (nodal L-type Ca, homeotherm metabolism)") is about these same mock-exam corrections. I confirmed both points here as errata (QCM 95, QCM 90).

## Open questions (location — options — recommendation)
- Duplicate errata with paces-qcm-20 — the UE3 mock-exam corrections physically sit in 20.md, and the paces-qcm-20 document also has two lesson sections about them. Its auditor (job pre10) may record the same errata. Options: (a) keep them only here, the mock-exam document; (b) keep them in both. Recommendation: (a). The coordinator should tell the paces-qcm-20 auditor, or prune duplicates after both audits.
- QCM 7 — the text of the correction calls proposition 2 (Listing's reduced eye = converging lens) false, which would make the answer "1, 3" = "autre réponse". The tick mark is on a (1, 2, 3). Per the PACES rule (no errata from tick marks), no erratum was added. The lesson follows the text (reduced eye = single spherical refracting surface). Recommendation: leave as is.
- QCM 77 — the correction says a stiffer, hypertrophied LV leaves end-diastolic pressure unchanged and lowers EDV. Many courses instead teach that lower compliance raises EDP for the same volume. Both readings depend on what is held constant. The lesson only says filling, EDV, stroke volume and work fall. Options: add a nuance note / leave. Recommendation: leave; this is a convention issue, not a clear error.
- QCM 28 — the correction's reasoning ("during breath-hold the partial pressure stays at 1 atm") is physically doubtful, because alveolar gas is compressed at depth. The conclusion ("other answer") holds either way, so no erratum was added. Recommendation: leave.

## Coordinator cleanup (errata de-duplication)
paces-qcm-20 also carried 17 errata for these mock exams; they were removed there and checked against this unit's 26.
- Same point already here, -21 kept as is (as or more precise): QCM 4, 5, 11, 18, 19, 56 (-20 wrongly said the gain was 4 L), 78e, 88c, 90a/c, 91c, 94e, 97a (-20 had it as "QCM 92 a"), 100.
- Merged a detail from -20:
  - QCM 63 → "QCM 63 b (corrigé)"; claim now matches the book (α "fixed for a species, whatever the solution"); fix + §6 callout add that α also depends on the pH of the medium.
  - QCM 48: fix adds that the 1 mSv/yr (1/8760 mSv/h) limit is an effective dose in sieverts (0.114 µSv·h⁻¹; the question takes 1 Sv ≈ 1 Gy); §4 callout adds "a dose limit is expressed in sieverts".
  - QCM 95 c: fix adds that T channels act mainly at the end of slow diastolic depolarisation (already in the §8 callout).
- Added: "QCM 75 e (corrigé)" (imprecise) — the correction relates interstitium 15 % / intracellular 40 % to total water; they are % of body weight (≈ ¼ and ≈ ⅔ of total water); e stays false. New `erratum` callout in §8 after the QCM 75 b callout.
- Errata 26 → 27. check_doc.py ✓ (9 sections, 14 visuals, 65 items, 27 errata). Script: work_dedupe20/dedupe.py.


## Third pass (blind solve of all new/reworded items)
solved: 45 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
