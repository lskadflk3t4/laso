# Coverage upgrade (c2) — scope and status

Goal: close the gaps found in the December 2026 coverage review, and give every chapter a plain-language introduction.

Rules (same as Phase 2 and c1): one batch at a time, one commit per batch ("Coverage batch N: …"), report after each batch, then stop and wait for "continue". Item ids are never deleted or renumbered. Ambiguities go to `OPEN_QUESTIONS.md`.

Two kinds of work:

1. **Plain-language introductions** (`lesson.simple`, box "En clair, pour commencer" above each chapter): 1–4 short paragraphs in everyday words with one concrete comparison. They simplify what the chapter already says and add no new facts. Written with `tools/add_simple.py`.
2. **Complement chapters** for subjects that no course document or book covers. They are written by LASO from standard first-year knowledge, live in the "Compléments LASO" book (`book.id = "laso"`, no source file, so no "Read the original" tab), say so in their first block, and every item carries `derived: true`. They should be trusted less than chapters built from your own course, and your teacher's version wins at the exam.

Status: ☐ not started · ☑ done

## Plain-language introductions: 280 of 280 chapters

| | Subject | Chapters | Done |
|---|---|---|---|
| ☑ | chimie | 15 | 15 |
| ☑ | génétique (new) | 3 | 3 |
| ☑ | biochimie, course documents | 29 | 29 |
| ☑ | biochimie, book units | 25 | 25 |
| ☑ | microbiologie (new) | 4 | 4 |
| ☑ | biocell | 30 | 30 |
| ☑ | histologie, embryologie | 14 | 14 |
| ☑ | anatomie | 29 | 29 |
| ☑ | physique | 42 | 42 |
| ☑ | biostatistiques, complement chapters | 2 | 2 |
| ☑ | physiologie | 51 | 51 |
| ☑ | pharma, shs, méthodo, biostat | 36 | 36 |

## Complement chapters

| | Batch | Chapter | Subject |
|---|---|---|---|
| ☑ | 1 | Génétique 1 — Hérédité mendélienne et arbres généalogiques (33 questions + 2 diagrams) | genetique (new subject) |
| ☑ | 2 | Génétique 2 — Chromosomes, caryotype et anomalies chromosomiques (23 questions + 1 diagram) | genetique |
| ☑ | 2 | Génétique 3 — Génétique des populations (Hardy-Weinberg) et hérédité multifactorielle (22 questions, 5 calculations with fresh numbers) | genetique |
| ☑ | 3 | Microbiologie 1 — Bactériologie générale (23 questions + 2 diagrams) | microbio (new subject) |
| ☑ | 3 | Microbiologie 2 — Virologie générale (24 questions) | microbio |
| ☑ | 4 | Microbiologie 3 — Parasitologie et mycologie (23 questions) | microbio |
| ☑ | 4 | Immunologie — immunité innée et adaptative (25 questions + 1 diagram) | microbio |
| ☑ | 5 | Chimie organique — Mécanismes réactionnels (SN1/SN2, E1/E2, additions, SEAr; 25 questions + 1 diagram) | chimie |
| ☑ | 5 | Chimie générale — Cinétique chimique et oxydoréduction (26 questions, 7 calculations with fresh numbers, + 1 diagram) | chimie |
| ☑ | 6 | Biostatistiques 1 — Statistique descriptive et probabilités (25 questions, 7 calculations with fresh numbers, + 1 diagram) | biostat |
| ☑ | 6 | Biostatistiques 2 — Estimation, tests statistiques et mesures d'association (25 questions, 8 calculations with fresh numbers, + 1 diagram) | biostat |
| ☑ | 7 | Histologie — tissus musculaires et tissu nerveux | histologie |
| ☑ | 7 | Histologie — cartilage, os, sang et hématopoïèse | histologie |
| ☑ | 8 | Embryologie — 2e à 4e semaines | embryologie |
| ☑ | 8 | Embryologie — organogenèse et tératologie | embryologie |
| ☑ | 9 | Pharmacie — pharmacocinétique (ADME) | pharma |
| ☑ | 9 | Pharmacie — galénique et voies d'administration | pharma |
| ☑ | 10 | Pharmacie — toxicologie ; pharmacognosie | pharma |
| ☐ | 11 | Lecture critique d'article et essais cliniques | biostat / shs |
| ☑ | 11 | Vocabulaire médical de base : FR, EN, DE, latin (28 questions) | methodo |

## App and drill features

| | Batch | Feature |
|---|---|---|
| ☑ | 1 | `lesson.simple` field, validator, reader box, searchable on the map |
| ☐ | 12 | Clinical cases with linked questions (« questions à enchaînement ») as a drill type |
| ☐ | 12 | Mock exam and review weighted by exam coefficient per subject |
| ☐ | 13+ | Fresh numbers for the remaining fixed calculations (864 at the start; continues the c1 list) |

## Cannot be done without your files

- **Annales** (past papers with corrections): upload them and they become the top-priority source for mock exams.
- **Semester 2 course documents**, and any course file for physiology, biostatistics and anatomy beyond the 3 fiches: add them to the Drive folder.
- **Official corrections** for the pre-rentrée exercise polys and the ceruloplasmin ED, if they exist.
