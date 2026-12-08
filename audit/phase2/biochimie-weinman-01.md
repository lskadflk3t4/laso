# biochimie-weinman-01
checked: 39 items solved independently (all qcm/tf/order/match, plus 7 calcs; all matched the stored keys), 7 calcs recomputed + lesson numbers (pI 6.1, saturation scale 9.1/50/75/90/99 %, helix 10 res → 15 Å / 2.8 turns, Ramachandran table vs source)

## Answer-key changes
- none (all stored keys confirmed). The book chapter has no QCMs/corrections, so no item mirrors a book question.

## Calculation fixes
- none (0002 pI 5.8; 0016 27 Å; 0017 42 D; 0032 0.75; 0033 20 µM; 0034 −35.6 kJ/mol (Python −35.61); 0036 nH 3.03 vs stored 3.0, tol 0.05 relative OK)

## Content fixes (lesson / keypoints / explanations vs source)
- §16 MWC comparison table, "Paramètres" row: said "L = [T₀]/[R₀] ; c = rapport des affinités T/R". The book uses L = constant of T₀ → R₀ (so L < 1 when T₀ predominates) and c = affinity R / affinity T (> 1), giving Lc, Lc², … Row rewritten to the book's convention (fr/en/de).
- §16: erratum callout on "L < 1" replaced by a `tip` callout explaining the two notations (course: L < 1; original MWC/most textbooks: L = [T₀]/[R₀] ≫ 1).
- 0040 explain: no longer says the book is inconsistent; now explains both conventions.
- Added "derived": true + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) to items whose answer is reasoned/computed rather than stated in the source: 0002, 0003, 0006, 0008, 0016, 0017, 0032, 0033, 0034, 0036, 0038, 0040 (and new 0049).

## Translation fixes
- none

## Coverage (items added: id — topic)
- 0047 — living systems are never at equilibrium with their surroundings (Partie I "Logique moléculaire")
- 0048 — dipole-compensating residues at α-helix ends
- 0049 — X–Pro bonds: trans still predominant, cis more accessible (ties to new erratum)

## Errata added (where — error — correct version)
- Introduction (age of the Universe) — "about 15 billion years" — outdated; ≈ 13.8 billion years (from memory, Planck-era value; not web-verified). Callout added in section 0.
- §La fonction α-aminoacide (peptide bond) — trans most favourable "except for bonds involving proline" — trans still predominates for X–Pro; cis is only much more frequent there (consistent with the book's own later "certaines liaisons X–Pro"). Callout added in section 3. kind imprecise.
- Existing "§ Configuration du Cα" (inconsistency) had no callout: erratum callout added in section 1.

## Errata removed (where — why)
- § Modèle concerté (MWC), "T₀ favoured with L < 1" — not an error: the book defines L as the T₀ → R₀ equilibrium constant and uses Lc with c = KR/KT > 1, which is self-consistent (L < 1 ⇔ T₀ predominates). The old erratum assumed the other convention. Entry removed; callout turned into a tip on notation.
- § Liaison d'un ligand sur un seul site, "ΔG = RT log Ka = RT log Kd" — the formula only exists inside a `<!-- picture text -->` OCR block, where minus signs are lost; rests on conversion noise. Entry + callout removed (the lesson formula ΔG° = −RT ln Ka = RT ln Kd stays).
- Kept: § Chaînes latérales polaires non ionisables ("amide of N and G" → N and Q; in the prose, real typo) and § Configuration du Cα (two vs four stereoisomers for Ile/Thr).

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- §Protéines transmembranaires (lesson S12, item 0028) — the book calls single-pass proteins "monotopiques" (e.g. receptors). In IUPAC/international usage, "monotopic" means attached to one leaflet without crossing, and single-pass = "bitopic"; the book's sense is, however, common in French courses. Options: (a) leave as is; (b) add a `tip` (not erratum) noting the international usage; (c) record an erratum. Recommendation: (b).
- §Ponts disulfure ("absents dans les protéines intracellulaires") — lesson already says "pratiquement absents"; strictly, stable disulfides are rare in the cytosol but present in ER/lysosomal/extracellular-domain proteins. Recommendation: leave (no erratum) unless the coordinator wants an "imprecise" entry.

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
