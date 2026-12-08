# paces-qcm-06
checked: 59 items solved independently (31 qcm option by option, 13 tf, 7 match, 2 order, 3 calc, 6 cards reviewed). All stored answers matched mine. 3 calcs recomputed in Python (Ca²⁺ ratio 2×10⁴, centromeric index 0.25, receptor occupancy 0.75), all correct. The 8 new items and 37 rewritten items were then solved again.
Source note: this unit (book "UE2 — Biologie cellulaire", QCMs 1–179) contains only QCM statements and no corrections or answer key. So every answer is derived from the course, and no erratum can be based on written correction text.
## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No stored key was wrong. The keys below changed only because the items were rewritten in place for originality (see Content fixes). Each new stem/statement was solved independently:
  - 0001 (now: what an archaeon lacks): "correct": [0, 1, 4] → [0, 3]
  - 0002 tf (now: virus lacks ribosomes/metabolism): "answer": false → true
  - 0003 (now: enveloped (+)RNA virus scenario): [0, 1, 4] → [0, 1, 4]
  - 0004 (now: NLS / PTS1 / signal-peptide proteins): [0, 3] → [0, 2, 3]
  - 0005 (now: primary skin-fibroblast culture): [0, 1, 3] → [0, 1, 3]
  - 0007 tf (now: HSC loses self-renewal at first division): false → false
  - 0008 (now: bacterium at 15 °C, homeoviscous adaptation): [0, 3] → [0, 1, 3]
  - 0009 (now: annexin V / PS exposure in apoptosis): [0, 2, 4] → [0, 1, 3]
  - 0011 tf (now: survives basic-pH wash, needs detergent → integral): true → true
  - 0012 (now: cholesterol extraction by methyl-β-cyclodextrin): [0, 1] → [0, 1, 2]
  - 0016 tf (now: aquaporins pass protons as easily as water): false → false
  - 0018 (now: SRP in a membrane-free translation system): [0, 1, 4] → [0, 1, 2]
  - 0020 tf (now: transferrin sent to the lysosome): false → false
  - 0022 (now: bafilomycin on lysosomes): [0, 1, 3] → [0, 1, 2]
  - 0023 (now: one E3 ligase inactivated): [1, 3, 4] → [0, 2, 3]
  - 0024 (now: Zellweger syndrome): [0, 2, 3] → [0, 1, 3]
  - 0026 tf (now: matrix protein without presequence stays cytosolic): false → true
  - 0029 (now: nocodazole on interphase cells): [0, 2, 4] → [0, 2, 4]
  - 0030 (now: proteins that limit actin growth): [1] → [0, 1, 2]
  - 0031 tf (now: intermediate filaments anchored to adherens junctions): false → false
  - 0033 (now: Ran unable to bind GTP): [0, 1, 4] → [0, 1, 3]
  - 0034 tf (now: lamins vs laminin): false → true
  - 0035 (now: karyotype for suspected trisomy 21): [0, 3] → [0, 1, 4]
  - 0036 (now: scurvy vs Marfan): [0, 2, 3] → [0, 1, 2]
  - 0038 tf (now: aggrecan on hyaluronan, non-covalent): false → true
  - 0039 (now: soluble RGD peptide): [0, 2, 4] → [0, 1, 4]
  - 0043 tf (now: cancer cell escapes senescence via telomerase): false → true
  - 0045 tf (now: tumour suppressor acts after one allele lost): true → false
  - 0047 (now: cholera toxin on αs): [0, 2, 3] → [0, 1, 4]
  - 0049 (now: Gi-coupled receptor activated): [1, 2, 3] → [0, 1, 2, 4]
  - 0050 tf (now: caffeine prolongs PKA activation): false → true
  - 0051 (now: Gq hormone, PLC/IP₃/Ca²⁺/DAG): [0, 1] → [0, 1, 3]
  - 0052 (now: 90 kDa protein with NLS only): [0, 1, 2] → [0, 1, 3]
  - 0055 (now: fibroblasts on fibronectin without Ca²⁺/Mg²⁺): [0, 1, 3] → [0, 1, 2]
  - 0056 tf (now: BrdU into RNA in G1): false → false
  - 0057 (now: two ligands with Kd 1 nM and 100 nM): [0, 1] → [0, 1, 3]
  - 0058 tf (now: CED-9 loss-of-function → excess death): false → true
## Calculation fixes
- none. 0015 (2 mM / 100 nM = 2×10⁴), 0032 (IC = 2/(2+6) = 0.25) and 0046 (6/(6+2) = 0.75) are correct. Units and tol (relative 0.01–0.02) are fine. These 3 calcs use made-up numbers and were not flagged as derived. They are now `derived: true` with the calc clause.
## Content fixes (lesson / keypoints / explanations vs source)
- Derived flags: every item (59 existing + 8 new) now has `derived: true` and the clause "Réponse déduite du cours (le livre ne donne pas de corrigé pour ce chapitre)." in fr/en/de (the calc clause for calcs). Before, only 0055–0059 had `derived: true`, and none had the clause.
- Originality: 37 items were rewritten in place (same id and type, same course point, new angle or scenario and my own options). Each one repeated the propositions of a book QCM, often verbatim: 0001 (book Q1/2), 0002 (Q3b), 0003 (Q10), 0004 (Q13), 0005 (Q14/16), 0007 (Q130d), 0008 (Q29), 0009 (Q33), 0011 (Q30), 0012 (Q24/26), 0016 (Q39c), 0018 (Q47), 0020 (Q44c), 0022 (Q60), 0023 (Q63/65), 0024 (Q68), 0026 (Q80), 0029 (Q87–89), 0030 (Q92), 0031 (Q96a), 0033 (Q103), 0034 (Q102b), 0035 (Q106/108), 0036 (Q115), 0038 (Q119a), 0039 (Q113), 0043 (Q132c), 0045 (Q134b), 0047 (Q152), 0049 (Q157, same toxin and same five propositions), 0050 (Q156), 0051 (Q150), 0052 (Q161), 0055 (Q109, identical), 0056 (Q133e), 0057 (Q146/148), 0058 (Q141c, identical). I judged these original and left them as they are: 0006, 0010, 0013, 0014, 0015, 0017, 0019, 0021, 0025, 0027, 0028, 0032, 0037, 0040, 0041, 0042, 0044, 0046, 0048, 0053, 0054, 0059.
- §Membranes, structure (1st paragraph): "rien n'y est lié de façon covalente" → "les lipides n'y sont pas liés entre eux de façon covalente" in fr/en/de. The old wording was wrong given covalent GPI, acyl and prenyl anchors.
- §Protéasome: "de l'ordre d'un tiers des chaînes fraîchement synthétisées" is now presented as "jusqu'à un tiers selon certaines estimations, chiffre discuté" in fr/en/de. The DRiP figure is debated. From memory.
- Everything else in the lesson was checked and is consistent with established cell biology: ion concentrations, cytoskeleton diameters, sorting signals, cyclin/Cdk timing, CED/Bcl-2 equivalences, nuclear-transport table and OXPHOS diagnostic table.
## Translation fixes
- none needed. The automatic number check across fr/en/de found only false positives (number words). New and rewritten items were written in all three languages together.
## Coverage (items added: id — topic)
- paces-qcm-06-0060 — qcm: ER quality control (calnexin/calreticulin, BiP, retrotranslocation) [book Q51, 52]
- paces-qcm-06-0061 — match: secretory-pathway events ↔ compartment (RE, cis-Golgi, trans cisternae, TGN, granules) [Q53–55, 58]
- paces-qcm-06-0062 — tf: brefeldin A (false statement) [Q55b]
- paces-qcm-06-0063 — qcm: CpG methylation + H3K9me, HP1, HDAC [Q101]
- paces-qcm-06-0064 — qcm: nucleolus and ribosome biogenesis in a secretory cell [Q99, 103, 105]
- paces-qcm-06-0065 — qcm: caspase 9 vs 8, intrinsic pathway [Q175–177]
- paces-qcm-06-0066 — tf: Akt phosphorylates Bad (survival) [Q158]
- paces-qcm-06-0067 — tf: mtDNA heteroplasmy in siblings [Q162–163]
- Item count is now 67 (cap ~70). The tf balance is 10 true / 7 false.
## Errata added (where — error — correct version)
- none. The unit has no written corrections, so under the PACES rule no erratum can be recorded. The book's QCM statements contain many deliberate traps, but these are not errors.
## Errata removed (where — why)
- none (the document had 0 errata, and every topic is taught with standard science).
## Watch-list lines rejected (reason)
- None rejected. The derived.md lines for 0055–0059 ("source gives the QCM statements only, no answer key; BrdU/CAK from general knowledge") are confirmed and extended to all items. The phase2_watch.md line "Pre-Phase-1 calc items with invented numbers not flagged derived: paces-qcm-06" is confirmed and fixed (0015, 0032, 0046 are now derived).
## Open questions (location — options — recommendation)
- Several rewritten items are scenario-based and rely on general knowledge beyond the book's statements: 0008 homeoviscous adaptation, 0009 annexin V, 0012 methyl-β-cyclodextrin and caveolae, 0022 bafilomycin, 0024 Zellweger, 0036 scurvy, 0039 RGD peptide, 0047 cholera toxin, 0049 Gi. These are standard first-year facts, and the lesson already teaches the underlying mechanisms. Options: keep them, or add a sentence to the lesson for each named agent. Recommendation: keep. The lesson's tables already name cholera toxin, pertussis toxin and wortmannin.
- I did not verify any fact online (the bacteria/human cell ratio, the DRiP figure and the BrdU and CED-9 phenotypes are from memory).

## Third pass (blind solve of all new/reworded items)
solved: 45 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- None.
### Items reworded for clarity (id — why)
- None.
### Open questions
- None.
