# paces-qcm-40
checked: 24 items solved independently (10 qcm, 7 tf, 2 match, 1 order, 2 calc, 2 cards read), 2 calcs recomputed (0014: 28 − 5 = 23; 0019: 12 × 0.30 = 3.6) plus the lesson's 20.8 % figure (11.6 / 9.3 gives +24.7 %)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (stored keys matched my blind answers and the written corrections; for 0016 see Open questions)

## Calculation fixes
- 0014 (narcotic prescription, days dispensable): answer 23 confirmed; `unit` "jours" → "" (a French unit word was shown in en/de; the prompt already asks for days).
- 0019: 3.6 € confirmed, no change.

## Content fixes (lesson / keypoints / explanations vs source)
- S5 paragraph: "sa consommation de médicaments dépassait d'environ 21 % la moyenne de l'OCDE" → now reports the book's 20.8 % for "average consumption" without the unsupported words "de médicaments", and notes that the GDP shares (11.6 vs 9.3) give about 25 %.
- S4 UNCAM: added that the self-employed scheme has since been merged into the general scheme.
- S3 emergency contraception: added that since 2023 it is free without prescription at any age (book describes the earlier minors-only rule).
- S3: added the label mentions for scheduled medicines (keep to prescribed doses, prescription only) — QCM 31.
- S4: added preclinical studies (cells, animals) and phase III comparative trials — QCM 55, missing from the lesson.
- S4 table, InVS row: added "merged into Santé publique France in 2016".
- Items 0007, 0014, 0019: explanation now states the answer is derived (own example, no book correction); `derived: true` kept.
- Item 0016: explanation now says the order "rate then price" is the book's and that in practice both follow the committee's opinion in parallel.

## Translation fixes
- none (fr/en/de compared string by string for items; numbers checked by script across the three languages)

## Coverage (items added: id — topic)
- 0025 — history landmarks (Hippocrates, Fleming 1928, Avicenna, Robiquet/codeine, 1803 law)
- 0026 — aspirin is not present as such in willow (linked to erratum)
- 0027 — medical device classes, IVD reagents, food supplements, cosmetics
- 0028 — homeopathy, medicinal plants, traditional herbal medicines, magistral preparations
- 0029 — poisonous substances, strictest regime, list I renewal, secure form
- 0030 — two-zone (ALD) prescription not always secure
- 0031 — authorisation dossier criteria, generics, pharmacopoeia
- 0032 — preclinical / phase III, CRPV reporting, CPP + ANSM before a trial
- 0033 — CEPS price criteria
- 0034 — reimbursement criteria of a magistral preparation (card)
- 0035 — counterfeit medicines (Internet, WHO estimate, content)
- 0036 — calc: France vs OECD health spending gap in GDP points (2.3)

## Errata added (where — error — correct version)
- QCM 11 — aspirin said to occur naturally in willow / meadowsweet — plants contain salicylate precursors; aspirin (acetylsalicylic acid) is synthetic (error)
- QCM 50 — EMA said to grant the authorisation "at national level" — EMA assesses at European level, the European Commission grants; nationally it is the ANSM; contradicts the book's own QCM 47 (error)
- QCM 25 and 39 — AFSSAPS still named as national authority while other corrections say ANSM — AFSSAPS became ANSM in 2012 (inconsistency)
- QCM 48 — InVS in charge of health surveillance — outdated, merged into Santé publique France in 2016 (imprecise / outdated)
- QCM 49 — ATU (named-patient / cohort) presented as current — replaced on 1 July 2021 by early access and compassionate access (imprecise / outdated)
Each has a matching erratum callout in the section where the topic is taught (S0 and S4).

## Watch-list lines rejected (reason)
- none (no watch-list line for this slug)

## Open questions (location — options — recommendation)
- Item 0016 (order AMM → transparency → UNCAM rate → CEPS price) — the book's correction (QCM 40) gives rate, "then" price; in reality the two are set in parallel and many courses list price first. Options: keep, or merge the last two steps into one. Recommendation: keep as is (matches the book; caveat now in the explanation), or turn steps 2–3 into a single step if order items with a debatable order are unwanted.
- S5, "+20.8 % vs OECD" (QCM 56) — the book does not say which indicator; the GDP shares give +24.7 %. Options: erratum (inconsistency) or leave as a note. Recommendation: leave as the note now in the text; not enough to call it an error.
- Outdated facts handled as notes rather than errata: self-employed scheme inside UNCAM, emergency contraception rule, regional hospitalisation agency (now ARS, not mentioned in the lesson), CPP composition and 35/60-day deadlines (rules have changed since the Jardé law; I did not verify the current figures, lesson keeps the book's). Recommendation: accept; verify CPP figures if up-to-date law matters.
- No `outdated` value exists for errata `kind`; I used `imprecise` for the two outdated entries.

## Second pass
blind-checked: 12 added items (0025–0036: 7 qcm, 3 tf, 1 card read, 1 calc recomputed: 11.6 − 9.3 = 2.3) — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted — reason)
- none
### Rewritten for originality (ids)
Note: the unit file holds only the corrections; the book's statements were read from the raw book (lines 48006–48861) for this check.
- 0002 — 3 options tracked book QCM 3 (sulfonamides, sildenafil, James Black). Now own examples (penicillin, hypoglycaemic sulfonamides, dyes/prontosil, quinine, chlorpromazine). Key [0,1,2].
- 0004 — same stem and 4 of 5 substances as book QCM 12 (alkaloid list). Now definition-based statements. Key [0,1,4].
- 0005 — 3 options tracked book QCM 13 (dependence). Now a clinical scenario (long-term benzodiazepine). Key [0,1,4].
### Open questions
- 0015 (restricted prescription, hospital pharmacies) touches three points of book QCM 28 but with different propositions plus an unrelated one (COMEDIMS). Left as is.
- 0022 (self-medication) draws one fact each from book QCM 58, 59 and two from QCM 60. Left as is.

## Third pass (blind solve of all new/reworded items)
solved: 15 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none (0029 option on the makeup of "substances vénéneuses" is convention-dependent but agreed; 0014 3-day stupéfiant rule and 0029 12-month list I renewal match current rules)
