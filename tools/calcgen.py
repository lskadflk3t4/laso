#!/usr/bin/env python3
"""Calculation questions with fresh numbers (`gen` on a calc item) — the checker side.

A calc item may carry
    "gen": {"vars": {"f": {"v": 35, "min": 25, "max": 45, "step": 1},
                     "vt": {"v": 0.45, "min": 0.3, "max": 0.6, "step": 0.05, "dp": 2}},
            "expr": "f*vt",                  # the answer
            "if": "vt-0.35"}                 # optional: values are kept only when this is > 0
Its prompt, steps and explain use {f} for a value and {=f*vt} or {=f*vt|1} (1 decimal) for a worked intermediate.
`v` is the value of the original question: expr(v…) must give the item's `answer`.
The app (assets/app.js, calcEval) draws new values on the min…max grid every time and uses the same grammar:
numbers, variables, + − * / ^ ( ), unary minus, pi, ln() log() (base 10) exp() sqrt() abs().
"""
import math, random, re

FN = {"ln": math.log, "log": math.log10, "exp": math.exp, "sqrt": math.sqrt, "abs": abs}
TOKEN = re.compile(r"\d+(?:\.\d+)?(?:e[+-]?\d+)?|[A-Za-z_]\w*")
PLACE = re.compile(r"\{=([^}|]+)(?:\|(\d))?\}|\{([A-Za-z_]\w*)\}")


def evaluate(src, v):
    s = re.sub(r"\s+", "", str(src)); i = 0

    def fail():
        raise ValueError(f"bad expression {src!r} at {i}")

    def prim():
        nonlocal i
        if i < len(s) and s[i] == "(":
            i += 1; x = add()
            if i >= len(s) or s[i] != ")": fail()
            i += 1; return x
        m = TOKEN.match(s, i)
        if not m: fail()
        i = m.end(); t = m.group(0)
        if t[0].isdigit(): return float(t)
        if i < len(s) and s[i] == "(" and t in FN:
            i += 1; x = add()
            if i >= len(s) or s[i] != ")": fail()
            i += 1; return FN[t](x)
        if t == "pi": return math.pi
        if t not in v: raise ValueError(f"unknown name {t!r} in {src!r}")
        return float(v[t])

    def pw():
        nonlocal i
        b = prim()
        if i < len(s) and s[i] == "^":
            i += 1; return b ** unary()
        return b

    def unary():
        nonlocal i
        if i < len(s) and s[i] == "-": i += 1; return -unary()
        if i < len(s) and s[i] == "+": i += 1; return unary()
        return pw()

    def mul():
        nonlocal i
        x = unary()
        while i < len(s) and s[i] in "*/":
            o = s[i]; i += 1; y = unary(); x = x * y if o == "*" else x / y
        return x

    def add():
        nonlocal i
        x = mul()
        while i < len(s) and s[i] in "+-":
            o = s[i]; i += 1; y = mul(); x = x + y if o == "+" else x - y
        return x

    r = add()
    if i != len(s): fail()
    return r


def _dec(x):
    t = repr(float(x)) if not isinstance(x, int) else str(x)
    return 0 if "." not in t or t.endswith(".0") else len(t.split(".")[1])


def grid(s):
    n = round((s["max"] - s["min"]) / s["step"])
    d = max(_dec(s["step"]), _dec(s["min"]))
    return [round(s["min"] + k * s["step"], d) for k in range(n + 1)]


def check(it, where):
    """Problems of a calc item's `gen` block (empty list = fine)."""
    g = it.get("gen"); errs = []
    if g is None: return errs
    if not isinstance(g, dict) or not isinstance(g.get("vars"), dict) or not g["vars"] or not isinstance(g.get("expr"), str):
        return [f"{where}: gen needs vars {{…}} and expr"]
    V = g["vars"]
    for n, s in V.items():
        if not re.fullmatch(r"[A-Za-z_]\w*", n) or n in FN or n == "pi": errs.append(f"{where}: bad variable name {n!r}"); continue
        if not all(isinstance(s.get(k), (int, float)) for k in ("v", "min", "max", "step")): errs.append(f"{where}: var {n} needs numbers v/min/max/step"); continue
        if s["step"] <= 0 or not s["min"] <= s["v"] <= s["max"]: errs.append(f"{where}: var {n}: need step > 0 and min ≤ v ≤ max"); continue
        if abs((s["v"] - s["min"]) / s["step"] - round((s["v"] - s["min"]) / s["step"])) > 1e-6: errs.append(f"{where}: var {n}: v is not on the min + k·step grid")
        if len(grid(s)) < 3: errs.append(f"{where}: var {n}: fewer than 3 possible values")
    if errs: return errs
    base = {n: s["v"] for n, s in V.items()}
    tol = max(it.get("tol") or 0.02, 1e-9)
    try:
        a = evaluate(g["expr"], base)
        ans = it.get("answer")
        if not (abs(a - ans) <= tol * abs(ans) if ans else abs(a) <= tol):
            errs.append(f"{where}: expr gives {a:.6g} with the original values, answer is {ans}")
    except Exception as e:
        errs.append(f"{where}: {e}"); return errs
    # placeholders: every language of the prompt uses every variable; every placeholder resolves
    for field in ("prompt", "steps", "explain"):
        o = it.get(field) or {}
        for lang in ("fr", "en", "de"):
            txt = o.get(lang) or ""
            used = set()
            for m in PLACE.finditer(txt):
                if m.group(3):
                    if m.group(3) not in V: errs.append(f"{where}.{field}.{lang}: unknown placeholder {{{m.group(3)}}}")
                    used.add(m.group(3))
                else:
                    try: evaluate(m.group(1), base)
                    except Exception as e: errs.append(f"{where}.{field}.{lang}: {e}")
            if field == "prompt" and used != set(V): errs.append(f"{where}.prompt.{lang}: uses {sorted(used)}, vars are {sorted(V)}")
    # the random draws must work: finite answers, and the `if` condition must leave enough cases
    rnd = random.Random(it.get("id")); good = 0
    for _ in range(300):
        vals = {n: rnd.choice(grid(s)) for n, s in V.items()}
        try:
            x = evaluate(g["expr"], vals)
            if math.isfinite(x) and (not g.get("if") or evaluate(g["if"], vals) > 0): good += 1
        except (ValueError, ZeroDivisionError, OverflowError):
            pass
    if good < 60: errs.append(f"{where}: only {good}/300 random draws give a usable question (check ranges / if)")
    return errs
