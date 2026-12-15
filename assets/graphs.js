/* LASO — interactive graphs for textbook chapters (block {"t":"graph","model":"…"}).
   Each model draws exam curves from simple formulas; sliders change the parameters live.
   A dashed grey curve keeps the starting (or reference) situation for comparison.
   Most models use the exact textbook equations; those marked `simple: true` (O₂ curve, Frank–Starling,
   PV loop, dose–response) are teaching approximations: directions of effects are right, values indicative. Plain JS, no dependencies, works offline. */
(() => {
const L = (fr, en, de) => ({fr, en, de});
const tr = (o, l) => o == null ? '' : (typeof o === 'string' ? o : (o[l] || o.fr || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const SUP = {'-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'};
const sup = n => String(n).replace(/[-0-9]/g, c => SUP[c]);
const LN2 = Math.LN2, log10 = Math.log10;
let LANG = 'fr';
// number with the language's decimal separator
const nf = (x, d = 1) => { if (!Number.isFinite(x)) return '–'; let s = x.toFixed(d); if (/^-0[.,]?0*$/.test(s)) s = s.slice(1); s = s.replace('-', '−'); return LANG === 'en' ? s : s.replace('.', ','); };
const sci = x => { if (!(x > 0)) return '–'; const e = Math.floor(log10(x) + 1e-9), m = x / 10 ** e; return `${nf(m, 1)} × 10${sup(e)}`; };

const UI = {
  reset: L('Revenir au départ', 'Back to start', 'Zurücksetzen'),
  start: L('situation de départ', 'starting situation', 'Ausgangssituation'),
  now: L('avec tes réglages', 'with your settings', 'mit deinen Einstellungen'),
  hint: L('Bouge les curseurs : la courbe pointillée garde la situation de départ.', 'Move the sliders: the dashed curve keeps the starting situation.', 'Bewege die Regler: Die gestrichelte Kurve zeigt die Ausgangssituation.'),
  simple: L('Modèle simplifié : les sens de variation sont justes, les valeurs sont indicatives.', 'Simplified model: the direction of each effect is right, the values are indicative.', 'Vereinfachtes Modell: Die Richtung der Effekte stimmt, die Werte sind Richtwerte.'),
};

/* ---------- models ---------- */
const mmApp = p => { const i = p.inh === 'none' ? 0 : p.i;
  if (p.inh === 'comp') return {V: p.vmax, K: p.km * (1 + i)};
  if (p.inh === 'nonc') return {V: p.vmax / (1 + i), K: p.km};
  if (p.inh === 'unc') return {V: p.vmax / (1 + i), K: p.km / (1 + i)};
  return {V: p.vmax, K: p.km}; };
const INH = [['none', L('aucun', 'none', 'keiner')], ['comp', L('compétitif', 'competitive', 'kompetitiv')], ['nonc', L('non compétitif', 'non-competitive', 'nichtkompetitiv')], ['unc', L('incompétitif', 'uncompetitive', 'unkompetitiv')]];
const enzParams = kmMin => [
  {k: 'vmax', label: L('Vmax', 'Vmax', 'Vmax'), min: 20, max: 200, step: 5, v: 100, unit: 'µmol/min', dec: 0},
  {k: 'km', label: L('Km', 'Km', 'Km'), min: kmMin, max: 20, step: 0.5, v: 5, unit: 'mM', dec: 1},
  {k: 'inh', label: L('Inhibiteur', 'Inhibitor', 'Inhibitor'), v: 'none', opts: INH},
  {k: 'i', label: L('[I] / Ki', '[I] / Ki', '[I] / Ki'), min: 0, max: 5, step: 0.1, v: 2, dec: 1, when: p => p.inh !== 'none'},
];
const noInh = L('sans inhibiteur', 'without inhibitor', 'ohne Inhibitor');

// haemoglobin P50 (mmHg): Bohr effect (pH, CO₂), temperature, 2,3-BPG; HbF binds 2,3-BPG poorly
const p50 = p => (p.hb === 'F' ? 19 : 26.8) * 10 ** (-0.48 * (p.ph - 7.4)) * (p.pco2 / 40) ** 0.08 * 10 ** (0.024 * (p.temp - 37)) * 10 ** ((p.hb === 'F' ? 0.005 : 0.02) * (p.bpg - 5));
const hill = (P, P50, n) => P <= 0 ? 0 : 100 / (1 + (P50 / P) ** n);

// left-ventricle pressure–volume loop
const PV = {V0: 10, edp: V => 0.6 * (Math.exp(0.025 * (V - 10)) - 1)};
const pvLoop = p => {
  const esv = Math.min(PV.V0 + p.pes / p.ees, p.edv - 5), open = p.pes * 0.78, pts = [];
  for (let k = 0; k <= 30; k++){ const V = esv + (p.edv - esv) * k / 30; pts.push([V, PV.edp(V)]); }   // filling
  pts.push([p.edv, open]);                                                                               // isovolumic contraction
  for (let k = 1; k <= 40; k++){ const t = k / 40; pts.push([p.edv - (p.edv - esv) * t, open * (1 - t) + p.pes * t + p.pes * t * (1 - t)]); } // ejection
  pts.push([esv, PV.edp(esv)]);                                                                          // isovolumic relaxation
  return {pts, esv, open};
};
const polyArea = pts => Math.abs(pts.reduce((a, [x, y], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return a + x * y2 - x2 * y; }, 0)) / 2;

// pH of a weak acid (Ca, 20 mL) titrated by 0.1 M NaOH: charge balance solved by bisection
const titrPH = (pka, ca, vb) => {
  const V0 = 20, Cb = 0.1, Ka = 10 ** -pka, Kw = 1e-14, Na = Cb * vb / (V0 + vb), CT = ca * V0 / (V0 + vb);
  let lo = -15, hi = 1;
  for (let k = 0; k < 60; k++){ const m = (lo + hi) / 2, h = 10 ** m, f = h + Na - Kw / h - CT * Ka / (Ka + h); if (f > 0) hi = m; else lo = m; }
  return -(lo + hi) / 2;
};

// one-compartment oral dosing (Bateman), with optional repeated doses
const pkK = p => { const ke = LN2 / p.th; let ka = LN2 / p.ta; if (Math.abs(ka - ke) < 1e-6) ka *= 1.001; return {ke, ka}; };
const pkC1 = (p, t) => { if (t < 0) return 0; const {ke, ka} = pkK(p); return p.f * p.dose * ka / (p.vd * (ka - ke)) * (Math.exp(-ke * t) - Math.exp(-ka * t)); };
const pkC = (p, t) => { if (p.mode !== 'rep') return pkC1(p, t); let c = 0; for (let n = 0; n * p.tau <= t; n++) c += pkC1(p, t - n * p.tau); return c; };

const drApp = p => { const eff = p.eff * 100, b = p.ant === 'none' ? 0 : p.b;
  if (p.ant === 'comp') return {E: eff, ec: p.ec + log10(1 + b)};
  if (p.ant === 'nonc') return {E: eff / (1 + b / 10), ec: p.ec};
  return {E: eff, ec: p.ec}; };

const GHK = {ki: 140, nao: 145, nai: 15, z: 61.5};

// ---- action potential: Hodgkin–Huxley (rest −65 mV), kinetics ×3 (φ), 0.5 ms pulses at 1 ms (and 1 ms + isi) ----
const apEK = p => -77 + 61.5 * log10(p.ko / 4);
const memo = fn => { let key = null, val = null; return p => { const k = JSON.stringify(p); if (k !== key){ key = k; val = fn(p); } return val; }; };
const apSim = memo(p => {
  const dt = 0.01, phi = 3, gNa = 120 * (1 - p.nab / 100), gK = 36 * (1 - p.kb / 100), gL = 0.3, ENa = 50, EK = apEK(p), EL = -54.4;
  const am = V => { const x = V + 40; return Math.abs(x) < 1e-6 ? 1 : 0.1 * x / (1 - Math.exp(-x / 10)); }, bm = V => 4 * Math.exp(-(V + 65) / 18);
  const ah = V => 0.07 * Math.exp(-(V + 65) / 20), bh = V => 1 / (1 + Math.exp(-(V + 35) / 10));
  const an = V => { const x = V + 55; return Math.abs(x) < 1e-6 ? 0.1 : 0.01 * x / (1 - Math.exp(-x / 10)); }, bn = V => 0.125 * Math.exp(-(V + 65) / 80);
  let V = -65, m = am(V) / (am(V) + bm(V)), h = ah(V) / (ah(V) + bh(V)), n = an(V) / (an(V) + bn(V));
  const step = I => { const dV = I - gNa * m ** 3 * h * (V - ENa) - gK * n ** 4 * (V - EK) - gL * (V - EL);
    m += phi * dt * (am(V) * (1 - m) - bm(V) * m); h += phi * dt * (ah(V) * (1 - h) - bh(V) * h); n += phi * dt * (an(V) * (1 - n) - bn(V) * n); V += dt * dV; };
  for (let k = 0; k < 6000; k++) step(0);   // settle at rest (60 ms)
  const rest = V, pts = [];
  for (let k = 0; k <= 1500; k++){ const t = k * dt; let I = 0;
    if ((t >= 1 && t < 1.5) || (p.isi > 0 && t >= 1 + p.isi && t < 1.5 + p.isi)) I = p.I;
    if (k % 4 === 0) pts.push([t, V]); step(I); }
  const peaks = [];   // spikes = local maxima above −20 mV
  for (let i = 1; i < pts.length - 1; i++) if (pts[i][1] > -20 && pts[i][1] > pts[i - 1][1] && pts[i][1] >= pts[i + 1][1]) peaks.push(pts[i]);
  const r = {pts, rest, n: peaks.length};
  if (peaks.length){ [r.tp, r.vp] = peaks[0]; const half = (r.vp + rest) / 2; let a = null, b = null;
    for (const [t, v] of pts){ if (a == null && v >= half) a = t; else if (a != null && t > r.tp && v < half){ b = t; break; } } r.dur = a != null && b != null ? b - a : NaN;
    if (p.isi){ const s2 = peaks.find(([t]) => t > 1 + p.isi && t < 1 + p.isi + 4); r.second = !s2 ? 0 : (s2[1] < r.vp - 8 ? 1 : 2); } }
  else if (p.isi) r.second = 0;
  return r;
});

// ---- ECG: sum of Gaussian waves (lead II), beat starts at P onset ----
const gau = (t, c, s, a) => a * Math.exp(-0.5 * ((t - c) / s) ** 2);
const ecgBeat = p => { const rr = 60 / p.hr, ion = p.ion;
  let pr = p.pr, qrs = p.qrs, pa = 0.15, ta = 0.3, tw = 0.045, ua = 0.03, qtf = 1;
  if (ion === 'hk'){ pa = 0.05; ta = 0.85; tw = 0.03; qrs += 0.04; pr += 0.03; }
  if (ion === 'lk'){ pa = 0.22; ta = 0.06; ua = 0.14; pr += 0.02; qtf = 1.05; }
  if (ion === 'hc') qtf = 0.8;
  if (ion === 'lc') qtf = 1.3;
  const qt = Math.min(0.4 * Math.sqrt(rr) * qtf, rr - pr - 0.04), q0 = pr;
  return {rr, pr, qrs, qt, q0, pa, pc: 0.045, ps: 0.016, qa: 0.08, qc: 0.1 * qrs, ra: 1.2, rc: 0.45 * qrs, rs: qrs / 7, sa: 0.25, sc: 0.8 * qrs, ta, tw,
    tc: q0 + qt - 2.2 * tw, ua, uc: q0 + qt + 0.1}; };
const ecgV = (p, t) => { const b = ecgBeat(p); let v = 0;
  for (let k = -1; k < 8; k++){ const t0 = 0.12 + k * b.rr, u = t - t0; if (u < -0.4 || u > b.rr + 0.4) continue;
    v += gau(u, b.pc, b.ps, b.pa) + gau(u, b.q0 + b.qc, b.qrs / 14, -b.qa) + gau(u, b.q0 + b.rc, b.rs, b.ra) + gau(u, b.q0 + b.sc, b.qrs / 10, -b.sa)
      + (u < b.tc ? gau(u, b.tc, b.tw * 1.4, b.ta) : gau(u, b.tc, b.tw, b.ta)) + gau(u, b.uc, 0.035, b.ua); }
  return v; };

// ---- Wiggers: LV, aortic and left-atrial pressures and LV volume over the cycle (t = 0 at mitral closure) ----
const sm = u => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, u)))) / 2;
const wigOf = memo(p => {
  const rr = 60 / p.hr, ivc = 0.05, ej = Math.max(0.16, 0.3 - 0.0016 * (p.hr - 70)), ivr = Math.max(0.05, 0.08 - 0.0002 * (p.hr - 70));
  const dia = rr - ivc - ej - ivr, at = Math.min(0.12, 0.4 * dia), fill = dia - at;
  const pd = 80 + 0.25 * (p.ps - 120) + 0.12 * (p.hr - 70), ps = p.ps, pend = pd + 0.62 * (ps - pd), grad = p.vlv === 'ra' ? 60 : 0;
  const esv = 50 + 0.35 * (p.ps - 120) + (p.vlv === 'ra' ? 12 : 0), edv = esv + (120 - 15 - esv) * (1 - Math.exp(-fill / 0.08)) / (1 - Math.exp(-0.47 / 0.08)) + 15 * (at / 0.12);
  const edp = 8, lvmin = 2, tc = 0.45, D = ivr + dia + ivc, t0 = 0.12;
  const ph = t => { let u = (t - t0) % rr; if (u < 0) u += rr; return u; };
  const aoDia = tau => { const base = pd + (pend - 2 - pd) * (Math.exp(-tau / tc) - Math.exp(-D / tc)) / (1 - Math.exp(-D / tc));
    return base - 7 * Math.exp(-0.5 * ((tau - 0.012) / 0.008) ** 2) + 3 * Math.exp(-0.5 * ((tau - 0.04) / 0.015) ** 2); };
  const lvom = 10, lvFill = w => lvmin + 4 * (1 - Math.exp(-w / 0.12)) + (lvom - lvmin) * Math.exp(-w / 0.025);   // w = time since mitral opening (opens at ≈ LA pressure, then LV suction)
  const lvEnd = lvFill(fill);
  const lv = t => { const u = ph(t);
    if (u < ivc) return edp + (pd - edp) * sm(u / ivc);
    if (u < ivc + ej){ const v = (u - ivc) / ej; return pd + (pend - pd) * v + (ps - (pd + pend) / 2) * Math.sin(Math.PI * v) * 1.05 + grad * Math.sin(Math.PI * v); }
    if (u < ivc + ej + ivr) return pend - (pend - lvom) * sm((u - ivc - ej) / ivr);
    const w = u - ivc - ej - ivr; if (w < fill) return lvFill(w);
    const a = (w - fill) / at; return lvEnd + (edp - lvEnd) * a + 4 * Math.sin(Math.PI * a); };
  const ao = t => { const u = ph(t);
    if (u >= ivc && u < ivc + ej){ const v = (u - ivc) / ej; return pd + (pend - pd) * v + (ps - (pd + pend) / 2) * Math.sin(Math.PI * v) * 1.05 - 2 * Math.sin(Math.PI * v); }
    return aoDia(u >= ivc + ej ? u - ivc - ej : u + rr - ivc - ej); };
  const la = t => { const u = ph(t);
    if (u < ivc) return edp + 1 - 3 * sm(u / ivc) + 3 * Math.sin(Math.PI * u / ivc);                 // c wave
    if (u < ivc + ej + ivr){ const q = (u - ivc) / (ej + ivr); return 6 - 3 * Math.sin(Math.PI * Math.min(1, q / 0.6)) + 5 * q * q; }   // x descent, v wave
    const w = u - ivc - ej - ivr; if (w < fill) return lvFill(w) + 1 + Math.exp(-w / 0.05);   // y descent
    const a = (w - fill) / at; return lvEnd + (edp - lvEnd) * a + 4 * Math.sin(Math.PI * a) + 1 + 2 * Math.sin(Math.PI * a); };      // a wave
  const vol = t => { const u = ph(t);
    if (u < ivc) return edv;
    if (u < ivc + ej) return edv - (edv - esv) * (1 - (1 - (u - ivc) / ej) ** 1.8);
    if (u < ivc + ej + ivr) return esv;
    const w = u - ivc - ej - ivr, pre = edv - 15 * (at / 0.12);
    if (w < fill) return esv + (pre - esv) * (1 - Math.exp(-w / 0.08)) / (1 - Math.exp(-fill / 0.08));
    return pre + (edv - pre) * sm((w - fill) / at); };
  return {t0, ivc, ej, ivr, dia, edv, esv, grad: grad + 0.0, lv, ao, la, vol};
});

// ---- spirometry (typical adult man; L) ----
const SPIRO = {n: {tlc: 6, frc: 2.4, rv: 1.2}, o: {tlc: 7, frc: 4.2, rv: 3.2}, r: {tlc: 4, frc: 1.8, rv: 1}};
const spiroTrace = p => { const v = SPIRO[p.pat], vt = Math.min(p.vt, v.tlc - v.frc - 0.3), pts = [];
  for (let k = 0; k <= 600; k++){ const t = k * 0.05; let y;
    if (t < 12) y = v.frc + vt * (1 - Math.cos(2 * Math.PI * t / 4)) / 2;                      // 3 quiet breaths
    else if (t < 15) y = v.frc + (v.tlc - v.frc) * sm((t - 12) / 3);                          // maximal inspiration
    else if (t < 19) y = v.tlc - (v.tlc - v.rv) * sm((t - 15) / 4);                           // maximal (slow) expiration
    else if (t < 21) y = v.rv + (v.frc - v.rv) * sm((t - 19) / 2);                            // back to FRC
    else y = v.frc + vt * (1 - Math.cos(2 * Math.PI * (t - 21) / 4)) / 2;
    pts.push([t, y]); }
  return pts; };
const vemsV = (p, t) => t <= 0 ? 0 : p.cvf * (1 - Math.exp(-t / p.tau)) / (1 - Math.exp(-6 / p.tau));

// ---- Davenport: the patient's point = his CO₂ equilibration line ∩ his PCO₂ isobar ----
const davPt = p => { let lo = 6.5, hi = 8.2;
  for (let k = 0; k < 50; k++){ const m = (lo + hi) / 2; if (0.03 * p.pco2 * 10 ** (m - 6.1) > 24 + p.be - p.ps * (m - 7.4)) hi = m; else lo = m; }
  const ph = (lo + hi) / 2; return {ph, h: 24 + p.be - p.ps * (ph - 7.4)}; };
const davDx = (p, ph) => {
  const r = p.pco2 > 44 ? 'a' : p.pco2 < 36 ? 'b' : '', m = p.be < -3 ? 'a' : p.be > 3 ? 'b' : '';
  const T = {
    n: L('équilibre normal', 'normal acid–base status', 'normaler Säure-Basen-Status'),
    ra: L('acidose respiratoire', 'respiratory acidosis', 'respiratorische Azidose'), ma: L('acidose métabolique', 'metabolic acidosis', 'metabolische Azidose'),
    rb: L('alcalose respiratoire', 'respiratory alkalosis', 'respiratorische Alkalose'), mb: L('alcalose métabolique', 'metabolic alkalosis', 'metabolische Alkalose'),
    mixa: L('acidose mixte (respiratoire + métabolique)', 'mixed acidosis (respiratory + metabolic)', 'gemischte Azidose (respiratorisch + metabolisch)'),
    mixb: L('alcalose mixte (respiratoire + métabolique)', 'mixed alkalosis (respiratory + metabolic)', 'gemischte Alkalose (respiratorisch + metabolisch)'),
    comp: L('pH normal : trouble compensé ou mixte', 'normal pH: compensated or mixed disorder', 'normaler pH: kompensierte oder gemischte Störung'),
    pc: L(', partiellement compensée', ', partly compensated', ', teilweise kompensiert') };
  const j = (a, b) => L(a.fr + (b ? b.fr : ''), a.en + (b ? b.en : ''), a.de + (b ? b.de : ''));
  if (ph < 7.38){ if (r === 'a' && m === 'a') return T.mixa; if (r === 'a') return j(T.ra, m === 'b' ? T.pc : null); if (m === 'a') return j(T.ma, r === 'b' ? T.pc : null); return T.ma; }
  if (ph > 7.42){ if (r === 'b' && m === 'b') return T.mixb; if (r === 'b') return j(T.rb, m === 'a' ? T.pc : null); if (m === 'b') return j(T.mb, r === 'a' ? T.pc : null); return T.mb; }
  return r || m ? T.comp : T.n; };

const M = {
mm: {
  title: L('Cinétique de Michaelis-Menten', 'Michaelis–Menten kinetics', 'Michaelis-Menten-Kinetik'),
  cap: L('Km = [S] qui donne Vmax/2. Un inhibiteur compétitif augmente Km sans changer Vmax ; un non compétitif baisse Vmax ; un incompétitif baisse les deux.',
         'Km = the [S] giving Vmax/2. A competitive inhibitor raises Km without changing Vmax; a non-competitive one lowers Vmax; an uncompetitive one lowers both.',
         'Km = [S] bei Vmax/2. Ein kompetitiver Inhibitor erhöht Km ohne Vmax zu ändern; ein nichtkompetitiver senkt Vmax; ein unkompetitiver senkt beide.'),
  x: {label: L('[S] (mM)', '[S] (mM)', '[S] (mM)'), min: 0, max: 50},
  y: {label: L('v₀ (µmol/min)', 'v₀ (µmol/min)', 'v₀ (µmol/min)'), min: 0, max: 220},
  params: enzParams(1),
  series: p => { const {V, K} = mmApp(p); return [{f: s => V * s / (K + s)}]; },
  ref: p => p.inh === 'none' ? null : {...p, inh: 'none'}, refLabel: noInh,
  lines: p => { const {V} = mmApp(p); return [{y: V, label: 'Vmax' + (p.inh === 'none' ? '' : ' app')}]; },
  marks: p => { const {V, K} = mmApp(p); return [{x: K, y: V / 2, label: 'Km' + (p.inh === 'none' ? '' : ' app'), guide: true}]; },
  read: p => { const {V, K} = mmApp(p); return [[L('Vmax apparente', 'Apparent Vmax', 'Scheinbare Vmax'), `${nf(V, 0)} µmol/min`], [L('Km apparent', 'Apparent Km', 'Scheinbare Km'), `${nf(K, 1)} mM`]]; },
},
lb: {
  title: L('Représentation de Lineweaver-Burk (double inverse)', 'Lineweaver–Burk (double-reciprocal) plot', 'Lineweaver-Burk-Diagramm (doppelt reziprok)'),
  cap: L('Ordonnée à l’origine = 1/Vmax, abscisse à l’origine = −1/Km, pente = Km/Vmax. Compétitif : droites sécantes sur l’axe des y ; non compétitif : sur l’axe des x ; incompétitif : droites parallèles.',
         'y-intercept = 1/Vmax, x-intercept = −1/Km, slope = Km/Vmax. Competitive: lines cross on the y-axis; non-competitive: on the x-axis; uncompetitive: parallel lines.',
         'y-Achsenabschnitt = 1/Vmax, x-Achsenabschnitt = −1/Km, Steigung = Km/Vmax. Kompetitiv: Schnitt auf der y-Achse; nichtkompetitiv: auf der x-Achse; unkompetitiv: parallele Geraden.'),
  x: {label: L('1/[S] (mM⁻¹)', '1/[S] (mM⁻¹)', '1/[S] (mM⁻¹)'), min: -0.6, max: 1},
  y: {label: L('1/v₀ (min/µmol)', '1/v₀ (min/µmol)', '1/v₀ (min/µmol)'), min: 0, max: 0.25},
  params: enzParams(2),
  series: p => { const {V, K} = mmApp(p); return [{f: x => K / V * x + 1 / V, from: -1 / K}]; },
  ref: p => p.inh === 'none' ? null : {...p, inh: 'none'}, refLabel: noInh,
  marks: p => { const {V, K} = mmApp(p); return [{x: 0, y: 1 / V, label: '1/Vmax', side: 'r'}, {x: -1 / K, y: 0, label: '−1/Km', side: 'u'}]; },
  read: p => { const {V, K} = mmApp(p); return [[L('1/Vmax', '1/Vmax', '1/Vmax'), nf(1 / V, 3)], [L('−1/Km', '−1/Km', '−1/Km'), `${nf(-1 / K, 2)} mM⁻¹`], [L('Pente Km/Vmax', 'Slope Km/Vmax', 'Steigung Km/Vmax'), nf(K / V, 3)]]; },
},
o2: {
  simple: true,
  title: L('Courbe de dissociation de l’hémoglobine', 'Oxygen–haemoglobin dissociation curve', 'Sauerstoffbindungskurve des Hämoglobins'),
  cap: L('Acidose, hypercapnie, fièvre et 2,3-BPG déplacent la courbe à droite (P50 ↑) : l’Hb libère plus d’O₂ aux tissus (effet Bohr). L’HbF et la myoglobine sont à gauche.',
         'Acidosis, hypercapnia, fever and 2,3-BPG shift the curve right (P50 ↑): Hb unloads more O₂ in the tissues (Bohr effect). HbF and myoglobin lie to the left.',
         'Azidose, Hyperkapnie, Fieber und 2,3-BPG verschieben die Kurve nach rechts (P50 ↑): Hb gibt im Gewebe mehr O₂ ab (Bohr-Effekt). HbF und Myoglobin liegen links.'),
  x: {label: L('PO₂ (mmHg)', 'PO₂ (mmHg)', 'PO₂ (mmHg)'), min: 0, max: 120},
  y: {label: L('Saturation SO₂ (%)', 'Saturation SO₂ (%)', 'Sättigung SO₂ (%)'), min: 0, max: 100},
  params: [
    {k: 'ph', label: L('pH', 'pH', 'pH'), min: 7, max: 7.8, step: 0.01, v: 7.4, dec: 2},
    {k: 'pco2', label: L('PCO₂', 'PCO₂', 'PCO₂'), min: 20, max: 80, step: 1, v: 40, unit: 'mmHg', dec: 0},
    {k: 'temp', label: L('Température', 'Temperature', 'Temperatur'), min: 34, max: 42, step: 0.5, v: 37, unit: '°C', dec: 1},
    {k: 'bpg', label: L('2,3-BPG', '2,3-BPG', '2,3-BPG'), min: 2, max: 8, step: 0.5, v: 5, unit: 'mmol/L', dec: 1},
    {k: 'hb', label: L('Hémoglobine', 'Haemoglobin', 'Hämoglobin'), v: 'A', opts: [['A', L('HbA (adulte)', 'HbA (adult)', 'HbA (Erwachsene)')], ['F', L('HbF (fœtale)', 'HbF (fetal)', 'HbF (fetal)')]]},
  ],
  series: p => [{f: P => hill(P, p50(p), 2.7)}, {f: P => hill(P, 2.8, 1), cls: 'aux', label: L('myoglobine', 'myoglobin', 'Myoglobin')}],
  refLabel: L('HbA, conditions normales', 'HbA, normal conditions', 'HbA, Normalbedingungen'),
  lines: () => [{x: 40, label: L('tissus', 'tissues', 'Gewebe')}, {x: 100, label: L('alvéoles', 'alveoli', 'Alveolen')}],
  marks: p => [{x: p50(p), y: 50, label: 'P50', guide: true}],
  read: p => { const P = p50(p), sa = hill(100, P, 2.7), sv = hill(40, P, 2.7);
    return [[L('P50', 'P50', 'P50'), `${nf(P, 1)} mmHg`], [L('SaO₂ (PO₂ 100)', 'SaO₂ (PO₂ 100)', 'SaO₂ (PO₂ 100)'), `${nf(sa, 0)} %`], [L('SvO₂ (PO₂ 40)', 'SvO₂ (PO₂ 40)', 'SvO₂ (PO₂ 40)'), `${nf(sv, 0)} %`], [L('O₂ cédé aux tissus', 'O₂ unloaded to tissues', 'An das Gewebe abgegebenes O₂'), `${nf(sa - sv, 0)} % ${tr(L('de saturation', 'of saturation', 'Sättigung'), LANG)}`]]; },
},
starling: {
  simple: true,
  title: L('Loi de Frank-Starling', 'Frank–Starling law', 'Frank-Starling-Mechanismus'),
  cap: L('Plus le ventricule est rempli (précharge ↑), plus il éjecte ; l’inotropie positive (sympathique, digitaliques) monte toute la courbe, l’insuffisance cardiaque l’abaisse.',
         'The more the ventricle fills (preload ↑), the more it ejects; positive inotropy (sympathetic, digitalis) lifts the whole curve, heart failure lowers it.',
         'Je stärker die Kammer gefüllt ist (Vorlast ↑), desto mehr wirft sie aus; positive Inotropie (Sympathikus, Digitalis) hebt die ganze Kurve, Herzinsuffizienz senkt sie.'),
  x: {label: L('Volume télédiastolique VTD (mL)', 'End-diastolic volume EDV (mL)', 'Enddiastolisches Volumen EDV (mL)'), min: 50, max: 220},
  y: {label: L('Volume d’éjection systolique (mL)', 'Stroke volume (mL)', 'Schlagvolumen (mL)'), min: 0, max: 160},
  params: [
    {k: 'ino', label: L('Contractilité (inotropie)', 'Contractility (inotropy)', 'Kontraktilität (Inotropie)'), min: 0.5, max: 1.6, step: 0.05, v: 1, unit: '×', dec: 2},
    {k: 'edv', label: L('Précharge (VTD)', 'Preload (EDV)', 'Vorlast (EDV)'), min: 70, max: 210, step: 5, v: 130, unit: 'mL', dec: 0},
  ],
  series: p => [{f: V => V <= 50 ? 0 : 100 * p.ino * (1 - Math.exp(-(V - 50) / 55)), from: 50}],
  refLabel: L('cœur normal', 'normal heart', 'normales Herz'),
  marks: p => { const sv = 100 * p.ino * (1 - Math.exp(-(p.edv - 50) / 55)); return [{x: p.edv, y: sv, label: tr(L('VES', 'SV', 'SV'), LANG), guide: true}]; },
  read: p => { const sv = 100 * p.ino * (1 - Math.exp(-(p.edv - 50) / 55));
    return [[L('VES', 'Stroke volume', 'Schlagvolumen'), `${nf(sv, 0)} mL`], [L('Fraction d’éjection', 'Ejection fraction', 'Ejektionsfraktion'), `${nf(100 * sv / p.edv, 0)} %`], [L('Débit cardiaque à 70 bpm', 'Cardiac output at 70 bpm', 'HZV bei 70/min'), `${nf(sv * 70 / 1000, 1)} L/min`]]; },
},
pv: {
  simple: true,
  title: L('Boucle pression-volume du ventricule gauche', 'Left-ventricular pressure–volume loop', 'Druck-Volumen-Schleife des linken Ventrikels'),
  cap: L('Largeur de la boucle = VES, aire = travail d’éjection. Précharge ↑ : boucle plus large à droite ; postcharge ↑ : boucle plus haute et plus étroite ; contractilité ↑ : ESPVR plus raide, VTS ↓.',
         'Loop width = stroke volume, area = stroke work. Preload ↑: wider loop to the right; afterload ↑: taller, narrower loop; contractility ↑: steeper ESPVR, ESV ↓.',
         'Breite der Schleife = Schlagvolumen, Fläche = Schlagarbeit. Vorlast ↑: breiter nach rechts; Nachlast ↑: höher und schmaler; Kontraktilität ↑: steilere ESPVR, ESV ↓.'),
  x: {label: L('Volume du VG (mL)', 'LV volume (mL)', 'LV-Volumen (mL)'), min: 0, max: 220},
  y: {label: L('Pression du VG (mmHg)', 'LV pressure (mmHg)', 'LV-Druck (mmHg)'), min: 0, max: 220},
  params: [
    {k: 'edv', label: L('Précharge (VTD)', 'Preload (EDV)', 'Vorlast (EDV)'), min: 90, max: 190, step: 5, v: 120, unit: 'mL', dec: 0},
    {k: 'pes', label: L('Postcharge (pression télésystolique)', 'Afterload (end-systolic pressure)', 'Nachlast (endsystolischer Druck)'), min: 70, max: 170, step: 5, v: 100, unit: 'mmHg', dec: 0},
    {k: 'ees', label: L('Contractilité (pente ESPVR)', 'Contractility (ESPVR slope)', 'Kontraktilität (ESPVR-Steigung)'), min: 1, max: 4, step: 0.1, v: 2.5, unit: 'mmHg/mL', dec: 1},
  ],
  series: p => [{pts: pvLoop(p).pts, closed: true},
    {f: V => p.ees * (V - PV.V0), from: PV.V0, cls: 'aux', label: L('ESPVR (contractilité)', 'ESPVR (contractility)', 'ESPVR (Kontraktilität)')},
    {f: PV.edp, from: PV.V0, cls: 'aux2', label: L('EDPVR (compliance)', 'EDPVR (compliance)', 'EDPVR (Compliance)')}],
  refLabel: L('boucle de départ', 'starting loop', 'Ausgangsschleife'),
  marks: p => { const {esv, open} = pvLoop(p); return [
    {x: p.edv, y: PV.edp(p.edv), label: tr(L('fermeture mitrale', 'mitral closes', 'Mitralklappe schließt'), LANG), side: 'r'},
    {x: p.edv, y: open, label: tr(L('ouverture aortique', 'aortic opens', 'Aortenklappe öffnet'), LANG), side: 'r'},
    {x: esv, y: p.pes, label: tr(L('fermeture aortique', 'aortic closes', 'Aortenklappe schließt'), LANG), side: 'l'},
    {x: esv, y: PV.edp(esv), label: tr(L('ouverture mitrale', 'mitral opens', 'Mitralklappe öffnet'), LANG), side: 'lu'}]; },
  read: p => { const {pts, esv} = pvLoop(p), sv = p.edv - esv;
    return [[L('VTS', 'ESV', 'ESV'), `${nf(esv, 0)} mL`], [L('VES', 'Stroke volume', 'Schlagvolumen'), `${nf(sv, 0)} mL`], [L('Fraction d’éjection', 'Ejection fraction', 'Ejektionsfraktion'), `${nf(100 * sv / p.edv, 0)} %`], [L('Travail (aire)', 'Work (area)', 'Arbeit (Fläche)'), `${nf(polyArea(pts) * 1.333e-4, 2)} J`]]; },
},
decay: {
  title: L('Décroissance radioactive et période effective', 'Radioactive decay and effective half-life', 'Radioaktiver Zerfall und effektive Halbwertszeit'),
  cap: L('Après chaque période il reste la moitié. Dans l’organisme, l’élimination biologique s’ajoute : 1/Teff = 1/T + 1/Tb, donc Teff est toujours plus courte que T et que Tb.',
         'After each half-life, half remains. In the body, biological elimination adds up: 1/Teff = 1/T + 1/Tb, so Teff is always shorter than both T and Tb.',
         'Nach jeder Halbwertszeit bleibt die Hälfte. Im Körper kommt die biologische Ausscheidung hinzu: 1/Teff = 1/T + 1/Tb, also ist Teff immer kürzer als T und Tb.'),
  x: {label: L('Temps (h)', 'Time (h)', 'Zeit (h)'), min: 0, max: 72},
  y: {label: L('Activité restante (%)', 'Activity remaining (%)', 'Verbleibende Aktivität (%)'), min: 0, max: 100},
  params: [
    {k: 'tp', label: L('Période physique T', 'Physical half-life T', 'Physikalische HWZ T'), min: 1, max: 48, step: 0.5, v: 6, unit: 'h', dec: 1},
    {k: 'tb', label: L('Période biologique Tb', 'Biological half-life Tb', 'Biologische HWZ Tb'), min: 1, max: 200, step: 1, v: 24, unit: 'h', dec: 0},
  ],
  series: p => { const te = p.tp * p.tb / (p.tp + p.tb); return [{f: t => 100 * 2 ** (-t / p.tp), label: L('physique seule', 'physical only', 'nur physikalisch')}, {f: t => 100 * 2 ** (-t / te), cls: 'aux', label: L('effective (dans l’organisme)', 'effective (in the body)', 'effektiv (im Körper)')}]; },
  ref: () => null,
  marks: p => { const te = p.tp * p.tb / (p.tp + p.tb); return [{x: p.tp, y: 50, label: 'T', guide: true}, {x: te, y: 50, label: 'Teff', guide: true, cls: 'aux', side: 'l'}]; },
  read: p => { const te = p.tp * p.tb / (p.tp + p.tb);
    return [[L('Période effective', 'Effective half-life', 'Effektive HWZ'), `${nf(te, 1)} h`], [L('Reste à 24 h (physique)', 'Left at 24 h (physical)', 'Rest nach 24 h (physikalisch)'), `${nf(100 * 2 ** (-24 / p.tp), 1)} %`], [L('Reste à 24 h (effectif)', 'Left at 24 h (effective)', 'Rest nach 24 h (effektiv)'), `${nf(100 * 2 ** (-24 / te), 1)} %`]]; },
},
att: {
  title: L('Atténuation d’un faisceau de photons', 'Attenuation of a photon beam', 'Schwächung eines Photonenstrahls'),
  cap: L('I = I₀·e^(−μx) : chaque couche de demi-atténuation (CDA = ln2/μ) divise le faisceau par 2. Plus μ est grand (Z élevé, basse énergie), plus la CDA est mince.',
         'I = I₀·e^(−μx): each half-value layer (HVL = ln2/μ) halves the beam. The larger μ (high Z, low energy), the thinner the HVL.',
         'I = I₀·e^(−μx): Jede Halbwertsschicht (HWS = ln2/μ) halbiert den Strahl. Je größer μ (hohes Z, niedrige Energie), desto dünner die HWS.'),
  x: {label: L('Épaisseur traversée x (cm)', 'Thickness crossed x (cm)', 'Durchstrahlte Dicke x (cm)'), min: 0, max: 20},
  y: {label: L('Faisceau transmis I/I₀ (%)', 'Transmitted beam I/I₀ (%)', 'Durchgelassener Strahl I/I₀ (%)'), min: 0, max: 100},
  params: [
    {k: 'mu', label: L('Coefficient d’atténuation μ', 'Attenuation coefficient μ', 'Schwächungskoeffizient μ'), min: 0.05, max: 1.5, step: 0.01, v: 0.2, unit: 'cm⁻¹', dec: 2},
    {k: 'x', label: L('Épaisseur lue', 'Thickness read', 'Abgelesene Dicke'), min: 0, max: 20, step: 0.5, v: 5, unit: 'cm', dec: 1},
  ],
  series: p => [{f: x => 100 * Math.exp(-p.mu * x)}],
  ref: p => p.mu === 0.2 ? null : {...p, mu: 0.2}, refLabel: L('μ de départ (0,2 cm⁻¹)', 'starting μ (0.2 cm⁻¹)', 'Ausgangs-μ (0,2 cm⁻¹)'),
  marks: p => { const h = LN2 / p.mu, out = []; for (let n = 1; n <= 3 && n * h <= 20; n++) out.push({x: n * h, y: 100 / 2 ** n, label: `${n} ${tr(L('CDA', 'HVL', 'HWS'), LANG)}`, guide: n === 1, small: true});
    out.push({x: p.x, y: 100 * Math.exp(-p.mu * p.x), label: `${nf(100 * Math.exp(-p.mu * p.x), 0)} %`, guide: true, cls: 'aux', side: 'r'}); return out; },
  read: p => { const h = LN2 / p.mu; return [[L('CDA', 'HVL', 'HWS'), `${nf(h, 2)} cm`], [L('Transmis à l’épaisseur lue', 'Transmitted at that thickness', 'Bei dieser Dicke durchgelassen'), `${nf(100 * Math.exp(-p.mu * p.x), 1)} %`], [L('Nombre de CDA', 'Number of HVLs', 'Anzahl HWS'), nf(p.x / h, 1)]]; },
},
titr: {
  title: L('Titrage d’un acide faible par la soude', 'Titration of a weak acid with sodium hydroxide', 'Titration einer schwachen Säure mit Natronlauge'),
  cap: L('20 mL d’acide titrés par NaOH 0,1 M. À la demi-équivalence, pH = pKa : c’est là que le tampon est le plus efficace (bande verte = pKa ± 1). Le pH à l’équivalence est basique.',
         '20 mL of acid titrated with 0.1 M NaOH. At half-equivalence, pH = pKa: that is where the buffer works best (green band = pKa ± 1). The pH at equivalence is basic.',
         '20 mL Säure, titriert mit 0,1 M NaOH. Am Halbäquivalenzpunkt ist pH = pKa: Dort puffert die Lösung am besten (grüner Bereich = pKa ± 1). Der pH am Äquivalenzpunkt ist basisch.'),
  x: {label: L('Volume de NaOH ajouté (mL)', 'NaOH added (mL)', 'Zugegebene NaOH (mL)'), min: 0, max: 50},
  y: {label: L('pH', 'pH', 'pH'), min: 0, max: 14},
  params: [
    {k: 'pka', label: L('pKa de l’acide', 'pKa of the acid', 'pKa der Säure'), min: 2, max: 11, step: 0.05, v: 4.75, dec: 2},
    {k: 'ca', label: L('Concentration de l’acide', 'Acid concentration', 'Säurekonzentration'), min: 0.02, max: 0.2, step: 0.01, v: 0.1, unit: 'mol/L', dec: 2},
  ],
  series: p => [{f: v => titrPH(p.pka, p.ca, v), n: 260}, {f: v => titrPH(-3, p.ca, v), n: 260, cls: 'aux', label: L('acide fort, même concentration', 'strong acid, same concentration', 'starke Säure, gleiche Konzentration')}],
  refLabel: L('acide acétique (pKa 4,75)', 'acetic acid (pKa 4.75)', 'Essigsäure (pKa 4,75)'),
  band: p => ({y1: p.pka - 1, y2: p.pka + 1, label: L('zone tampon', 'buffer zone', 'Pufferbereich')}),
  marks: p => { const ve = p.ca * 200; return [{x: ve / 2, y: titrPH(p.pka, p.ca, ve / 2), label: 'pH = pKa', guide: true, side: 'l'}, {x: ve, y: titrPH(p.pka, p.ca, ve), label: tr(L('équivalence', 'equivalence', 'Äquivalenz'), LANG), guide: true, side: 'r'}]; },
  read: p => { const ve = p.ca * 200; return [[L('Volume à l’équivalence', 'Equivalence volume', 'Äquivalenzvolumen'), `${nf(ve, 1)} mL`], [L('pH initial', 'Starting pH', 'Anfangs-pH'), nf(titrPH(p.pka, p.ca, 0), 2)], [L('pH à la demi-équivalence', 'pH at half-equivalence', 'pH am Halbäquivalenzpunkt'), nf(titrPH(p.pka, p.ca, ve / 2), 2)], [L('pH à l’équivalence', 'pH at equivalence', 'pH am Äquivalenzpunkt'), nf(titrPH(p.pka, p.ca, ve), 2)]]; },
},
ion: {
  title: L('Ionisation d’un médicament selon le pH', 'Ionisation of a drug with pH', 'Ionisierung eines Arzneistoffs in Abhängigkeit vom pH'),
  cap: L('Seule la forme non ionisée traverse les membranes. Un acide faible est surtout non ionisé quand pH < pKa (estomac) ; une base faible quand pH > pKa (intestin).',
         'Only the non-ionised form crosses membranes. A weak acid is mostly non-ionised when pH < pKa (stomach); a weak base when pH > pKa (intestine).',
         'Nur die nicht ionisierte Form passiert Membranen. Eine schwache Säure ist bei pH < pKa (Magen) überwiegend nicht ionisiert, eine schwache Base bei pH > pKa (Darm).'),
  x: {label: L('pH du milieu', 'pH of the medium', 'pH des Milieus'), min: 0, max: 14},
  y: {label: L('Forme ionisée (%)', 'Ionised form (%)', 'Ionisierte Form (%)'), min: 0, max: 100},
  params: [
    {k: 'kind', label: L('Le médicament est', 'The drug is', 'Der Arzneistoff ist'), v: 'acid', opts: [['acid', L('un acide faible', 'a weak acid', 'eine schwache Säure')], ['base', L('une base faible', 'a weak base', 'eine schwache Base')]]},
    {k: 'pka', label: L('pKa', 'pKa', 'pKa'), min: 1, max: 13, step: 0.1, v: 3.5, dec: 1},
  ],
  series: p => { const ion = x => 100 / (1 + 10 ** (p.kind === 'acid' ? p.pka - x : x - p.pka)); return [{f: ion}, {f: x => 100 - ion(x), cls: 'aux', label: L('forme non ionisée (passe les membranes)', 'non-ionised form (crosses membranes)', 'nicht ionisierte Form (membrangängig)')}]; },
  ref: () => null,
  lines: () => [{x: 1.5, label: L('estomac', 'stomach', 'Magen')}, {x: 6.5, label: L('intestin', 'intestine', 'Darm')}, {x: 7.4, label: L('plasma', 'plasma', 'Plasma'), below: true}],
  marks: p => [{x: p.pka, y: 50, label: 'pKa', guide: true}],
  read: p => { const non = x => 100 - 100 / (1 + 10 ** (p.kind === 'acid' ? p.pka - x : x - p.pka));
    return [[L('Non ionisé — estomac (pH 1,5)', 'Non-ionised — stomach (pH 1.5)', 'Nicht ionisiert — Magen (pH 1,5)'), `${nf(non(1.5), 1)} %`], [L('Non ionisé — intestin (pH 6,5)', 'Non-ionised — intestine (pH 6.5)', 'Nicht ionisiert — Darm (pH 6,5)'), `${nf(non(6.5), 1)} %`], [L('Non ionisé — plasma (pH 7,4)', 'Non-ionised — plasma (pH 7.4)', 'Nicht ionisiert — Plasma (pH 7,4)'), `${nf(non(7.4), 1)} %`]]; },
},
pk: {
  title: L('Concentration plasmatique après une prise orale', 'Plasma concentration after an oral dose', 'Plasmakonzentration nach oraler Gabe'),
  cap: L('Cmax et Tmax dépendent de l’absorption ; la pente de descente, de la demi-vie d’élimination. En prises répétées, le plateau (état d’équilibre) est atteint après 4 à 5 demi-vies.',
         'Cmax and Tmax depend on absorption; the downslope on the elimination half-life. With repeated doses, the plateau (steady state) is reached after 4–5 half-lives.',
         'Cmax und Tmax hängen von der Resorption ab, der Abfall von der Eliminationshalbwertszeit. Bei wiederholter Gabe wird das Plateau (Steady State) nach 4–5 Halbwertszeiten erreicht.'),
  x: {label: L('Temps (h)', 'Time (h)', 'Zeit (h)'), min: 0, max: 48},
  y: {label: L('Concentration plasmatique (mg/L)', 'Plasma concentration (mg/L)', 'Plasmakonzentration (mg/L)'), min: 0, max: 30},
  params: [
    {k: 'dose', label: L('Dose', 'Dose', 'Dosis'), min: 100, max: 1000, step: 50, v: 500, unit: 'mg', dec: 0},
    {k: 'f', label: L('Biodisponibilité F', 'Bioavailability F', 'Bioverfügbarkeit F'), min: 0.1, max: 1, step: 0.05, v: 0.8, dec: 2},
    {k: 'vd', label: L('Volume de distribution', 'Volume of distribution', 'Verteilungsvolumen'), min: 10, max: 200, step: 5, v: 50, unit: 'L', dec: 0},
    {k: 'th', label: L('Demi-vie d’élimination', 'Elimination half-life', 'Eliminationshalbwertszeit'), min: 1, max: 24, step: 0.5, v: 6, unit: 'h', dec: 1},
    {k: 'ta', label: L('Demi-vie d’absorption', 'Absorption half-life', 'Resorptionshalbwertszeit'), min: 0.1, max: 3, step: 0.1, v: 0.5, unit: 'h', dec: 1},
    {k: 'mode', label: L('Prises', 'Dosing', 'Gabe'), v: 'once', opts: [['once', L('une seule', 'single dose', 'einmalig')], ['rep', L('répétées', 'repeated', 'wiederholt')]]},
    {k: 'tau', label: L('Intervalle entre prises', 'Dosing interval', 'Dosierungsintervall'), min: 4, max: 24, step: 1, v: 8, unit: 'h', dec: 0, when: p => p.mode === 'rep'},
  ],
  series: p => [{f: t => pkC(p, t), n: 400}],
  refLabel: L('réglages de départ', 'starting settings', 'Ausgangseinstellungen'),
  band: () => ({y1: 4, y2: 12, label: L('zone thérapeutique', 'therapeutic window', 'therapeutischer Bereich')}),
  marks: p => { if (p.mode === 'rep') return []; const {ke, ka} = pkK(p), tm = Math.log(ka / ke) / (ka - ke); return [{x: tm, y: pkC1(p, tm), label: 'Cmax', guide: true, side: 'r'}]; },
  read: p => { const {ke, ka} = pkK(p), cl = ke * p.vd, tm = Math.log(ka / ke) / (ka - ke);
    const r = [[L('Clairance', 'Clearance', 'Clearance'), `${nf(cl, 1)} L/h`], [L('ASC (une prise)', 'AUC (one dose)', 'AUC (eine Gabe)'), `${nf(p.f * p.dose / cl, 0)} mg·h/L`]];
    if (p.mode === 'rep') r.unshift([L('Concentration moyenne à l’équilibre', 'Average steady-state concentration', 'Mittlere Steady-State-Konzentration'), `${nf(p.f * p.dose / (cl * p.tau), 1)} mg/L`], [L('Plateau atteint vers', 'Plateau reached at about', 'Plateau erreicht nach etwa'), `${nf(4.5 * p.th, 0)} h`]);
    else r.unshift([L('Cmax', 'Cmax', 'Cmax'), `${nf(pkC1(p, tm), 1)} mg/L`], [L('Tmax', 'Tmax', 'Tmax'), `${nf(tm, 1)} h`]);
    return r; },
},
dr: {
  simple: true,
  title: L('Courbe dose-réponse : agonistes et antagonistes', 'Dose–response curve: agonists and antagonists', 'Dosis-Wirkungs-Kurve: Agonisten und Antagonisten'),
  cap: L('La CE50 mesure la puissance, l’effet maximal l’efficacité. Un antagoniste compétitif décale la courbe à droite (surmontable) ; un non compétitif abaisse l’effet maximal ; un agoniste partiel n’atteint jamais 100 %.',
         'EC50 measures potency, the maximal effect measures efficacy. A competitive antagonist shifts the curve right (surmountable); a non-competitive one lowers the maximum; a partial agonist never reaches 100 %.',
         'Die EC50 misst die Potenz, die Maximalwirkung die Wirksamkeit. Ein kompetitiver Antagonist verschiebt die Kurve nach rechts (überwindbar); ein nichtkompetitiver senkt das Maximum; ein Partialagonist erreicht nie 100 %.'),
  x: {label: L('[agoniste] (M, échelle log)', '[agonist] (M, log scale)', '[Agonist] (M, log. Skala)'), min: -10, max: -3, fmt: v => `10${sup(v)}`},
  y: {label: L('Effet (% du maximum)', 'Effect (% of maximum)', 'Wirkung (% des Maximums)'), min: 0, max: 105},
  params: [
    {k: 'ec', label: L('CE50 de l’agoniste', 'Agonist EC50', 'EC50 des Agonisten'), min: -9, max: -5, step: 0.1, v: -7, show: v => `${sci(10 ** v)} M`},
    {k: 'eff', label: L('Efficacité intrinsèque', 'Intrinsic efficacy', 'Intrinsische Aktivität'), min: 0.1, max: 1, step: 0.05, v: 1, dec: 2},
    {k: 'ant', label: L('Antagoniste', 'Antagonist', 'Antagonist'), v: 'none', opts: [['none', L('aucun', 'none', 'keiner')], ['comp', L('compétitif', 'competitive', 'kompetitiv')], ['nonc', L('non compétitif', 'non-competitive', 'nichtkompetitiv')]]},
    {k: 'b', label: L('[antagoniste] / KB', '[antagonist] / KB', '[Antagonist] / KB'), min: 0, max: 100, step: 1, v: 10, dec: 0, when: p => p.ant !== 'none'},
  ],
  series: p => { const {E, ec} = drApp(p); return [{f: x => E / (1 + 10 ** (ec - x))}]; },
  ref: p => (p.ant === 'none' && p.eff === 1) ? null : {...p, ant: 'none', eff: 1}, refLabel: L('agoniste entier seul', 'full agonist alone', 'voller Agonist allein'),
  lines: p => [{y: drApp(p).E, label: L('effet max', 'max effect', 'max. Wirkung')}],
  marks: p => { const {E, ec} = drApp(p); return [{x: ec, y: E / 2, label: tr(L('CE50', 'EC50', 'EC50'), LANG), guide: true}]; },
  read: p => { const {E, ec} = drApp(p); const r = [[L('CE50 apparente', 'Apparent EC50', 'Scheinbare EC50'), `${sci(10 ** ec)} M`], [L('Effet maximal', 'Maximal effect', 'Maximale Wirkung'), `${nf(E, 0)} %`]];
    if (p.ant === 'comp') r.push([L('Rapport des doses (1 + [B]/KB)', 'Dose ratio (1 + [B]/KB)', 'Dosisverhältnis (1 + [B]/KB)'), nf(1 + p.b, 0)]); return r; },
},
ghk: {
  title: L('Potentiel de repos et kaliémie', 'Resting potential and plasma K⁺', 'Ruhepotenzial und Kaliumspiegel'),
  cap: L('Le potentiel de repos suit EK (Nernst) car la membrane est surtout perméable au K⁺ ; la petite perméabilité au Na⁺ le rend un peu moins négatif (Goldman). Hyperkaliémie → dépolarisation.',
         'The resting potential follows EK (Nernst) because the membrane is mostly permeable to K⁺; the small Na⁺ permeability makes it slightly less negative (Goldman). Hyperkalaemia → depolarisation.',
         'Das Ruhepotenzial folgt EK (Nernst), weil die Membran vor allem für K⁺ durchlässig ist; die kleine Na⁺-Permeabilität macht es etwas weniger negativ (Goldman). Hyperkaliämie → Depolarisation.'),
  x: {label: L('[K⁺] extracellulaire (mM, échelle log)', 'Extracellular [K⁺] (mM, log scale)', 'Extrazelluläres [K⁺] (mM, log. Skala)'), min: 1, max: 100, log: true},
  y: {label: L('Potentiel de membrane (mV)', 'Membrane potential (mV)', 'Membranpotenzial (mV)'), min: -130, max: 40},
  params: [
    {k: 'ko', label: L('[K⁺] extracellulaire', 'Extracellular [K⁺]', 'Extrazelluläres [K⁺]'), min: 1, max: 20, step: 0.5, v: 4, unit: 'mM', dec: 1},
    {k: 'r', label: L('Rapport PNa / PK', 'PNa / PK ratio', 'Verhältnis PNa / PK'), min: 0.005, max: 0.2, step: 0.005, v: 0.04, dec: 3},
  ],
  series: p => [{f: ko => GHK.z * log10((ko + p.r * GHK.nao) / (GHK.ki + p.r * GHK.nai)), label: L('Vm (Goldman)', 'Vm (Goldman)', 'Vm (Goldman)')},
    {f: ko => GHK.z * log10(ko / GHK.ki), cls: 'aux', label: L('EK (Nernst)', 'EK (Nernst)', 'EK (Nernst)')}],
  refLabel: L('PNa/PK de départ', 'starting PNa/PK', 'Ausgangs-PNa/PK'),
  ref: p => p.r === 0.04 ? null : {...p, r: 0.04},
  marks: p => [{x: p.ko, y: GHK.z * log10((p.ko + p.r * GHK.nao) / (GHK.ki + p.r * GHK.nai)), label: 'Vm', guide: true, side: 'l'}, {x: p.ko, y: GHK.z * log10(p.ko / GHK.ki), label: 'EK', cls: 'aux', side: 'r'}],
  read: p => [[L('EK', 'EK', 'EK'), `${nf(GHK.z * log10(p.ko / GHK.ki), 0)} mV`], [L('Vm (Goldman)', 'Vm (Goldman)', 'Vm (Goldman)'), `${nf(GHK.z * log10((p.ko + p.r * GHK.nao) / (GHK.ki + p.r * GHK.nai)), 0)} mV`], [L('ENa', 'ENa', 'ENa'), `+${nf(GHK.z * log10(GHK.nao / GHK.nai), 0)} mV`]],
},
ap: {
  simple: true,
  title: L('Potentiel d’action : seuil, réfractaire, bloqueurs', 'Action potential: threshold, refractoriness, blockers', 'Aktionspotenzial: Schwelle, Refraktärzeit, Blocker'),
  cap: L('Modèle de Hodgkin-Huxley (axone géant de calmar). Sous le seuil, la réponse reste locale ; au-delà, c’est tout ou rien. Un 2ᵉ stimulus trop proche tombe en période réfractaire. Bloquer les canaux Na⁺ (TTX, anesthésiques locaux) supprime le PA ; bloquer les canaux K⁺ (TEA) ralentit la repolarisation. L’hyperkaliémie dépolarise le repos et inactive les canaux Na⁺.',
         'Hodgkin–Huxley model (squid giant axon). Below threshold the response stays local; above it, all or nothing. A 2nd stimulus too soon falls in the refractory period. Blocking Na⁺ channels (TTX, local anaesthetics) abolishes the AP; blocking K⁺ channels (TEA) slows repolarisation. Hyperkalaemia depolarises the resting potential and inactivates Na⁺ channels.',
         'Hodgkin-Huxley-Modell (Riesenaxon des Tintenfischs). Unter der Schwelle bleibt die Antwort lokal; darüber gilt Alles-oder-nichts. Ein zu früher 2. Reiz fällt in die Refraktärzeit. Na⁺-Kanal-Blocker (TTX, Lokalanästhetika) heben das AP auf; K⁺-Kanal-Blocker (TEA) verlangsamen die Repolarisation. Hyperkaliämie depolarisiert das Ruhepotenzial und inaktiviert Na⁺-Kanäle.'),
  x: {label: L('temps (ms)', 'time (ms)', 'Zeit (ms)'), min: 0, max: 15},
  y: {label: L('Potentiel de membrane (mV)', 'Membrane potential (mV)', 'Membranpotenzial (mV)'), min: -100, max: 60},
  params: [
    {k: 'I', label: L('Intensité du stimulus (0,5 ms)', 'Stimulus strength (0.5 ms)', 'Reizstärke (0,5 ms)'), min: 0, max: 50, step: 1, v: 25, unit: 'µA/cm²', dec: 0},
    {k: 'isi', label: L('2ᵉ stimulus après', '2nd stimulus after', '2. Reiz nach'), min: 0, max: 12, step: 0.5, v: 0, dec: 1, show: v => v ? `${nf(v, 1)} ms` : tr(L('aucun', 'none', 'keiner'), LANG)},
    {k: 'nab', label: L('Canaux Na⁺ bloqués', 'Na⁺ channels blocked', 'Na⁺-Kanäle blockiert'), min: 0, max: 80, step: 5, v: 0, unit: '%', dec: 0},
    {k: 'kb', label: L('Canaux K⁺ bloqués', 'K⁺ channels blocked', 'K⁺-Kanäle blockiert'), min: 0, max: 50, step: 5, v: 0, unit: '%', dec: 0},
    {k: 'ko', label: L('[K⁺] extracellulaire', 'Extracellular [K⁺]', 'Extrazelluläres [K⁺]'), min: 2, max: 12, step: 0.5, v: 4, unit: 'mM', dec: 1},
  ],
  series: p => [{pts: apSim(p).pts}],
  refLabel: L('réglages de départ', 'starting settings', 'Ausgangseinstellungen'),
  lines: p => [{y: 50, label: 'ENa'}, {y: apEK(p), label: 'EK'}, {x: 1, label: L('stimulus', 'stimulus', 'Reiz'), below: true}].concat(p.isi ? [{x: 1 + p.isi, label: '2ᵉ', below: true, row: 1}] : []),
  marks: p => { const r = apSim(p); return r.n ? [{x: r.tp, y: r.vp, label: L('pic', 'peak', 'Spitze')[LANG] || 'pic', small: true, side: 'r'}] : []; },
  read: p => { const r = apSim(p);
    const out = [[L('Potentiel de repos', 'Resting potential', 'Ruhepotenzial'), `${nf(r.rest, 0)} mV`],
      [L('Réponse au stimulus', 'Response to the stimulus', 'Antwort auf den Reiz'), r.n ? tr(L('PA déclenché', 'AP fired', 'AP ausgelöst'), LANG) : tr(L('réponse locale (sous le seuil)', 'local response (below threshold)', 'lokale Antwort (unterschwellig)'), LANG)]];
    if (r.n) out.push([L('Pic · amplitude', 'Peak · amplitude', 'Spitze · Amplitude'), `${nf(r.vp, 0)} mV · ${nf(r.vp - r.rest, 0)} mV`], [L('Durée à mi-amplitude', 'Duration at half amplitude', 'Dauer bei halber Amplitude'), `${nf(r.dur, 1)} ms`]);
    if (p.isi) out.push([L('2ᵉ stimulus', '2nd stimulus', '2. Reiz'), tr(r.second === 2 ? L('2ᵉ PA', '2nd AP', '2. AP') : r.second === 1 ? L('PA réduit (réfractaire relative)', 'smaller AP (relative refractory)', 'kleineres AP (relative Refraktärzeit)') : L('pas de PA (réfractaire)', 'no AP (refractory)', 'kein AP (refraktär)'), LANG)]);
    if (r.n > (p.isi ? 2 : 1)) out.push([L('Activité', 'Activity', 'Aktivität'), tr(L('décharges répétées (hyperexcitabilité)', 'repetitive firing (hyperexcitability)', 'repetitive Entladungen (Übererregbarkeit)'), LANG)]);
    return out; },
},
ecg: {
  simple: true,
  title: L('ECG : ondes, intervalles et troubles ioniques', 'ECG: waves, intervals and electrolyte disorders', 'EKG: Wellen, Intervalle und Elektrolytstörungen'),
  cap: L('Tracé schématique en D2. P = dépolarisation atriale, PR = passage par le nœud AV (0,12–0,20 s), QRS = dépolarisation ventriculaire (≤ 0,10 s), T = repolarisation ventriculaire. QTc = QT / √RR (Bazett). Hyperkaliémie : T pointue, P plate, QRS large ; hypokaliémie : T plate, onde U ; la calcémie change surtout le QT.',
         'Schematic lead II trace. P = atrial depolarisation, PR = passage through the AV node (0.12–0.20 s), QRS = ventricular depolarisation (≤ 0.10 s), T = ventricular repolarisation. QTc = QT / √RR (Bazett). Hyperkalaemia: peaked T, flat P, wide QRS; hypokalaemia: flat T, U wave; calcium mostly changes QT.',
         'Schematische Ableitung II. P = Vorhoferregung, PR = Überleitung durch den AV-Knoten (0,12–0,20 s), QRS = Kammererregung (≤ 0,10 s), T = Kammerrepolarisation. QTc = QT / √RR (Bazett). Hyperkaliämie: spitzes T, flaches P, breites QRS; Hypokaliämie: flaches T, U-Welle; Calcium verändert vor allem QT.'),
  x: {label: L('temps (s)', 'time (s)', 'Zeit (s)'), min: 0, max: 3},
  y: {label: L('mV', 'mV', 'mV'), min: -0.6, max: 1.6},
  params: [
    {k: 'hr', label: L('Fréquence cardiaque', 'Heart rate', 'Herzfrequenz'), min: 40, max: 150, step: 1, v: 70, unit: 'bpm', dec: 0},
    {k: 'pr', label: L('Intervalle PR', 'PR interval', 'PR-Intervall'), min: 0.1, max: 0.4, step: 0.01, v: 0.16, unit: 's', dec: 2},
    {k: 'qrs', label: L('Durée du QRS', 'QRS duration', 'QRS-Dauer'), min: 0.06, max: 0.16, step: 0.01, v: 0.08, unit: 's', dec: 2},
    {k: 'ion', label: L('Ionogramme', 'Electrolytes', 'Elektrolyte'), v: 'n', opts: [['n', L('normal', 'normal', 'normal')], ['hk', L('hyperK⁺', 'high K⁺', 'Hyper-K⁺')], ['lk', L('hypoK⁺', 'low K⁺', 'Hypo-K⁺')], ['hc', L('hyperCa²⁺', 'high Ca²⁺', 'Hyper-Ca²⁺')], ['lc', L('hypoCa²⁺', 'low Ca²⁺', 'Hypo-Ca²⁺')]]},
  ],
  series: p => [{f: t => ecgV(p, t), n: 900}],
  ref: p => (p.hr === 70 && p.pr === 0.16 && p.qrs === 0.08 && p.ion === 'n') ? null : {hr: 70, pr: 0.16, qrs: 0.08, ion: 'n'}, refLabel: L('ECG normal', 'normal ECG', 'normales EKG'),
  marks: p => { const b = ecgBeat(p), t0 = 0.12; const mk = [{x: t0 + b.pc, y: b.pa + 0.12, label: 'P'}, {x: t0 + b.q0 + b.rc, y: b.ra + 0.08, label: 'R'}, {x: t0 + b.q0 + b.sc, y: -b.sa - 0.12, label: 'S'}, {x: t0 + b.tc, y: b.ta + 0.12, label: 'T'}];
    if (b.ua > 0.06) mk.push({x: t0 + b.uc, y: b.ua + 0.12, label: 'U'});
    return mk.map(m => ({...m, nodot: true})); },
  read: p => { const b = ecgBeat(p), rr = 60 / p.hr;
    return [[L('RR · fréquence', 'RR · rate', 'RR · Frequenz'), `${nf(rr, 2)} s · ${nf(p.hr, 0)} bpm`], [L('PR', 'PR', 'PR'), `${nf(b.pr, 2)} s${b.pr > 0.2 ? ' — ' + tr(L('BAV 1ᵉʳ degré', '1st-degree AV block', 'AV-Block I°'), LANG) : ''}`],
      [L('QRS', 'QRS', 'QRS'), `${nf(b.qrs, 2)} s${b.qrs > 0.12 ? ' — ' + tr(L('élargi', 'wide', 'verbreitert'), LANG) : ''}`], [L('QT · QTc', 'QT · QTc', 'QT · QTc'), `${nf(b.qt, 2)} s · ${nf(b.qt / Math.sqrt(rr), 2)} s`]]; },
},
wig: {
  simple: true,
  title: L('Cycle cardiaque (diagramme de Wiggers)', 'Cardiac cycle (Wiggers diagram)', 'Herzzyklus (Wiggers-Diagramm)'),
  cap: L('Les valves s’ouvrent et se ferment quand les pressions se croisent : fermeture mitrale (B1) → contraction isovolumique → ouverture aortique → éjection → fermeture aortique (B2, incisure) → relaxation isovolumique → ouverture mitrale → remplissage, complété par la systole atriale. La tachycardie raccourcit surtout la diastole, donc le remplissage.',
         'Valves open and close where the pressures cross: mitral closure (S1) → isovolumic contraction → aortic opening → ejection → aortic closure (S2, notch) → isovolumic relaxation → mitral opening → filling, topped up by atrial systole. Tachycardia mostly shortens diastole, and so filling.',
         'Die Klappen öffnen und schließen sich, wo sich die Drücke kreuzen: Mitralschluss (1. HT) → isovolumetrische Kontraktion → Aortenklappenöffnung → Austreibung → Aortenklappenschluss (2. HT, Inzisur) → isovolumetrische Relaxation → Mitralöffnung → Füllung, ergänzt durch die Vorhofsystole. Tachykardie verkürzt vor allem die Diastole, also die Füllung.'),
  x: {label: L('temps (s)', 'time (s)', 'Zeit (s)'), min: 0, max: 1.2},
  y: p => p.view === 'v' ? {label: L('Volume du VG (mL)', 'LV volume (mL)', 'LV-Volumen (mL)'), min: 0, max: 160}
    : p.view === 'lo' ? {label: L('Pression (mmHg)', 'Pressure (mmHg)', 'Druck (mmHg)'), min: 0, max: 25}
    : {label: L('Pression (mmHg)', 'Pressure (mmHg)', 'Druck (mmHg)'), min: 0, max: Math.max(150, p.ps + (p.vlv === 'ra' ? 75 : 20))},
  params: [
    {k: 'view', label: L('Afficher', 'Show', 'Anzeigen'), v: 'p', opts: [['p', L('pressions', 'pressures', 'Drücke')], ['lo', L('zoom basses pressions', 'low pressures (zoom)', 'Niederdruck (Zoom)')], ['v', L('volume du VG', 'LV volume', 'LV-Volumen')]]},
    {k: 'hr', label: L('Fréquence cardiaque', 'Heart rate', 'Herzfrequenz'), min: 50, max: 160, step: 1, v: 70, unit: 'bpm', dec: 0},
    {k: 'ps', label: L('Pression artérielle systolique', 'Systolic arterial pressure', 'Systolischer Blutdruck'), min: 90, max: 180, step: 5, v: 120, unit: 'mmHg', dec: 0},
    {k: 'vlv', label: L('Valve aortique', 'Aortic valve', 'Aortenklappe'), v: 'n', opts: [['n', L('normale', 'normal', 'normal')], ['ra', L('rétrécissement aortique', 'aortic stenosis', 'Aortenstenose')]]},
  ],
  series: p => { const w = wigOf(p), ser = [];
    if (p.view === 'v') return [{f: t => w.vol(t), n: 500, label: L('volume du VG', 'LV volume', 'LV-Volumen')}];
    return [{f: t => w.lv(t), n: 600, label: L('ventricule gauche', 'left ventricle', 'linker Ventrikel')}, {f: t => w.ao(t), n: 600, cls: 's2', label: L('aorte', 'aorta', 'Aorta')}, {f: t => w.la(t), n: 600, cls: 's3', label: L('atrium gauche', 'left atrium', 'linker Vorhof')}]; },
  ref: p => (p.hr === 70 && p.ps === 120 && p.vlv === 'n') ? null : {...p, hr: 70, ps: 120, vlv: 'n'}, refLabel: L('repos, valve normale', 'rest, normal valve', 'Ruhe, normale Klappe'),
  lines: p => { const w = wigOf(p), t0 = w.t0;
    return [{x: t0, label: L('FM · B1', 'MC · S1', 'MS · 1.HT')}, {x: t0 + w.ivc, label: L('OA', 'AO', 'AÖ'), below: true}, {x: t0 + w.ivc + w.ej, label: L('FA · B2', 'AC · S2', 'AS · 2.HT')}, {x: t0 + w.ivc + w.ej + w.ivr, label: L('OM', 'MO', 'MÖ'), below: true}]; },
  read: p => { const w = wigOf(p);
    const r = [[L('Systole · diastole', 'Systole · diastole', 'Systole · Diastole'), `${nf(w.ivc + w.ej, 2)} s · ${nf(w.dia + w.ivr, 2)} s`],
      [L('VTD · VTS', 'EDV · ESV', 'EDV · ESV'), `${nf(w.edv, 0)} mL · ${nf(w.esv, 0)} mL`],
      [L('VES · fraction d’éjection', 'Stroke volume · ejection fraction', 'Schlagvolumen · Ejektionsfraktion'), `${nf(w.edv - w.esv, 0)} mL · ${nf(100 * (w.edv - w.esv) / w.edv, 0)} %`],
      [L('Débit cardiaque', 'Cardiac output', 'Herzzeitvolumen'), `${nf((w.edv - w.esv) * p.hr / 1000, 1)} L/min`]];
    if (p.vlv === 'ra') r.push([L('Gradient VG–aorte (pic)', 'LV–aorta gradient (peak)', 'Gradient LV–Aorta (Spitze)'), `${nf(w.grad, 0)} mmHg`]);
    return r; },
},
spiro: {
  title: L('Spirogramme : volumes et capacités', 'Spirogram: lung volumes and capacities', 'Spirogramm: Lungenvolumina und -kapazitäten'),
  cap: L('Respiration calme, puis inspiration et expiration maximales. CV = VRI + VT + VRE ; CRF = VRE + VR ; CPT = CV + VR. Le spiromètre ne mesure ni VR ni CRF (dilution de l’hélium, pléthysmographie). Obstruction (emphysème) : VR et CRF ↑ (distension), CV ↓ ; restriction (fibrose) : tous les volumes ↓.',
         'Quiet breathing, then maximal inspiration and expiration. VC = IRV + VT + ERV; FRC = ERV + RV; TLC = VC + RV. A spirometer measures neither RV nor FRC (helium dilution, plethysmography). Obstruction (emphysema): RV and FRC ↑ (hyperinflation), VC ↓; restriction (fibrosis): all volumes ↓.',
         'Ruheatmung, dann maximale Ein- und Ausatmung. VK = IRV + VT + ERV; FRC = ERV + RV; TLK = VK + RV. Ein Spirometer misst weder RV noch FRC (Heliumverdünnung, Plethysmographie). Obstruktion (Emphysem): RV und FRC ↑ (Überblähung), VK ↓; Restriktion (Fibrose): alle Volumina ↓.'),
  x: {label: L('temps (s)', 'time (s)', 'Zeit (s)'), min: -5, max: 30, fmt: v => v < 0 ? '' : nf(v, 0)},
  y: {label: L('Volume pulmonaire (L)', 'Lung volume (L)', 'Lungenvolumen (L)'), min: 0, max: 8},
  note: L('* non mesurable au spiromètre', '* not measurable by spirometry', '* spirometrisch nicht messbar'),
  params: [
    {k: 'pat', label: L('Profil', 'Pattern', 'Muster'), v: 'n', opts: [['n', L('normal', 'normal', 'normal')], ['o', L('obstructif (emphysème)', 'obstructive (emphysema)', 'obstruktiv (Emphysem)')], ['r', L('restrictif (fibrose)', 'restrictive (fibrosis)', 'restriktiv (Fibrose)')]]},
    {k: 'vt', label: L('Volume courant', 'Tidal volume', 'Atemzugvolumen'), min: 0.3, max: 1.5, step: 0.05, v: 0.5, unit: 'L', dec: 2},
  ],
  series: p => [{pts: spiroTrace(p)}],
  refLabel: L('sujet normal', 'normal subject', 'Gesunder'), ref: p => p.pat === 'n' && p.vt === 0.5 ? null : {...p, pat: 'n', vt: 0.5},
  lines: p => { const v = SPIRO[p.pat]; return [{y: v.tlc, label: L('CPT', 'TLC', 'TLK')}, {y: v.frc, label: L('CRF', 'FRC', 'FRC')}, {y: v.rv, label: L('VR*', 'RV*', 'RV*')}]; },
  marks: p => { const v = SPIRO[p.pat], vt = Math.min(p.vt, v.tlc - v.frc - 0.3);
    return [{x: 4, y: v.frc + vt + 0.35, label: 'VT'}, {x: 13.2, y: (v.frc + vt + v.tlc) / 2, label: L('VRI', 'IRV', 'IRV')[LANG], nodot: true, anchor: 'end'},
      {x: 26.5, y: (v.rv + v.frc) / 2 + 0.15, label: L('VRE', 'ERV', 'ERV')[LANG], nodot: true}].map(m => m.nodot ? m : {...m, nodot: true}); },
  read: p => { const v = SPIRO[p.pat], vt = Math.min(p.vt, v.tlc - v.frc - 0.3), irv = v.tlc - v.frc - vt, erv = v.frc - v.rv;
    return [[L('VT · VRI · VRE', 'VT · IRV · ERV', 'VT · IRV · ERV'), `${nf(vt, 2)} · ${nf(irv, 2)} · ${nf(erv, 2)} L`], [L('Capacité vitale', 'Vital capacity', 'Vitalkapazität'), `${nf(v.tlc - v.rv, 1)} L`],
      [L('VR · CRF · CPT', 'RV · FRC · TLC', 'RV · FRC · TLK'), `${nf(v.rv, 1)} · ${nf(v.frc, 1)} · ${nf(v.tlc, 1)} L`], [L('VR / CPT', 'RV / TLC', 'RV / TLK'), `${nf(100 * v.rv / v.tlc, 0)} %`]]; },
},
vems: {
  title: L('Expiration forcée : VEMS, CVF et rapport de Tiffeneau', 'Forced expiration: FEV₁, FVC and FEV₁/FVC', 'Forcierte Exspiration: FEV₁, FVC und Tiffeneau-Index'),
  cap: L('Volume expiré en fonction du temps après une inspiration maximale. VEMS = volume de la 1ʳᵉ seconde. Obstruction (asthme, BPCO) : l’expiration est lente, VEMS/CV < 70 %. Restriction (fibrose) : CVF petite mais vidée vite, rapport normal ou élevé.',
         'Volume breathed out against time after a maximal inspiration. FEV₁ = volume in the 1st second. Obstruction (asthma, COPD): slow emptying, FEV₁/FVC < 70 %. Restriction (fibrosis): small FVC emptied fast, normal or high ratio.',
         'Ausgeatmetes Volumen über der Zeit nach maximaler Inspiration. FEV₁ = Volumen der 1. Sekunde. Obstruktion (Asthma, COPD): langsame Entleerung, FEV₁/FVC < 70 %. Restriktion (Fibrose): kleine FVC, schnell entleert, Index normal oder hoch.'),
  x: {label: L('temps (s)', 'time (s)', 'Zeit (s)'), min: 0, max: 6},
  y: {label: L('Volume expiré (L)', 'Volume breathed out (L)', 'Ausgeatmetes Volumen (L)'), min: 0, max: 6.5},
  params: [
    {k: 'cvf', label: L('Capacité vitale forcée', 'Forced vital capacity', 'Forcierte Vitalkapazität'), min: 1.5, max: 6, step: 0.1, v: 5, unit: 'L', dec: 1},
    {k: 'tau', label: L('Constante de temps (résistance)', 'Time constant (resistance)', 'Zeitkonstante (Widerstand)'), min: 0.25, max: 2.5, step: 0.05, v: 0.45, unit: 's', dec: 2},
  ],
  series: p => [{f: t => vemsV(p, t)}],
  refLabel: L('sujet normal', 'normal subject', 'Gesunder'), ref: p => p.cvf === 5 && p.tau === 0.45 ? null : {cvf: 5, tau: 0.45},
  lines: p => [{x: 1, label: L('1 s', '1 s', '1 s'), below: true}, {y: p.cvf, label: L('CVF', 'FVC', 'FVC')}],
  marks: p => [{x: 1, y: vemsV(p, 1), label: L('VEMS', 'FEV₁', 'FEV₁')[LANG], guide: true, side: 'r'}],
  read: p => { const v1 = vemsV(p, 1), r = v1 / p.cvf;
    return [[L('VEMS', 'FEV₁', 'FEV₁'), `${nf(v1, 2)} L`], [L('CVF', 'FVC', 'FVC'), `${nf(p.cvf, 1)} L`], [L('VEMS / CVF (Tiffeneau)', 'FEV₁ / FVC', 'FEV₁ / FVC (Tiffeneau)'), `${nf(100 * r, 0)} %`],
      [L('Lecture', 'Reading', 'Befund'), tr(r < 0.7 ? L('trouble ventilatoire obstructif', 'obstructive pattern', 'obstruktive Ventilationsstörung') : p.cvf < 3.5 ? L('CVF basse, rapport normal : évoque une restriction (à confirmer par la CPT)', 'low FVC, normal ratio: suggests restriction (confirm with TLC)', 'niedrige FVC, normaler Index: spricht für Restriktion (TLK bestätigen)') : L('normal', 'normal', 'normal'), LANG)]]; },
},
dav: {
  title: L('Diagramme de Davenport', 'Davenport diagram', 'Davenport-Diagramm'),
  cap: L('pH en abscisse, [HCO₃⁻] en ordonnée. Les isobares (courbes) relient les points de même PCO₂ ; les droites d’équilibration du CO₂ (pente −p*) relient ceux de même charge en acides fixes. Changer la PCO₂ (trouble respiratoire) fait glisser le point le long de la droite ; ajouter ou retirer des acides fixes (trouble métabolique) le fait changer de droite.',
         'pH on the x-axis, [HCO₃⁻] on the y-axis. Isobars (curves) join points with the same PCO₂; CO₂ equilibration lines (slope −p*) join points with the same fixed-acid load. Changing PCO₂ (respiratory disorder) slides the point along its line; adding or removing fixed acid (metabolic disorder) moves it to another line.',
         'pH auf der x-Achse, [HCO₃⁻] auf der y-Achse. Isobaren (Kurven) verbinden Punkte gleichen PCO₂; CO₂-Äquilibrierungsgeraden (Steigung −p*) verbinden Punkte gleicher Belastung mit fixen Säuren. Eine PCO₂-Änderung (respiratorische Störung) verschiebt den Punkt entlang seiner Geraden; Zufuhr oder Verlust fixer Säuren (metabolische Störung) bringt ihn auf eine andere Gerade.'),
  x: {label: L('pH plasmatique', 'Plasma pH', 'Plasma-pH'), min: 7, max: 7.8},
  y: {label: L('[HCO₃⁻] (mmol/L)', '[HCO₃⁻] (mmol/L)', '[HCO₃⁻] (mmol/L)'), min: 0, max: 50},
  params: [
    {k: 'pco2', label: L('PCO₂', 'PCO₂', 'PCO₂'), min: 15, max: 90, step: 1, v: 40, unit: 'mmHg', dec: 0},
    {k: 'be', label: L('Acides fixes : excès de base', 'Fixed acids: base excess', 'Fixe Säuren: Basenüberschuss'), min: -20, max: 20, step: 1, v: 0, unit: 'mmol/L', dec: 0},
    {k: 'ps', label: L('Pouvoir tampon des tampons fermés p*', 'Closed-buffer power p*', 'Pufferkapazität der geschlossenen Puffer p*'), min: 10, max: 40, step: 1, v: 25, unit: 'mmol/L/pH', dec: 0},
  ],
  series: p => [{f: x => 24 + p.be - p.ps * (x - 7.4), label: L('droite d’équilibration du patient', 'patient’s equilibration line', 'Äquilibrierungsgerade des Patienten')},
    ...[20, 40, 60, 80].map((c, i) => ({f: x => 0.03 * c * 10 ** (x - 6.1), cls: c === 40 ? 'aux2' : 'aux', label: c === 40 ? L('isobare normale (40 mmHg)', 'normal isobar (40 mmHg)', 'normale Isobare (40 mmHg)') : i === 0 ? L('isobares 20, 60, 80 mmHg', 'isobars 20, 60, 80 mmHg', 'Isobaren 20, 60, 80 mmHg') : null}))],
  ref: p => (p.be === 0 && p.ps === 25) ? null : {...p, be: 0, ps: 25}, refLabel: L('DNE (droite normale d’équilibration)', 'NBL (normal buffer line)', 'Normale Pufferlinie'),
  marks: p => { const d = davPt(p);
    const iso = [20, 40, 60, 80].map(c => { const x = Math.min(7.785, 6.1 + log10(47 / (0.03 * c))); return {x, y: Math.min(47, 0.03 * c * 10 ** (x - 6.1)), label: String(c), nodot: true, anchor: x > 7.7 ? 'end' : 'middle', cls: c === 40 ? 'aux2' : 'aux'}; });
    const atN = Math.abs(d.ph - 7.4) < 0.015 && Math.abs(d.h - 24) < 1;
    return [...iso, ...(atN ? [] : [{x: 7.4, y: 24, label: 'N', small: true, cls: 'aux', side: 'l'}]), {x: d.ph, y: d.h, label: tr(L('patient', 'patient', 'Patient'), LANG), guide: true, side: 'r'}]; },
  read: p => { const d = davPt(p);
    return [[L('pH', 'pH', 'pH'), nf(d.ph, 2)], [L('[HCO₃⁻]', '[HCO₃⁻]', '[HCO₃⁻]'), `${nf(d.h, 1)} mmol/L`], [L('PCO₂ · CO₂ dissous', 'PCO₂ · dissolved CO₂', 'PCO₂ · gelöstes CO₂'), `${nf(p.pco2, 0)} mmHg · ${nf(0.03 * p.pco2, 2)} mmol/L`], [L('Lecture', 'Reading', 'Befund'), tr(davDx(p, d.ph), LANG)]]; },
},
};

/* ---------- drawing ---------- */
const W = 440, H = 300, PAD = {l: 54, r: 14, t: 14, b: 46};
const niceStep = span => { const raw = span / 5, e = 10 ** Math.floor(log10(raw)), f = raw / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; };
function ticks(ax){
  if (ax.log){ const out = []; for (let e = Math.ceil(log10(ax.min)); e <= log10(ax.max) + 1e-9; e++) for (const m of [1, 2, 5]){ const v = m * 10 ** e; if (v >= ax.min - 1e-9 && v <= ax.max + 1e-9) out.push(v); } return out; }
  const st = niceStep(ax.max - ax.min), out = [];
  for (let v = Math.ceil(ax.min / st - 1e-9) * st; v <= ax.max + 1e-9; v += st) out.push(Math.abs(v) < st * 1e-6 ? 0 : v);
  return out;
}
const tickTxt = (ax, v) => ax.fmt ? ax.fmt(v) : (Math.abs(v) >= 1000 ? nf(v, 0) : nf(v, Math.max(0, -Math.floor(log10(niceStep(ax.max - ax.min)) + 1e-9))));

let CLIP = 0;
function plot(m, p, ref){
  const cid = 'gclip' + (++CLIP);
  const X = typeof m.x === 'function' ? m.x(p) : m.x, Y = typeof m.y === 'function' ? m.y(p) : m.y, iw = W - PAD.l - PAD.r, ih = H - PAD.t - PAD.b;
  const fx = X.log ? (v => (log10(v) - log10(X.min)) / (log10(X.max) - log10(X.min))) : (v => (v - X.min) / (X.max - X.min));
  const sx = v => PAD.l + fx(v) * iw, sy = v => PAD.t + (1 - (v - Y.min) / (Y.max - Y.min)) * ih;
  const inv = t => X.log ? 10 ** (log10(X.min) + t * (log10(X.max) - log10(X.min))) : X.min + t * (X.max - X.min);
  const path = s => {
    let pts = s.pts;
    if (!pts){ const n = s.n || 200, lo = s.from != null ? Math.max(0, Math.min(1, fx(Math.max(s.from, X.log ? X.min : -Infinity)))) : 0; pts = [];
      for (let k = 0; k <= n; k++){ const x = inv(lo + (1 - lo) * k / n), y = s.f(x); if (Number.isFinite(y)) pts.push([x, y]); } }
    const clampY = y => Math.max(Y.min - (Y.max - Y.min), Math.min(Y.max + (Y.max - Y.min), y));
    return pts.map(([x, y], k) => `${k ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(clampY(y)).toFixed(1)}`).join('') + (s.closed ? 'Z' : '');
  };
  let g = `<defs><clipPath id="${cid}"><rect x="${PAD.l}" y="${PAD.t}" width="${iw}" height="${ih}"/></clipPath></defs>`;
  // grid + ticks
  for (const v of ticks(X)){ const x = sx(v); g += `<line class="gg" x1="${x}" x2="${x}" y1="${PAD.t}" y2="${PAD.t + ih}"/><text class="gt" x="${x}" y="${PAD.t + ih + 15}" text-anchor="middle">${esc(tickTxt(X, v))}</text>`; }
  for (const v of ticks(Y)){ const y = sy(v); g += `<line class="gg" x1="${PAD.l}" x2="${PAD.l + iw}" y1="${y}" y2="${y}"/><text class="gt" x="${PAD.l - 6}" y="${y + 4}" text-anchor="end">${esc(tickTxt(Y, v))}</text>`; }
  g += `<rect class="gf" x="${PAD.l}" y="${PAD.t}" width="${iw}" height="${ih}"/>`;
  if (X.min < 0 && X.max > 0) g += `<line class="gz" x1="${sx(0)}" x2="${sx(0)}" y1="${PAD.t}" y2="${PAD.t + ih}"/>`;
  if (Y.min < 0 && Y.max > 0) g += `<line class="gz" x1="${PAD.l}" x2="${PAD.l + iw}" y1="${sy(0)}" y2="${sy(0)}"/>`;
  g += `<text class="gl" x="${PAD.l + iw / 2}" y="${H - 8}" text-anchor="middle">${esc(tr(X.label, LANG))}</text>`;
  g += `<text class="gl" transform="translate(13 ${PAD.t + ih / 2}) rotate(-90)" text-anchor="middle">${esc(tr(Y.label, LANG))}</text>`;
  g += `<g clip-path="url(#${cid})">`;
  const band = m.band && m.band(p);
  if (band){ const y1 = sy(Math.min(Y.max, band.y2)), y2 = sy(Math.max(Y.min, band.y1)); g += `<rect class="gb" x="${PAD.l}" y="${y1}" width="${iw}" height="${Math.max(0, y2 - y1)}"/><text class="gbl" x="${PAD.l + iw - 6}" y="${y1 + 13}" text-anchor="end">${esc(tr(band.label, LANG))}</text>`; }
  for (const ln of (m.lines ? m.lines(p) : [])){
    if (ln.x != null){ const x = sx(ln.x); g += `<line class="gv" x1="${x}" x2="${x}" y1="${PAD.t}" y2="${PAD.t + ih}"/><text class="gvl" x="${x + 4}" y="${ln.below ? PAD.t + ih - 6 - 13 * (ln.row || 0) : PAD.t + 12 + 13 * (ln.row || 0)}">${esc(tr(ln.label, LANG))}</text>`; }
    else { const y = sy(ln.y); g += `<line class="gv" x1="${PAD.l}" x2="${PAD.l + iw}" y1="${y}" y2="${y}"/><text class="gvl" x="${PAD.l + 6}" y="${y - 5}">${esc(tr(ln.label, LANG))}</text>`; }
  }
  if (ref) for (const s of m.series(ref).filter(s => !s.cls)) g += `<path class="cr" d="${path(s)}"/>`;
  const ss = m.series(p);
  for (const s of ss.filter(s => s.cls)) g += `<path class="c ${s.cls}" d="${path(s)}"/>`;
  for (const s of ss.filter(s => !s.cls)) g += `<path class="c main" d="${path(s)}"/>`;
  g += `</g>`;
  for (const mk of (m.marks ? m.marks(p) : [])){
    if (!Number.isFinite(mk.x) || !Number.isFinite(mk.y) || mk.x < X.min || mk.x > X.max || mk.y < Y.min || mk.y > Y.max) continue;
    const x = sx(mk.x), y = sy(mk.y), cls = mk.cls || 'main';
    if (mk.guide) g += `<path class="gd ${cls}" d="M${PAD.l} ${y}H${x}V${PAD.t + ih}"/>`;
    if (!mk.nodot) g += `<circle class="gm ${cls}" cx="${x}" cy="${y}" r="${mk.small ? 3.5 : 5}"/>`;
    if (mk.nodot && mk.label){ g += `<text class="gml ${cls}" x="${x}" y="${y + 4}" text-anchor="${mk.anchor || 'middle'}">${esc(mk.label)}</text>`; continue; }
    if (mk.label){
      // keep the label inside the drawing: flip it to the other side of the point if it would overflow
      let s = mk.side || 'r'; const w = mk.label.length * 6.6;
      if (s.startsWith('r') && x + 8 + w > W - 2) s = 'l' + s.slice(1);
      else if (s.startsWith('l') && x - 8 - w < 2) s = 'r' + s.slice(1);
      const tx = s.startsWith('l') ? x - 8 : x + 8, ty = s.endsWith('u') || s === 'u' ? y - 9 : y - 7;
      g += `<text class="gml ${cls}" x="${s === 'u' ? x : tx}" y="${ty}" text-anchor="${s === 'u' ? 'middle' : s.startsWith('l') ? 'end' : 'start'}">${esc(mk.label)}</text>`; }
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tr(m.title, LANG))}">${g}</svg>`;
}

const pVal = (pr, v) => pr.show ? pr.show(v) : `${nf(v, pr.dec ?? 1)}${pr.unit ? ' ' + pr.unit : ''}`;
const same = (a, b) => Object.keys(a).every(k => a[k] === b[k]);

function mount(el, block, lang){
  LANG = lang || 'fr';
  const m = M[block.model]; if (!m){ el.textContent = ''; return; }
  const defs = Object.fromEntries(m.params.map(pr => [pr.k, pr.v]));
  const start = Object.assign({}, defs, block.init || {});
  const p = Object.assign({}, start);
  const refOf = () => m.ref ? m.ref(p) : (same(p, start) ? null : start);
  const draw = () => {
    el.querySelector('.gsvg').innerHTML = plot(m, p, refOf());
    const ss = m.series(p), ref = refOf();
    const leg = [];
    if (ss.length > 1 || ref) leg.push(`<span><i class="sw main"></i>${esc(tr(ss[0].label || UI.now, LANG))}</span>`);
    for (const s of ss.filter(s => s.cls && s.label)) leg.push(`<span><i class="sw ${s.cls}"></i>${esc(tr(s.label, LANG))}</span>`);
    if (ref) leg.push(`<span><i class="sw ref"></i>${esc(tr(m.refLabel || UI.start, LANG))}</span>`);
    el.querySelector('.gleg').innerHTML = leg.join('');
    if (m.extra) m.extra(p, el.querySelector('.gext'), LANG);   // optional drawing under the graph (e.g. a molecule)
    el.querySelector('.gread').innerHTML = (m.read ? m.read(p) : []).map(([k, v]) => `<div><span>${esc(tr(k, LANG))}</span><b>${esc(v)}</b></div>`).join('');
    for (const pr of m.params) if (!pr.opts){ const o = el.querySelector(`output[data-k="${pr.k}"]`); if (o) o.textContent = pVal(pr, p[pr.k]); }
  };
  const controls = () => m.params.filter(pr => !pr.when || pr.when(p)).map(pr => pr.opts
    ? `<div class="gc"><span class="gcl">${esc(tr(pr.label, LANG))}</span><div class="seg gseg">${pr.opts.map(([v, lb]) => `<button type="button" data-k="${pr.k}" data-v="${esc(v)}" class="${p[pr.k] === v ? 'on' : ''}">${esc(tr(lb, LANG))}</button>`).join('')}</div></div>`
    : `<label class="gc"><span class="gcl">${esc(tr(pr.label, LANG))} <output data-k="${pr.k}">${esc(pVal(pr, p[pr.k]))}</output></span><input type="range" data-k="${pr.k}" min="${pr.min}" max="${pr.max}" step="${pr.step}" value="${p[pr.k]}" aria-label="${esc(tr(pr.label, LANG))}"></label>`).join('');
  const build = () => {
    el.innerHTML = `<div class="gsvg"></div><div class="gleg"></div>${m.extra ? '<div class="gext"></div>' : ''}<div class="gread"></div><div class="gctl">${controls()}</div>
      <div class="grow"><button type="button" class="btn gres">${esc(tr(UI.reset, LANG))}</button>${m.noHint ? '' : `<span class="small muted">${esc(tr(UI.hint, LANG))}</span>`}</div>
      ${m.note ? `<p class="small muted gnote">${esc(tr(m.note, LANG))}</p>` : ''}<p class="cap">${esc(tr(block.caption || m.cap, LANG))}${m.simple ? ` <span class="gsim">${esc(tr(UI.simple, LANG))}</span>` : ''}</p>`;
    for (const inp of el.querySelectorAll('input[type=range]')) inp.oninput = () => { p[inp.dataset.k] = +inp.value; draw(); };
    for (const b of el.querySelectorAll('.gseg button')) b.onclick = () => { p[b.dataset.k] = b.dataset.v; build(); };
    el.querySelector('.gres').onclick = () => { Object.assign(p, start); build(); };
    draw();
  };
  build();
}

window.LGraph = {models: M, mount, title: (model, lang) => tr(M[model]?.title, lang), lang: () => LANG, nf: (x, d) => nf(x, d), tr};
})();
