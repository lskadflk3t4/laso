/* LASO — small figures under the worked solution of a fresh-number calculation (item.sketch, see tools/calc_sketches.py).
   LSketch.draw(spec, ev, lang) returns HTML; ev(expr, extra) evaluates a calc expression with the drawn values,
   `ans` (the answer) and the extra names (X for a curve). Uses the graph styles (.gsvg). Plain JS, offline. */
(() => {
const tr = (o, l) => o == null ? '' : (typeof o === 'string' ? o : (o[l] || o.fr || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let LANG = 'fr';
const nf = (x, d) => { if (!Number.isFinite(x)) return '–';
  let s = d == null ? String(Math.abs(x) >= 1000 ? Math.round(x) : +x.toPrecision(3)) : x.toFixed(d); if (/^-0[.,]?0*$/.test(s)) s = s.slice(1); s = s.replace('-', '−'); return LANG === 'en' ? s : s.replace('.', ','); };
const U = {
  start: {fr: 'départ', en: 'start', de: 'Ausgang'}, N: {fr: 'N (normal)', en: 'N (normal)', de: 'N (normal)'}, pt: {fr: 'ton résultat', en: 'your result', de: 'dein Ergebnis'},
  dne: {fr: 'DNE', en: 'NBL', de: 'NPL'}, line: {fr: 'droite d’équilibration du patient', en: 'patient’s equilibration line', de: 'Äquilibrierungsgerade des Patienten'},
  iso: {fr: 'isobares PCO₂ (mmHg)', en: 'PCO₂ isobars (mmHg)', de: 'PCO₂-Isobaren (mmHg)'}, gap: {fr: 'trou anionique', en: 'anion gap', de: 'Anionenlücke'},
  cat: {fr: 'cations', en: 'cations', de: 'Kationen'}, an: {fr: 'anions', en: 'anions', de: 'Anionen'},
  m1: {fr: 'malades', en: 'diseased', de: 'krank'}, m0: {fr: 'non malades', en: 'healthy', de: 'gesund'}, t1: {fr: 'test +', en: 'test +', de: 'Test +'}, t0: {fr: 'test −', en: 'test −', de: 'Test −'},
  per: {fr: 'pour 1 000 personnes', en: 'per 1,000 people', de: 'pro 1 000 Personen'},
  se: {fr: 'Se = VP / (VP + FN)', en: 'Se = TP / (TP + FN)', de: 'Se = RP / (RP + FN)'}, sp: {fr: 'Sp = VN / (VN + FP)', en: 'Sp = TN / (TN + FP)', de: 'Sp = RN / (RN + FP)'},
  vpp: {fr: 'VPP = VP / (VP + FP)', en: 'PPV = TP / (TP + FP)', de: 'PPW = RP / (RP + FP)'}, vpn: {fr: 'VPN = VN / (VN + FN)', en: 'NPV = TN / (TN + FN)', de: 'NPW = RN / (RN + FN)'},
  cells: {fr: ['VP', 'FP', 'FN', 'VN'], en: ['TP', 'FP', 'FN', 'TN'], de: ['RP', 'FP', 'FN', 'RN']},
};
const u = k => tr(U[k], LANG);

const W = 400, H = 230, P = {l: 52, r: 14, t: 12, b: 40};
const niceStep = span => { const raw = span / 5, e = 10 ** Math.floor(Math.log10(raw)), f = raw / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; };
const lin = (a, b) => { const st = niceStep(b - a), out = []; for (let v = Math.ceil(a / st - 1e-9) * st; v <= b + 1e-9; v += st) out.push(Math.abs(v) < st * 1e-6 ? 0 : v); return {out, dec: Math.max(0, -Math.floor(Math.log10(st) + 1e-9))}; };
const logT = (a, b) => { const out = [], ms = Math.log10(b / a) > 2.5 ? [1] : [1, 2, 5]; for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) for (const m of ms){ const v = m * 10 ** e; if (v >= a * 0.999 && v <= b * 1.001) out.push(v); } return {out, dec: null}; };
const tk = (v, dec) => dec == null ? (v >= 1 ? nf(v, 0) : nf(v, Math.min(4, -Math.floor(Math.log10(v))))) : nf(v, dec);

// axes; returns scales and the SVG of the frame
function axes(xa, ya, xl, yl){
  const iw = W - P.l - P.r, ih = H - P.t - P.b;
  const fx = xa.log ? v => (Math.log10(v) - Math.log10(xa.min)) / (Math.log10(xa.max) - Math.log10(xa.min)) : v => (v - xa.min) / (xa.max - xa.min);
  const fy = ya.log ? v => (Math.log10(v) - Math.log10(ya.min)) / (Math.log10(ya.max) - Math.log10(ya.min)) : v => (v - ya.min) / (ya.max - ya.min);
  const sx = v => P.l + fx(v) * iw, sy = v => P.t + (1 - fy(v)) * ih;
  let g = '';
  const X = xa.log ? logT(xa.min, xa.max) : lin(xa.min, xa.max), Y = ya.log ? logT(ya.min, ya.max) : lin(ya.min, ya.max);
  for (const v of X.out){ const x = sx(v); g += `<line class="gg" x1="${x}" x2="${x}" y1="${P.t}" y2="${P.t + ih}"/><text class="gt" x="${x}" y="${P.t + ih + 14}" text-anchor="middle">${esc(tk(v, X.dec))}</text>`; }
  for (const v of Y.out){ const y = sy(v); g += `<line class="gg" x1="${P.l}" x2="${P.l + iw}" y1="${y}" y2="${y}"/><text class="gt" x="${P.l - 5}" y="${y + 4}" text-anchor="end">${esc(tk(v, Y.dec))}</text>`; }
  g += `<rect class="gf" x="${P.l}" y="${P.t}" width="${iw}" height="${ih}"/>`;
  if (ya.min < 0 && ya.max > 0) g += `<line class="gz" x1="${P.l}" x2="${P.l + iw}" y1="${sy(0)}" y2="${sy(0)}"/>`;
  g += `<text class="gl" x="${P.l + iw / 2}" y="${H - 6}" text-anchor="middle">${esc(tr(xl, LANG))}</text>`;
  g += `<text class="gl" transform="translate(12 ${P.t + ih / 2}) rotate(-90)" text-anchor="middle">${esc(tr(yl, LANG))}</text>`;
  return {sx, sy, g, iw, ih, clip: `<clipPath id="skc${++CL}"><rect x="${P.l}" y="${P.t}" width="${iw}" height="${ih}"/></clipPath>`, cid: `skc${CL}`};
}
let CL = 0;
const pathOf = (pts, A, ya) => pts.filter(([x, y]) => Number.isFinite(y) && (!ya.log || y > 0)).map(([x, y], k) => `${k ? 'L' : 'M'}${A.sx(x).toFixed(1)} ${A.sy(Math.max(ya.min - (ya.max - ya.min), Math.min(ya.max + (ya.max - ya.min), y))).toFixed(1)}`).join('');
const point = (A, x, y, label, cls = 'main', side = 'r') => {
  const px = A.sx(x), py = A.sy(y), left = side === 'l' || px + 8 + (label || '').length * 6.4 > W - 4;
  return `<path class="gd ${cls}" d="M${P.l} ${py}H${px}V${P.t + A.ih}"/><circle class="gm ${cls}" cx="${px}" cy="${py}" r="5"/>`
    + (label ? `<text class="gml ${cls}" x="${left ? px - 8 : px + 8}" y="${py - 8}" text-anchor="${left ? 'end' : 'start'}">${esc(label)}</text>` : ''); };
const svg = (body, A) => `<svg viewBox="0 0 ${W} ${H}" role="img"><defs>${A.clip}</defs>${A.g}${body}</svg>`;

const K = {
curve(sp, ev){
  const lo = ev(sp.x[0]), hi = ev(sp.x[1]), xlog = !!sp.xlog, n = 140, pts = [], pts2 = [];
  for (let k = 0; k <= n; k++){ const t = k / n, X = xlog ? lo * (hi / lo) ** t : lo + (hi - lo) * t;
    pts.push([X, ev(sp.f, {X})]); if (sp.f2) pts2.push([X, ev(sp.f2, {X})]); }
  const mx = ev(sp.mx), my = ev(sp.my), ys = pts.concat(pts2).map(p => p[1]).concat([my]).filter(Number.isFinite);
  let ya;
  if (sp.ylog){ const mn = Math.min(...ys.filter(y => y > 0)); ya = {log: true, min: 10 ** Math.floor(Math.log10(mn) - 1e-9), max: 10 ** Math.ceil(Math.log10(Math.max(...ys)) + 1e-9)}; }
  else { let a = sp.ymin ?? Math.min(...ys), b = sp.ymax ?? Math.max(...ys); const pad = (b - a) * 0.08 || 1; ya = {min: sp.ymin ?? a - pad, max: sp.ymax ?? b + pad}; }
  const A = axes({min: lo, max: hi, log: xlog}, ya, sp.xl, sp.yl);
  let g = `<g clip-path="url(#${A.cid})">`;
  if (sp.halves){ const T = ev(sp.halves); for (let k = 1; k <= 6 && k * T <= hi; k++){ const x = A.sx(k * T); g += `<line class="gv" x1="${x}" x2="${x}" y1="${P.t}" y2="${P.t + A.ih}"/><text class="gvl" x="${x + 3}" y="${P.t + 12}">${k === 1 ? 'T' : k + 'T'}</text>`; } }
  if (pts2.length) g += `<path class="c aux" d="${pathOf(pts2, A, ya)}"/>`;
  g += `<path class="c main" d="${pathOf(pts, A, ya)}"/></g>`;
  if (sp.ref){ const rx = ev(sp.ref[0]), ry = ev(sp.ref[1]); g += `<circle class="gm aux" cx="${A.sx(rx)}" cy="${A.sy(ry)}" r="4"/><text class="gml aux" x="${A.sx(rx) + 7}" y="${A.sy(ry) - 7}">${esc(u('start'))}</text>`; }
  if (Number.isFinite(mx) && Number.isFinite(my)) g += point(A, mx, my, `${nf(mx)} ; ${nf(my)}`);
  const leg = sp.f2 ? `<div class="gleg"><span><i class="sw aux"></i>${esc(tr(sp.f2l, LANG))}</span></div>` : '';
  return svg(g, A) + leg;
},
dav(sp, ev){
  const ph = ev(sp.ph), h = ev(sp.h), xa = {min: 6.9, max: 7.7}, ya = {min: 0, max: 45};
  const A = axes(xa, ya, {fr: 'pH', en: 'pH', de: 'pH'}, {fr: '[HCO₃⁻] (mmol/L)', en: '[HCO₃⁻] (mmol/L)', de: '[HCO₃⁻] (mmol/L)'});
  const iso = c => { const pts = []; for (let k = 0; k <= 80; k++){ const x = 6.9 + 0.8 * k / 80; pts.push([x, 0.03 * c * 10 ** (x - 6.1)]); } return pts; };
  const p = sp.p != null ? ev(sp.p) : null;
  let g = `<g clip-path="url(#${A.cid})">`;
  for (const c of [20, 40, 60, 80]) g += `<path class="c aux" d="${pathOf(iso(c), A, ya)}" style="opacity:.55"/>`;
  g += `<path class="cr" d="${pathOf([[6.9, 24 + 25 * 0.5], [7.7, 24 - 25 * 0.3]], A, ya)}"/>`;
  if (sp.line){ const pp = ev(sp.line), be = ev(sp.be); g += `<path class="c main" d="${pathOf([[6.9, 24 + be + pp * 0.5], [7.7, 24 + be - pp * 0.3]], A, ya)}"/>`; }
  if (p != null && Number.isFinite(p) && p > 0) g += `<path class="c aux2" d="${pathOf(iso(p), A, ya)}"/>`;
  g += `</g>`;
  for (const c of [20, 40, 60, 80]){ const x = Math.min(7.69, 6.1 + Math.log10(43 / (0.03 * c))), y = Math.min(43, 0.03 * c * 10 ** (x - 6.1)); g += `<text class="gml aux" x="${A.sx(x)}" y="${A.sy(y) + 4}" text-anchor="${x > 7.6 ? 'end' : 'middle'}">${c}</text>`; }
  g += `<circle class="gm aux" cx="${A.sx(7.4)}" cy="${A.sy(24)}" r="3.5"/><text class="gml aux" x="${A.sx(7.4) + 6}" y="${A.sy(24) + 14}">N</text>`;
  g += point(A, ph, h, `pH ${nf(ph, 2)} ; ${nf(h, 1)}` + (p != null && Number.isFinite(p) ? ` ; ${nf(p, 0)} mmHg` : ''));
  const leg = `<div class="gleg"><span><i class="sw aux"></i>${esc(u('iso'))}</span><span><i class="sw ref"></i>${esc(u('dne'))}</span>${sp.line ? `<span><i class="sw main"></i>${esc(u('line'))}</span>` : ''}${p != null ? `<span><i class="sw aux2"></i>PCO₂ ${nf(p, 0)} mmHg</span>` : ''}</div>`;
  return svg(g, A) + leg;
},
scale(sp, ev){
  const v = ev(sp.v), a = sp.min, b = sp.max, x0 = 20, x1 = W - 20, y = 60, sx = t => x0 + (Math.max(a, Math.min(b, t)) - a) / (b - a) * (x1 - x0);
  let g = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="16" rx="8" class="skbar"/>`;
  (sp.zones || []).forEach(([za, zb, lab], i) => { g += `<rect x="${sx(za)}" y="${y}" width="${sx(zb) - sx(za)}" height="16" class="skz z${i % 3}"/><text class="gt" x="${(sx(za) + sx(zb)) / 2}" y="${y + 34}" text-anchor="middle">${esc(tr(lab, LANG))}</text>`; });
  let last = -1e9, row = 0;
  for (const [t, lab] of (sp.ticks || [])){ if (t < a || t > b) continue; const x = sx(t); row = x - last < 70 ? 1 - row : 0; last = x; const ty = y + 32 + 26 * row;
    g += `<line class="gv" x1="${x}" x2="${x}" y1="${y - 4}" y2="${ty - 10}"/><text class="gt" x="${x}" y="${ty}" text-anchor="${x < 40 ? 'start' : x > W - 40 ? 'end' : 'middle'}">${esc(tr(lab, LANG))} ${esc(nf(t, 0))}</text>`; }
  if (!sp.ticks) for (const t of lin(a, b).out) g += `<text class="gt" x="${sx(t)}" y="${y + 50}" text-anchor="middle">${esc(nf(t, 1))}</text>`;
  const px = sx(v), anchor = px < 60 ? 'start' : px > W - 60 ? 'end' : 'middle';
  g += `<path class="gm main" d="M${px} ${y - 2}l-7 -12h14z"/><text class="gml main" x="${px}" y="${y - 20}" text-anchor="${anchor}">${esc(nf(v, sp.unit === 'pH' ? 2 : null))} ${esc(sp.unit && sp.unit !== 'pH' ? sp.unit : '')}</text>`;
  return `<svg viewBox="0 0 ${W} 130" role="img">${g}</svg>`;
},
stack(sp, ev){
  const parts = sp.parts.map(([l, e]) => [tr(l, LANG), ev(e)]), tot = parts.reduce((s, [, v]) => s + v, 0), x0 = 20, x1 = W - 20, y = 44, h = 34;
  let g = '', x = x0;
  parts.forEach(([l, v], i) => { const w = (x1 - x0) * v / tot; g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="sks s${i % 4}"/>`;
    g += `<text class="gml main" x="${x + w / 2}" y="${y + h + 16}" text-anchor="middle">${esc(l)}</text><text class="gt" x="${x + w / 2}" y="${y + h + 30}" text-anchor="middle">${esc(nf(v))} ${esc(sp.unit)}</text>`; x += w; });
  g += `<path class="gv" d="M${x0} ${y - 6}V${y - 14}H${x1}V${y - 6}" style="fill:none"/><text class="gml main" x="${(x0 + x1) / 2}" y="${y - 20}" text-anchor="middle">${esc(tr(sp.total, LANG))} = ${esc(nf(tot))} ${esc(sp.unit)}</text>`;
  return `<svg viewBox="0 0 ${W} 120" role="img">${g}</svg>`;
},
gamble(sp, ev){
  const cat = sp.cat.map(([l, e]) => [l, ev(e)]), an = sp.an.map(([l, e]) => [l, ev(e)]);
  const tc = cat.reduce((s, [, v]) => s + v, 0), ta = an.reduce((s, [, v]) => s + v, 0), gap = tc - ta, top = Math.max(tc, ta), y0 = 210, y1 = 26, sy = v => (y0 - y1) * v / top;
  const col = (x, list, extra) => { let y = y0, g = ''; list.forEach(([l, v], i) => { const h = sy(v); y -= h; g += `<rect x="${x}" y="${y}" width="100" height="${h}" class="sks s${i % 4}"/>${h > 14 ? `<text class="skt" x="${x + 50}" y="${y + h / 2 + 4}" text-anchor="middle">${esc(l)} ${esc(nf(v, 0))}</text>` : `<text class="skt" x="${x - 4}" y="${y + h / 2 + 4}" text-anchor="end">${esc(l)} ${esc(nf(v, 0))}</text>`}`; });
    if (extra){ const h = sy(extra); y -= h; g += `<rect x="${x}" y="${y}" width="100" height="${h}" class="skgap"/><text class="gml aux2" x="${x + 106}" y="${y + h / 2 + 4}">${esc(u('gap'))} = ${esc(nf(extra, 0))}</text>`; }
    return g; };
  const g = col(50, cat, gap < 0 ? -gap : 0) + col(156, an, gap > 0 ? gap : 0)
    + `<text class="gl" x="100" y="${y1 - 8}" text-anchor="middle">${esc(u('cat'))} ${esc(nf(tc, 0))}</text><text class="gl" x="206" y="${y1 - 8}" text-anchor="middle">${esc(u('an'))} ${esc(nf(ta + Math.max(0, gap), 0))}</text>`;
  return `<svg viewBox="0 0 ${W} 220" role="img">${g}</svg>`;
},
t22(sp, ev){
  const v = k => sp[k] != null ? ev(sp[k]) : null, c = {vp: v('vp'), fp: v('fp'), fn: v('fn'), vn: v('vn')}, nm = U.cells[LANG] || U.cells.fr;
  const hl = {se: ['vp', 'fn'], sp: ['vn', 'fp'], vpp: ['vp', 'fp'], vpn: ['vn', 'fn']}[sp.hl] || [];
  const cell = (k, i) => `<td class="${hl.includes(k) ? 'on' : ''}"><small>${nm[i]}</small><b>${c[k] == null ? '—' : esc(nf(c[k], 0))}</b></td>`;
  const per = c.fp != null ? `<p class="small muted">${esc(u('per'))}</p>` : '';
  return `<table class="sk22"><tr><th></th><th>${esc(u('m1'))}</th><th>${esc(u('m0'))}</th></tr><tr><th>${esc(u('t1'))}</th>${cell('vp', 0)}${cell('fp', 1)}</tr><tr><th>${esc(u('t0'))}</th>${cell('fn', 2)}${cell('vn', 3)}</tr></table>${per}<p class="small"><b>${esc(u(sp.hl))}</b></p>`;
},
};

function draw(spec, ev, lang){
  LANG = lang || 'fr';
  const f = K[spec.k]; if (!f) return '';
  const E = (e, extra) => typeof e === 'number' ? e : ev(String(e), extra);
  try { return `<div class="gsvg sk sk-${spec.k}">${f(spec, E)}</div>`; } catch (e){ console.warn('sketch', e); return ''; }
}
window.LSketch = {draw};
})();
