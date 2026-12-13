# Content batch 5 — physics: calculations with fresh numbers

Every item below keeps its id, prompt wording, answer and tolerance. Its numbers became variables (`gen`): the original values stay the base case, and each new attempt draws new values within the ranges listed. Steps and explanations are recomputed for every draw, in fr/en/de.

**No answer key changed.** Every converted item gives its original answer with its original numbers (checked by `tools/validate.py`). Rendering each template at the original numbers reproduces the original steps in all three languages, give or take rounding and notation.

Where an explanation draws a conclusion that holds only for some values, the ranges or an `if` condition keep every draw inside that case. Explanations that quoted a specific number now compute it.

## `paces-qcm-20` — UE3 — Solutions

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `paces-qcm-20-0005` | g = 36 (9–90, step 9); s = 2.925 (1.17–5.85, step 0.585) | — |
| `paces-qcm-20-0006` | g = 9.5 (1.9–19, step 0.95) | — |
| `paces-qcm-20-0007` | V1 = 40 (20–80, step 10); c1 = 30 (10–40, step 5); V2 = 60 (20–100, step 10); c2 = 5 (2–10, step 1) | — |
| `paces-qcm-20-0008` | c = 1 (0.5–3, step 0.5) | — |
| `paces-qcm-20-0012` | m = 9 (2–20, step 1); w = 500 (200–1000, step 100); d = 0.186 (0.05–0.5, step 0.001) | `(m*1000/w/(d/1.86)-50)*(500-m*1000/w/(d/1.86))` > 0 |
| `paces-qcm-20-0014` | P = 2 (1–5, step 0.5); a = 3 (1–6, step 1); b = 1 (1–4, step 1); c = 1 (1–3, step 1) | — |
| `paces-qcm-20-0015` | Vb = 800 (400–2000, step 100); m = 80 (40–300, step 10) | `1.2-m/Vb-0.95` > 0 |
| `paces-qcm-20-0018` | R = 2.5 (1–10, step 0.5); A = 3.6 (1–10, step 0.1) | — |
| `paces-qcm-20-0019` | a = 20 (5–50, step 1); L = 600 (400–750, step 10) | — |
| `paces-qcm-20-0020` | A = 0.6 (0.2–1.5, step 0.1) | — |
| `paces-qcm-20-0023` | A = 800 (100–2000, step 100) | — |
| `paces-qcm-20-0027` | E = 4 (2–9, step 0.5); L = 125 (50–250, step 5) | — |
| `paces-qcm-20-0028` | e = 3 (1–10, step 1); t = 70 (40–95, step 5) | — |
| `paces-qcm-20-0031` | B = 1.5 (0.2–7, step 0.1) | — |
| `paces-qcm-20-0035` | Q = 4.8 (3–8, step 0.1); P = 90 (60–120, step 5) | — |
| `paces-qcm-20-0039` | Na = 138 (130–145, step 1); K = 5 (3–6, step 1); Cl = 100 (95–110, step 1); H = 15 (8–20, step 1) | `Na+K-Cl-H-20` > 0 |
| `paces-qcm-20-0041` | g = 27 (9–90, step 9); u = 4.5 (1.5–15, step 1.5) | — |
| `paces-qcm-20-0042` | P = 0.13 (0.05–1, step 0.01) | — |
| `paces-qcm-20-0044` | S_ = 16 (13–22, step 1); D = 10 (6–14, step 1) | `S_-D-2` > 0 |
| `paces-qcm-20-0045` | P = 2.8 (1.2–6, step 0.1) | — |
| `paces-qcm-20-0055` | n = 6 (4–12, step 0.5) | — |
| `paces-qcm-20-0056` | B = 10 (5–30, step 1) | — |
| `paces-qcm-20-0061` | T2 = 70 (40–120, step 5) | — |
| `paces-qcm-20-0062` | Q = 5 (3–8, step 0.5); r = 1.25 (1–1.5, step 0.05) | — |

## `paces-qcm-21` — UE3 — Concours blancs

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `paces-qcm-21-0002` | Vb = 1200 (500–3000, step 100); m = 180 (50–400, step 10) | `(1.225-m/Vb)-0.95` > 0 |
| `paces-qcm-21-0003` | n = 3 (1–6, step 1); T2 = 60 (30–100, step 5) | — |
| `paces-qcm-21-0004` | P = 3 (1–6, step 0.5) | — |
| `paces-qcm-21-0005` | P = 3 (1.5–8, step 0.5) | — |
| `paces-qcm-21-0008` | R = 5 (2–10, step 1); A = 3.8 (1–10, step 0.1) | — |
| `paces-qcm-21-0010` | a = 8 (5–30, step 1); L = 560 (400–750, step 10) | — |
| `paces-qcm-21-0011` | c = 0.005 (0.001–0.02, step 0.001); A = 0.25 (0.05–1.5, step 0.01) | — |
| `paces-qcm-21-0013` | t = 15 (6–30, step 3) | — |
| `paces-qcm-21-0014` | T = 30 (5–100, step 1) | — |
| `paces-qcm-21-0016` | n = 6 (4–12, step 0.5) | — |
| `paces-qcm-21-0017` | E = 5.1 (3–9, step 0.1) | — |
| `paces-qcm-21-0018` | r = 12 (8–16, step 1); c = 4 (2–8, step 1) | — |
| `paces-qcm-21-0020` | b = 1.174 (0.5–2.5, step 0.001) | — |
| `paces-qcm-21-0022` | c = 1.5 (0.5–3, step 0.5) | — |
| `paces-qcm-21-0023` | g = 9 (4.5–45, step 4.5) | — |
| `paces-qcm-21-0025` | Q = 4.5 (3–8, step 0.5); Pa = 110 (90–130, step 1); Pv = 2 (1–8, step 1) | — |
| `paces-qcm-21-0026` | Q = 4.5 (3–8, step 0.5); Pp = 20 (12–30, step 1); Pv = 2 (1–6, step 1) | — |
| `paces-qcm-21-0029` | S_ = 18 (13–22, step 1); D = 12 (6–14, step 1) | `S_-D-2` > 0 |
| `paces-qcm-21-0031` | Na = 128 (120–150, step 1) | — |
| `paces-qcm-21-0039` | t = 150 (50–300, step 10); T2 = 75 (40–120, step 5) | — |
| `paces-qcm-21-0045` | T = 300 (250–400, step 10) | — |
| `paces-qcm-21-0046` | m = 5.4 (1–15, step 0.1); w = 250 (100–1000, step 50); d = 0.186 (0.05–0.5, step 0.001) | `(m*1000/w/(d/1.86)-50)*(500-m*1000/w/(d/1.86))` > 0 |
| `paces-qcm-21-0047` | e = 120 (50–500, step 10); c = 2.5 (0.5–5, step 0.1) | — |
| `paces-qcm-21-0048` | v = 0.25 (0.1–0.5, step 0.01); d = 2.5 (1–3, step 0.1) | — |
| `paces-qcm-21-0063` | Na = 138 (130–145, step 1); K = 4 (3–6, step 1); Cl = 100 (95–110, step 1); H = 14 (8–26, step 1) | — |

## `biophysique-01` — Compartiments liquidiens de l’organisme

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-01-0005` | n = 0.4 (0.1–1, step 0.05); Vl = 8 (2–20, step 1) | — |
| `biophysique-01-0010` | n = 80 (20–200, step 10); a = 25 (5–60, step 5) | — |
| `biophysique-01-0012` | s = 0.3 (0.05–0.5, step 0.05) | — |
| `biophysique-01-0014` | g = 3 (1–10, step 0.5); d = 200 (50–500, step 25) | `300-5000*g/d` > 0 |
| `biophysique-01-0017` | p = 75 (50–100, step 1); Na = 139 (120–160, step 1) | — |
| `biophysique-01-0021` | g = 60 (10–200, step 10) | — |
| `biophysique-01-0022` | o = 320 (250–400, step 5) | — |
| `biophysique-01-0024` | c = 5 (1–10, step 1); n = 10 (5–150, step 5) | — |
| `biophysique-01-0027` | d = 20 (2–60, step 2) | — |
| `biophysique-01-0031` | a = 40 (20–70, step 1); h = 180 (150–200, step 1); m = 75 (45–120, step 1) | — |
| `biophysique-01-0033` | m = 80 (50–110, step 1) | — |
| `biophysique-01-0036` | Hb = 13.5 (10–18, step 0.5); Ht = 0.42 (0.3–0.55, step 0.01) | `(10*Hb/Ht-280)*(380-10*Hb/Ht)` > 0 |
| `biophysique-01-0037` | h = 300 (250–380, step 5) | — |
| `biophysique-01-0041` | u = 6 (2–20, step 1); phi = 0.94 (0.92–0.95, step 0.01); f = 0.7 (0.65–0.75, step 0.01) | — |
| `biophysique-01-0045` | D = 15 (5–30, step 1); c = 5 (2–10, step 0.5); H = 0.45 (0.35–0.55, step 0.01) | `(D/c-2)*(4.5-D/c)` > 0 |
| `biophysique-01-0049` | I = 3000 (2000–6000, step 500); u = 300 (100–600, step 50); c = 0.06 (0.04–0.1, step 0.005) | `((I-u)*0.93/c/1000-25)*(60-(I-u)*0.93/c/1000)` > 0 |
| `biophysique-01-0052` | I = 8000 (4000–12000, step 500); u = 400 (100–1000, step 50); c = 8 (4–16, step 1); K = 4.2 (3–5.5, step 0.1) | `(I-u)/c-500` > 0 |
| `biophysique-01-0053` | I = 5000 (3000–8000, step 500); u = 1000 (200–1500, step 100); c = 200 (150–300, step 10); Na = 140 (130–150, step 1) | — |
| `biophysique-01-0055` | S_ = 3600 (3000–4200, step 100); Ve = 15 (12–18, step 1); c = 4 (3–6, step 1); Vi = 22 (18–28, step 1) | — |
| `biophysique-01-0057` | Na = 140 (120–160, step 1); phi = 0.93 (0.9–0.95, step 0.01) | — |
| `biophysique-01-0061` | g = 10 (2–30, step 1); o = 300 (250–350, step 5) | — |
| `biophysique-01-0062` | u = 6 (2–20, step 1); H = 0.4 (0.3–0.55, step 0.01) | — |

## `biophysique-02` — Équilibre hydrosodé

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-02-0004` | o = 300 (270–330, step 1); u = 18 (3–40, step 1) | — |
| `biophysique-02-0009` | d = 6 (1–15, step 1) | — |
| `biophysique-02-0017` | Vt = 42 (30–50, step 1); Na = 140 (130–150, step 1); m = 210 (50–500, step 10) | — |
| `biophysique-02-0021` | Vi = 26 (20–30, step 1); c = 130 (110–137, step 1) | — |
| `biophysique-02-0022` | Vt = 40 (36–44, step 1); L = 400 (100–800, step 50) | — |
| `biophysique-02-0037` | Vi = 25 (20–30, step 1); Ve = 15 (12–18, step 1); w = 4 (1–6, step 1) | — |
| `biophysique-02-0038` | Vi = 25 (20–30, step 1); Ve = 15 (12–18, step 1); w = 4 (1–6, step 1) | — |
| `biophysique-02-0039` | Vi = 25 (20–30, step 1); Ve = 15 (12–18, step 1); m = 300 (100–600, step 50) | — |
| `biophysique-02-0042` | Vi = 27 (22–30, step 1); c = 126 (115–136, step 1) | — |
| `biophysique-02-0044` | w = 3 (1–8, step 0.5) | — |
| `biophysique-02-0045` | w = 2.5 (0.5–5, step 0.5) | — |
| `biophysique-02-0048` | Vt = 40 (30–50, step 1); c = 130 (115–139, step 1) | — |
| `biophysique-02-0054` | v = 0.4 (0.1–1, step 0.1) | — |
| `biophysique-02-0056` | m = 450 (300–600, step 10) | — |
| `biophysique-02-0057` | g = 3 (1–6, step 0.5); c = 6.25 (5.5–7, step 0.05) | `(1000*g/60/(c-5)-30)*(55-1000*g/60/(c-5))` > 0 |
| `biophysique-02-0058` | G = 800 (200–1000, step 50) | — |
| `biophysique-02-0059` | c = 128 (115–138, step 1) | — |
| `biophysique-02-0062` | c = 128 (115–138, step 1) | — |
| `biophysique-02-0063` | c = 155 (145–170, step 1); Vi = 24 (20–28, step 1) | — |

## `biophysique-03` — Équilibre acidobasique

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-03-0002` | p = 9.2 (3–11, step 0.1) | — |
| `biophysique-03-0005` | A = 36 (20–50, step 1); H = 9 (5–20, step 1); x = 6 (1–15, step 1) | `(A-x)-(H+x)` > 0 |
| `biophysique-03-0006` | A = 36 (10–50, step 1); H = 9 (5–30, step 1) | — |
| `biophysique-03-0010` | d = 1.5 (0.5–3, step 0.1) | — |
| `biophysique-03-0014` | P = 55 (20–80, step 1) | — |
| `biophysique-03-0022` | r = 15 (5–30, step 1) | — |
| `biophysique-03-0026` | Hb = 12 (6–18, step 0.5) | — |
| `biophysique-03-0029` | m = 80 (40–120, step 1) | — |
| `biophysique-03-0037` | pH = 7.1 (7–7.3, step 0.01); H = 12 (9–19, step 1) | `(45.5-H/10^(pH-6.1)/0.03)*(H/10^(pH-6.1)/0.03-34.5)` > 0 |
| `biophysique-03-0039` | pH = 7.3 (7–7.38, step 0.01) | — |
| `biophysique-03-0045` | pH = 7.33 (7.2–7.38, step 0.01) | — |
| `biophysique-03-0050` | pH = 7.2 (7–7.35, step 0.01); H = 12 (6–22, step 1); p = 25 (15–35, step 1) | — |
| `biophysique-03-0051` | H = 14 (5–22, step 1); Ve = 16 (12–20, step 1) | — |
| `biophysique-03-0057` | T = 22 (15–35, step 1); P = 30 (20–60, step 1) | — |
| `biophysique-03-0059` | x = 5 (1–10, step 1) | — |
| `biophysique-03-0062` | pH = 7.4 (7–7.8, step 0.01) | — |
| `biophysique-03-0066` | a = 7.25 (7.15–7.35, step 0.01); b = 7.52 (7.45–7.65, step 0.01) | `((1.8*10^(a-6.1)-0.75*10^(b-6.1))/(b-a)-8)*(45-(1.8*10^(a-6.1)-0.75*10^(b-6.1))/(b-a))` > 0 |
| `biophysique-03-0068` | n = 30 (10–100, step 5) | — |

## `biophysique-05` — Chapitre 5 — Diffusion et convection simultanées du solvant (l’eau) à travers une membrane

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-05-0002` | d = 2 (1–10, step 1) | — |
| `biophysique-05-0012` | o = 300 (100–600, step 10) | — |
| `biophysique-05-0016` | d = 0.6 (0.2–1.2, step 0.01) | — |
| `biophysique-05-0018` | c = 320 (290–340, step 1); m = 300 (270–320, step 1) | `c-m` > 0 |
| `biophysique-05-0019` | d = 0.58 (0.5–0.7, step 0.01); u = 30 (10–60, step 1) | `285-(1000*d/1.86-u)` > 0 |
| `biophysique-05-0022` | M = 50000 (20000–200000, step 10000); c = 100 (20–200, step 10) | — |
| `biophysique-05-0027` | o = 19 (15–24, step 1) | — |
| `biophysique-05-0032` | c = 0.3 (0.1–1, step 0.05); D = 160 (100–200, step 10) | — |
| `biophysique-05-0033` | D = 120 (60–150, step 5) | — |
| `biophysique-05-0035` | a = 50 (40–60, step 1); b = 15 (10–20, step 1); c = 27 (22–32, step 1); k = 5 (2–10, step 1) | `a-b-c` > 0 |
| `biophysique-05-0042` | P = 100 (50–300, step 5); U = 8 (3–20, step 1); Vu = 1.8 (0.5–3, step 0.1) | — |
| `biophysique-05-0047` | a = 60 (50–80, step 1); b = 80 (60–110, step 1) | `b-a` > 0 |
| `biophysique-05-0048` | Vg = 92 (80–100, step 1); M = 138 (120–160, step 1) | `M-Vg` > 0 |
| `biophysique-05-0049` | n = 70 (30–95, step 5) | — |
| `biophysique-05-0052` | a = 6 (3–10, step 1); P = 40 (20–60, step 5) | — |
| `biophysique-05-0054` | H = 42 (35–50, step 1); N = 4.5 (3.5–6, step 0.1) | `(10*H/N-75)*(105-10*H/N)` > 0 |
| `biophysique-05-0055` | Q = 30 (10–60, step 1); H = 40 (30–50, step 1); f = 0.6 (0.2–1, step 0.1) | `5-100*f/(Q*(1-H/100))` > 0 |
| `biophysique-05-0056` | c = 70 (40–100, step 1) | — |

## Not converted (on purpose)

- `paces-qcm-20-0024` — the carbon-14 half-life is a constant to know and the fraction is given in words (« un quart »)
- `paces-qcm-21-0044` — prism refraction needs sine/cosine, which the calculation engine does not have
- `biophysique-01-0002` — R = N·k from physical constants
- `biophysique-03-0011` — the worked steps are built on the exact 2 : 1 ratio (2/3 and 1/3); needs a rewrite rather than a template
- `biophysique-05-0026` — answer 0 and the explanation is about exact compensation of filtration and reabsorption
