# physio-06
checked: 44 items solved independently (20 qcm, 14 tf, 5 match and 4 order shuffled by script, 1 calc; answered blind and diffed by script: 0 disagreements; the 4 cards read against the source), 1 calc recomputed in Python (5 × 10⁻¹⁰ mol·L⁻¹ × 20 000 g·mol⁻¹ = 10 µg·L⁻¹, tol 0.02 relative), plus the lesson's numbers (Mr NO = 30.0, GABA = 103.1, GH 191 aa ≈ 21 kDa, fasting insulin 5–15 µU/mL ≈ 30–90 pmol/L used in an erratum)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my blind answers; the book has no QCMs or written corrections in this chapter; its self-test is online only)

## Calculation fixes
- none (item 0012: answer 10 µg/L, tol 0.02, unit and steps reproduce)

## Content fixes (lesson / keypoints / explanations vs source)
- S1 hormone concentration paragraph: "(10⁻⁹ à 10⁻⁶ mol·L⁻¹)" → "(de l'ordre de 10⁻¹² à 10⁻⁶ mol·L⁻¹ selon l'hormone)" (fr/en/de). The book's range stays visible in a new erratum callout.
- S1 molecule-diversity paragraph: "monoxyde d'azote, GABA : Mr ≈ 100" → "monoxyde d'azote : Mr ≈ 30 ; GABA : Mr ≈ 100"; the scale block had one bar "NO / GABA 100 Da" and now has NO 30, GABA 103, growth hormone 21 500 Da. Erratum callout added.
- S1 signal-molecule table, steroid/thyroid row: "Traversent la membrane ; récepteurs nucléaires → gènes" → "Entrent dans la cellule (stéroïdes par diffusion, T3 par des transporteurs) ; récepteurs nucléaires → gènes", to match §6.6.
- S2 last paragraph: monomeric G proteins "(une seule chaîne, non fixées à la membrane)" → "(une seule chaîne, pas limitées à la membrane plasmique)", which is what §6.3 of the book says.
- S3 adrenaline/muscle paragraph and flow: PKA "active (par phosphorylation) la glycogène phosphorylase, qui coupe le glycogène" → PKA phosphorylates phosphorylase kinase, which phosphorylates glycogen phosphorylase, which releases glucose-1-phosphate that goes into muscle glycolysis. The flow gained the step "Phosphorylase kinase phosphorylée" and its last step changed from "Glycogène → glucose" to "Glycogène → glucose-1-phosphate → glycolyse". Erratum callout added. From memory (standard biochemistry).
- S3 Akt paragraph: Phase 1 had silently corrected the book's "phosphorylases". The text now says "Des phosphatases (enzymes qui retirent les groupes phosphate)", and an erratum callout shows the book's wording.
- S3 monomeric G protein paragraph: "Non ancrées à la membrane, elles diffusent localement" → "Elles ne font pas partie du complexe récepteur et relaient le signal localement ; beaucoup (Ras, par exemple) sont accrochées à la face interne de la membrane par une ancre lipidique". Erratum callout added. From memory (standard cell biology).
- S5 trap callout: "et l'hormone thyroïdienne entre par des transporteurs, d'après ce chapitre" → "et l'hormone thyroïdienne entre dans ses cellules cibles par des transporteurs spécifiques". An erratum callout follows it (see Errata).
- S7: erratum callout added after the connexon paragraph (the book's summary says the space between the membranes is abolished).
- Item 0007 explanation: "Elles sont beaucoup plus diluées : 10⁻⁹ à 10⁻⁶ mol·L⁻¹, d'où des récepteurs de haute affinité." → "Elles sont bien plus diluées : le livre donne 10⁻⁹ à 10⁻⁶ mol·L⁻¹, et beaucoup d'hormones peptidiques circulent même vers 10⁻¹²–10⁻¹⁰ mol·L⁻¹, d'où des récepteurs de haute affinité." Key unchanged (false).
- Item 0012: the explanation now ends with the clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de); `derived: true` added.
- Item 0028 option 1 rewritten in place. Key unchanged ([0, 2, 4]; option 1 still false). BEFORE: "Elles sont ancrées en permanence à la membrane." / why "Faux : elles ne sont pas liées à la membrane et diffusent localement." AFTER: "Elles sont formées de trois sous-unités α, β et γ." / why "Faux : une seule chaîne polypeptidique ; ce sont les protéines G hétérotrimériques qui ont α, β et γ." Reason: the old option rested on the book's inaccurate "not membrane-bound". For Ras, which is lipid-anchored, "anchored to the membrane" is arguably true, so the key was debatable.
- Item 0021 explanation: added a sentence saying that phosphorylase kinase lies between PKA and phosphorylase and is left out of the steps, as in the book. The order is still valid.

## Translation fixes
- S3 formula: `expr` was French text shown in all three languages ("[AMPc] ∝ activité adénylate cyclase / activité phosphodiestérase", with French symbols in the en/de legend). It is now neutral: "[cAMP] ∝ AC / PDE", with the symbols [cAMP], AC and PDE explained in fr/en/de.
- S7 gap-junction svg: the hard-coded text "Na⁺, K⁺, cAMP" (English abbreviation in the French view) is now a label: fr "Na⁺, K⁺, AMPc", en/de "Na⁺, K⁺, cAMP".
- Otherwise none. I read the whole lesson and all items in fr, en and de; meaning, numbers and medical terms agree.

## Coverage (items added: id — topic)
- physio-06-0049 — properties of hormonal signalling: receptor-dependent response, slow vs synaptic, lifelong effect (fetal testosterone), hypothalamic portal exception, high-affinity receptors (qcm)
- physio-06-0050 — PLC pathway in a pancreatic acinar cell: IP3 diffuses to the ER, Ca²⁺ triggers enzyme secretion, DAG → PKC (not PKA), DAG → 2-arachidonylglycerol, Ca²⁺ also modulates other cascades (qcm)
- physio-06-0051 — eicosanoids in inflammation: vasodilation, permeability to immunoglobulins, LTB4 chemotaxis, NSAIDs block COX (not PLA2), leukotrienes via LOX (qcm)
- physio-06-0052 — a ligand-gated channel's potential change can be the final response (neuronal inhibition) (tf)
- The chapter has no QCMs or exercises of its own, so nothing could be mirrored. 52 items for an 85 KB source.

## Errata added (where — error — correct version)
- §6.2 (hormones) — blood hormone concentrations "typically" 10⁻⁶–10⁻⁹ mol·L⁻¹ — this fits only the most concentrated hormones; many peptide hormones circulate at picomolar levels (fasting insulin ≈ 30–100 pmol/L, ACTH a few pmol/L), so the range reaches about 10⁻¹² mol·L⁻¹ [imprecise; from memory — a WebSearch returned only titles, and the pages I fetched had no usable text]
- §6.2 (molecule diversity) — NO and GABA both given Mr ≈ 100 — GABA ≈ 103, NO ≈ 30 [imprecise; computed]
- §6.3 summary + key-concept list — receptors act in only two ways (channel or membrane enzyme) — the text of §6.3 describes four, including intracellular receptors acting on transcription [inconsistency]
- §6.4 (adrenaline in muscle, fig. 6.6) — PKA activates glycogen phosphorylase directly, which degrades glycogen "into glucose" — PKA → phosphorylase kinase → phosphorylase, which releases glucose-1-phosphate that goes into muscle glycolysis (muscle lacks glucose-6-phosphatase) [imprecise; from memory]
- §6.4 (PIP3 and Akt) — Akt said to be controlled by "phosphorylases" (enzymes removing phosphate) — these are phosphatases (PP2A, PHLPP; PTEN for PIP3); a phosphorylase does phosphorolysis [error; watch-list line confirmed]
- §6.4 (monomeric G proteins) — said not to be bound to the membrane (§6.3 only says not confined to it) — most are lipid-anchored (Ras farnesyl, Rho/Rab geranylgeranyl, Arf myristoyl), some shuttle [imprecise; from memory]
- §6.6 summary + key-concept list — steroid and thyroid hormones enter cells by diffusion — the §6.6 text itself (correctly) says thyroid hormones enter via specific transport proteins (MCT8, OATP1C1) [inconsistency]
- §6.8 summary — the extracellular space between the membranes is "abolished" at a gap junction — the text and fig. 6.13 give a 2–4 nm gap that remains (hence the name) [inconsistency]

## Watch-list lines rejected (reason)
- none. The one physio-06 watch line (§6.4 Akt "phosphorylases") is confirmed and recorded as an erratum. The derived.md line (0012, own numeric example) is confirmed, and the item now carries the derived clause.

## Open questions (location — options — recommendation)
- Table 6.1 / lesson S2 catalytic receptors — the book says insulin raises glucose uptake by liver, fat and muscle. Hepatic glucose entry (GLUT2) is not insulin-dependent; insulin acts on the liver mainly by promoting glucose trapping and storage. The lesson's sentence "Son activation … accélère l'entrée du glucose" follows the book. Options: leave / add an imprecise erratum / reword as "in muscle and fat". Recommendation: reword to muscle and fat in a later pass. Low priority: it is a simplification, not a contradiction.
- §6.5 TXA2 — the book says TXA2 is synthesised "from DAG" and calls its self-amplification "autocoïde". Arachidonic acid (via DAG lipase) and COX are the missing intermediates, and "autocrine" is the usual term. The lesson says "le DAG libéré sert à fabriquer le TXA2" and "action autocrine". Options: leave / add "(via l'acide arachidonique et la cyclo-oxygénase)". Recommendation: optional clarification, no erratum (the book's §6.5 already says arachidonic acid can come indirectly from DAG).
- §6.6 aldosterone latency 2–4 h (book; kept in timeline and item 0042) — other texts often give about 1 h for the onset of the genomic effect. The value depends on the endpoint measured. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
