# biocell-favro-07
checked: 28 items solved blind before looking at the key (15 qcm, 7 tf, 2 order, 4 match; order steps and match right-hand sides shuffled), plus 3 cards checked against the source; 1 calc recomputed in Python (0012: 400 channels × 2 connexons × 6 connexins = 4800, tol 0.001 relative → ±4.8 OK). The lesson has no worked numbers apart from thresholds (1 / 0.05 mmol/L, 1.5 nm, 2–4 nm, < 1000 Da), all checked against the source. All 4 SVGs rendered (rsvg) in fr/de/en and inspected. Lesson read in full in fr and de; numbers checked across fr/en/de by script.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No stored key was wrong: all 28 blind answers matched the Phase 1 keys.
- Keys changed only because items were rewritten in place for originality (they were close rewordings of the book's own QCMs 1–4, 6–7, 9.3, 8, 10, 11, 13/14, 15, 16). Same id, type and course point; new stem and options:
  - 0001 (jonctions, general) BEFORE "Concernant les jonctions cellulaires :" correct [A,D,E] → AFTER "Sur une coupe d'épithélium intestinal observée en microscopie électronique :" correct [A,B,E] (zonula, nexus also in cardiomyocytes, monomeric G proteins).
  - 0003 (tight junctions) BEFORE "Les jonctions serrées :" [B,D] → AFTER "On dépose côté luminal … un traceur de 40 kDa …" [A,C,E].
  - 0006 (desmosomes) BEFORE "Les desmosomes :" [A,D,E] → AFTER "Dans une maladie bulleuse auto-immune, des anticorps détruisent les desmogléines…" [A,C,D].
  - 0007 (adherens junctions) BEFORE "Les jonctions adhérentes :" [A,B,D] → AFTER "Une jonction en ceinture, située juste sous la jonction serrée, contient des caténines…" [A,B,D].
  - 0008 (focal contacts/hemidesmosomes) BEFORE "Contacts focaux et hémidesmosomes :" [A,C,D] → AFTER "Une cellule musculaire squelettique s'attache à son tendon ; un kératinocyte basal…" [A,B,D].
  - 0011 (gap junctions) BEFORE "Concernant les nexus :" [B,D] → AFTER "On injecte plusieurs substances dans une cellule couplée…" [A,B].
  - 0015 (junction ↔ filament; was identical to book QCM 9.3, same 5 options) BEFORE "Parmi ces jonctions, lesquelles sont reliées à des microfilaments d'actine ?" [C,D,E], level 3 → AFTER "Lesquelles de ces associations jonction → élément du cytosquelette sont exactes ?" [A,C,E], level 2.
  - 0016 (roles of junctions) BEFORE "À propos du rôle des jonctions :" [B,C] → AFTER "Quelle jonction est principalement en cause dans chaque situation ?" [A,C,E], derived.
  - 0017 (adhesion molecules) BEFORE "Concernant les molécules d'adhésion :" [C] → AFTER "Une molécule d'adhésion inconnue relie un leucocyte à une cellule endothéliale en se fixant à un sucre…" [A,B,D], derived.
  - 0020 (integrins) BEFORE "Les intégrines :" [A,C,E] → AFTER "Une glycoprotéine transmembranaire formée de deux chaînes différentes … fixe la fibronectine." [A,C,E].
  - 0024 (cadherins) BEFORE "Les cadhérines :" [A,B] → AFTER "On fait passer le Ca²⁺ du milieu de culture de 2 mmol/L à 0,02 mmol/L, puis on ajoute une protéase…" [A,C,E], derived.
  - 0028 (selectins) BEFORE "Concernant les sélectines :" [B,D] → AFTER "Près d'un foyer infectieux, une cellule endothéliale activée rencontre un leucocyte circulant…" [A,B,D].
  - 0030 (Ig-CAM) BEFORE "Concernant les Ig-CAM :" [A,D,E] → AFTER "Comparez N-CAM et ICAM :" [A,C,D].
  - 0005 (match, para/transcellular): right-hand answers "Paracellulaire" / "Paracellulaire (ouverture conditionnelle)" and "Transcellulaire" / "Transcellulaire (sens garanti)" were equivalent, so the pairing was ambiguous (PHASE2_PRE rule 6). Rewritten: left = notions (transcellular route, paracellular route, apical/basolateral fence, more sealing strands), right = four distinct descriptions.

## Calculation fixes
- none (0012 = 4800 confirmed)

## Content fixes (lesson / keypoints / explanations vs source)
- §5 gap junction structure: "de quelques dizaines à plusieurs milliers" (en "a few dozen", de "einigen Dutzend") → "d'une dizaine à plusieurs milliers" (source: "une dizaine à plusieurs milliers").
- §8 β2 table: "p150/95" → "p150,95" (usual name; matches the erratum).
- SVG "Position des jonctions": right-hand labels ran off the 600-wide viewBox in fr/de ("Desmosom (Intermediärfilamente)", "Adhärenzverbindung (Aktin)" clipped) → cells narrowed, labels moved to x=345, font 12.
- SVG "Structure schématique d'une intégrine": the dashed "disulfide bridge" line was drawn BETWEEN α and β (suggesting a covalent α–β link, contrary to the text) → α now drawn as heavy chain + short transmembrane light chain joined by an S–S bar; α–β line removed. Cytoskeleton label moved so it no longer overflows.
- `derived: true` + clause ("Réponse déduite du cours (pas de corrigé dans le livre)." / en / de) added to 0016, 0017, 0022, 0024 (scenario answers inferred from the course) and new 0036.

## Translation fixes
- en/de of the §5 count fixed with the fr (see above). No other meaning differences found.

## Coverage (items added: id — topic)
- biocell-favro-07-0033 — qcm: nexus closure by cytosolic H⁺/Ca²⁺ after injury, cardiac electrical coupling, homotypic/heterotypic connexons (no item tested regulation by H⁺/Ca²⁺ or connexon types after the 0011 rewrite)
- biocell-favro-07-0034 — match: classical cadherin letters ↔ tissue (Point cours "types de cadhérines" had no item)
- biocell-favro-07-0035 — qcm: classification (Ig superfamily's three groups, syndecan = SAM, integrins as CAM, desmosomal = non-classical cadherins, one gene per cadherin)
- biocell-favro-07-0036 — tf (derived): cadherin repeats are extracellular, not transmembrane (reinforces erratum)

## Errata added (where — error — correct version)
- Fiche 57 §1 remark on connexons — a connexon of one/several connexin types called "homotypic/heterotypic" — current terms: homomeric/heteromeric connexon; homotypic/heterotypic = channel of two identical/different connexons [imprecise; verified online: Wikipedia "Gap junction"]. Callout added in §5.
- Fiche 61 remarks — existing β2 entry extended: the β3 platelet receptor named "gpIIb" → αIIbβ3 = gpIIb/IIIa complex (gpIIb = αIIb only) [imprecise; from memory, standard nomenclature]. Phase 1 had silently written "gpIIb-IIIa" in the table.
- Missing callouts added for three existing errata that had an entry but no callout: integrin subunit numbers (§8), β2/β3 receptor names (§8), 14 connexins (§5). Every erratum now has exactly one callout (9 entries, 9 callouts).

## Errata kept (verified)
- Fiche 62 §1 cadherin repeats in "le gros domaine transmembranaire" → extracellular — correct.
- Fiche 62 §3a desmosomes called cell/matrix junctions → cell/cell — correct.
- Corrigé QCM 7C "les connexines sont composées de 6 protéines" → connexons — correct; kind changed "key" → "error" (the key itself, C false, is right; only the justification text is wrong).
- Fiche 60 §3 only Ig-CAMs Ca²⁺-independent vs recap table syndecan "Non" — correct (inconsistency).
- Fiche 64 §1 Ig-CAMs do not bind the cytoskeleton — kept as imprecise (NCAM-180–spectrin, ICAM-1–α-actinin/ERM; from memory, well established).
- Fiche 61 §2 14 α / 9 β → 18 α / 8 β, 24 integrins — correct (verified online: Wikipedia "Integrin").
- Fiche 57 §1 14 connexins → 21 in the human genome — correct (verified online: Wikipedia "Connexin").

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (phase2_watch.md and derived.md have no biocell-favro-07 lines)

## Open questions (location — options — recommendation)
- Fiche 63 §3 "fixation forte des lymphocytes" in a passage otherwise about leucocytes — slip or deliberate? Lymphocytes are leucocytes, so not false — recommendation: no erratum (lesson says leucocytes).
- Tableau 59 lists "Vinculine" twice and omits filamine for focal contacts — probably conversion/layout noise — recommendation: no erratum (lesson follows the text: taline, vinculine, α-actinine, filamine).
- Corrigé QCM 5C treats focal contacts as "maculas", which the course text never states — recommendation: leave (lesson table already says macula; plausible).

## Third pass (blind solve of all new/reworded items)
solved: 18 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
