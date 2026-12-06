# physio-18
checked: 25 items solved independently (10 qcm, 7 tf, 4 match, 3 order, 1 calc; match/order shuffled by script and solved blind; 3 cards read against the source), plus the 4 changed and 9 new items re-solved blind afterwards. 1 calc + 2 lesson numbers recomputed in Python (0015: (5.6 − 3.5)/3.5 = 60 %, tol 0.02 relative → 58.8–61.2 accepted, steps correct; fig. 18.5 caption 4 → 6 mV = +50 %, matches the SVG labels ~4 / ~6 mV; 1973 vs 1971).
All 25 stored keys matched my blind answers. The book has no QCMs or written corrections (online self-test only).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- 0004 (match stimulation/lesion → effect). Two right-hand answers meant nearly the same thing ("Rage, colère" for basolateral stimulation vs "Agressivité envers les congénères" for the hypothalamus), so a student could swap them.
  - BEFORE: pair 1 "Forte stimulation basolatérale" → "Rage, colère"
  - AFTER: pair 1 "Stimulation des noyaux basolatéraux" → "Attention et éveil accrus" (source: basolateral stimulation → more attention and arousal). Other 4 pairs unchanged.
- 0009 (match chromosome → Alzheimer gene). Two right-hand answers were identical ("Préséniline" for chromosomes 14 and 1), so the pairing could not be graded.
  - BEFORE: "Chromosome 14" → "Préséniline"; "Chromosome 1" → "Préséniline"
  - AFTER: "Chromosome 14" → "Préséniline 1 (PSEN1)"; "Chromosome 1" → "Préséniline 2 (PSEN2)". The book does not number the presenilins, so the explanation now says this comes from general knowledge, and the item is now `derived: true`.
- 0014 (LTP qcm), option 0. As written it was keyed true but was false (the paper is from 1973, see errata).
  - BEFORE: "Elle a été décrite par Bliss et Lømo en 1971." — keyed correct (correct = [0, 1, 3, 4])
  - AFTER: "Elle a été décrite pour la première fois par Bliss et Lømo." — keyed correct (correct = [0, 1, 3, 4] unchanged); why[0] now says the founding paper is from 1973 and the book says 1971.
- 0019 (H.M. qcm), option 0. I reworded it to match the erratum. It is still true and the key is unchanged.
  - BEFORE: "Il a subi une ablation bilatérale des hippocampes et des amygdales." — correct = [0, 1, 4]
  - AFTER: "Il a subi une ablation bilatérale de la face médiale des lobes temporaux, emportant la plus grande partie des hippocampes et des amygdales." — correct = [0, 1, 4]; why[0] notes that part of the posterior hippocampi remained.

## Calculation fixes
- none (0015 checked: answer, tol, unit and steps are correct)

## Content fixes (lesson / keypoints / explanations vs source)
- S11 H.M. paragraph: Phase 1 had quietly dropped the book's "no short-term memory" claim. The paragraph now says that immediate memory was preserved (he kept information while he rehearsed it) and that consolidation was impossible. It also gives the real resection (1953; most of the amygdalae, anterior two-thirds of the hippocampi, entorhinal cortex). I split the paragraph and added two erratum callouts. The exam callout, the last keypoint and the last summary line were updated to match ("mémoire immédiate et apprentissage procédural conservés"). Verified online (Wikipedia "Henry Molaison": resection extent; short-term working memory intact, no worse than controls).
- S9.1: "découverte par Bliss et Lømo en 1971" changed to "décrite par Bliss et Lømo (article princeps publié en 1973)", with an erratum callout. Verified online (Bliss & Lømo, J Physiol 1973, 232:331–356). The 1966 first observation by Lømo is from memory.
- S6.2 Alzheimer box: apo E is now described as a common ε4 risk allele (Phase 1 had silently written "forme à risque"). The treatment sentence is updated (cholinesterase inhibitors: slight symptomatic effect; anti-amyloid antibodies since 2023). Two erratum callouts added. The gene tree now gives presenilin 1 (chr 14) / 2 (chr 1) and apo E ε4 = risk factor. FDA dates (lecanemab 6 July 2023, donanemab 2 July 2024) verified online (UW Memory & Brain Wellness Center page). The failure of β-secretase inhibitors and the ε4 carrier frequency (about a quarter of people) are from memory.
- S5.2 flow "circuit des corps mamillaires": step 1 "Hippocampe et amygdale" changed to "Hippocampe". Amygdala input to the mamillary bodies does not go through the fornix; the text still mentions it.
- S3 SVG (medial view): the fornix path was not attached to the mamillary body. It now runs from the mamillary body, arches over the thalamus and ends at the hippocampus, and the "fornix" label no longer touches the line. Rendered with rsvg-convert and checked.
- Items 0011, 0015 (derived.md lines confirmed: own everyday examples / own numbers), 0009, and new 0029, 0030, 0035, 0036, 0037: the explanation now ends with "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de), with `derived: true`.
- 0023 chapter "Mémoire" changed to "Apprentissage" (the card is about conditioning).

## Translation fixes
- S11 timeline: the `date` fields "Avant" / "T0" / "Après" were French words shown in EN/DE. They are now "t < 0" / "t = 0" / "t > 0".
- I read the FR, EN and DE lesson and all items in full and compared digits automatically across all trilingual strings. The only difference is DE "ab 30" for "dans la trentaine", which is fine. I found no other meaning differences.

## Coverage (items added: id — topic)
- 0029 — tf: H.M.'s immediate memory was preserved and consolidation was impossible (supports erratum) — derived
- 0030 — qcm: amnesia after head injury (retrograde/anterograde, gap shrinks, total amnesia rare and brief), own scenario — derived
- 0031 — qcm: hypothalamus (cortisol stress response, initiating aggression carried out by brainstem/cord, lesion effect) and mamillary bodies (posterior limit, projection to the thalamus)
- 0032 — qcm: Alzheimer post-mortem findings (atrophy, dilated ventricles, cholinergic basal forebrain, tau as a microtubule protein, amyloid angiopathy)
- 0033 — tf: latent learning
- 0034 — qcm: memory recall (procedural recall = performing the learned sequence; declarative recall = reconstruction; storage site unknown)
- 0035 — tf: anti-amyloid antibodies since 2023 slow early decline modestly (supports erratum; verified online) — derived
- 0036 — tf: apo E ε4 is a risk allele, not a deterministic mutation (supports erratum) — derived
- 0037 — match: everyday examples → short-term / procedural / semantic / episodic memory — derived

## Errata added (where — error — correct version)
- §18.4 Rôle du lobe temporal (H.M.) — book says H.M. had no short-term memory — immediate/working memory was normal (rehearsal, normal span); the deficit was consolidation into long-term memory. imprecise. Watch line confirmed; verified online.
- §18.4 Rôle du lobe temporal (H.M.) — book says bilateral ablation of the hippocampus and amygdala — the bilateral medial temporal resection took most of the amygdalae, the anterior two-thirds of the hippocampi and the entorhinal cortex; part of the posterior hippocampi remained. imprecise. Verified online.
- §18.4 Mécanismes cellulaires — LTP discovered by Bliss and Lømo "in 1971" — founding paper published 1973 (first observations by Lømo in 1966). error. Verified online (1973 paper); 1966 from memory.
- Encadré 18.1 (apo E) — "mutation" / "mutant form" of apo E, and a garbled sentence on Aβ binding — ε4 is a common allele and a risk factor, not a cause; apo E4 binds Aβ avidly and probably promotes fibril aggregation. imprecise. From memory.
- Encadré 18.1 (treatment) — no effective treatment; research aims at enzymes forming Aβ — outdated: β-secretase inhibitors failed; anti-amyloid antibodies (lecanemab, FDA 2023; donanemab, FDA 2024) modestly slow early decline without curing. imprecise. Dates verified online; BACE failures from memory.

## Watch-list lines rejected (reason)
- physio-18 line 2 (§18.4 sentence on protein-synthesis inhibitors cut off by the OCR): this is a conversion artefact, not a book error. The full sentence is on source line 263 (inhibitors injected into the ventricles before training block learning). The lesson (S10.1) already teaches it correctly, and item 0017 option 1 tests it. No erratum.

## Open questions (location — options — recommendation)
- §18.3 Amygdale — the book says loss of aggression "is also seen after destruction of the septal nuclei". In rats, septal lesions classically cause a (transient) hyperreactivity/"septal rage" syndrome. I partly verified this online (a Springer chapter on "septal hyperreactivity"), but the effect depends on species and on the type of aggression, and long-term effects can include reduced offensive aggression. Options: (a) erratum (imprecise: septal lesions in rodents cause hyperreactivity), (b) leave it. Recommendation: (b), no erratum. The lesson keeps the book's statement, and no item tests it.
- Encadré 18.1 — "about 10 % of cases are familial". Autosomal-dominant early-onset forms are below about 1–5 %, while a family history is found in a larger share. The figure depends on the definition. Recommendation: leave it (item 0008 option 3 follows the book).

## Third pass (blind solve of all new/reworded items)
solved: 13 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none (blind-solve doubts on physio-18-0031 opt 3 « lésions de l'hypothalamus augmentent l'agressivité » settled by source §18 : « des lésions dans ces zones réduisent l'agressivité » → stored False correct)
