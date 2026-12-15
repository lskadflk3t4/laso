/* LASO — 3D molecule viewer (block {"t":"mol3d","m":id}; texts and views in content/mol3d.json, attached by the build as
   block.data). The viewer (3Dmol.js) and the structures are in the optional pack "mol3d" (packs/mol3d/, see LPacks):
   nothing is loaded until the reader taps "Show in 3D". Plain JS, WebGL. */
(() => {
const L = (fr, en, de) => ({fr, en, de});
let LANG = 'fr';
const tr = o => o == null ? '' : (typeof o === 'string' ? o : (o[LANG] || o.fr || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const U = {
  open: L('Afficher en 3D', 'Show in 3D', 'In 3D zeigen'), pack: L('pack « Molécules 3D »', '“3D molecules” pack', 'Paket „3D-Moleküle“'),
  once: L('téléchargé une fois, puis hors ligne', 'downloaded once, then offline', 'einmal geladen, dann offline'),
  load: L('Chargement…', 'Loading…', 'Wird geladen…'), spin: L('Rotation', 'Spin', 'Drehen'), reset: L('Recentrer', 'Re-centre', 'Zentrieren'),
  off: L('Le modèle 3D n’est pas encore téléchargé : connecte-toi une fois, ou télécharge le pack depuis l’accueil.', 'The 3D model is not downloaded yet: go online once, or download the pack from the home page.', 'Das 3D-Modell ist noch nicht geladen: Geh einmal online oder lade das Paket auf der Startseite.'),
  nogl: L('Ton navigateur ne peut pas afficher la 3D (WebGL désactivé).', 'Your browser cannot show 3D (WebGL is off).', 'Dein Browser kann kein 3D anzeigen (WebGL aus).'),
  hint: L('Un doigt : tourner · deux doigts : zoomer et déplacer.', 'One finger: rotate · two fingers: zoom and move.', 'Ein Finger: drehen · zwei Finger: zoomen und verschieben.'),
  src: L('Source', 'Source', 'Quelle'),
};
const HYD = ['ALA', 'VAL', 'LEU', 'ILE', 'PHE', 'MET', 'TRP', 'PRO', 'TYR'];
const NAMES = {glc: ['β-D-glucose', 'α-D-glucose'], ala: ['L-Ala', 'D-Ala']};
const DARK = () => matchMedia('(prefers-color-scheme: dark)').matches || document.documentElement.dataset.theme === 'dark';

function mount(el, b, lang){
  LANG = lang || 'fr';
  const m = b.data; if (!m){ el.textContent = ''; return; }
  el.innerHTML = `<div class="m3stage"><button class="btn p m3go">◈ ${esc(tr(U.open))}</button><p class="small muted m3sz"></p></div>
    <div class="m3views"></div><p class="small muted">${esc(tr(U.src))} : ${esc(tr(m.src))}</p>`;
  if (window.LPacks) LPacks.status('mol3d').then(s => { if (s.have < s.n) LPacks.size('mol3d').then(by => { const z = el.querySelector('.m3sz'); if (z) z.textContent = `${tr(U.pack)} · ${LPacks.mb(by)} · ${tr(U.once)}`; }); });
  el.querySelector('.m3go').onclick = () => open(el, b, m);
}

async function open(el, b, m){
  const stage = el.querySelector('.m3stage'); stage.innerHTML = `<p class="small muted">${esc(tr(U.load))}</p>`;
  const base = 'packs/mol3d/';
  let data;
  try { await LPacks.script('mol3d', base + '3Dmol-min.js'); data = await LPacks.text('mol3d', base + m.file); }
  catch (e){ stage.innerHTML = `<p class="small">${esc(tr(U.off))}</p>`; return; }
  stage.innerHTML = `<div class="m3v"></div>`;
  const box = stage.querySelector('.m3v');
  let v;
  try { v = $3Dmol.createViewer(box, {backgroundColor: DARK() ? '#15171c' : 'white', antialias: true}); }
  catch (e){ stage.innerHTML = `<p class="small">${esc(tr(U.nogl))}</p>`; return; }
  if (m.fmt === 'sdf') v.addModels(data, 'sdf'); else v.addModel(data, m.fmt);
  let cur = 0, spinning = false;
  const views = m.views;
  const show = k => {
    cur = k; const w = views[k];
    v.removeAllLabels(); v.removeAllSurfaces(); v.removeAllShapes(); v.setStyle({}, {});
    for (const [sel, st] of w.st) v.addStyle(sel, st);
    if (w.surf){ const s = w.surf, sel = s.sel || {hetflag: false};
      if (s.hydro){ v.addSurface($3Dmol.SurfaceType.VDW, {opacity: s.opacity, color: 'white'}, {...sel, resn: HYD, invert: true}, sel);
        v.addSurface($3Dmol.SurfaceType.VDW, {opacity: s.opacity, color: 'orange'}, {...sel, resn: HYD}, sel); }
      else v.addSurface($3Dmol.SurfaceType.VDW, {opacity: s.opacity, ...(s.colorscheme ? {colorscheme: s.colorscheme} : {color: s.color || 'white'})}, sel); }
    const fg = DARK() ? 'white' : 'black', bg = DARK() ? '#15171c' : 'white';
    for (const [sel, t] of (w.lab || [])){ const a = v.selectedAtoms(sel)[0]; if (a) v.addLabel(tr(t), {position: {x: a.x, y: a.y, z: a.z}, fontSize: 13, fontColor: fg, backgroundColor: bg, backgroundOpacity: 0.75, borderThickness: 0, inFront: true}); }
    if (w.molab){ const names = NAMES[b.m] || [];
      for (let i = 0; i < (names.length || 1); i++){ const at = v.selectedAtoms({model: i}); if (!at.length || !names[i]) continue;
        const cx = at.reduce((s, a) => s + a.x, 0) / at.length, ty = Math.max(...at.map(a => a.y)), cz = at.reduce((s, a) => s + a.z, 0) / at.length;
        v.addLabel(names[i], {position: {x: cx, y: ty + 1.6, z: cz}, fontSize: 14, fontColor: fg, backgroundColor: bg, backgroundOpacity: 0.8, borderThickness: 0, alignment: 'center'}); } }
    if (w.mirror){ const a0 = v.selectedAtoms({model: 0}), a1 = v.selectedAtoms({model: 1}); if (a0.length && a1.length){
      const x = (Math.max(...a0.map(a => a.x)) + Math.min(...a1.map(a => a.x))) / 2;
      v.addBox({center: {x, y: 0, z: 0}, dimensions: {w: 0.05, h: 8, d: 8}, color: '#7aa7ff', opacity: 0.35}); } }
    if (w.hb) hbonds(v);
    v.zoomTo(w.zoom || {}); if (m.fmt === 'sdf') v.zoom(0.85); v.render();
    el.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', +x.dataset.v === k));
  };
  el.querySelector('.m3views').innerHTML = `<div class="seg">${views.map((w, k) => `<button type="button" data-v="${k}">${esc(tr(w.l))}</button>`).join('')}</div>
    <div class="row m3tools"><button type="button" class="btn" data-sp>⟳ ${esc(tr(U.spin))}</button><button type="button" class="btn" data-rs>⌖ ${esc(tr(U.reset))}</button><span class="small muted">${esc(tr(U.hint))}</span></div>`;
  el.querySelectorAll('[data-v]').forEach(x => x.onclick = () => show(+x.dataset.v));
  el.querySelector('[data-sp]').onclick = e => { spinning = !spinning; v.spin(spinning ? 'y' : false); e.currentTarget.classList.toggle('on', spinning); };
  el.querySelector('[data-rs]').onclick = () => { v.zoomTo(views[cur].zoom || {}); v.render(); };
  show(0);
}
// backbone hydrogen bonds O(i)…N(j), |i − j| ≥ 3, N–O < 3.3 Å: dashed yellow lines
function hbonds(v){
  const N = v.selectedAtoms({atom: 'N'}), O = v.selectedAtoms({atom: 'O'});
  for (const o of O) for (const n of N){ if (Math.abs(n.resi - o.resi) < 3 || n.chain !== o.chain) continue;
    const d = Math.hypot(n.x - o.x, n.y - o.y, n.z - o.z);
    if (d < 3.3) v.addCylinder({start: {x: o.x, y: o.y, z: o.z}, end: {x: n.x, y: n.y, z: n.z}, radius: 0.06, color: '#e0b400', dashed: true, fromCap: 1, toCap: 1}); }
}
window.LMol3D = {mount};
})();
