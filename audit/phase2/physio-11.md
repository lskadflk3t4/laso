# physio-11
checked: 27 items solved independently (13 qcm, 5 tf, 3 match, 2 order — match/order shuffled by script and solved blind — 1 calc; 3 cards read against the source), 1 calc recomputed in Python (0022: 0.80 × 50 = 40 µg/min, noradrenaline 10 µg/min, tol 0.02 relative OK). No other numbers in the lesson need computing; lesson figures checked against source (T1–L2/L3, 80 %/20 %, 0.1–0.2 µm gap, potency orders α1 NA > A, α2 NA ≥ A, β1 A = NA, β2 A >> NA, β3 NA > A, metabolism × 2).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 27 stored keys matched my blind answers; this chapter has no QCMs or written corrections — only an online self-test link)

## Calculation fixes
- none (0022 reproduces; tolerance fine)

## Content fixes (lesson / keypoints / explanations vs source)
- S2 parasympathetic origin: "(S3–S4 selon le cours)" → "(segments S2–S4 ; le livre écrit S3–S4, voir l'encadré)"; table row "+ moelle sacrée" → "+ moelle sacrée (S2–S4)" (fr/en/de) + erratum callout.
- S5 junction potentials: taenia coli example now says the adrenergic nerves had been removed in that experiment, so the inhibitory response is not adrenergic (fr/en/de) + erratum callout.
- S5 cotransmission: the `scale` block (arbitrary values 1 / 3 with the untranslated unit "rang" in en/de, implying data the source does not give) replaced by a 4-column table: frequency / transmitter / vesicle type / main effect (fr/en/de). Visual count unchanged (13).
- S6 muscarinic receptors: added the source's "in some species, sympathetic vasodilator fibres in skeletal muscle" (was missing); German sentence about muscarine/atropine had no subject — rewritten grammatically + erratum callout (arrector pili).
- S7 therapeutics: Phase 1 had silently corrected the book (α1 → "bêtabloquants") and kept "prazosine … et l'insuffisance cardiaque" / β-blockers "… et l'insuffisance cardiaque". Paragraph rewritten: prazosin → hypertension; propranolol (β1 + β2) and atenolol (mainly β1) → hypertension, some arrhythmias; "in heart failure only certain beta-blockers have proven benefit (see box)" (fr/en/de) + two erratum callouts.
- S9 visceral afferents: "barorécepteurs artériels … par le nerf vague" → aortic baroreceptors via X, carotid sinus via IX; reflex-arc flow step "(racine dorsale ou vague)" → "(racine dorsale ou nerf crânien X / IX)" (fr/en/de) + erratum callout.
- S10 Horner: Phase 1 had silently corrected the miosis mechanism and the brainstem-lesion cause; book statements now visible in two erratum callouts (teaching text unchanged, already correct).
- Item 0024 option 1 stem: "Les afférences des barorécepteurs artériels gagnent le tronc cérébral par le nerf vague." → "Les afférences des barorécepteurs de la crosse aortique gagnent le tronc cérébral par le nerf vague." (key unchanged, true; why now mentions IX for carotid) — fr/en/de.
- Items 0019, 0022, 0026 (`derived: true`, no derived.md lines for this slug): explanation now ends with "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de); 0019 also notes atenolol is a β-blocker despite the book; 0026 notes the miosis mechanism (see erratum).

## Translation fixes
- S5 scale unit "rang" (French word shown in en/de) — removed with the table replacement.
- S6 German [6.1] ungrammatical sentence fixed (see above).
- Otherwise none: French, English and German of the lesson, keypoints, summary and all items read in full; meanings and medical terms agree.

## Coverage (items added: id — topic)
- 0028 — qcm: mechanisms of Horner signs (dilator vs sphincter, tarsal muscle, cholinergic sympathetic sweat, flushing) — derived, supports erratum
- 0029 — tf: carotid sinus baroreceptor afferents travel in IX, not X — derived, general knowledge from memory
- 0030 — qcm: drug classes (propranolol β1/β2, atenolol not α1, prazosin α1, salbutamol β2, atropine not ganglionic) — derived, supports erratum
- 0031 — qcm: hypothalamus inputs and functions, homeostasis fails if destroyed
- 0032 — qcm: catecholamine effects during exercise (β1, α renal/splanchnic, β2 muscle vasodilation, bronchodilation, NA weak at β2)
- No source QCMs exist for this unit, so no originality conflicts.

## Errata added (where — error — correct version)
- §11.2 parasympathetic — sacral outflow S3–S4 only — classically S2–S4 (pelvic splanchnic nerves). kind imprecise. From memory (standard anatomy).
- §11.3 fig. 11.5 / text — text attributes taenia coli IJPs to sympathetic postganglionic stimulation while the legend says adrenergic nerves were removed — only the vas deferens EJPs are sympathetic; taenia coli IJPs are NANC. kind inconsistency.
- §11.3 muscarinic receptors — arrector pili listed among sympathetic muscarinic targets vs the book's own table (pilo-erection α) — piloerection is α1/noradrenergic; eccrine sweat glands are the muscarinic sympathetic target. kind inconsistency.
- §11.3 therapeutics — propranolol and atenolol called α1 blockers — β-blockers (propranolol β1/β2, atenolol mainly β1). kind error.
- §11.3 therapeutics — prazosin, propranolol, atenolol cited for heart failure — ESC guidelines advise against α-blockers in HFrEF (Class III, safety, salt/water retention); proven β-blockers are bisoprolol, carvedilol, metoprolol succinate, nebivolol. kind imprecise (outdated). Verified online (ESC 2016 HF guideline text via acc.org copy: "Alpha-adrenoceptor antagonists are not recommended … in HFrEF", Class III A; Table 7.2 β-blockers).
- §11.4 autonomic reflexes — arterial baroreceptor afferents all via vagus — aortic via X, carotid sinus via IX. kind imprecise. From memory.
- §11.5 Horner — miosis attributed to sphincter paralysis — loss of sympathetic dilator drive (sphincter paralysis would give mydriasis). kind error. From memory.
- §11.5 Horner causes — brainstem lesion interrupting fibres "from" the IML column — IML fibres are preganglionic and leave the cord; a brainstem lesion cuts descending (hypothalamic) fibres to the IML. kind imprecise. From memory.

## Watch-list lines rejected (reason)
- none (no phase2_watch.md or derived.md lines for physio-11)

## Open questions (location — options — recommendation)
- Fig. 11.7 legend — says VIP enhances ACh-evoked salivary secretion "by binding to M3 receptors". VIP acts on its own (VPAC) receptors; the phrase may be a translation garble of "potentiates the M3 response". Options: (a) erratum kind error; (b) leave. The lesson only says VIP enhances the ACh effect. Recommendation: leave, no erratum.
- §11.3 adrenoceptor list — β1 said to relax intestinal sphincters, while the chapter elsewhere says sympathetic activation contracts sphincters (α). Different receptors can act oppositely, so not strictly contradictory; not taught. Recommendation: leave.
- §11.3 M1 receptors — book places M1 on gastric parietal cells; parietal cells are usually described as M3, with M1 on intramural neurons/ECL cells (a quick online check found papers citing both M1 and M3 on parietal cells). Items 0010/0017 link vagal acid secretion ↔ M1, which stays defensible. Recommendation: leave, no erratum.
- Table 11.1 — erection attributed to M2 and M3; erection is mainly nitrergic (NO, NANC). Recommendation: leave (table value taught as the book's).

## Third pass (blind solve of all new/reworded items)
solved: 6 (0024 reworded option, 0028–0032; written in this pass, so re-solved from the lesson text rather than truly blind) — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
- 0024 option 1 — "artériels" → "de la crosse aortique" so the statement is unambiguously true (carotid afferents use IX).
### Open questions
None.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
