# physio-29
checked: 31 items solved independently (15 qcm, 10 tf, 4 match, 2 order; match right-hand sides and order steps shuffled in the blind script; 2 cards read against the source), 4 calcs recomputed with Python (0007, 0008, 0016, 0023) plus the lesson's numbers (R-R 0.75–0.85 s ↔ 70–80 bpm, QTc formula, scale values, axis-circle geometry in the svg)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 31 stored keys matched my independent answers)

## Calculation fixes
- none (60/0.8 = 75; 0.36/√0.81 = 0.40; atan(0.6/0.6) = 45°; 300/4 = 75 — answers, units, relative tolerances and step numbers all correct)

## Content fixes (lesson / keypoints / explanations vs source)
- The Phase 1 lesson had silently corrected the book in four places (ST "ns", ST shift ischaemia/infarction in table 29.1, WPW "ventricular" tachycardia, LAD "not in LVH") and had no errata. Teaching text kept correct; erratum callouts + errata entries added so the book's statement is visible (see Errata).
- Lesson §2 normal-values table, T-wave row: "inversée → penser à un infarctus récent ou ancien" → "inversée → anomalie à expliquer (ischémie, infarctus récent ou ancien…), sauf parfois en V1" (fr/en/de), matching the new erratum.
- 0021 why[3]: "Faux : c'est le propre d'un foyer ventriculaire." → "Faux : un foyer ventriculaire suffit à donner un QRS large ; un QRS large ne prouve donc pas un bloc de branche." (the old wording contradicted the item's own explanation, which mentions aberrant conduction). Key unchanged.
- 0007, 0008, 0016, 0023: explanation now says it is an original numerical example with no worked answer in the book; `derived: true` kept.
- 0028: explanation now says the class III ↔ K⁺-channel link is general knowledge (book only says refractory period prolonged); `derived: true` kept.

## Translation fixes
- de §5 axis paragraph: "+100° bis +150° … ein Rechtstyp (Rechtsachsenabweichung)" → "eine Rechtsachsenabweichung (Rechtstyp bis überdrehter Rechtstyp)" (German Lagetyp "Rechtstyp" is only +90°…+120°); "ein überdrehter Linkstyp (Linksachsenabweichung)" → "eine Linksachsenabweichung (überdrehter Linkstyp)".
- de §5 atrial hypertrophy: "(P biphasisch/bifid)" → "(bifides P, „P mitrale“)" — a biphasic P is a different finding from the book's double-humped (bifid) P.
- Everything else (lesson, keypoints, summary, 37 items) read in full in fr, en and de: no other meaning differences.

## Coverage (items added: id — topic)
- 0038 — junctional rhythm: P absent/hidden or just before/after QRS, normal QRS, escape slower than SA node (qcm)
- 0039 — third-degree AV block vs 2:1 block, ventricular vs nodal escape, pacemaker (qcm)
- 0040 — causes of axis deviation; no man's land in emphysema (qcm)
- 0041 — hypokalaemia (flat T, U, long PR), hypercalcaemia, hypomagnesaemia, hyperkalaemia P wave (qcm)
- 0042 — atrial tachycardia: sinus vs ectopic, P hidden in T, narrow QRS (qcm)
- 0043 — WPW re-entrant tachycardia is supraventricular (tf, linked to erratum, derived)
- 0044 — PR interval = AV-node transit, atrial contraction during PR (tf)
- 0045 — axis by I/aVF rectangle with negative aVF → −45°, left axis deviation (calc, derived, own numbers)
- 0046 — antiarrhythmic classes IA/II/IV; encainide withdrawn (qcm, linked to erratum, derived)
- 0047 — LVH recognised by voltage criteria (tf)
All original (the chapter prints no QCMs; its self-assessment questions are online only).

## Errata added (where — error — correct version)
- Tableau 29.1, ST duration — "80–120 ns" — 80–120 ms (error). Watch-list line confirmed.
- §29.2 text vs tableau 29.1 — PR 0.12–0.2 s / QRS 0.08–0.1 s in the text vs PR 0.12–0.21 s / QRS 0.07–0.11 s in the table — keep PR 0.12–0.20 s (book defines 1st-degree block as > 0.2 s), QRS ≤ ~0.10–0.11 s (inconsistency).
- Tableau 29.1, T wave — opposite polarity "indicates past or current infarction" — not specific: also ischaemia (book §29.4), ventricular ectopics, bundle branch block, may be normal in V1 (book §29.3) (imprecise).
- Tableau 29.1, ST comment — ST raised in ischaemia, depressed in infarction — reversed; text, fig. 29.18 and key-terms list give ischaemia → depression, infarction → elevation (inconsistency). Watch-list line confirmed.
- Encadré 29.1 — left axis deviation "not" in LVH — LVH can come with a leftward axis; it is just not a diagnostic criterion (imprecise). Watch-list line confirmed.
- §29.4 WPW — Kent-bundle circuit causes "sustained ventricular tachycardia" — it is an AV re-entrant tachycardia, classed as supraventricular, usually narrow-QRS (imprecise). Watch-list line confirmed.
- §29.4 hypokalaemia — refers to "figure 28.16" — the traces are in figure 29.16; fig. 28.16 is about inotropy (checked in units/physio/28.md) (error). Watch-list line confirmed.
- §29.5 class IC — encainide cited as a current example — withdrawn from the market in 1991 after CAST (imprecise/outdated). Withdrawal VERIFIED ONLINE (WebSearch + trade-press page: Bristol-Myers Squibb announced the Enkaid withdrawal on 16 Sept 1991, effective 16 Dec 1991); the CAST excess-mortality link is from the Wikipedia CAST page (encainide and flecainide arms stopped for increased mortality).

## Watch-list lines rejected (reason)
- none (all five lines confirmed)

## Open questions (location — options — recommendation)
- Encadré 29.1 LVH voltage criteria: the book requires both an R > 2.7 mV in V4–V6 AND an S > 3 mV in the right precordial leads; usual criteria differ (e.g. Sokolow–Lyon S V1 + R V5/V6 > 3.5 mV, either sign alone may suffice) — from memory, not verified online. Options: add an "imprecise" erratum / leave. Recommendation: leave (several criteria sets exist; the book's is not clearly wrong).
- Fig. 29.14 legend says the flutter trace shows "complexes QRS larges"; flutter usually has narrow QRS unless conduction is aberrant. It describes one specific printed trace that cannot be checked. Options: erratum / leave. Recommendation: leave (not used in the lesson).
- Fig. 29.10 legend places "no man's land" "between −90° and +150°", which is ambiguous about direction; the lesson already says "from −90° to +150° via ±180°". Recommendation: leave.
- §29.5 lists atrial fibrillation among pacemaker indications (lesson repeats it). In practice pacing in AF is for slow ventricular response or after AV-node ablation. Options: imprecise erratum / leave. Recommendation: leave (statement not wrong as written).

## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none. physio-29-0041: blind answer [0,3] vs stored [0,1,3]; stored kept — source §electrolytes states hypokaliémie gives "un allongement de l'intervalle PR" (option B true).
### Items reworded for clarity (id — why)
- none
### Open questions
- none
