# biocell-favro-08
checked: 19 items solved blind before looking at the key (13 qcm, 3 tf, 1 order, 2 match; order steps and match right-hand sides shuffled), plus 4 cards checked against the source; 2 calcs recomputed in Python (0014: 1050/3 = 350 glycines; 0015: 1014/3 = 338 turns; tol 0.001 relative OK). Lesson numbers checked against the source (40–120 nm, 10–300 nm, 1–10 µm, 1.5 nm, 70 kDa, 850 kDa, 90 %, ≈130 / 2–15 / 1–3 GAG chains) and across fr/en/de by script. All 3 SVGs rendered (rsvg) in fr/de and inspected. Lesson read in full in fr and de.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No stored key was wrong: all 19 blind answers matched the Phase 1 keys.
- Keys changed only because items were rewritten in place for originality (they reworded the book's QCMs 1–5, 7, 9–14 almost proposition by proposition). Same id, type and course point; new stem and options:
  - 0001 (MEC composition) BEFORE "Concernant la composition et l'organisation de la MEC :" [A,C,E] → AFTER "On compare le derme (tissu conjonctif) et la lame basale située sous l'épiderme :" [A,B,C].
  - 0004 (GAG) BEFORE "Les glycosaminoglycanes :" [C] → AFTER "Un cartilage articulaire est comprimé à chaque pas… À propos des GAG qui permettent cela :" [A,C].
  - 0005 (free GAG) BEFORE "Quel(s) GAG n'entre(nt) jamais dans un protéoglycane ?" [A] → AFTER "Un GAG non sulfaté est retrouvé libre… dans le liquide synovial et le corps vitré. Que peut-on dire ?" [A,B].
  - 0007 (PG synthesis/link) BEFORE "Concernant les protéoglycanes :" [A,C,E] → AFTER "Dans un chondroblaste, on suit la fabrication d'une molécule d'aggrécane…" [A,B,D].
  - 0009 (membrane PG) BEFORE "Concernant les protéoglycanes membranaires :" [A,C,E] → AFTER "Un syndécane est présent à la surface d'un fibroblaste…" [A,B,C].
  - 0011 (collagen structure) BEFORE "Concernant les collagènes :" [A,B,D] → AFTER "Une protéine de la matrice est faite de trois chaînes enroulées en super-hélice…" [A,B,D].
  - 0013 (collagen I synthesis) BEFORE "À propos de la formation des fibrilles de collagène I :" [C,E] → AFTER "Un fibroblaste du derme fabrique du collagène I. Situez correctement les événements :" [A,C,E].
  - 0016 (elastic fibres) BEFORE "Concernant les fibres élastiques :" [B,D] → AFTER "À propos des fibres élastiques de la paroi de l'aorte :" [A,C,D,E].
  - 0018 (fibronectin) BEFORE "Concernant la fibronectine :" [A,C,E] → AFTER "On ajoute un court peptide contenant la séquence RGD à des fibroblastes cultivés sur de la fibronectine…" [A,C,D], derived.
  - 0019 (laminin) BEFORE "La laminine :" [A,C] → AFTER "Une glycoprotéine d'environ 850 kDa, en forme de croix, n'est présente que dans la lame basale…" [A,B,C].
  - 0021 (basal lamina) BEFORE "La lame basale :" [A,D,E] → AFTER "On étudie la lame basale qui sépare l'épiderme du derme :" [A,B,C].
  - 0024 (matrix degradation) BEFORE "Concernant la dégradation de la matrice :" [A,B,D] → AFTER "Un leucocyte quitte un capillaire pour gagner un tissu infecté…" [A,B,E], derived.
- 0012 (match, collagen types): right-hand sides "Fibrillaire majeur de la peau et de l'os" / "Fibrillaire, autre tissu conjonctif" were near-equivalent (type II could match either) → "Fibrillaire : 90 % du collagène de l'organisme (peau, os)" / "Fibrillaire du cartilage". Pairing unchanged.

## Calculation fixes
- none (0014 = 350, 0015 = 338 confirmed)

## Content fixes (lesson / keypoints / explanations vs source)
- §4 elastic fibres trap: "Os et cartilage ne sont pas riches en fibres élastiques (ils ne changent pas de forme)" → bone and HYALINE cartilage are poor in elastic fibres, elastic cartilage (auricle, epiglottis) is the exception (fr/en/de); new erratum (see below).
- SVG "Agrégat d'aggrécane": the "core protein" and "GAG chains" labels floated with no leader lines → leader lines added to the core protein, a GAG branch and a link-protein dot.
- SVG "Laminine": the "α β γ" text overlapped the crossing of the arms → moved beside the long arm.
- `derived: true` + clause ("Réponse déduite du cours (pas de corrigé dans le livre)." / en / de) added to 0018, 0024, 0025 (inferred scenario answers) and new 0028.

## Translation fixes
- none found (fr/en/de agree; numbers identical)

## Coverage (items added: id — topic)
- biocell-favro-08-0026 — order: type I collagen fibre synthesis, intracellular → extracellular (Point cours "étapes de la synthèse du collagène de type I" had no order item)
- biocell-favro-08-0027 — match: aggrecan / perlecan / syndecan / heparin ↔ description (Point cours "exemples de protéoglycanes")
- biocell-favro-08-0028 — tf (derived): not all cartilages are poor in elastic fibres (reinforces erratum)

## Errata added (where — error — correct version)
- Corrigé QCM 10, item A — justification says bone and cartilage do not change size or shape, hence are poor in elastic fibres — true for bone and hyaline cartilage; elastic cartilage (auricle, epiglottis) is rich in elastic fibres [imprecise; from memory, standard histology]. Callout in §4.
- Missing callouts added for five existing errata that had an entry but no callout: keratan sulfate vs "1st sugar = uronic acid" (§1), keratan sulfate distribution (§1), collagen numbers (§3), collagen O-glycosylation site (§3), fibronectin mass (§5). Every erratum now has exactly one callout (9 entries, 9 callouts).

## Errata kept (verified)
- Fiche 69 §c step 4 + corrigé QCM 9D: triple helix assembled in the Golgi → in the ER (C-propeptide nucleation) — correct.
- Tableau 68.1 heparin "acide D-iduronique" → L-iduronic acid — correct.
- Fiche 68 §1a vs table: 1st sugar always a uronic acid vs keratan sulfate (galactose) — correct (inconsistency).
- Tableau 68.1 keratan sulfate in lungs/arteries → cornea, cartilage, bone (lungs/arteries fit heparan sulfate) — kept as imprecise; callout wording added.
- Fiche 70 §1a fibronectin "dimer ≈ 220 kDa" → ≈ 220–250 kDa per chain, dimer > 440 kDa — correct.
- Fiche 69 §b "~20 types, 25 α chains" → 28 types, > 40 α chains — correct (from memory, standard figures).
- Corrigé QCM 2B: justification "laminine et fibronectine ne sont pas volumineuses" vs course "laminine de grande taille (~850 kDa)" — correct; kind changed "key" → "inconsistency" (the key, B false, is right; only the justification conflicts with the course).
- Fiche 69 §c step 3: collagen O-glycosylation in the Golgi → hydroxylysine glycosylation in the ER — correct.

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (phase2_watch.md and derived.md have no biocell-favro-08 lines)

## Open questions (location — options — recommendation)
- Fiche 70 §2 laminin chains "5 α, 3 β, 3 γ" (kept, lesson says "le cours cite") — current sources list 5 α, 4 β (β4 poorly characterised) and 3 γ — recommendation: leave, no erratum.
- Fiche 70 §1b plasma fibronectin "the only isoform that does not form fibrils" — plasma fibronectin can be built into tissue matrix fibrils — recommendation: leave (course simplification), or add an "imprecise" erratum if the coordinator wants it.
- Fiche 67 §3 osteoblasts/chondroblasts described as fibroblasts "called" osteoblasts/chondroblasts in bone/cartilage — they are distinct cell types; the lesson already says "leurs équivalents" — recommendation: no erratum.
- Fiche 68 §2a aggrecan: "two link proteins per aggrecan" (lesson says "stabilised by link proteins") — recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 16 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
