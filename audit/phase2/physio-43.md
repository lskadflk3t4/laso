# physio-43
checked: 27 items solved independently before looking at the stored answers (18 qcm/tf, 3 order with shuffled steps, 3 match with shuffled right-hand sides, 3 calc), plus 2 cards checked against the source; 2 new items written and checked. 3 calcs recomputed in Python (46/4 = 11.5; 0.25 × 5.6 = 1.4; 0.30 × 1.5 = 0.45), along with the lesson's numbers (slow waves 11–12 → 11.5 and 3–4 → 3.5 on the scale; 20–25 % of cardiac output; 70/30 % liver split).

Note: the source chapter has no QCMs or exercises of its own (its self-assessment is online only), so no written answer key exists. Every answer was checked against the chapter text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none. All 27 blind answers matched the stored keys (qcm, tf, order, match and calc).
- Two options were reworded in place because of new errata (keys unchanged, see Content fixes): 0015 option 0 and 0024 option 1.

## Calculation fixes
- none. 0013 (11.5 /min, tol 0.02), 0025 (1.4 l·min⁻¹, tol 0.02) and 0026 (0.45 l·min⁻¹, tol 0.03) are correct. Units and relative tolerances are fine.
- Added "Réponse déduite des formules du cours (exemple chiffré original, pas de corrigé dans le livre)." (fr/en/de) to the explanations of 0013, 0025 and 0026 (`derived: true` kept).

## Content fixes (lesson / keypoints / explanations vs source)
- Lesson, keypoints and summary compared with the source section by section. Apart from the errata below, numbers, names and thresholds agree.
- S2 rhythm scale: the title said "Fréquence des ondes lentes" but the jejunum–ileum bar (8/min) is the book's figure for segmentation contractions, not slow waves. The title is now "Rythmes le long du tube (par minute)" and each bar says whether it shows slow waves or contractions.
- S3 sympathetic/parasympathetic table: origin "Moelle T8–L2" → "Moelle thoraco-lombaire (≈ T5–L2)", with an erratum callout. Summary line changed the same way.
- S3: new paragraph on the sympathetic prevertebral ganglia and their territories (fig. 43.5 caption, which the lesson had left out) and on the targets of the sympathetic fibres (arterioles/α, glands, plexuses, circular muscle). The coeliac ganglion is taught as serving the stomach and proximal duodenum, with an erratum callout.
- S3: new paragraph on parasympathetic action. The lesson had left out the book's paragraph. It stimulates motility and secretion and so opposes sympathetic inhibition. Its preganglionic fibres are mainly cholinergic and excitatory and synapse on ENS neurons of both plexuses. Two erratum callouts were added (book wording, and "all in the myenteric plexus").
- S3 ENS paragraph: added that enteric axons synapse with neurons of other ganglia and supply vessels, glands and smooth muscle. Added an erratum callout on the book's "se synchronisent".
- S4: "l'artère hépatique, qui fournit l'essentiel de l'oxygène hépatique" → about half of the liver's oxygen, with an erratum callout. SVG label "~30 % du sang, surtout l'O₂" → "~30 % du sang, ~50 % de l'O₂" (fr/en/de).
- 0015 option 0, BEFORE "Les fibres préganglionnaires naissent des segments T8 à L2." → AFTER "Les fibres préganglionnaires viennent de la moelle thoraco-lombaire." Key unchanged ([0, 2, 3, 4]). why[0] now gives ≈ T5–L2 and points to the erratum. Added the derived clause "Réponse déduite du cours et des connaissances générales (pas de corrigé dans le livre)." and `derived: true`.
- 0024 option 1, BEFORE "L’artère hépatique fournit l’essentiel de l’oxygène du foie." → AFTER "L’artère hépatique ne fournit qu’environ 30 % du sang du foie mais environ la moitié de son oxygène." Key unchanged ([0, 1, 3]). why[1] points to the erratum. Added the derived clause and `derived: true`.
- 0019 (peristaltic reflex wiring): added "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de).
- Diagrams checked against the text: wall SVG, liver SVG, flows, tree and tables. No other errors.

## Translation fixes
- S3 ENS paragraph (de): "(Ganglion coeliacum und mesenterica)" → "(Ganglion coeliacum und Ganglia mesenterica)".
- 0023 (de): options 0, 1 and 4 used "Sie" for "Splanchnikuskreislauf", which is masculine. They now use "Er erhält / Er schließt … ein / Er entspringt".
- I read the whole English and German lesson and all items against the French. I found no other differences in meaning.

## Coverage (items added: id — topic)
- physio-43-0030 — parasympathetic control: stimulates motility and secretion, opposes the sympathetic brake, synapses in both plexuses, cholinergic, pelvic nerves for the descending colon [qcm, correct [0, 2, 4]]
- physio-43-0031 — sympathetic prevertebral ganglia → territories (coeliac → stomach; superior mesenteric → ascending colon; inferior mesenteric → descending colon and rectum) [match, 3 pairs, no equivalent right-hand answers]
- Both items are original. The book has no questions to mirror. The other main points were already covered by 0001–0029. Item count is now 31.

## Errata added (where — error — correct version)
- §43.3 sympathetic innervation — preganglionic fibres to the gut said to come from T8–L2 — about T5–L2; the greater splanchnic nerve (T5–T9) to the coeliac ganglion starts above T8 (imprecise). Greater splanchnic T5–T9 was verified online (WSU gross-anatomy textbook page). The overall "T5–L2" range for the gut (as in Guyton) is from memory.
- Fig. 43.5 caption — coeliac ganglion said to supply the stomach and small intestine — the coeliac ganglion supplies the stomach and proximal duodenum; the jejunum and ileum belong to the superior mesenteric ganglion (imprecise; general anatomy, from memory). This is a printed caption, not `<!-- picture text -->` OCR.
- §43.3 parasympathetic innervation — the parasympathetic is said to oppose the sympathetic's "stimulatory" actions — the sympathetic is inhibitory on the gut wall; the parasympathetic opposes that inhibition (error; it contradicts the book's own sympathetic paragraph).
- §43.3 vs fig. 43.7 caption — "all parasympathetic fibres end in the myenteric plexus" vs the caption, which has them synapse in both the submucosal and myenteric plexuses — they reach neurons of both plexuses (inconsistency).
- §43.3 ENS and fig. 43.7 caption — enteric axons and parasympathetic fibres "se synchronisent" with other neurons — read "font synapse avec" (synaptic connections), probably a translation slip for "synapse with" (error).
- §43.4 liver supply — hepatic artery said to supply "la plus grande partie" of the liver's oxygen — with ≈ 25–30 % of the flow it supplies about half; the portal vein supplies the other half (imprecise). Verified online: OpenAnesthesia "hepatic blood supply" page (HA 25 % of flow and 50 % of O₂; PV 75 % and 50 %).
Each erratum has a matching `erratum` callout where the point is taught (S3 ×5, S4 ×1).

## Watch-list lines rejected (reason)
- none rejected. Both physio-43 watch-list lines (§43.3 "all parasympathetic fibres end in the myenteric plexus" vs fig. 43.7; parasympathetic "opposes the sympathetic stimulatory actions") were confirmed and recorded.
- derived.md lines (0013, 0019, 0025, 0026): confirmed and labelled with derived clauses as described above.

## Open questions (location — options — recommendation)
- Fig. 43.2 caption, which sits inside a `<!-- picture text -->` block, speaks of a four-level basic organisation, while the text and summary list five layers (the muscularis counted as two). This is not recorded as an erratum because it rests on OCR figure text only. Options: leave / add a tip that the classic histology count is four tunics (mucosa, submucosa, muscularis externa, serosa). Recommendation: leave. The lesson already groups the two muscle layers as the muscularis externa.
- §43.3 "jusqu'à 70 % des fibres splanchniques sont afférentes" — this is higher than the ≈ 50 % often quoted, but I could not settle it from the source. Recommendation: leave as the book's figure.
- §43.3 the inhibitory transmitter list (NO, ATP, GABA, NPY) leaves out VIP, a classic inhibitory co-transmitter (the book lists VIP only among the short-loop transmitters). Recommendation: leave. It is an omission, not an error.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
