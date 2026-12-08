# biocell-favro-04
checked: 33 items solved independently (blind, order/match shuffled; all 33 stored keys agreed with my answers) + 2 new items, 1 calc recomputed

## Answer-key changes
No stored key was wrong. The keys below changed only because I rewrote the item in place for originality. Each one copied a question from the book's own "Formule concours" (Q1–16). I kept the same id, type and course point, with a new stem and new options.
- 0001 (limits of the endomembrane system; copied QCM 1): `"correct": [0, 2, 4, 5]` → `"correct": [0, 2, 3]`
- 0003 (RER vs SER; copied QCM 3): `[0, 3, 5]` → `[0, 2, 4]`
- 0005 (Golgi dictyosome compartments; copied QCM 4): `[1, 3]` → `[0, 1, 2]`
- 0007 (LDL endocytic route; same five propositions as QCM 5): `[0, 2, 3]` → `[0, 1, 2, 4]`
- 0009 (lysosome; copied QCM 6): `[0, 3]` → `[0, 1, 2]`
- 0012 (co-translational entry; same propositions as QCM 8): `[1, 4, 5]` → `[0, 1, 2, 4]`
- 0016 (N-glycosylation site Asn-Gly-Thr; copied QCM 9): `[0, 2, 5]` → `[0, 1, 2, 3]`
- 0019 (fate of a misfolded glycoprotein; copied QCM 11): `[0, 2, 4]` → `[0, 1, 3, 4]`
- 0022 (forming a clathrin vesicle; copied QCM 13): `[0, 2, 3]` → `[0, 1, 4]`
- 0023 (KDEL added to a secreted protein; copied QCM 14): `[1, 2, 3]` → `[0, 1, 2]`
- 0024 (M6P tagging; copied QCM 15): `[0, 1, 3]` → `[0, 1, 3]` (same indices, new options)
- 0026 (docking/fusion; copied QCM 16): `[0, 2, 4]` → `[0, 1, 2]`
- 0031 (hydrolase vesicles; same proposition as QCM 5 E): `"answer": false` → `"answer": true`. The new statement says that clathrin-coated vesicles bud from the Golgi.
- 0021 match: two right-hand answers were the same word, "Clathrine" ("Membrane plasmique → endosome" and "TGN → endosome tardif"). I rewrote it as element ↔ role with 5 unique pairs (COP II, COP I, clathrin, Sar1, dynamin).
- I set `derived: true` and added the clause (fr/en/de) on these items: 0007 (LDL example), 0011 (specific proteins not named in the source), 0014 (own example of the charge rule), 0017 (own numeric example), 0023 (KDEL-addition scenario), 0025 (phosphotransferase deficiency / I-cell scenario).
- I kept 0011 (which ribosomes make which proteins). It asks the same kind of question as QCM 7, but every protein in it is different.

## Calculation fixes
- none. I recomputed 0017: 2 + 9 + 3 = 14; 14 − (3 + 1 + 5) = 5 sugars. Stored answer 5, tol 0.001 relative; the steps are correct.

## Content fixes (lesson / keypoints / explanations vs source)
- §5 translocation intro: the statement that all proteins start in the cytosol is now credited to the book ("selon le livre"), with a pointer to the new erratum on mitochondrially encoded proteins.
- I rewrote 12 items for originality (listed above).

## Translation fixes
- §6 formula `expr` contained French words ("Précurseur N-glycannique … oses"), but this field is shared by all languages. It now reads "(GlcNAc)₂ + (Man)₉ + (Glc)₃ = 14".

## Coverage (items added)
- 0035 — lysosomal hydrolase classes ↔ substrates (match; nucleases, proteases, glycosidases, lipases, sulfatases had no item)
- 0036 — multi-pass proteins: start/stop transfer signals take turns (tf)

## Errata added
- §32 start — the book says all protein synthesis starts in the cytosol — the 13 proteins encoded by human mtDNA (OXPHOS subunits) are made by mitochondrial ribosomes in the matrix. kind imprecise. Source: memory (standard textbook fact).
- §34 a) summary — the book applies dynamin and Hsp70 to COP I vesicles as well as clathrin ones — both are clathrin-specific; COP I uncoats after ARF GTP hydrolysis (ArfGAP). kind imprecise.
- Corrigé QCM 13 E — the correction says vesicles must be uncoated "avant de perdre leur revêtement", which is nonsensical — the intended meaning is "before being transported on microtubules". kind inconsistency.
- §34 c) Example 1 — the book says ER residents go to the Golgi "pour y parfaire leur maturation" — they escape with bulk flow and the KDEL receptor retrieves them. kind imprecise.
- I updated 2 existing errata:
  - Dynamin: the claim now includes QCM 13 D (marked true for "protéine G monomérique"). I also reworded the "fusion" part: the book's "fusion des membranes au niveau du col" refers to the fusion of the neck membranes that detaches the vesicle, which is defensible as a description of fission. So the main error is now the classification as a small monomeric G protein. The callout was rewritten to match.
  - Golgi/ERGIC: `where` now also cites Corrigé QCM 4 A ("un seul dictyosome", marked true).

## Errata removed
- none. I checked all 9 existing errata against the source and kept them: COP I in constitutive exocytosis (QCM 12 E key); CLIP generated in endo-lysosomal MIIC, not the Golgi; dynamin (reworded); ARF placed on the ER membrane; M6P receptor return by retromer rather than clathrin; endosome pH values; autophagosome origin from the TGN; ERGIC = CGN plus "one dictyosome"; Ran/Rab typo in QCM 16 D.

## Watch-list lines rejected
- none. Neither phase2_watch.md nor derived.md has lines for this slug.

## Open questions
- QCM 13 A (keyed true): clathrin "impliquée dans … l'exocytose". This holds only for regulated secretory granules forming at the TGN. Options: leave it, or add an imprecise erratum. Recommendation: leave it. It is consistent with the book's note and not wrong.
- SNARE "20 groupes" and Rab "plus de 30 membres": both are low next to current counts (~35 mammalian SNAREs, ~60 Rabs). "Plus de 30" is literally true. Recommendation: leave them unless the coordinator wants outdated-count errata. Not verified online.

## Third pass (blind solve of all new/reworded items)
solved: 16 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none. biocell-favro-04-0012: blind solver marked option F ("seule la poussée de l'élongation fait avancer la chaîne ; aucune chaperonne ne la tire") as true; source states the chain is "poussée par l'allongement de la chaîne et tirée ... par des protéines chaperonnes (dont la BiP)" — stored [0,1,2,4] is right.
### Items reworded for clarity (id — why)
- none
### Open questions
- none
