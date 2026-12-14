# Content upgrade (c1) — scope and status

Goal: make the drills train for the real exam, not for the app's habits.
For every document, compared with its source course file:

1. **Audit** — official QCMs against the official correction; existing errata still true.
2. **Answer-count balance** — course-written QCMs had 3–4 correct answers out of 5 almost every time. Some true options are rewritten into classic course traps so that 0 (« aucune »), 1, 2, 3, 4 and 5 correct answers all occur. Every key change is listed BEFORE → AFTER in `audit/c1/<doc>.md`.
3. **Exam-hard questions** — new level-3 QCMs: application, clinical reasoning, chronology, "which structure is this?".
4. **Explanations** — bare ones ("Réponses exactes : A et C") rewritten into 2–3 sentences that teach the rule and name the trap.
5. **Calculations** — a calc whose numbers are free gets a `gen` block (fresh numbers each time, see `tools/DRILL_SCHEMA.md`).

Rules (same as Phase 2): batches ordered by need, one commit per batch ("Content batch N: …"), report after each batch, then stop and wait for "continue". Item ids are never deleted or renumbered; new items get `<doc>-0001…`. Ambiguities go to `OPEN_QUESTIONS.md`.
Tool: `python3 tools/apply_patch.py <patch.json>` applies one document's patch, validates it and writes its audit report.

Past papers (annales): to be added when the user uploads them.

Status: ☐ not started · ☑ done

## Batch 1 — embryologie and histologie fiches (thinnest exam subjects)

| | Document | Questions before → after | Level 3 before → after | QCMs by number of correct answers (0 = « aucune ») |
|---|---|---|---|---|
| ☑ | `embryologie-fiche-01-introduction-et-fecondation` | 33 → 43 | 2 → 11 | 0:1 · 1:3 · 2:10 · 3:9 · 4:1 · 5:1 |
| ☑ | `embryologie-fiche-02-1ere-semaine-de-developpement` | 19 → 27 | 1 → 8 | 0:1 · 1:3 · 2:4 · 3:7 · 4:2 |
| ☑ | `histologie-fiche-01-methodes-d-etudes` | 25 → 33 | 1 → 5 | 0:1 · 1:2 · 2:6 · 3:5 · 4:3 |
| ☑ | `histologie-fiche-02-epitheliums` | 38 → 45 | 3 → 7 | 0:1 · 1:3 · 2:10 · 3:11 · 4:1 |

## Batch 2 — rest of histologie, méthodologie

| | Document | Questions before → after | Level 3 before → after | QCMs by number of correct answers (0 = « aucune ») |
|---|---|---|---|---|
| ☑ | `histologie-fiche-03-tissus-conjonctifs` | 42 → 48 | 4 → 9 | 0:1 · 1:3 · 2:10 · 3:6 · 4:4 |
| ☑ | `diapo-pr-presentation-hea-intro-a-l-histo-tissu-conjonctif` | 18 → 23 | 0 → 2 | 0:1 · 1:2 · 2:4 · 3:2 · 4:2 · 5:1 |
| ☑ | `ecue-3-1-poly-de-cours-pr` | 24 → 29 | 0 → 2 | 0:1 · 1:2 · 2:5 · 3:4 · 4:1 · 5:1 |
| ☑ | `diapo-seance-methodo-entrer-dans-la-mineure-sante-nov-2026` | 31 → 36 | 0 → 1 | 0:1 · 1:4 · 2:3 · 3:5 |

Found in the méthodologie diapo: the faculty's marking (1 / 0,7 / 0,1 / 0) and the format of each paper. The mock exam used 1 / 0,5 / 0,2: fixed, and each official paper is now a one-tap preset.

## Batch 3 — embryologie / histologie book units (Toute la PACES en QCM)

The book file is not in Drive: these units were already audited against it in Phase 1, so every QCM key was re-solved independently (no disagreement).

| | Document | Questions before → after | Level 3 before → after | QCMs by number of correct answers (0 = « aucune ») |
|---|---|---|---|---|
| ☑ | `paces-qcm-07` | 52 → 56 | 4 → 7 | 0:1 · 1:3 · 2:13 · 3:15 · 4:1 |
| ☑ | `paces-qcm-08` | 42 → 46 | 7 → 9 | 0:1 · 1:3 · 2:8 · 3:14 · 4:1 |
| ☑ | `paces-qcm-09` | 68 → 71 | 10 → 12 | 0:1 · 1:2 · 2:24 · 3:5 · 4:1 |

## Batch 4 — physiology book: calculations with fresh numbers

The 10 physiology units with the most fixed-number calculations. 105 calcs now draw new numbers each attempt; 7 were left fixed on purpose (constants, or numbers given in words). No answer key changed. Details per item (variables, ranges, conditions) in `audit/c1/batch-4-physiology-calcs.md`.

| | Document | | Calcs | With fresh numbers |
|---|---|---|---|---|
| ☑ | `physio-47` | Bilan énergétique et contrôle du métabolisme | 14 | 13 |
| ☑ | `physio-05` | Les fonctions de transport de la membrane plasmique | 14 | 14 |
| ☑ | `physio-02` | Concepts clés en chimie | 14 | 13 |
| ☑ | `physio-39` | Le système rénal | 13 | 13 |
| ☑ | `physio-41` | Équilibre acidobasique | 12 | 12 |
| ☑ | `physio-33` | La mécanique ventilatoire | 11 | 10 |
| ☑ | `physio-34` | Ventilation alvéolaire et échanges gazeux entre les alvéoles et le sang | 10 | 10 |
| ☑ | `physio-03` | La composition chimique du corps | 10 | 6 |
| ☑ | `physio-28` | Le cœur | 9 | 9 |
| ☑ | `physio-25` | Les propriétés du sang | 9 | 9 |

## Batch 5 — physics: calculations with fresh numbers

PACES UE3 solutions and mock exams, and the biophysics book units on fluid compartments, water–sodium balance, acid–base and diffusion. 126 calcs now draw new numbers each attempt; 5 stay fixed on purpose (constants, a fraction given in words, a prism problem that needs sine, steps tied to one exact ratio, an answer of 0 whose explanation is about exact compensation). No answer key changed. Details per item in `audit/c1/batch-5-physics-calcs.md`.

| | Document | | Calcs | With fresh numbers |
|---|---|---|---|---|
| ☑ | `paces-qcm-20` | UE3 — Solutions | 25 | 24 |
| ☑ | `paces-qcm-21` | UE3 — Concours blancs | 26 | 25 |
| ☑ | `biophysique-01` | Compartiments liquidiens de l’organisme | 24 | 23 |
| ☑ | `biophysique-02` | Équilibre hydrosodé | 19 | 19 |
| ☑ | `biophysique-03` | Équilibre acidobasique | 19 | 18 |
| ☑ | `biophysique-05` | Diffusion et convection simultanées du solvant à travers une membrane | 20 | 19 |

## Batch 6 — physics: calculations with fresh numbers

Biophysics book units on electro-diffusion and electrodes, hearing, vision, radiology and ultrasound, and the PACES UE3 unit on X and gamma rays. 93 calcs now draw new numbers each attempt; 4 stay fixed on purpose (a « deux décades » explanation, the activity of saturated KCl, the Pythagorean comma, a half-life puzzle built on powers of 2). No answer key changed. Details per item in `audit/c1/batch-6-physics-calcs.md`.

| | Document | | Calcs | With fresh numbers |
|---|---|---|---|---|
| ☑ | `biophysique-06` | Diffusion et migration électrique simultanées des ions : effet Donnan, potentiel de diffusion et électrodes | 18 | 16 |
| ☑ | `biophysique-11` | Biophysique de l’audition | 16 | 15 |
| ☑ | `biophysique-12` | Biophysique de la vision | 15 | 15 |
| ☑ | `biophysique-22` | Imagerie radiologique | 17 | 17 |
| ☑ | `biophysique-24` | Imagerie par ultrasons | 16 | 16 |
| ☑ | `paces-qcm-13` | UE3 — Rayons X et gamma | 16 | 15 |

## Later batches (proposed order)

Fixed-number calculations left: 864 of 1,225. physics 284, physiology 170, biochemistry 139, chemistry 90, biostatistics 68, cell biology 48.

- Physics, next: `biophysique-23`, `paces-qcm-11`, `biophysique-25`, `biophysique-20`, `biophysique-26`, `biophysique-16` (83 calcs).
- Remaining physiology units (8 or fewer calcs each).
- The other course documents, subject by subject, starting with those that have the fewest official QCMs.
