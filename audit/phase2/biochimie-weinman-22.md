# biochimie-weinman-22
checked: 32 items solved independently (all qcm/tf/order/match + 4 calcs; order/match solved shuffled; all matched the stored keys), 4 calcs recomputed (0009 56 kDa, 0017 12 domains, 0022 10 sites, 0025 1 200 000) + lesson numbers (IgG ≈ 8 + 2 + 0.5 + 1 = 11.5 g/L vs scale 11; IgE scale value)

## Answer-key changes
- none (all stored keys confirmed). The chapter has no QCMs/corrections, so no item mirrors a book question.

## Calculation fixes
- none

## Content fixes (lesson / keypoints / explanations vs source)
- S11 serum-concentration scale: IgE "0.0003 g/L" → "0.0001 g/L" (the value in the book's Tableau 22.1; 0.0003 was not from the source).
- S11 class table, IgG row: "opsonines" → "opsonines (surtout IgG1, IgG3)" (fr/en/de), consistent with the new erratum.
- 0004 (match): two right-hand answers were equivalent ("réponse TH1" vs "immunité cellulaire (TH1)", same for TH2), so pairings were ambiguous (PHASE2_PRE rule 6). Rewritten in place, same id/type/point: cytokine sets → secreting cell (IL-12 + TNF-α → DC1; IL-6 + IL-10 → DC2; IL-2, IFN-γ, TNF-β → TH1; IL-4, IL-5, IL-13 → TH2); explain updated.
- 0002 why[3]: justified the wrong thing (described DC2 for an option about DC1). Now: "True: IL-12 and TNF-α from DC1 → TH1 (DC2 … → TH2)".
- Added "derived": true + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) to items whose answer is computed or reasoned rather than stated: 0009, 0017, 0022, 0024 (option 1 contradicts the book, see erratum), 0025, 0027 (anode→cathode order is general knowledge), and new 0034.

## Translation fixes
- none (fr/en/de agree in meaning throughout).

## Coverage (items added: id — topic)
- 0033 — TCR-CD3 complex: invariant CD3 dimers, TCR specificity, γδ T cells, V-J vs V-D-J
- 0034 — polyclonal vs monoclonal antibodies (epitopes)
- 0035 — IgG subclasses: C1q binding (IgG1–3), IgG1 most abundant, Fc and placental transfer, subclasses = heavy-chain variants
- 0036 — immunoelectrophoresis principle for typing a monoclonal Ig
- 0037 — CD nomenclature and marker profiles (> 200 CDs)
- 0038 — evolution: insects rely on innate immunity (haemocytes + antimicrobial proteins)

## Errata added (where — error — correct version)
- Classes des immunoglobulines (IgG) / Lymphocytes T et B — book says all IgG act as opsonins, yet attributes non-opsonising IgG isotypes to TH2 (internal inconsistency) — opsonisation is mainly by IgG1 and IgG3 (strong Fcγ-receptor binding); IgG2/IgG4 bind weakly. kind inconsistency; callout added in S11.
- Existing CD3 erratum (kept, wording refined): book's "five chains" forming three dimers — the γε, δε, ζζ dimers are six chains of four types; "five" only matches the chain types described historically (γ, δ, ε, ζ, η). Entry fix + S6 callout updated.

## Errata removed (where — why)
- none. All six existing errata checked against the source and current knowledge and kept: κ/λ "V, J and D" segments (error); heavy-chain disease "non-neoplastic plasma cells" (error); IgM "always pentameric" vs membrane receptor (inconsistency); CD3 "five chains" (imprecise, reworded); monoclonal = "recognises one epitope" (imprecise); flagella among endosymbiotic genomes (imprecise/outdated). Each has exactly one callout in the section where the topic is taught.

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- §Immunoglobulinopathies (Waldenström) — book: monoclonal IgM "sometimes above 100 g/L". This looks implausibly high (total serum protein is ≈ 70 g/L; typical Waldenström spikes are tens of g/L) and may be a typo for 10 g/L. Not used in the lesson or items. Options: (a) leave; (b) add an "imprecise" erratum. Recommendation: (a) unless the coordinator can check the printed page (from memory, not web-verified).
- §CMH classe I — book gives α chain "≈ 390 residues" and a groove "18 Å wide"; common textbook values are ≈ 340–365 residues and a groove ≈ 25 Å long × 10 Å wide. The lesson keeps 44 kDa and "≈ 18 Å (book)". Recommendation: leave (dimension conventions vary; not clearly wrong).
- S0 timeline: `date` fields "Invertébrés"/"Vertébrés" are plain strings (not lang objects), so they show in French in en/de. Recommendation: leave, or the coordinator may replace them with neutral labels.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
