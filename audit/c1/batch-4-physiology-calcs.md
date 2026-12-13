# Content batch 4 — physiology book: calculations with fresh numbers

Every item below keeps its id, prompt wording, answer and tolerance. Its numbers became variables (`gen`): the original values stay the base case, and each new attempt draws new values within the ranges listed. Steps and explanations are recomputed for every draw, in fr/en/de.

**No answer key changed.** Every converted item gives its original answer with its original numbers (checked by `tools/validate.py`). Rendering each template at the original numbers reproduces the original steps in all three languages, give or take rounding and notation (10² written 10^2).

Where an explanation draws a conclusion that holds only for some values ("valeur normale", "profil obstructif", "acidose métabolique non compensée"…), the ranges or an `if` condition keep every draw inside that case. Explanations that quoted a specific number now compute it.

## `physio-02` — Concepts clés en chimie

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-02-0015` | m = 36 (9–90, step 9) | — |
| `physio-02-0017` | g = 99 (70–200, step 1) | — |
| `physio-02-0018` | Vm = 200 (50–500, step 50); c = 40 (10–100, step 5) | — |
| `physio-02-0019` | p = 0.45 (0.2–1, step 0.05) | — |
| `physio-02-0026` | pH = 7.1 (6.8–7.6, step 0.05) | — |
| `physio-02-0027` | H = 4 (1–9, step 0.5) | — |
| `physio-02-0028` | a = 5 (4.5–6.5, step 0.5); b = 7 (6.5–8, step 0.5) | `b-a` > 0 |
| `physio-02-0033` | c = 50 (10–100, step 5) | — |
| `physio-02-0034` | c = 100 (50–300, step 10) | — |
| `physio-02-0043` | n = 140 (130–150, step 1); g = 5 (3–20, step 1); u = 5 (2–20, step 1) | — |
| `physio-02-0046` | n = 0.5 (0.1–2, step 0.1) | — |
| `physio-02-0049` | g = 34.5 (20–50, step 0.5) | — |

## `physio-03` — La composition chimique du corps

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-03-0004` | m = 80 (50–110, step 1) | — |
| `physio-03-0007` | Vi = 15 (5–20, step 1); C = 0.025 (0.015–0.04, step 0.001) | — |
| `physio-03-0008` | d = 2 (1–5, step 0.5); e = 0.2 (0.1–0.5, step 0.05); C = 0.12 (0.08–0.2, step 0.01) | `d-e` > 0 |
| `physio-03-0009` | E = 15 (12–20, step 1); P = 3 (2–4, step 0.5); T = 40 (30–50, step 1) | `T-E` > 0 |
| `physio-03-0041` | c = 12 (5–30, step 1) | — |
| `physio-03-0053` | m = 65 (45–90, step 1) | — |

## `physio-05` — Les fonctions de transport de la membrane plasmique

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-05-0004` | Ko = 5 (3–8, step 1); Ki = 140 (120–160, step 5) | — |
| `physio-05-0005` | No = 140 (130–150, step 2); Ni = 14 (8–20, step 1) | — |
| `physio-05-0006` | Ca = 2 (1–3, step 0.25) | — |
| `physio-05-0007` | Co = 110 (95–125, step 5); Ci = 10 (5–20, step 1) | — |
| `physio-05-0013` | t = 500 (100–2000, step 100) | — |
| `physio-05-0017` | N = 6 (3–15, step 3) | — |
| `physio-05-0018` | N = 6 (3–15, step 3) | — |
| `physio-05-0023` | H = 4 (2–9, step 0.5) | — |
| `physio-05-0027` | C = 1.5 (1–2.5, step 0.1) | — |
| `physio-05-0041` | r = 0.01 (0.01–0.05, step 0.01); Ko = 5 (3–8, step 0.5); Nai = 15 (10–20, step 1) | — |
| `physio-05-0042` | r = 20 (10–30, step 1) | — |
| `physio-05-0054` | N = 2.5 (2–3, step 0.1); p = 1 (0.5–1.5, step 0.1) | — |
| `physio-05-0058` | E = 90 (80–100, step 2) | — |
| `physio-05-0059` | Em = 75 (60–90, step 1); ENa = 55 (45–65, step 1) | — |

## `physio-25` — Les propriétés du sang

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-25-0002` | m = 12 (5–40, step 1) | — |
| `physio-25-0006` | h = 21 (15–27, step 1); T = 50 (40–60, step 1) | `(h/T-0.37)*(0.47-h/T)` > 0 |
| `physio-25-0020` | N = 3000 (1000–5000, step 500); r = 36 (10–80, step 1) | `(100*r/N-0.5)*(2.5-100*r/N)` > 0 |
| `physio-25-0026` | Hb = 12 (8–17, step 1); Sa = 98 (85–99, step 1); P = 13 (8–14, step 1) | — |
| `physio-25-0027` | Hb = 14 (8–18, step 1) | — |
| `physio-25-0033` | d = 3 (1–6, step 1); O = 300 (200–1000, step 50) | — |
| `physio-25-0037` | P = 7 (4–10, step 0.5) | — |
| `physio-25-0065` | b = 54 (53–56, step 1); c = 3.8 (3.3–4, step 0.1) | `((c-2.3)/(b-49)-0.25)*(0.42-(c-2.3)/(b-49))` > 0 |
| `physio-25-0066` | C = 18 (14–21, step 1); Q = 6 (4–20, step 1) | — |

## `physio-28` — Le cœur

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-28-0007` | a = 150 (110–180, step 5); b = 60 (30–90, step 5) | `a-b-20` > 0 |
| `physio-28-0016` | Vm = 80 (50–100, step 5); P = 100 (80–140, step 5) | — |
| `physio-28-0024` | O = 300 (200–400, step 10); a = 200 (180–210, step 1); v = 140 (120–160, step 2) | `a-v-20` > 0 |
| `physio-28-0025` | I = 10 (5–20, step 1); C = 4 (2–8, step 1); t = 25 (15–40, step 1) | — |
| `physio-28-0034` | p = 2 (1–5, step 1); Q = 5 (4–7, step 1); t = 10 (5–30, step 5) | — |
| `physio-28-0039` | f = 45 (40–60, step 1); VS = 120 (90–140, step 5) | — |
| `physio-28-0051` | f = 75 (40–180, step 1) | — |
| `physio-28-0057` | Q = 5.1 (3.5–7, step 0.1); Sc = 1.7 (1.4–2.2, step 0.1) | `(Q/Sc-2.6)*(4.2-Q/Sc)` > 0 |
| `physio-28-0066` | I = 6 (2–10, step 1); A = 48 (30–80, step 2) | — |

## `physio-33` — La mécanique ventilatoire

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-33-0001` | f = 14 (10–20, step 1); VT = 0.45 (0.35–0.7, step 0.05) | — |
| `physio-33-0004` | C = 6.2 (4.5–7.5, step 0.1); R = 1.4 (1–2, step 0.1) | — |
| `physio-33-0011` | p = 0.9 (0.3–1.2, step 0.1) | — |
| `physio-33-0012` | dP = 0.4 (0.2–0.8, step 0.05); dV = 0.5 (0.3–1, step 0.1) | `(dV/dP-0.7)*(1.6-dV/dP)` > 0 |
| `physio-33-0017` | dV = 0.6 (0.3–1.2, step 0.1); dP = 0.5 (0.2–1, step 0.1) | — |
| `physio-33-0019` | r = 40 (30–80, step 5); Tn = 50 (40–70, step 5) | — |
| `physio-33-0022` | C = 3.2 (2.5–5, step 0.1); Vs = 1.6 (1–4.5, step 0.1) | `(0.65-Vs/C)*(Vs/C-0.3)` > 0 |
| `physio-33-0025` | CF = 2.6 (2–3.5, step 0.1); R = 1.8 (1.2–2.4, step 0.1) | `CF-R` > 0 |
| `physio-33-0033` | VT = 0.6 (0.4–0.8, step 0.1); VRI = 2.7 (1.8–3.2, step 0.1); CRF = 2.5 (1.8–3.5, step 0.1) | — |

## `physio-34` — Ventilation alvéolaire et échanges gazeux entre les alvéoles et le sang

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-34-0001` | VT = 0.55 (0.4–0.8, step 0.05); f = 14 (10–20, step 1); VD = 0.15 (0.12–0.2, step 0.01) | — |
| `physio-34-0002` | VT = 600 (400–800, step 50); E = 4 (3–4.8, step 0.1); A = 5.5 (5–6, step 0.1) | `A-E` > 0 |
| `physio-34-0008` | P = 1.2 (0.8–1.4, step 0.1) | — |
| `physio-34-0009` | Cc = 19 (18.5–20.5, step 0.1); Ca = 17.5 (15–19, step 0.1); Cv = 13 (11–15, step 0.1) | `((Cc-Ca)/(Cc-Cv)-0.05)*(0.4-(Cc-Ca)/(Cc-Cv))` > 0 |
| `physio-34-0010` | Hb = 15 (10–18, step 1); Sa = 96 (85–99, step 1) | — |
| `physio-34-0013` | CO = 20 (10–30, step 1); P = 0.08 (0.05–0.12, step 0.01) | `(CO/P-180)*(300-CO/P)` > 0 |
| `physio-34-0023` | VA = 4 (3–6, step 0.1); Q = 5 (4–7, step 0.1) | `(VA/Q-0.7)*(1.0-VA/Q)` > 0 |
| `physio-34-0028` | P2 = 2.1 (1.8–2.3, step 0.1) | — |
| `physio-34-0029` | Pc = 1.6 (1.2–2, step 0.1); Pi = 0.5 (0.2–0.8, step 0.1); pp = 3.6 (3.2–4, step 0.1); pi_ = 2.2 (1.6–2.6, step 0.1) | `Pc+Pi-(pp-pi_)` > 0 |
| `physio-34-0030` | D = 200 (150–300, step 10) | — |

## `physio-39` — Le système rénal

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-39-0014` | Pg = 55 (45–65, step 1); Pc = 18 (10–25, step 1); On = 28 (22–34, step 1) | `Pg-Pc-On` > 0 |
| `physio-39-0016` | P = 0.4 (0.2–1, step 0.05); U = 30 (10–80, step 2); Vu = 1.6 (0.5–3, step 0.1) | `(U*Vu/P-60)*(180-U*Vu/P)` > 0 |
| `physio-39-0020` | D = 125 (100–140, step 5); G = 22 (18–30, step 1); Vu = 2 (1–4, step 0.5); Ug = 250 (100–400, step 10) | `G*D/1000-Ug*Vu/1000` > 0 |
| `physio-39-0024` | P = 0.5 (0.3–0.8, step 0.1); U = 24 (10–40, step 1); Vu = 1.5 (1–2.5, step 0.5); D = 120 (100–130, step 5) | `D*P-U*Vu` > 0 |
| `physio-39-0026` | Lf = 170 (150–190, step 5); Na = 140 (130–150, step 1) | — |
| `physio-39-0033` | D = 0.12 (0.1–0.14, step 0.01); P = 1.2 (0.9–1.6, step 0.1) | `P*D-0.1` > 0 |
| `physio-39-0044` | pH = 5 (4.5–7, step 0.5); Vu = 2 (1–3, step 0.5) | — |
| `physio-39-0050` | Vu = 2 (1–4, step 0.5); U = 570 (300–1200, step 10); P = 285 (280–295, step 1) | `U-P` > 0 |
| `physio-39-0061` | b = 60 (20–90, step 5); f = 0.2 (0.15–0.25, step 0.01) | — |
| `physio-39-0062` | D = 108 (90–140, step 1); Pf = 9 (6–12, step 1) | — |
| `physio-39-0063` | P = 0.5 (0.4–1, step 0.1); D = 110 (100–130, step 5); U = 27 (15–40, step 1); Vu = 5 (3–8, step 1) | `U*Vu-D*P` > 0 |
| `physio-39-0064` | Vu = 8 (4–12, step 1); U = 57 (40–150, step 1); P = 285 (280–295, step 1) | `P-U` > 0 |

## `physio-41` — Équilibre acidobasique

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-41-0003` | pH = 7.1 (6.9–7.6, step 0.05) | — |
| `physio-41-0004` | u = 5.4 (4.5–6.5, step 0.1) | — |
| `physio-41-0013` | H = 12 (8–16, step 1); P = 40 (36–44, step 1) | — |
| `physio-41-0014` | P = 50 (40–70, step 5) | — |
| `physio-41-0015` | a = 0.2 (0.1–0.6, step 0.05) | — |
| `physio-41-0020` | a = 0.5 (0.2–1, step 0.1) | — |
| `physio-41-0022` | v1 = 4 (3–5, step 0.5); v2 = 6 (2–9, step 0.5) | — |
| `physio-41-0026` | P = 35 (20–60, step 1) | — |
| `physio-41-0043` | pH = 7.32 (7.15–7.38, step 0.01); H = 32 (28–36, step 1) | — |
| `physio-41-0044` | Na = 138 (130–145, step 1); Cl = 102 (95–110, step 1); H = 12 (8–26, step 1) | — |
| `physio-41-0051` | P = 8 (5–10, step 0.1) | — |

## `physio-47` — Bilan énergétique et contrôle du métabolisme

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `physio-47-0004` | E = 8640 (5040–14040, step 120) | — |
| `physio-47-0006` | K = 2500 (1200–4000, step 100) | — |
| `physio-47-0011` | Q = 0.3 (0.2–0.6, step 0.02); Eq = 20.2 (19.6–21.1, step 0.1) | — |
| `physio-47-0012` | Q = 0.3 (0.2–0.6, step 0.02); Eq = 20.2 (19.6–21.1, step 0.1) | — |
| `physio-47-0013` | C = 0.21 (0.15–0.3, step 0.01); O = 0.25 (0.2–0.35, step 0.01) | `(C/O-0.78)*(0.9-C/O)` > 0 |
| `physio-47-0019` | P = 60 (45–100, step 1); T = 165 (150–195, step 1) | — |
| `physio-47-0024` | M = 6.8 (5.5–8.5, step 0.1); T = 38.5 (37.5–40, step 0.5) | — |
| `physio-47-0025` | a = 280 (240–320, step 10); b = 400 (300–500, step 20); c = 380 (300–460, step 10); d = 1500 (1000–2500, step 100) | — |
| `physio-47-0026` | E = 10000 (7000–14000, step 500); p = 30 (20–40, step 5) | — |
| `physio-47-0050` | mm = 60 (30–100, step 2); cal = 25 (20–30, step 1); t = 5 (3–10, step 1) | — |
| `physio-47-0051` | S = 1.6 (1.4–2.2, step 0.05); M = 140 (130–170, step 5) | — |
| `physio-47-0052` | K = 2200 (1600–3200, step 100); p = 15 (10–25, step 1) | — |
| `physio-47-0053` | k = 21 (5–40, step 1) | — |

## Not converted (on purpose)

- `physio-47-0039` — physiological constant (≈ 36 h delay), not a calculation with free numbers
- `physio-02-0014` — molar mass of a named molecule: the formula fixes the numbers
- `physio-33-0037` — the prompt states the change in words (« réduit de moitié »)
- `physio-03-0017` — carbon count of a named fatty acid
- `physio-03-0025` — the prompt names the peptide length in words (« tripeptides »)
- `physio-03-0033` — conceptual (why codons are triplets)
- `physio-03-0040` — genome figures are facts to know, not free numbers
