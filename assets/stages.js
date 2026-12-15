/* LASO — stage sliders (block {"t":"stages","set":"mitosis|meiosis|embryo"}): one schematic drawing per stage, a slider,
   Previous / Next, a text per stage and, for cell divisions, chromosome and DNA counts. Texts come from content/stages.json
   (block.data, attached by the build); drawings are made here. Also used by picture questions (LStages.pic).
   Plain JS + SVG, offline. */
(() => {
const L = (fr, en, de) => ({fr, en, de});
let LANG = 'fr';
const tr = o => o == null ? '' : (typeof o === 'string' ? o : (o[LANG] || o.fr || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const W = 360, H = 240, R = Math.PI / 180;
const f1 = x => Math.round(x * 10) / 10;

/* ---------- primitives ---------- */
const lab = (x, y, tx, ty, t, a) => { const anchor = a || (tx < x ? 'end' : tx > x ? 'start' : 'middle'), w = tr(t).length * 5.7;
  // keep the text inside the drawing
  if (anchor === 'start' && tx + 2 + w > W - 2) tx = W - 4 - w; else if (anchor === 'end' && tx - 2 - w < 2) tx = w + 4;
  else if (anchor === 'middle') tx = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, tx));
  return `<g class="lb"><path class="ll" d="M${f1(x)} ${f1(y)}L${f1(tx)} ${f1(ty)}"/><text x="${f1(tx + (anchor === 'end' ? -2 : anchor === 'start' ? 2 : 0))}" y="${f1(ty + 4)}" text-anchor="${anchor}">${esc(tr(t))}</text></g>`; };
const cell = (cx, cy, rx, ry, cls = 'cm') => `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry ?? rx}"/>`;
const centro = (x, y, rays = 0, r0 = 14) => { let g = '';
  for (let k = 0; k < rays; k++){ const a = k * 360 / rays * R; g += `<path class="as" d="M${f1(x + 4 * Math.cos(a))} ${f1(y + 4 * Math.sin(a))}L${f1(x + r0 * Math.cos(a))} ${f1(y + r0 * Math.sin(a))}"/>`; }
  return g + `<rect class="ct" x="${x - 4}" y="${y - 1.5}" width="8" height="3" rx="1"/><rect class="ct" x="${x - 1.5}" y="${y - 4}" width="3" height="8" rx="1"/>`; };
const mt = (x1, y1, x2, y2) => `<path class="mt" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`;
// a coloured chromatid polyline: pts = [[x,y]...] split at fraction `sw` (crossing-over) into colours c1 / c2
function strand(pts, c1, c2, sw){
  const seg = (a, b, c) => `<path class="ch ${c}" d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}"/>`;
  let len = 0; const d = []; for (let i = 1; i < pts.length; i++){ const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(l); len += l; }
  if (!c2 || sw == null){ return `<path class="ch ${c1}" d="${pts.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join('')}"/>`; }
  let g = '', acc = 0, cut = sw * len;
  for (let i = 1; i < pts.length; i++){ const a = pts[i - 1], b = pts[i], l = d[i - 1];
    if (acc + l <= cut) g += seg(a, b, c1); else if (acc >= cut) g += seg(a, b, c2);
    else { const t = (cut - acc) / l, m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; g += seg(a, m, c1) + seg(m, b, c2); }
    acc += l; }
  return g; }
/* chromosome with two sister chromatids. (x, y) = centromere, ang = direction of the long axis (deg), len, cpos = centromere
   position along the axis (0–1), c = colour class, x2 = {c, f} crossing-over on chromatid k: tip beyond fraction f has colour c */
function chromo(x, y, ang, len, c, opt = {}){
  const a = ang * R, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, cp = opt.cpos ?? 0.4, gap = 3.6;
  let g = '';
  for (const s of [-1, 1]){
    const P = t => { const along = (t - cp) * len, off = s * (Math.abs(t - cp) < 0.06 ? 1.3 : gap); return [x + ux * along + nx * off, y + uy * along + ny * off]; };
    const pts = [P(0), P(cp - 0.07), P(cp), P(cp + 0.07), P(1)];
    const xo = opt.xo && opt.xo[s < 0 ? 0 : 1];
    g += xo ? strand(pts, c, xo.c, xo.f) : strand(pts, c);
  }
  return g + `<circle class="kc" cx="${f1(x)}" cy="${f1(y)}" r="2"/>`; }
/* single chromatid as a V pulled by its centromere towards (dx, dy) */
function chromatid(x, y, dx, dy, len, c, opt = {}){
  const a = Math.atan2(dy, dx), back = a + Math.PI, cp = opt.cpos ?? 0.4, sp = 22 * R;
  const arm = (ang, l) => [x + Math.cos(ang) * l, y + Math.sin(ang) * l];
  const A = arm(back - sp, cp * len), B = arm(back + sp, (1 - cp) * len);
  let g;
  if (opt.xo) g = strand([A, [x, y]], opt.xo.tipShort ? opt.xo.c : c) + strand([[x, y], [x + (B[0] - x) * 0.5, y + (B[1] - y) * 0.5], B], c, opt.xo.c, opt.xo.tipShort ? null : opt.xo.f);
  else g = strand([A, [x, y], B], c);
  return g + `<circle class="kc" cx="${f1(x)}" cy="${f1(y)}" r="1.8"/>`; }
// diffuse chromatin
const chromatin = (cx, cy, r, seed = 1) => { let g = '', s = seed;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let k = 0; k < 9; k++){ const a0 = rnd() * 6.28, r0 = r * (0.2 + 0.6 * rnd()); let x = cx + Math.cos(a0) * r0, y = cy + Math.sin(a0) * r0, d = `M${f1(x)} ${f1(y)}`;
    for (let j = 0; j < 5; j++){ x += (rnd() - 0.5) * 18; y += (rnd() - 0.5) * 18; const dx = x - cx, dy = y - cy, m = Math.hypot(dx, dy); if (m > r * 0.85){ x = cx + dx / m * r * 0.8; y = cy + dy / m * r * 0.8; } d += `T${f1(x)} ${f1(y)}`; }
    g += `<path class="cn ${k % 2 ? 'cP' : 'cM'}" d="${d}"/>`; }
  return g; };
const nuc = (cx, cy, r, opt = {}) => `<circle class="${opt.broken ? 'nmb' : 'nm'}" cx="${cx}" cy="${cy}" r="${r}"/>` + (opt.chromatin !== false ? chromatin(cx, cy, r, opt.seed) : '') + (opt.nucleolus ? `<circle class="nl" cx="${cx + r * 0.25}" cy="${cy - r * 0.15}" r="${r * 0.2}"/>` : '');

/* ---------- cell-division stages (2n = 4: long pair A, short pair B; cP = paternal, cM = maternal) ---------- */
const LA = 34, LB = 20;
const T = {
  nuc: L('noyau', 'nucleus', 'Kern'), nucl: L('nucléole', 'nucleolus', 'Nukleolus'), cent: L('centrosomes', 'centrosomes', 'Zentrosomen'), cen1: L('centrosome', 'centrosome', 'Zentrosom'),
  chr2: L('chromosome à 2 chromatides', 'two-chromatid chromosome', 'Zwei-Chromatid-Chromosom'), env: L('enveloppe qui se rompt', 'envelope breaking down', 'zerfallende Kernhülle'),
  kin: L('kinétochore', 'kinetochore', 'Kinetochor'), plate: L('plaque équatoriale', 'equatorial plate', 'Äquatorialplatte'), fus: L('fuseau', 'spindle', 'Spindel'),
  sis: L('chromatides sœurs séparées', 'separated sister chromatids', 'getrennte Schwesterchromatiden'), ring: L('anneau contractile', 'contractile ring', 'kontraktiler Ring'),
  newn: L('noyau qui se reforme', 'nucleus re-forming', 'Kern bildet sich neu'), mid: L('corps intermédiaire', 'midbody', 'Mittelkörper'),
  biv: L('bivalent (tétrade)', 'bivalent (tetrad)', 'Bivalent (Tetrade)'), chi: L('chiasma', 'chiasma', 'Chiasma'), hom: L('homologues séparés', 'separated homologues', 'getrennte Homologe'),
  hap: L('cellule haploïde (n)', 'haploid cell (n)', 'haploide Zelle (n)'), xo: L('segment échangé', 'exchanged segment', 'ausgetauschter Abschnitt'),
};
const spindle = (lx, rx, cy, targets, pole = true) => { let g = pole ? centro(lx, cy, 10, 12) + centro(rx, cy, 10, 12) : '';
  for (const [tx, ty, side] of targets) g += mt(side < 0 ? lx : rx, cy, tx, ty);
  g += `<path class="mt pm" d="M${lx} ${cy}Q${(lx + rx) / 2} ${cy - 44} ${rx} ${cy}M${lx} ${cy}Q${(lx + rx) / 2} ${cy + 44} ${rx} ${cy}"/>`;
  return g; };
const DIV = {
  g2: () => cell(180, 120, 120, 100) + nuc(180, 125, 62, {nucleolus: true, seed: 3}) + centro(122, 50, 0) + centro(134, 46, 0)
    + lab(180, 125, 300, 60, T.nuc) + lab(195, 116, 300, 100, T.nucl) + lab(128, 48, 70, 30, T.cent),
  pro: () => cell(180, 120, 120, 100) + `<circle class="nm" cx="180" cy="125" r="62"/>` + chromo(155, 105, 60, LA, 'cP') + chromo(200, 140, 20, LA, 'cM') + chromo(160, 155, -30, LB, 'cP') + chromo(210, 100, 110, LB, 'cM')
    + centro(112, 78, 10, 14) + centro(248, 78, 10, 14) + mt(112, 78, 180, 52) + mt(248, 78, 180, 52)
    + lab(200, 140, 300, 200, T.chr2) + lab(112, 78, 70, 40, T.cen1),
  prom: () => cell(180, 120, 125, 100) + `<circle class="nmb" cx="180" cy="120" r="62"/>`
    + spindle(70, 290, 120, [[150, 95, -1], [212, 132, 1], [165, 152, -1], [205, 98, 1]])
    + chromo(150, 95, 70, LA, 'cP') + chromo(212, 132, 30, LA, 'cM') + chromo(165, 152, -40, LB, 'cP') + chromo(205, 98, 120, LB, 'cM')
    + lab(120, 72, 80, 30, T.env) + lab(212, 132, 300, 200, T.kin),
  meta: () => { const ys = [56, 98, 140, 176], C = [['cP', LA], ['cM', LA], ['cP', LB], ['cM', LB]];
    let g = cell(180, 120, 130, 100) + spindle(70, 290, 120, ys.flatMap(y => [[176, y, -1], [184, y, 1]]));
    ys.forEach((y, i) => g += chromo(180, y, 90, C[i][1], C[i][0], {cpos: 0.5}));
    return g + `<path class="pl" d="M180 26V214"/>` + lab(180, 30, 230, 20, T.plate) + lab(240, 100, 300, 60, T.fus); },
  ana: () => { const ys = [78, 106, 134, 162], C = [['cP', LA], ['cM', LA], ['cP', LB], ['cM', LB]];
    let g = cell(180, 120, 140, 96) + spindle(60, 300, 120, ys.flatMap(y => [[128, y, -1], [232, y, 1]]));
    ys.forEach((y, i) => { g += chromatid(128, y, -1, 0, C[i][1], C[i][0]) + chromatid(232, y, 1, 0, C[i][1], C[i][0]); });
    return g + lab(232, 78, 280, 26, T.sis); },
  telo: () => { let g = `<path class="cm" d="M60 120C60 40 165 40 180 72C195 40 300 40 300 120C300 200 195 200 180 168C165 200 60 200 60 120Z"/>`;
    g += `<circle class="nmb" cx="110" cy="120" r="38"/><circle class="nmb" cx="250" cy="120" r="38"/>` + chromatin(110, 120, 34, 5) + chromatin(250, 120, 34, 7);
    return g + `<path class="rg" d="M180 72V168"/>` + lab(180, 74, 215, 22, T.ring) + lab(250, 85, 300, 215, T.newn); },
  cyto: () => cell(100, 120, 78, 74) + cell(260, 120, 78, 74) + nuc(100, 120, 36, {nucleolus: true, seed: 11}) + nuc(260, 120, 36, {nucleolus: true, seed: 13})
    + `<path class="mb" d="M176 116h8v8h-8z"/>` + centro(70, 70) + centro(230, 70) + lab(180, 120, 180, 220, T.mid, 'middle'),
};
// meiosis: crossing-over swaps the tip (beyond 70 %) of one paternal and one maternal chromatid of pair A
const XP = [{c: 'cM', f: 0.72}, null], XM = [null, {c: 'cP', f: 0.72}];
const MEI = {
  g2: DIV.g2,
  pro1: () => cell(180, 120, 125, 100) + `<circle class="nm" cx="180" cy="122" r="68"/>`
    + chromo(153.2, 111.8, 75, LA * 1.3, 'cP', {xo: XP}) + chromo(166.8, 108.2, 75, LA * 1.3, 'cM', {xo: XM}) + chromo(203.8, 161.9, 10, LB * 1.3, 'cP') + chromo(206.2, 148.1, 10, LB * 1.3, 'cM')
    + `<path class="xx" d="M160 124l6 6m0 -6l-6 6"/>` + lab(158, 104, 70, 50, T.biv) + lab(163, 127, 90, 200, T.chi) + lab(212, 155, 290, 205, T.biv),
  meta1: () => { let g = cell(180, 120, 130, 100) + spindle(70, 290, 120, [[166, 85, -1], [194, 85, 1], [166, 155, -1], [194, 155, 1]]);
    g += chromo(166, 85, 90, LA, 'cP', {xo: XP, cpos: 0.45}) + chromo(194, 85, 90, LA, 'cM', {xo: XM, cpos: 0.45}) + chromo(166, 155, 90, LB, 'cM', {cpos: 0.5}) + chromo(194, 155, 90, LB, 'cP', {cpos: 0.5});
    return g + `<path class="pl" d="M180 26V214"/>` + lab(180, 30, 230, 20, T.plate) + lab(194, 70, 300, 50, T.biv); },
  ana1: () => { let g = cell(180, 120, 140, 96) + spindle(60, 300, 120, [[125, 90, -1], [235, 90, 1], [125, 150, -1], [235, 150, 1]]);
    g += chromo(125, 90, 70, LA, 'cP', {xo: XP}) + chromo(235, 90, 110, LA, 'cM', {xo: XM}) + chromo(125, 150, 110, LB, 'cM') + chromo(235, 150, 70, LB, 'cP');
    return g + lab(235, 90, 290, 30, T.hom); },
  telo1: () => cell(100, 120, 75, 72) + cell(260, 120, 75, 72)
    + chromo(90, 110, 70, LA, 'cP', {xo: XP}) + chromo(112, 140, 110, LB, 'cM') + chromo(250, 110, 110, LA, 'cM', {xo: XM}) + chromo(272, 140, 70, LB, 'cP')
    + `<circle class="nmb" cx="100" cy="122" r="42"/><circle class="nmb" cx="260" cy="122" r="42"/>` + lab(55, 60, 30, 26, T.hap) + lab(92, 98, 160, 40, T.xo),
  meta2: () => { let g = '';
    for (const [cx, A, B, xa] of [[95, 'cP', 'cM', XP], [265, 'cM', 'cP', XM]]){
      g += cell(cx, 120, 72, 92) + centro(cx, 40, 8, 10) + centro(cx, 200, 8, 10) + mt(cx, 40, cx - 18, 116) + mt(cx, 200, cx - 18, 124) + mt(cx, 40, cx + 16, 116) + mt(cx, 200, cx + 16, 124)
        + chromo(cx - 18, 120, 0, LA, A, {xo: xa, cpos: 0.5}) + chromo(cx + 16, 120, 0, LB, B, {cpos: 0.5}) + `<path class="pl" d="M${cx - 50} 120H${cx + 50}"/>`; }
    return g + lab(160, 120, 180, 220, T.plate, 'middle'); },
  ana2: () => { let g = '';
    for (const [cx, A, B, k] of [[95, 'cP', 'cM', 0], [265, 'cM', 'cP', 1]]){
      const xo = {c: k ? 'cP' : 'cM', f: 0.72};
      g += cell(cx, 120, 70, 98) + centro(cx, 28, 8, 10) + centro(cx, 212, 8, 10) + [[cx - 16, 80], [cx + 16, 86], [cx - 16, 160], [cx + 16, 154]].map(([x, y]) => mt(cx, y < 120 ? 28 : 212, x, y)).join('')
        + chromatid(cx - 16, 80, 0, -1, LA, A, {xo: k ? null : xo}) + chromatid(cx - 16, 160, 0, 1, LA, A, {xo: k ? xo : null}) + chromatid(cx + 16, 86, 0, -1, LB, B) + chromatid(cx + 16, 154, 0, 1, LB, B); }
    return g + lab(81, 74, 180, 120, T.sis, 'middle'); },
  telo2: () => { let g = '';
    const cells = [[95, 62, 'cP', 'cM', 'cM'], [95, 178, 'cP', null, 'cM'], [265, 62, 'cM', null, 'cP'], [265, 178, 'cM', 'cP', 'cP']];
    for (const [cx, cy, A, ax, B] of cells){
      g += cell(cx, cy, 62, 52) + `<circle class="nmb" cx="${cx}" cy="${cy}" r="30"/>` + chromatid(cx - 10, cy - 8, 0, -1, LA * 0.8, A, ax ? {xo: {c: ax, f: 0.75}} : {}) + chromatid(cx + 12, cy - 4, 0, -1, LB * 0.8, B); }
    return g + lab(140, 70, 180, 120, T.hap, 'middle'); },
};

/* ---------- embryo (first four weeks) ---------- */
const E = {
  zp: L('zone pellucide', 'zona pellucida', 'Zona pellucida'), pn: L('pronoyaux ♂ et ♀', '♂ and ♀ pronuclei', '♂ und ♀ Vorkern'), gp: L('globules polaires', 'polar bodies', 'Polkörperchen'),
  bl: L('blastomère', 'blastomere', 'Blastomere'), ext: L('cellules externes', 'outer cells', 'äußere Zellen'), int: L('cellules internes', 'inner cells', 'innere Zellen'),
  tro: L('trophoblaste', 'trophoblast', 'Trophoblast'), mci: L('bouton embryonnaire (MCI)', 'inner cell mass', 'innere Zellmasse'), blc: L('blastocèle', 'blastocoele', 'Blastozöl'),
  zpr: L('zone pellucide rompue (éclosion)', 'ruptured zona (hatching)', 'aufgebrochene Zona (Schlüpfen)'), endo: L('endomètre', 'endometrium', 'Endometrium'),
  syn: L('syncytiotrophoblaste', 'syncytiotrophoblast', 'Synzytiotrophoblast'), cyt: L('cytotrophoblaste', 'cytotrophoblast', 'Zytotrophoblast'),
  epi: L('épiblaste', 'epiblast', 'Epiblast'), hyp: L('hypoblaste', 'hypoblast', 'Hypoblast'), amn: L('cavité amniotique', 'amniotic cavity', 'Amnionhöhle'),
  vv1: L('vésicule vitelline primaire', 'primary yolk sac', 'primärer Dottersack'), vv2: L('vésicule vitelline secondaire', 'secondary yolk sac', 'sekundärer Dottersack'),
  lac: L('lacunes (sang maternel)', 'lacunae (maternal blood)', 'Lakunen (mütterliches Blut)'), mex: L('mésoblaste extra-embryonnaire', 'extra-embryonic mesoderm', 'extraembryonales Mesoderm'),
  coe: L('cavité choriale', 'chorionic cavity', 'Chorionhöhle'), ped: L('pédicule embryonnaire', 'connecting stalk', 'Haftstiel'), vil: L('villosités', 'villi', 'Zotten'),
  ecto: L('ectoblaste', 'ectoderm', 'Ektoderm'), meso: L('mésoblaste', 'mesoderm', 'Mesoderm'), ento: L('entoblaste', 'endoderm', 'Entoderm'),
  lp: L('ligne primitive', 'primitive streak', 'Primitivstreifen'), nh: L('nœud de Hensen', 'Hensen’s node', 'Hensen-Knoten'), cho: L('chorde', 'notochord', 'Chorda'),
  pn2: L('plaque neurale', 'neural plate', 'Neuralplatte'), gn: L('gouttière neurale', 'neural groove', 'Neuralrinne'), cn: L('crêtes neurales', 'neural crest', 'Neuralleiste'),
  som: L('somite', 'somite', 'Somit'), mi: L('mésoblaste intermédiaire', 'intermediate mesoderm', 'intermediäres Mesoderm'), coe2: L('cœlome intra-embryonnaire', 'intra-embryonic coelom', 'intraembryonales Zölom'),
  tn: L('tube neural', 'neural tube', 'Neuralrohr'), crt: L('cœur', 'heart', 'Herz'), bra: L('vésicules cérébrales', 'brain vesicles', 'Hirnbläschen'),
  vit: L('canal vitellin', 'vitelline duct', 'Dottergang'), amn2: L('amnios', 'amnion', 'Amnion'), dors: L('vue dorsale', 'dorsal view', 'Dorsalansicht'),
};
const blob = (cx, cy, r, cls) => `<circle class="${cls}" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"/>`;
const ring = (cx, cy, r, n, w, cls) => { let g = ''; for (let k = 0; k < n; k++){ const a = k / n * 2 * Math.PI; g += `<ellipse class="${cls}" cx="${f1(cx + r * Math.cos(a))}" cy="${f1(cy + r * Math.sin(a))}" rx="${w}" ry="${f1(w * 0.45)}" transform="rotate(${f1(a / R + 90)} ${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))})"/>`; } return g; };
const zona = (cx = 180, cy = 120, r = 92, broken = false) => broken ? `<path class="zp" d="M${cx - r * 0.5} ${cy - r * 0.87}A${r} ${r} 0 1 0 ${cx + r * 0.5} ${cy - r * 0.87}"/>` : `<circle class="zp" cx="${cx}" cy="${cy}" r="${r}"/>`;
const endoBand = (y = 46) => { let g = `<rect class="en" x="0" y="0" width="${W}" height="${y}"/><path class="ep" d="M0 ${y}H${W}"/>`;
  for (const x of [40, 110, 250, 320]) g += `<path class="gl" d="M${x} ${y}c-4 -12 6 -18 0 -30 -4 -8 4 -12 2 -16"/>`; return g; };
const disc2 = (cx, y, w) => { let g = ''; const n = Math.round(w / 9);
  for (let k = 0; k < n; k++) g += `<rect class="dE" x="${f1(cx - w / 2 + k * w / n + 0.5)}" y="${y - 12}" width="${f1(w / n - 1)}" height="12" rx="2"/>`;
  for (let k = 0; k < n; k++) g += `<rect class="dH" x="${f1(cx - w / 2 + k * w / n + 0.5)}" y="${y + 1}" width="${f1(w / n - 1)}" height="7" rx="2"/>`;
  return g; };
const lacunae = (pts) => pts.map(([x, y, r]) => `<ellipse class="lc" cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}"/>`).join('');
const EMB = {
  zyg: () => zona() + blob(180, 120, 76, 'oo') + blob(160, 118, 17, 'pnF') + blob(202, 122, 17, 'pnM') + `<text class="sx" x="160" y="123" text-anchor="middle">♀</text><text class="sx" x="202" y="127" text-anchor="middle">♂</text>`
    + blob(186, 37, 7, 'pb') + blob(200, 40, 6, 'pb') + lab(240, 50, 300, 30, E.zp) + lab(181, 120, 290, 200, E.pn) + lab(193, 37, 240, 14, E.gp),
  c2: () => zona(95, 120, 70) + blob(73, 120, 28, 'bm') + blob(117, 120, 28, 'bm') + zona(265, 120, 70) + blob(247, 102, 23, 'bm') + blob(283, 102, 23, 'bm') + blob(247, 140, 23, 'bm') + blob(283, 140, 23, 'bm')
    + `<path class="ar" d="M172 120H188"/><path class="ah" d="M188 120l-6 -4v8z"/>` + lab(117, 120, 150, 210, E.bl) + lab(318, 90, 330, 26, E.zp),
  c8: () => { let g = zona(); [[150, 92], [210, 92], [150, 150], [210, 150], [180, 76], [180, 166], [132, 121], [228, 121]].forEach(([x, y], i) => g += `<ellipse class="bm" cx="${x}" cy="${y}" rx="34" ry="30"/>`);
    return g + lab(228, 121, 300, 200, E.bl) + lab(250, 60, 300, 30, E.zp); },
  mor: () => { let g = zona(); for (let k = 0; k < 11; k++){ const a = k / 11 * 2 * Math.PI; g += blob(180 + 56 * Math.cos(a), 120 + 56 * Math.sin(a), 20, 'bmO'); }
    for (const [x, y] of [[168, 106], [194, 108], [170, 134], [196, 132], [182, 120]]) g += blob(x, y, 15, 'bmI');
    return g + lab(236, 120, 300, 200, E.ext) + lab(182, 120, 300, 40, E.int) + lab(110, 60, 50, 26, E.zp); },
  bla: () => zona(180, 120, 92, true) + `<circle class="bc" cx="180" cy="122" r="78"/>` + ring(180, 122, 78, 22, 10, 'tro')
    + `<path class="mci" d="M140 66C150 40 210 40 220 66C215 92 145 92 140 66Z"/>` + lab(180, 62, 300, 30, E.mci) + lab(258, 122, 310, 200, E.tro) + lab(180, 140, 70, 200, E.blc) + lab(124, 48, 60, 24, E.zpr),
  imp: () => endoBand(64) + `<path class="syn" d="M120 64C126 48 150 30 180 26C210 30 234 48 240 64Z"/>` + [140, 160, 180, 200, 220].map((x, i) => blob(x, 46 + (i % 2) * 8, 2.5, 'snk')).join('')
    + `<circle class="bc" cx="180" cy="140" r="78"/>` + ring(180, 140, 78, 22, 10, 'tro') + disc2(180, 88, 90)
    + lab(234, 52, 300, 22, E.syn) + lab(258, 140, 300, 200, E.cyt) + lab(220, 80, 300, 90, E.epi) + lab(140, 93, 60, 120, E.hyp) + lab(60, 30, 40, 12, E.endo),
  amn: () => endoBand(40) + `<path class="syn" d="M80 40C84 40 96 120 180 150C264 120 276 40 280 40Z" opacity=".9"/>` + [110, 150, 210, 250].map(x => blob(x, 60, 2.5, 'snk')).join('')
    + `<circle class="bc" cx="180" cy="150" r="72"/>` + ring(180, 150, 72, 20, 9, 'tro') + disc2(180, 118, 84) + `<path class="am" d="M140 104C150 86 210 86 220 104Z"/>`
    + lab(180, 96, 300, 60, E.amn) + lab(214, 110, 300, 120, E.epi) + lab(150, 123, 60, 150, E.hyp) + lab(110, 70, 40, 100, E.syn) + lab(240, 194, 300, 220, E.cyt),
  w2: () => endoBand(22) + `<ellipse class="syn" cx="180" cy="130" rx="150" ry="104"/>` + lacunae([[70, 100, 12], [95, 60, 10], [150, 42, 10], [220, 44, 11], [275, 70, 10], [296, 130, 11], [272, 195, 10], [90, 190, 11], [180, 222, 9]])
    + `<ellipse class="cyto" cx="180" cy="130" rx="118" ry="80"/><ellipse class="mex" cx="180" cy="130" rx="110" ry="72"/>` + [[110, 110], [250, 150], [130, 175], [235, 95]].map(([x, y]) => `<ellipse class="cav" cx="${x}" cy="${y}" rx="16" ry="9"/>`).join('')
    + `<circle class="vv" cx="180" cy="146" r="42"/>` + disc2(180, 102, 76) + `<path class="am" d="M146 89C156 70 204 70 214 89Z"/>`
    + lab(180, 186, 300, 226, E.vv1) + lab(95, 60, 40, 20, E.lac) + lab(110, 110, 30, 130, E.mex) + lab(180, 80, 300, 40, E.amn),
  w2b: () => endoBand(14) + `<ellipse class="syn" cx="180" cy="128" rx="160" ry="108"/>` + lacunae([[50, 90, 10], [80, 44, 10], [150, 30, 9], [230, 32, 10], [300, 70, 10], [322, 140, 10], [290, 200, 10], [60, 180, 10], [180, 228, 8]])
    + `<ellipse class="cyto" cx="180" cy="128" rx="130" ry="86"/>` + [[50, 128], [310, 128], [180, 44], [180, 212], [80, 70], [280, 70], [80, 190], [280, 190]].map(([x, y]) => { const a = Math.atan2(y - 128, x - 180); return `<ellipse class="vil" cx="${f1(x + 8 * Math.cos(a))}" cy="${f1(y + 8 * Math.sin(a))}" rx="11" ry="5" transform="rotate(${f1(a / R)} ${f1(x + 8 * Math.cos(a))} ${f1(y + 8 * Math.sin(a))})"/>`; }).join('')
    + `<ellipse class="coe" cx="180" cy="128" rx="120" ry="78"/>` + `<path class="ped" d="M165 58h30v34h-30z"/>` + `<path class="am" d="M150 112C150 84 210 84 210 112Z"/>` + disc2(180, 124, 64) + `<circle class="vv" cx="180" cy="158" r="26"/>`
    + lab(180, 96, 300, 60, E.amn) + lab(180, 168, 300, 210, E.vv2) + lab(110, 150, 40, 200, E.coe) + lab(180, 64, 240, 22, E.ped) + lab(310, 128, 345, 100, E.vil),
  gas: () => { let g = `<path class="am" d="M30 112C40 36 320 36 330 112Z"/><path class="vvs" d="M40 150C60 230 300 230 320 150Z"/>`;
    g += `<path class="dE" d="M30 112H160C170 112 172 126 180 126C188 126 190 112 200 112H330V124H30Z"/>` + `<path class="dM" d="M60 128C110 124 160 128 178 132C200 128 250 124 300 128V140H60Z"/>` + `<path class="dN" d="M30 142H330V150H30Z"/>`;
    for (const s of [-1, 1]) g += `<path class="ar" d="M${180 + s * 4} 122q${s * 6} 10 ${s * 30} 12"/>`;
    g += `<ellipse class="ins" cx="300" cy="44" rx="44" ry="30"/><path class="lps" d="M300 52V72"/><circle class="nhd" cx="300" cy="50" r="3.5"/><text class="lbs" x="300" y="22" text-anchor="middle">${esc(tr(E.dors))}</text>`;
    return g + lab(180, 120, 140, 18, E.lp) + lab(300, 50, 236, 34, E.nh) + lab(80, 116, 16, 90, E.ecto, 'start') + lab(90, 133, 16, 176, E.meso, 'start') + lab(250, 146, 230, 200, E.ento); },
  cho: () => `<path class="am" d="M30 104C40 30 320 30 330 104Z"/><path class="vvs" d="M40 158C60 236 300 236 320 158Z"/>`
    + `<path class="dE" d="M30 104H130C140 104 150 100 180 100C210 100 220 104 230 104H330V114H230C220 118 210 122 180 122C150 122 140 118 130 114H30Z"/>` + `<path class="dNp" d="M130 104C140 104 150 100 180 100C210 100 220 104 230 104V114C220 118 210 122 180 122C150 122 140 118 130 114Z"/>`
    + `<path class="dM" d="M40 120H160V148H40ZM200 120H320V148H200Z"/>` + `<circle class="no" cx="180" cy="134" r="10"/>` + `<path class="dN" d="M30 150H330V158H30Z"/>`
    + lab(180, 104, 120, 26, E.pn2) + lab(180, 134, 230, 190, E.cho) + lab(80, 134, 20, 180, E.meso, 'start') + lab(270, 154, 300, 210, E.ento) + lab(300, 108, 300, 80, E.ecto, 'middle'),
  neu: () => `<path class="dE" d="M20 70H120C135 70 146 40 156 40C164 40 168 70 172 92H188C192 70 196 40 204 40C214 40 225 70 240 70H340V80H240C226 80 214 54 206 54C200 54 198 98 180 104C162 98 160 54 154 54C146 54 134 80 120 80H20Z"/>`
    + `<path class="dNp" d="M156 40C164 40 168 70 172 92H188C192 70 196 40 204 40L206 54C200 54 198 98 180 104C162 98 160 54 154 54Z"/>` + blob(156, 36, 5, 'ncc') + blob(204, 36, 5, 'ncc')
    + `<rect class="sm" x="104" y="88" width="40" height="34" rx="10"/><rect class="sm" x="216" y="88" width="40" height="34" rx="10"/><rect class="dM" x="88" y="126" width="18" height="14" rx="5"/><rect class="dM" x="254" y="126" width="18" height="14" rx="5"/>`
    + `<path class="dM" d="M20 118H82V128H20ZM278 118H340V128H278ZM20 146H82V156H20ZM278 146H340V156H278Z"/><path class="cav" d="M20 130H82V144H20ZM278 130H340V144H278Z"/>`
    + `<circle class="no" cx="180" cy="122" r="9"/><path class="dN" d="M20 162H150C162 162 170 150 180 150C190 150 198 162 210 162H340V170H20Z"/>`
    + lab(180, 60, 180, 14, E.gn, 'middle') + lab(204, 36, 260, 22, E.cn) + lab(236, 105, 300, 100, E.som) + lab(97, 133, 40, 104, E.mi) + lab(300, 137, 320, 196, E.coe2) + lab(180, 122, 140, 200, E.cho),
  del: () => `<path class="am2" d="M70 120C60 30 300 20 300 120C300 210 70 220 70 120Z"/>`
    + `<path class="emb" d="M110 150C90 100 130 50 190 52C250 54 280 100 266 148C258 172 240 184 226 176C216 168 224 150 230 136C238 112 220 86 190 86C160 86 140 108 146 140C150 160 132 172 120 166Z"/>`
    + Array.from({length: 9}, (_, k) => { const a = (122 - k * 15) * R; return blob(190 + 66 * Math.cos(a), 116 - 52 * Math.sin(a), 4.5, 'smd'); }).join('')
    + `<ellipse class="hrt" cx="176" cy="104" rx="16" ry="12"/>` + blob(132, 92, 11, 'brn') + blob(150, 72, 11, 'brn') + blob(174, 60, 11, 'brn')
    + `<path class="vit" d="M186 112C186 150 180 170 178 186"/><circle class="vv" cx="178" cy="200" r="16"/>`
    + lab(176, 104, 110, 216, E.crt) + lab(150, 72, 60, 30, E.bra) + lab(260, 110, 320, 200, E.som) + lab(178, 200, 250, 226, E.vv2) + lab(290, 70, 320, 30, E.amn2),
};

/* ---------- layered plates: one layer highlighted per stage ('all' = none) ---------- */
const ringD = (cx, cy, r1, r2) => `M${cx - r2} ${cy}a${r2} ${r2} 0 1 0 ${2 * r2} 0a${r2} ${r2} 0 1 0 ${-2 * r2} 0ZM${cx - r1} ${cy}a${r1} ${r1} 0 1 0 ${2 * r1} 0a${r1} ${r1} 0 1 0 ${-2 * r1} 0Z`;
const lyc = (k, on) => `ly ${k}${on === 'all' ? '' : on === k ? ' on' : ' dim'}`;
const wavyRing = (cx, cy, r, amp, n, cls) => { let d = ''; for (let k = 0; k <= 180; k++){ const a = k / 180 * 2 * Math.PI, rr = r + amp * Math.sin(n * a); d += (k ? 'L' : 'M') + f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a)); } return `<path class="${cls}" d="${d}Z"/>`; };
const LY = {
  lum: L('lumière', 'lumen', 'Lumen'), muq: L('muqueuse', 'mucosa', 'Mukosa'), vil: L('villosités', 'villi', 'Zotten'), mm: L('musculaire muqueuse', 'muscularis mucosae', 'Muscularis mucosae'),
  smq: L('sous-muqueuse', 'submucosa', 'Submukosa'), mei: L('plexus de Meissner', 'Meissner’s plexus', 'Meissner-Plexus'), mus: L('musculeuse', 'muscularis', 'Muskularis'),
  circ: L('circulaire interne', 'inner circular', 'innen zirkulär'), lon: L('longitudinale externe', 'outer longitudinal', 'außen longitudinal'), aue: L('plexus d’Auerbach', 'Auerbach’s plexus', 'Auerbach-Plexus'),
  ser: L('séreuse', 'serosa', 'Serosa'),
  int: L('intima', 'intima', 'Intima'), lei: L('lame élastique interne', 'internal elastic lamina', 'M. elastica interna'), med: L('média', 'media', 'Media'),
  lee: L('lame élastique externe', 'external elastic lamina', 'M. elastica externa'), adv: L('adventice', 'adventitia', 'Adventitia'), vv: L('vasa vasorum', 'vasa vasorum', 'Vasa vasorum'),
  art: L('artère', 'artery', 'Arterie'), vei: L('veine', 'vein', 'Vene'), val: L('valvule', 'valve', 'Klappe'),
  cor: L('couche cornée', 'stratum corneum', 'Str. corneum'), cla: L('couche claire', 'stratum lucidum', 'Str. lucidum'), gra: L('couche granuleuse', 'stratum granulosum', 'Str. granulosum'),
  epi: L('couche épineuse', 'stratum spinosum', 'Str. spinosum'), bas: L('couche basale', 'stratum basale', 'Str. basale'), der: L('derme', 'dermis', 'Dermis'), hyp: L('hypoderme', 'hypodermis', 'Subkutis'),
  pap: L('papille dermique', 'dermal papilla', 'dermale Papille'), sud: L('glande sudoripare', 'sweat gland', 'Schweißdrüse'),
};
function gitwall(on){
  const cx = 116, cy = 120; let g = '';
  g += `<path class="${lyc('ser', on)} lyS" d="${ringD(cx, cy, 108, 113)}" fill-rule="evenodd"/>`;
  g += `<path class="${lyc('mus', on)} lyM" d="${ringD(cx, cy, 81, 108)}" fill-rule="evenodd"/>`;
  for (let r = 84; r < 96; r += 3) g += `<circle class="${lyc('mus', on)} lyH" cx="${cx}" cy="${cy}" r="${r}"/>`;
  for (let k = 0; k < 44; k++){ const a = k / 44 * 2 * Math.PI; g += `<circle class="${lyc('mus', on)} lyD" cx="${f1(cx + 103 * Math.cos(a))}" cy="${f1(cy + 103 * Math.sin(a))}" r="1.6"/>`; }
  for (let k = 0; k < 10; k++){ const a = (k + 0.3) / 10 * 2 * Math.PI; g += `<circle class="${lyc('mus', on)} lyN" cx="${f1(cx + 98 * Math.cos(a))}" cy="${f1(cy + 98 * Math.sin(a))}" r="2.6"/>`; }
  g += `<path class="${lyc('smq', on)} lyC" d="${ringD(cx, cy, 63, 81)}" fill-rule="evenodd"/>`;
  for (let k = 0; k < 9; k++){ const a = (k + 0.5) / 9 * 2 * Math.PI; g += `<circle class="${lyc('smq', on)} lyR" cx="${f1(cx + 72 * Math.cos(a))}" cy="${f1(cy + 72 * Math.sin(a))}" r="3.4"/>`; }
  for (let k = 0; k < 8; k++){ const a = k / 8 * 2 * Math.PI; g += `<circle class="${lyc('smq', on)} lyN" cx="${f1(cx + 66.5 * Math.cos(a))}" cy="${f1(cy + 66.5 * Math.sin(a))}" r="2.2"/>`; }
  g += `<path class="${lyc('muq', on)} lyMM" d="${ringD(cx, cy, 59, 63)}" fill-rule="evenodd"/><path class="${lyc('muq', on)} lyP" d="${ringD(cx, cy, 44, 59)}" fill-rule="evenodd"/>`;
  for (let k = 0; k < 14; k++){ const a = k / 14 * 2 * Math.PI, w = 0.1; const P = (r, da) => `${f1(cx + r * Math.cos(a + da))} ${f1(cy + r * Math.sin(a + da))}`;
    g += `<path class="${lyc('muq', on)} lyV" d="M${P(46, -w)}L${P(24, -w * 0.9)}Q${P(18, 0)} ${P(24, w * 0.9)}L${P(46, w)}Z"/>`; }
  g += lab(cx - 10, cy - 4, 14, 16, LY.lum) + labR(cx, cy, 34, 246, 16, LY.vil) + labR(cx, cy, 52, 246, 40, LY.muq) + labR(cx, cy, 61, 246, 64, LY.mm)
    + labR(cx, cy, 76, 246, 88, LY.smq) + labR(cx, cy, 66.5, 246, 112, LY.mei) + labR(cx, cy, 90, 246, 136, LY.circ) + labR(cx, cy, 98, 246, 160, LY.aue)
    + labR(cx, cy, 104, 246, 186, LY.lon) + labR(cx, cy, 111, 246, 214, LY.ser);
  return g; }
function artery(cx, cy, k, on, lab_ = true){
  const R = r => r * k; let g = '';
  g += `<path class="${lyc('adv', on)} lyA" d="${ringD(cx, cy, R(78), R(100))}" fill-rule="evenodd"/>`;
  for (let j = 0; j < 5; j++){ const a = (j + 0.2) / 5 * 2 * Math.PI; g += `<circle class="${lyc('adv', on)} lyR" cx="${f1(cx + R(91) * Math.cos(a))}" cy="${f1(cy + R(91) * Math.sin(a))}" r="${f1(R(3.5))}"/>`; }
  g += wavyRing(cx, cy, R(77), R(1), 30, lyc('lee', on) + ' lyE');
  g += `<path class="${lyc('med', on)} lyM" d="${ringD(cx, cy, R(46.5), R(76))}" fill-rule="evenodd"/>`;
  for (let j = 0; j < 40; j++){ const a = j / 40 * 2 * Math.PI, r = R(52 + (j % 4) * 6); g += `<path class="${lyc('med', on)} lyH" d="M${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}A${f1(r)} ${f1(r)} 0 0 1 ${f1(cx + r * Math.cos(a + 0.2))} ${f1(cy + r * Math.sin(a + 0.2))}"/>`; }
  g += wavyRing(cx, cy, R(45.5), R(1.2), 26, lyc('lei', on) + ' lyE');
  g += `<path class="${lyc('int', on)} lyI" d="${ringD(cx, cy, R(40), R(44.5))}" fill-rule="evenodd"/>`;
  for (let j = 0; j < 16; j++){ const a = j / 16 * 2 * Math.PI; g += `<ellipse class="${lyc('int', on)} lyN" cx="${f1(cx + R(42.2) * Math.cos(a))}" cy="${f1(cy + R(42.2) * Math.sin(a))}" rx="${f1(R(2.6))}" ry="${f1(R(1))}" transform="rotate(${f1(a / R_ + 90)} ${f1(cx + R(42.2) * Math.cos(a))} ${f1(cy + R(42.2) * Math.sin(a))})"/>`; }
  return g; }
const R_ = R;
function vessel(on){
  if (on === 'vei'){
    let g = artery(90, 120, 0.62, 'all');
    g += `<ellipse class="ly lyA" cx="262" cy="120" rx="88" ry="62"/><ellipse class="ly lyM" cx="262" cy="120" rx="70" ry="44"/><ellipse class="ly lyI" cx="262" cy="120" rx="64" ry="38"/><ellipse class="bc" cx="262" cy="120" rx="62" ry="36"/>`;
    g += `<path class="ly lyV2" d="M214 104Q246 112 262 132M310 104Q278 112 262 132"/>`;
    return g + lab(90, 58, 90, 16, LY.art, 'middle') + lab(262, 58, 262, 16, LY.vei, 'middle') + lab(262, 132, 262, 222, LY.val, 'middle') + lab(196, 120, 200, 200, LY.med); }
  const cx = 140, cy = 120; let g = artery(cx, cy, 1, on);
  return g + lab(cx - 10, cy - 4, 14, 16, LY.lum) + labR(cx, cy, 42.2, 300, 40, LY.int) + labR(cx, cy, 45.5, 300, 70, LY.lei) + labR(cx, cy, 62, 300, 100, LY.med)
    + labR(cx, cy, 77, 300, 130, LY.lee) + labR(cx, cy, 90, 300, 162, LY.adv) + lab(cx + 91 * Math.cos(0.2 * 2 * Math.PI), cy + 91 * Math.sin(0.2 * 2 * Math.PI), 300, 200, LY.vv); }
function skin(on){
  const x0 = 10, x1 = 240, yb = x => 100 + 9 * Math.sin((x - 10) / 18);
  const band = (fa, fb, cls) => { let d = ''; for (let x = x0; x <= x1; x += 5) d += (x === x0 ? 'M' : 'L') + x + ' ' + f1(fa(x)); for (let x = x1; x >= x0; x -= 5) d += 'L' + x + ' ' + f1(fb(x)); return `<path class="${cls}" d="${d}Z"/>`; };
  const k = (a, b) => x => a + (b - a) * 0, c = y => () => y;
  let g = '';
  g += band(c(176), c(232), lyc('hyp', on) + ' lyF');
  for (let x = 22; x < x1; x += 22) for (const y of [190, 214]) g += `<circle class="${lyc('hyp', on)} lyFc" cx="${x + (y > 200 ? 11 : 0)}" cy="${y}" r="10"/>`;
  g += band(yb, c(176), lyc('der', on) + ' lyC');
  for (let x = 10 + 18 * 1.5 * Math.PI; x < x1; x += 18 * 2 * Math.PI) g += `<path class="${lyc('der', on)} lyR2" d="M${f1(x - 5)} 130V${f1(yb(x) + 4)}Q${f1(x)} ${f1(yb(x) - 4)} ${f1(x + 5)} ${f1(yb(x) + 4)}V130"/>`;
  g += `<path class="${lyc('der', on)} lyG" d="M200 200c-12 0-12 -10 0 -10s12 -10 0 -10 -12 -10 0 -10V150Q196 120 204 104"/>`;
  g += band(x => yb(x) - 9, yb, lyc('bas', on) + ' lyB');
  for (let x = x0 + 4; x < x1; x += 7) g += `<ellipse class="${lyc('bas', on)} lyN" cx="${x}" cy="${f1(yb(x) - 4.5)}" rx="2" ry="3"/>`;
  g += band(c(54), x => yb(x) - 9, lyc('epi', on) + ' lyS2');
  for (let x = x0 + 8; x < x1; x += 14) for (let y = 62; y < 92; y += 12) if (y < yb(x) - 12) g += `<circle class="${lyc('epi', on)} lyS3" cx="${x + (y % 24 ? 7 : 0)}" cy="${y}" r="5.5"/>`;
  g += band(c(42), c(54), lyc('gra', on) + ' lyGr');
  for (let x = x0 + 8; x < x1; x += 16) g += `<ellipse class="${lyc('gra', on)} lyS3" cx="${x}" cy="48" rx="7" ry="3"/><circle class="${lyc('gra', on)} lyK" cx="${x - 2}" cy="48" r="1"/><circle class="${lyc('gra', on)} lyK" cx="${x + 3}" cy="47" r="1"/>`;
  g += band(c(36), c(42), lyc('cla', on) + ' lyL');
  g += band(c(12), c(36), lyc('cor', on) + ' lyK2');
  for (let y = 15; y < 36; y += 4) g += `<path class="${lyc('cor', on)} lyH" d="M${x0 + (y % 8 ? 4 : 12)} ${y}H${x1 - 6}" stroke-dasharray="${18} ${4}"/>`;
  g += `<path class="ly lyG" d="M204 104Q212 80 200 60Q190 40 204 12"/>`;
  return g + lab(x1, 24, 252, 20, LY.cor, 'start') + lab(x1, 39, 252, 42, LY.cla, 'start') + lab(x1, 48, 252, 62, LY.gra, 'start') + lab(x1, 74, 252, 84, LY.epi, 'start')
    + lab(x1, yb(x1) - 4, 252, 106, LY.bas, 'start') + lab(x1, 140, 252, 136, LY.der, 'start') + lab(10 + 18 * 1.5 * Math.PI, 112, 70, 150, LY.pap) + lab(200, 186, 252, 170, LY.sud, 'start') + lab(x1, 205, 252, 206, LY.hyp, 'start'); }
// label for a ring of radius r: the leader starts on the right side of the ring at the label's height (no crossing lines)
const labR = (cx, cy, r, tx, ty, t) => { const dy = Math.max(-0.85 * r, Math.min(0.85 * r, ty - cy)); return lab(cx + Math.sqrt(r * r - dy * dy), cy + dy, tx, ty, t); };
const lay = (fn, ids) => Object.fromEntries(ids.map(i => [i, () => fn(i)]));
const LAYERS = {gitwall: lay(gitwall, ['all', 'muq', 'smq', 'mus', 'ser']), vessel: lay(vessel, ['all', 'int', 'lei', 'med', 'lee', 'adv', 'vei']), skin: lay(skin, ['all', 'hyp', 'der', 'bas', 'epi', 'gra', 'cla', 'cor'])};
const DRAW = {mitosis: DIV, meiosis: MEI, embryo: EMB, ...LAYERS};

const svgOf = (set, id, opt = {}) => { const f = DRAW[set]?.[id]; if (!f) return '';
  return `<svg viewBox="0 0 ${W} ${H}" class="stsvg${opt.nolab ? ' nolab' : ''}" role="img" aria-label="${esc(opt.aria || '')}">${f()}</svg>`; };

const UI = {prev: L('← Précédente', '← Previous', '← Zurück'), next: L('Suivante →', 'Next →', 'Weiter →'), hide: L('Masquer les légendes', 'Hide labels', 'Beschriftung ausblenden'),
  step: L('Étape', 'Stage', 'Stadium')};

function mount(el, b, lang){
  LANG = lang || 'fr';
  const set = b.data; if (!set){ el.textContent = ''; return; }
  let st = set.stages; const ids = st.map(s => s.id);
  const a = b.from ? ids.indexOf(b.from) : 0, z = b.to ? ids.indexOf(b.to) : st.length - 1; st = st.slice(a, z + 1);
  let i = Math.max(0, b.init ? st.findIndex(s => s.id === b.init) : 0), nolab = false;
  const draw = () => {
    const s = st[i];
    el.querySelector('.stpic').innerHTML = svgOf(b.set, s.id, {nolab, aria: tr(s.t)});
    el.querySelector('.sthd').innerHTML = `<span class="mps">${esc(tr(UI.step))} ${i + 1} / ${st.length}</span>${s.d ? ` <span class="stday">${esc(s.d)}</span>` : ''} <b>${esc(tr(s.t))}</b>`;
    el.querySelector('.sttx').textContent = tr(s.s);
    el.querySelector('.strd').innerHTML = (s.r || []).map(([k, v]) => `<div><span>${esc(tr(k))}</span><b>${esc(tr(v))}</b></div>`).join('');
    el.querySelector('input[type=range]').value = i;
    el.querySelectorAll('.stdots button').forEach((x, k) => x.classList.toggle('on', k === i));
    el.querySelector('[data-mv="-1"]').disabled = i === 0; el.querySelector('[data-mv="1"]').disabled = i === st.length - 1;
  };
  el.innerHTML = `<div class="stpic"></div><div class="stdots">${st.map((s, k) => `<button type="button" data-k="${k}" title="${esc(tr(s.t))}">${s.d ? esc(s.d) : k + 1}</button>`).join('')}</div>
    <input type="range" min="0" max="${st.length - 1}" step="1" value="${i}" aria-label="${esc(tr(set.title))}">
    <p class="sthd"></p><p class="sttx"></p><div class="gread strd"></div>
    <div class="mpb"><button type="button" class="btn" data-mv="-1">${esc(tr(UI.prev))}</button><label class="small sthide"><input type="checkbox"> ${esc(tr(UI.hide))}</label><button type="button" class="btn p" data-mv="1">${esc(tr(UI.next))}</button></div>
    ${set.note ? `<p class="small muted">${esc(tr(set.note))}</p>` : ''}`;
  el.querySelector('input[type=range]').oninput = e => { i = +e.target.value; draw(); };
  el.querySelectorAll('[data-mv]').forEach(x => x.onclick = () => { i = Math.max(0, Math.min(st.length - 1, i + +x.dataset.mv)); draw(); });
  el.querySelectorAll('.stdots button').forEach(x => x.onclick = () => { i = +x.dataset.k; draw(); });
  el.querySelector('.sthide input').onchange = e => { nolab = e.target.checked; draw(); };
  el.tabIndex = 0;
  el.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ i = Math.max(0, Math.min(st.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1))); draw(); e.preventDefault(); } };
  draw();
}
// picture for a question: no labels (they would give the answer away)
const pic = (set, id, lang) => { LANG = lang || 'fr'; return svgOf(set, id, {nolab: true}); };
window.LStages = {mount, pic, has: (set, id) => !!DRAW[set]?.[id]};
})();
