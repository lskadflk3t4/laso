# physio-07
checked: 53 items solved independently (31 qcm, 11 tf, 5 calc, 6 match and 5 order — match and order shuffled by script — answered blind and diffed by script: 0 disagreements; the 3 cards read against the source), 6 calcs recomputed in Python (400 Hz, 8 ms, 50 m/s, 80, 2.5 d, new 0060 = 900) plus the lesson's own numbers (fibres per giant-axon section: (500/18)² ≈ 772, so "more than 400" holds; slow transport over 1 m = 250 d to 13.7 years)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my blind answers; the book has no written corrections — its self-test is online only)

## Calculation fixes
- none (all five existing calc answers, tolerances and step numbers reproduce)
- units only: item 0047 unit "vésicules" → "" and item 0055 unit "jours" → "d" (the unit field is one string shown in all three languages); lesson S9 scale unit "mm/j" → "mm/d" for the same reason

## Content fixes (lesson / keypoints / explanations vs source)
- S3 squid-experiments paragraph: "Cole (USA) and then Hodgkin and Huxley" → "Cole (USA) and Hodgkin and Huxley" (the source gives no order).
- S3 action-potential svg: the curve was not to scale with its own labels (threshold line drawn at the level of about −40 mV, peak above the +40/+50 label). Redrawn on one linear scale (1 px per mV): threshold line at −55, peak at +45 just under the ENa line; labels moved accordingly.
- S4 squid comparison: Phase 1 repeated the book's claim that the giant axon "conducts as fast as an Aα fibre". Teaching text now gives about 25 m/s for a 0.5 mm giant axon against 70–120 m/s for an 18 µm Aα fibre; book statement kept in an erratum callout. Verified online (Wikipedia "Squid giant axon": typically 0.5 mm, about 25 m/s).
- S5 demyelinating diseases: Phase 1 had silently corrected the book's "non amyéliniques"; erratum callout added.
- S6 electrical synapses and S6 "why a hyperpolarisation": Phase 1 had silently corrected two book slips (current of the action potential "of the postsynaptic cell"; resting potential "lower" than EK); erratum callouts added, teaching text unchanged.
- S7 inactivation table, monoamines: "MAO or COMT (terminals, liver)" → "MAO (in the terminals) or COMT (mostly outside neurons); both also in the liver" + erratum callout. From memory (standard pharmacology), not looked up online.
- Keypoint 11 and summary line 11: "monoamines taken back up (MAO, COMT)" read as if the enzymes did the reuptake → "monoamines taken back up, the rest degraded by MAO and COMT".
- S8 pharmacology paragraph: succinylcholine was listed with curare, pancuronium and rocuronium as a blocker of the receptor → now "succinylcholine, by contrast, is an agonist that blocks transmission by keeping the end plate depolarised". From memory (standard pharmacology). The book itself only lists it among "neuromuscular blockers", which is correct, so no erratum.
- S8 denervation paragraph: "the receptors spread out" → "new receptors appear all over the membrane" + erratum callout (book: receptors diffuse away from the end plate). Verified online (Brockes & Hall 1975, PNAS 72:1368 — denervated muscle accumulates newly synthesised receptor).
- Item 0021 (tf, squid vs Aα): statement rewritten in place so that it no longer asserts equal speed ("needs 0.5–1 mm to conduct fast, whereas an 18 µm myelinated fibre conducts at least as fast"); answer stays true; explanation points to the erratum; marked derived.
- Item 0038 (match, receptors): two right-hand sides were the identical string "Ion channel: fast excitation" (AMPA and 5-HT3), so a correct pairing could be marked wrong → now "opened by an amino acid" / "opened by a monoamine"; explanation extended.
- Item 0050 why[2]: "receptors diffuse out of the end plate" → notes the book's explanation and the correct one; key unchanged.
- Items 0002, 0011, 0021, 0023, 0024, 0047, 0055: explanation now ends with the "answer derived from the course (no worked answer in the book)" clause (fr/en/de); `derived: true` kept/added.

## Translation fixes
- S6 summation paragraph (de): "dauern zehn ms und mehr" → "dauern einige zehn ms" (fr/en: tens of ms).
- S7 fast/slow table (de): "Millisekunden bis zehn ms" → "Millisekunden bis einige zehn ms".
- otherwise none (whole lesson and all items read in fr, en and de; a script compared the numbers in every trilingual string — the only difference is "XVIIIe" vs "18th/18.")

## Coverage (items added: id — topic)
- physio-07-0057 — stroke: clot more frequent than haemorrhage; paralysis with intact peripheral nerves (qcm)
- physio-07-0058 — how an action potential starts in vivo: threshold about −55 mV, sensory transduction, pacemaker neurons (qcm)
- physio-07-0059 — receptor table: NMDA (channel, slow), D1/D2, opioid, NK1, adrenoceptors (qcm)
- physio-07-0060 — number of 20 µm fibres in the cross-section of a 0.6 mm giant axon = 900 (calc, own numbers, derived)
- The document is now at the 60-item maximum. The chapter has no QCMs or exercises of its own, so there is nothing to mirror.

## Errata added (where — error — correct version)
- §7.3 why not all axons are myelinated — squid giant axon conducts as fast as a mammalian Aα fibre — about 25 m/s for 0.5 mm, against 70–120 m/s for Aα in the book's own Table 7.1 [error; verified online]
- §7.3 demyelinating diseases — continuous conduction "as in small non-unmyelinated fibres" — double negative; unmyelinated fibres are meant [error]
- §7.4 electrical synapses — current generated by the action potential "of the postsynaptic cell" — of the presynaptic cell, passed on to the postsynaptic cell [imprecise]
- §7.4 origin of the IPSP — resting potential (−70 mV) "lower" than EK (−90 mV) — it is higher (less negative) [error]
- §7.4 end of monoamine action — MAO and COMT both placed in nerve terminals — only MAO is abundant there; COMT is mostly extraneuronal [imprecise; from memory]
- §7.5 denervation supersensitivity — receptors diffuse away from the end plate — extrajunctional receptors are mostly newly synthesised and inserted [imprecise; verified online]

## Watch-list lines rejected (reason)
- none (no physio-07 lines in phase2_watch.md; the 6 derived.md lines were confirmed and now carry the derived clause)

## Open questions (location — options — recommendation)
- §7.5 numbered list of neuromuscular steps: step "6" is printed before step "5" in the converted source. Almost certainly a layout/conversion artefact, so no erratum; the lesson and item 0045 use the logical order. Recommendation: leave.
- §7.5 / S8 and item 0050 option 1: the book says the end-plate region itself becomes "less sensitive" to ACh after denervation. I could not confirm or refute this; kept as the book's statement (key: true). Options: leave / mark the option derived / drop the claim. Recommendation: leave until checked against a reference.
- §7.3 / S3: the book explains the relative refractory period only by sodium channels not all having recovered; the usual account also involves the still-raised potassium conductance. Not wrong, only incomplete. Recommendation: leave.
- Table 7.1 vs text: C fibres 0.5–2.0 m/s in the table, "less than 0.5 m/s" for small unmyelinated fibres in the text, and 1–1.5 m/s in the caption of fig. 7.9. The lesson gives each value where the book gives it. Recommendation: leave (ranges overlap).
- Key-terms list: threshold described as "a depolarisation of the membrane potential of about −55 mV" (ambiguous wording: −55 mV is the potential reached, not the size of the depolarisation). The lesson says it correctly. Recommendation: leave.
- Item 0056 (card) asks for "three agents" and the back lists four (three viruses and tetanus toxin). Harmless. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
