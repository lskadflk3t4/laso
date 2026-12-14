# Content batch 6 — physics: calculations with fresh numbers

Every item below keeps its id, prompt wording, answer and tolerance. Its numbers became variables (`gen`): the original values stay the base case, and each new attempt draws new values within the ranges listed. Steps and explanations are recomputed for every draw, in fr/en/de.

**No answer key changed.** Every converted item gives its original answer with its original numbers (checked by `tools/validate.py`). Rendering each template at the original numbers reproduces the original steps in all three languages, give or take rounding and notation.

Where an explanation draws a conclusion that holds only for some values, the ranges or an `if` condition keep every draw inside that case. Explanations that quoted a specific number now compute it.

## `biophysique-06` — Diffusion et migration électrique simultanées des ions : effet Donnan, potentiel de diffusion et électrodes

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-06-0006` | z = 19 (5–30, step 1); c = 0.5 (0.1–2, step 0.1) | — |
| `biophysique-06-0015` | z = 20 (5–60, step 5); c = 150 (50–200, step 10) | `c/z-2.5` > 0 |
| `biophysique-06-0016` | z = 20 (5–60, step 5); c = 150 (50–200, step 10) | — |
| `biophysique-06-0021` | a = 50 (20–100, step 5); b = 75 (40–150, step 5) | — |
| `biophysique-06-0022` | A = 122.5 (100–140, step 0.5); B = 52.5 (40–70, step 0.5) | — |
| `biophysique-06-0026` | r = 1.2 (0.5–2, step 0.05) | — |
| `biophysique-06-0029` | p = 80 (50–100, step 1); Na = 138 (120–160, step 1) | — |
| `biophysique-06-0030` | a = 156 (140–170, step 1); b = 132 (110–150, step 1) | `a-b` > 0 |
| `biophysique-06-0035` | c1 = 150 (100–200, step 10); c2 = 15 (5–50, step 5) | `c1-c2` > 0 |
| `biophysique-06-0036` | Ki = 140 (120–160, step 5); Ko = 5 (3–8, step 1); Ni = 12 (8–20, step 1); No = 145 (130–150, step 1) | — |
| `biophysique-06-0045` | pH = 7.4 (6.8–7.8, step 0.01) | — |
| `biophysique-06-0049` | Cl = 100 (10–200, step 10) | — |
| `biophysique-06-0054` | d = 2 (0.5–6, step 0.5); s = 145 (130–150, step 1) | — |
| `biophysique-06-0055` | e = 0.2 (0.1–0.5, step 0.1); c = 1.2 (0.8–1.5, step 0.05) | — |
| `biophysique-06-0056` | H = 20 (10–30, step 1); pH = 7.2 (6.8–7.6, step 0.01) | — |
| `biophysique-06-0060` | c = 120 (80–160, step 10); z = 12 (6–20, step 1) | — |

## `biophysique-11` — Biophysique de l’audition

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-11-0004` | f = 4000 (2000–10000, step 100) | — |
| `biophysique-11-0006` | r = 1050 (900–1100, step 10); C = 1540 (1400–1650, step 10) | — |
| `biophysique-11-0009` | I = 5 (1–9, step 1) | — |
| `biophysique-11-0010` | S_ = 50 (30–90, step 1); n = 8 (2–20, step 1) | `n*S_-200` > 0 |
| `biophysique-11-0011` | S_ = 90 (60–120, step 1); d1 = 20 (10–50, step 5); d2 = 200 (100–500, step 50) | `d2-d1` > 0 |
| `biophysique-11-0012` | m = 1 (1–9, step 1) | — |
| `biophysique-11-0013` | a = 200 (50–500, step 10); b = 2000 (500–10000, step 100) | `b-2*a` > 0 |
| `biophysique-11-0016` | a = 300 (100–800, step 20) | — |
| `biophysique-11-0017` | n = 3 (1–11, step 1) | — |
| `biophysique-11-0023` | a = 700 (685–715, step 1); b = 705 (686–725, step 1) | `(b-a)*(11-(b-a))` > 0 |
| `biophysique-11-0028` | Z = 1.47 (1.2–1.7, step 0.01) | — |
| `biophysique-11-0029` | t = 40 (10–90, step 5) | — |
| `biophysique-11-0030` | S_ = 30 (10–80, step 1) | — |
| `biophysique-11-0031` | L = 1.3 (1.1–1.5, step 0.1); T = 65 (50–90, step 1); F = 3.25 (2.5–4, step 0.05) | — |
| `biophysique-11-0045` | S_ = 45 (10–90, step 1) | — |

## `biophysique-12` — Biophysique de la vision

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-12-0001` | L = 600 (380–780, step 10) | — |
| `biophysique-12-0002` | I = 2 (1–10, step 1); d = 4 (1–10, step 1) | — |
| `biophysique-12-0007` | a = 30 (5–95, step 5); w = 70 (5–95, step 5) | — |
| `biophysique-12-0011` | E = 0.5 (0.1–5, step 0.1) | — |
| `biophysique-12-0021` | a = 2 (0.5–4.5, step 0.5); b = 5 (3–8, step 0.5) | `b-a` > 0 |
| `biophysique-12-0032` | R = 5.5 (5–8, step 0.1) | — |
| `biophysique-12-0034` | d = 25 (10–100, step 5) | — |
| `biophysique-12-0036` | A = 4 (1–12, step 1) | — |
| `biophysique-12-0037` | m = 2 (1–6, step 1); a = 6 (2–10, step 1) | — |
| `biophysique-12-0039` | d = 50 (20–200, step 10) | — |
| `biophysique-12-0040` | t = 2.5 (1–10, step 0.5) | — |
| `biophysique-12-0042` | R = 5.6 (5–8, step 0.1) | — |
| `biophysique-12-0061` | d = 1 (0.2–5, step 0.1) | — |
| `biophysique-12-0062` | s = 2.5 (1.5–5, step 0.1) | — |
| `biophysique-12-0063` | D = 2 (0.5–8, step 0.5); n = 1.5 (1.4–1.8, step 0.01) | — |

## `biophysique-22` — Imagerie radiologique

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-22-0002` | a = 60 (40–120, step 5); b = 90 (50–150, step 5) | — |
| `biophysique-22-0004` | i = 250 (50–800, step 50); T = 0.04 (0.01–0.5, step 0.01) | — |
| `biophysique-22-0005` | a = 1 (0.5–3, step 0.1); b = 1.5 (0.5–3, step 0.1) | — |
| `biophysique-22-0007` | u = 0.2 (0.1–0.5, step 0.01); x = 10 (2–20, step 1) | — |
| `biophysique-22-0008` | a = 0.5 (0.3–1, step 0.05); x = 0.5 (0.2–1, step 0.1) | — |
| `biophysique-22-0009` | a = 100 (60–150, step 10); b = 80 (30–140, step 10); s = 60 (10–100, step 10) | `a-b` > 0 |
| `biophysique-22-0019` | F = 120 (80–180, step 10); Sd = 20 (5–40, step 5); w = 5 (2–10, step 0.5) | — |
| `biophysique-22-0020` | g = 3 (1.5–4, step 0.5); c = 4 (1–10, step 1) | — |
| `biophysique-22-0022` | D = 0.12 (0.05–1, step 0.01) | — |
| `biophysique-22-0023` | f = 1.2 (0.3–2, step 0.1); a = 80 (40–150, step 10); b = 20 (5–50, step 5) | — |
| `biophysique-22-0028` | M = 800 (400–1200, step 40) | — |
| `biophysique-22-0031` | u = 0.2014 (0.171–0.247, step 0.0019) | — |
| `biophysique-22-0032` | H = 300 (50–1500, step 50) | — |
| `biophysique-22-0035` | R = 180 (100–400, step 10); T = 360 (180–720, step 10) | — |
| `biophysique-22-0038` | P = 1.2 (0.2–5, step 0.1) | — |
| `biophysique-22-0039` | C = 12 (5–30, step 1); L = 30 (10–60, step 5) | — |
| `biophysique-22-0046` | U = 84 (60–120, step 2); i = 300 (100–500, step 50) | — |

## `biophysique-24` — Imagerie par ultrasons

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `biophysique-24-0002` | f = 7 (2–15, step 0.5) | — |
| `biophysique-24-0004` | Z1 = 1.35 (1.2–1.5, step 0.05); Z2 = 1.65 (1.5–1.8, step 0.05) | `Z2-Z1` > 0 |
| `biophysique-24-0007` | a = 30 (10–40, step 1); b = 1.5 (1.3–1.7, step 0.1) | — |
| `biophysique-24-0008` | f = 4 (1–10, step 1); x = 6 (1–15, step 1) | — |
| `biophysique-24-0012` | f = 5 (2–15, step 1); d = 1 (0.5–5, step 0.5) | `f-2*d` > 0 |
| `biophysique-24-0013` | D = 10 (5–20, step 1); f = 3 (1–10, step 1) | — |
| `biophysique-24-0016` | Q = 4 (2–8, step 1); f = 3 (1–10, step 1) | — |
| `biophysique-24-0017` | D = 12 (8–20, step 1); F = 60 (30–120, step 5); L = 0.5 (0.2–1, step 0.1) | — |
| `biophysique-24-0020` | f = 8 (2–20, step 1) | — |
| `biophysique-24-0021` | d = 15 (2–30, step 1) | — |
| `biophysique-24-0022` | a = 3 (1–6, step 1); x = 5 (1–15, step 1) | — |
| `biophysique-24-0024` | L = 12 (5–20, step 1); N = 160 (64–256, step 32) | — |
| `biophysique-24-0029` | Vs = 0.77 (0.1–2, step 0.01); f = 4 (2–10, step 1) | — |
| `biophysique-24-0030` | f = 2 (1–10, step 1); d = 1.3 (0.5–5, step 0.1) | — |
| `biophysique-24-0035` | f = 4 (2–10, step 1); x = 3 (1–8, step 1) | — |
| `biophysique-24-0036` | d = 5 (2–15, step 1); n = 20 (10–50, step 5) | — |

## `paces-qcm-13` — UE3 — Rayons X et gamma

| Item | Variables (base, range, step) | Kept in range by |
|---|---|---|
| `paces-qcm-13-0001` | f = 2.45 (0.5–10, step 0.05) | — |
| `paces-qcm-13-0002` | n = 3 (0.5–10, step 0.5) | — |
| `paces-qcm-13-0004` | e = 2 (0.5–3, step 0.25) | — |
| `paces-qcm-13-0005` | D = 0.9 (0.1–5, step 0.1); r2 = 1.5 (1–4, step 0.5) | — |
| `paces-qcm-13-0009` | A = 800 (100–2000, step 100) | — |
| `paces-qcm-13-0014` | d = 6 (1–15, step 1) | — |
| `paces-qcm-13-0016` | B = 1.5 (0.2–7, step 0.1) | — |
| `paces-qcm-13-0017` | B = 10 (5–30, step 1) | — |
| `paces-qcm-13-0019` | L = 1 (0.1–10, step 0.1) | — |
| `paces-qcm-13-0020` | l = 0.05 (0.01–0.2, step 0.005) | — |
| `paces-qcm-13-0021` | E = 0.3 (0–2, step 0.05) | — |
| `paces-qcm-13-0025` | c = 0.4 (0.1–2, step 0.05) | — |
| `paces-qcm-13-0026` | x = 3 (1–8, step 1); Z = 6.4 (3–8, step 0.1) | — |
| `paces-qcm-13-0027` | I = 2 (0.1–10, step 0.1) | — |

## Not converted (on purpose)

- `biophysique-06-0044` — the explanation is about « deux décades » (exactly 1 → 100 mmol/L)
- `biophysique-06-0050` — the answer is the known activity of saturated KCl (≈ 3,4 mol/L), a fact rather than free numbers
- `biophysique-11-0046` — Pythagorean comma: (3/2)¹² against 2⁷ is a constant
- `paces-qcm-13-0011` — the worked solution relies on the 4 : 1 ratio and the 3- and 6-day periods being powers of 2 of each other
