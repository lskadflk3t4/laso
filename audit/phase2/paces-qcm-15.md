# paces-qcm-15
checked: 12 items solved independently (4 qcm incl. 2 calc-type, 2 tf, 1 match, 1 order, 1 card read, 4 calc), 4 calcs recomputed (0007: 3e8/60 = 5 MHz; 0008: 3e8/3e-3 = 100 GHz; 0009: 6.6e-34 × 5e6 / 1.6e-19 = 2.06e-8 eV; 0010: 3.3e-27/1.38e-23 = 2.39e-4 K) plus every lesson number (worked example, scale values, erratum figures 5.98e15 K / 4.8e-4 K / 9.6e-4 K) — 0 disagreements with the stored keys.

Note: the unit file holds only the statements (QCM 120–123). The written corrections are in the raw book, inside a picture-text block (raw lines ~32114, "6. Les très basses fréquences…"); I read them there. QCM 68 of the X-ray chapter (raw 27940 / 31753) was also read to confirm the cross-reference in the 122 callout.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- 0001 (rewritten for originality, see Content fixes): "correct": [0, 2] → [0, 2, 4] — new options, so new key (deuterium nucleus: two nucleons, charge +e, same element as protium).
- 0005 (rewritten for originality): "correct": [0, 1, 2] → [0, 2, 3] — new options (laser on a mirror: push, equal E/B energies, E = c·B amplitudes).
- No stored key was found wrong.

## Calculation fixes
- none (all four calc answers, tol 0.02–0.03 relative, units and step numbers correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Originality: 0001 mirrored QCM 120 (same four propositions reworded) → rewritten in place as a question on the deuterium nucleus. 0005 mirrored QCM 121 (same propositions) → rewritten in place as a laser-on-mirror scenario (radiation pressure, energy split, E = c·B, propagation in vacuum).
- Originality: the lesson's worked example and keypoint used the book's own numbers (λ = 30 m → 10 MHz, 6.6e-27 J, 4.1e-8 eV; λ = 1 cm → 30 GHz). Replaced by own values: flow λ = 10 m → 30 MHz, 2.0e-26 J, 1.2e-7 eV, T_eq 1.4e-3 K; scale bars radio λ = 10 m (1.24e-7 eV) and microwaves λ = 1 mm (1.24e-3 eV); keypoint now "λ = 10 m ↔ 30 MHz; λ = 1 mm ↔ 300 GHz". Paragraph "hundreds of millions of times below the ionisation threshold" → "about a hundred million times" (13.6 / 1.24e-7 ≈ 1.1e8).
- Derived flags: `derived: true` + the fr/en/de clause added to 0001, 0002, 0004, 0005 (clause notes the book's key is wrong), 0006, 0007–0012 (own numbers / general knowledge; the book's corrections only settle nucleon composition, H = one proton, and the 122/123 values). 0003 left underived (settled by the correction: nucleons = protons and neutrons).
- 0011 explanation: "ν, T, E" (T ambiguous with equivalent temperature) → "frequency, period and energy".

## Translation fixes
- none (en/de compared string by string with fr)

## Coverage (items added: id — topic)
- 0013 — equivalent temperature: k·T vs ½·k·T convention (factor 2) and the eV/J unit trap behind the absurd 10¹⁶ K result (QCM 122 d theme, own numbers 2.76e-26 J → 2e-3 / 4e-3 K)

## Errata added (where — error — correct version)
- none new.
- Existing errata verified against the raw correction text and kept unchanged: QCM 121 (key) — correction says the wave carries energy but no momentum → it carries momentum and angular momentum; the false statement is d (energies are equal). QCM 122 d (error) — correction computes T = 2W/k with W in eV and k in J/K → 6e15 K; consistent units give 4.8e-4 K (E = kT) or ≈ 1e-3 K (E = ½kT). Each has exactly one callout (section 2 and section 3).

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- Callout QCM 122 also mentions that the X-ray chapter's duplicate (QCM 68) uses 10⁸ Hz (it treats λ as 3 m). Verified in the raw book; it is an error of that other chapter. Options: keep the sentence, or move it to an erratum in the X-ray chapter's document. Recommendation: keep here and add an erratum to the X-ray unit's document when it is audited.

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
