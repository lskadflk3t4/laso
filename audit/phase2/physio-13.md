# physio-13
checked: 46 items solved independently (24 qcm, 14 tf, 6 order, 4 match; order/match shuffled by script and solved blind; 1 calc) plus the 7 cards read against the source. All 46 stored keys matched my blind answers. 1 calc recomputed in Python (0003: 1/1 − 1/20 = 0.95 s, relative tol 0.02 → window 0.931–0.969 s, fine). Lesson numbers checked against source: fibre table (Aβ 6–12 µm 33–75 m/s, Aδ 1–5 µm 5–30 m/s, C 0.2–1.5 µm 0.5–2 m/s), indentation 6–7 µm / 20 µm, fields ≈ 1 mm², cold max 25–30 °C, warm ≈ 40 °C, TRP ranges (TRPV1 42–48, TRPV2 ≤ 52, TRPV3/4 27–42, TRPA1 < 15 °C), itch latency 1–3 s, causalgia < 5 %, table 13.2 segments. Double-pain timeline (≈ 0.1 s / ≈ 1 s) checked in Python for a 1 m path: Aδ 0.03–0.2 s, C 0.5–2 s. This chapter has no QCMs, exercises or written corrections.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- 0002 (match, sensation ↔ fibre type). Right-hand answers had two equivalent pairs ("Aδ" / "Aδ (rapide)", "C" / "C (lente)"), so cold vs pricking pain and warmth vs itch could not be told apart. Rewritten as one row per fibre type.
  BEFORE: prompt "Associez chaque sensation au type de fibre afférente :"; pairs "Vibration" → "Aβ"; "Froid" → "Aδ"; "Chaud" → "C"; "Douleur de piqûre" → "Aδ (rapide)"; "Démangeaison" → "C (lente)".
  AFTER: prompt "Associez chaque type de fibre afférente à ses caractéristiques :"; pairs "Aβ" → "Grosse, myélinisée (6–12 μm ; 33–75 m/s) : toucher, vibration"; "Aδ" → "Fine, myélinisée (1–5 μm ; 5–30 m/s) : froid, douleur de piqûre"; "C" → "Amyélinique (0,2–1,5 μm ; 0,5–2 m/s) : chaud, douleur de brûlure, démangeaison". (en/de changed to match.)
- 0035 (order, Lewis triad in order of appearance).
  BEFORE: prompt "Remettez dans l'ordre d'apparition les composantes de la triade de Lewis :"; steps "Rougeur locale" → "Papule œdémateuse" → "Érythème étendu autour".
  AFTER: same prompt; steps "Rougeur locale" → "Érythème étendu autour" → "Papule œdémateuse".
  Reason: the stored order followed the book, whose sequence is wrong; the classic sequence is red reaction (seconds), flare (≈ 15–45 s), wheal (1–3 min). Verified online (Wikipedia, "Triple response of Lewis"). Erratum added; item now `derived: true` with the derived clause and a pointer to the erratum.

## Calculation fixes
- none (0003 reproduces; 0003 explanation now carries the derived clause)

## Content fixes (lesson / keypoints / explanations vs source)
- S8 Lewis triad: paragraph and flow diagram reordered to redness → flare → wheal; local redness now "dilatation des petits vaisseaux" (was arteriolar); keypoint 9 and summary line reordered accordingly (fr/en/de). Book statements kept in two erratum callouts.
- S4: erratum callouts added after the TRP table (TRPM8 "> 25 °C"; "TRP4"). The lesson already taught the correct values but did so without saying so.
- S6: erratum callouts for "fissure centrale" (feet/genitals) and "gyrus sylvien" (SII). The lesson already said interhemispheric fissure / Sylvian fissure but did so without saying so.
- S9: β-endorphin source "hypothalamus antérieur" → "libérée dans le sang par l'antéhypophyse (avec l'ACTH)" + erratum callout (fr/en/de; German verb order fixed in the same sentence).
- S10 table 13.2: kidney/ureter row now "Rein ≈ T10–L1, uretère ≈ T11–L2 ; plexus rénal" (was route only); uterus row split "T10–T11 (utérus), T10–L1 (testicules, prostate)" (the merged row had given T10–L1 for the uterus too) and labelled "Corps de l'utérus". Erratum callouts for the "urètre"/T1 row and the text/table conflict on cervix and prostate.
- S11: erratum callout for the ulnar-nerve fingers (the lesson already said "derniers doigts" but did so without saying so); causalgia paragraph, heading and table row now say SDRC de type II, + erratum callout.
- 0037 match: "Rougeur locale" right side "Dilatation artériolaire due à l'histamine" → "Dilatation locale des petits vaisseaux par l'histamine" (pairing unchanged).
- 0045 option 4: "la douleur référée s'explique par une convergence viscéro-somatique" → "l'hypothèse la plus plausible de la douleur référée est une convergence viscéro-somatique" (the book calls the mechanism uncertain; key unchanged, still correct). why[4] updated.
- 0049 option 4: "elle correspond au syndrome douloureux régional complexe" → "… de type II"; why[4] and explain updated (key unchanged, still correct).
- Derived clause ("Réponse déduite du cours (pas de corrigé dans le livre)." / en / de) added to 0003, 0022, 0024 (derived.md) and 0030 (VPM/VPL comes from figure labels and general knowledge, not the text; `derived: true` added), 0035, 0057, 0058.

## Translation fixes
- 0055 step 1 de "Juckreiz" (= the sensation) → "Juckreizauslösender Reiz" (itchy stimulus).
- S12 scratch-reflex flow step 1 de "Oberflächlicher Juckreiz" → "Oberflächlicher juckreizauslösender Reiz".
- Otherwise none. I read the French, English and German of the lesson, keypoints and all items in full. Meanings and medical terms agree.

## Coverage (items added: id — topic)
- 0057 — tf: ulnar nerve knock → little finger and ulnar half of ring finger (projected pain; supports erratum), derived, from memory
- 0058 — tf: TRPM8 opens on cooling below ≈ 25 °C, not on warming above (supports erratum), derived
- 0059 — qcm: pain classification (acute vs chronic, neuropathic after healing, superficial/somatic/visceral, overlapping classifications)
- 0060 — qcm: somatotopic organisation of ascending afferents (segmental → regional, adjacent hand/forearm maps)
- No source QCMs exist for this unit, so the new items cannot copy any of them.

## Errata added (where — error — correct version)
- Encadré 13.1 (TRPM8) — activated by moderate cooling "> 25 °C" — below ≈ 25 °C (the box's own figure legend agrees). kind inconsistency.
- Encadré 13.1 (TRPV4) — "TRP4" — TRPV4 (name used in the figure). kind error.
- §13.4 gyrus postcentral — feet/genitals next to the "fissure centrale" — medial end of the gyrus, at the interhemispheric fissure. kind imprecise. From memory.
- §13.4 aire SII — on the "gyrus sylvien" — upper bank of the Sylvian (lateral) fissure, parietal operculum. kind imprecise. From memory.
- §13.5 Lewis triad (order) — redness → wheal → flare — redness (seconds) → flare (≈ ½ min) → wheal (1–3 min). kind error. Verified online (Wikipedia).
- §13.5 Lewis triad (local redness) — arteriolar dilation — mainly capillary/small-vessel dilation by histamine; arteriolar dilation (axon reflex) gives the flare. kind imprecise. Verified online (Wikipedia).
- §13.5 opioids (β-endorphin) — secreted by the "hypothalamus antérieur" — the main blood source is the anterior pituitary (with ACTH, from POMC); brain β-endorphin neurons are in the arcuate nucleus. kind imprecise. Checked online (Wikipedia "Beta-Endorphin": anterior pituitary main site; hypothalamic neurons). The adrenal-medulla part of the sentence was left as the book has it (item 0041 option 1 unchanged).
- Tableau 13.2 (reins, « urètre ») — kidneys T1–L1, row "urètre" T1–L2 via the renal plexus — the row means the ureter; segments ≈ T10–L1 (kidney), T11–L2 (ureter). kind error. Verified online (WikiMSK "Visceral Pain").
- §13.5 visceral pain vs tableau 13.2 — the text sends cervix and prostate pain via the pelvic parasympathetic nerves, but the table lists them under the hypogastric plexus (T10–T11 / T10–L1) — for the cervix follow the text (S2–S4); T10–T11 hypogastric applies to the uterine body; the prostate is described with both routes. kind inconsistency. From memory.
- §13.5 paresthésie (nerf ulnaire) — tingling in the 3rd and 4th fingers — 5th finger and ulnar half of the 4th. kind error. From memory (standard anatomy).
- §13.5 causalgie — causalgia = CRPS — causalgia = CRPS type II (with nerve lesion); type I has no nerve lesion. kind imprecise. From memory (IASP classification), not checked online.

## Watch-list lines rejected (reason)
- none. All 4 physio-13 lines were confirmed (TRPM8 "> 25 °C"; "TRP4"; ulnar 3rd–4th fingers; "Urètre" row and T1-based segments, with the kidney row T1–L1 also wrong → ≈ T10–L1). The 3 derived.md lines (0003, 0022, 0024) were confirmed, and the derived clause was added to each.

## Open questions (location — options — recommendation)
- §13.5 descending control: the book calls the nucleus raphe magnus "the largest" of the raphe nuclei; the dorsal raphe nucleus (midbrain) is usually described as the largest serotonergic raphe nucleus, while magnus is the largest of the medullary ones. Options: (a) erratum kind imprecise; (b) leave. Recommendation: leave. The lesson repeats the phrase, but no item tests it.
- §13.5 trigeminal neuralgia: "tic douloureux de Trousseau". The term "tic douloureux" is classically credited to N. André (1756), and Trousseau described the "névralgie épileptiforme". Options: erratum or leave. Recommendation: leave (eponym usage varies in French teaching; 0047 option 4 keyed true as in the book).
- Prostate pain route (see the cervix/prostate erratum): kept neutral ("both routes described") because the source can't settle it.

## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none (physio-13-0045: blind solve said option 3 "les poumons ne donnent pas de douleur référée" false; stored answer [0, 1, 3, 4] matches source tableau 13.2 "Poumons | Pas de douleur référée" → stored answer kept)
### Items reworded for clarity (id — why)
- physio-13-0045 — option 3 was ambiguous: clinically, pleural/diaphragmatic irritation does refer pain (e.g. shoulder), so a knowledgeable solver can mark it false. Reworded to tie it to the source (fr "selon le tableau du cours, les poumons ne donnent pas de douleur référée"; en "according to the course table, …"; de "laut der Tabelle des Kurses …"). Answer unchanged [0, 1, 3, 4].
### Open questions
- none
