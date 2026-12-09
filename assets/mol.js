/* LASO — molecule drawings for the `mol` chapter block and the "which molecule?" drill.
   SMILES → skeletal formula with SmilesDrawer (MIT, assets/vendor, loaded on first use);
   Fischer and Haworth projections are drawn here from their small descriptions. Colours follow the app theme. */
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let libP = null;
const lib = () => libP ||= new Promise((ok, no) => {
  if (window.SmilesDrawer) return ok(window.SmilesDrawer);
  const s = document.createElement('script'); s.src = 'assets/vendor/smiles-drawer.min.js';
  s.onload = () => ok(window.SmilesDrawer); s.onerror = no; document.head.append(s);
});
// resolve the theme's colours (CSS variables may use light-dark())
function colours(){
  const probe = document.createElement('span'); document.body.append(probe);
  const get = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
  const c = {ink: get('--ink'), muted: get('--muted'), no: get('--no'), pen: get('--pen'), warn: get('--warn'), ok: get('--ok'), vio: get('--vio')};
  probe.remove(); return c;
}
const theme = c => ({laso: {C: c.ink, O: c.no, N: c.pen, P: c.warn, S: c.warn, H: c.muted, F: c.ok, CL: c.ok, BR: c.warn, I: c.vio, B: c.warn, SI: c.warn, BACKGROUND: 'transparent'}});
const hasO = t => /O/.test(t) && !/^H$/.test(t);

function fischer(f, c){
  const rows = f.rows, W = 170, top = 26, step = 36, y0 = top + 24, yb = y0 + rows.length * step;
  let g = `<line x1="85" y1="${top + 8}" x2="85" y2="${yb - 14}" stroke="${c.ink}" stroke-width="2"/>`;
  g += `<text x="85" y="${top}" text-anchor="middle" font-weight="700" fill="${c.ink}">${esc(f.top)}</text>`;
  rows.forEach((r, i) => {
    const y = y0 + i * step;
    if (typeof r === 'string'){ g += `<rect x="62" y="${y - 12}" width="46" height="22" rx="4" fill="var(--card, #fff)"/><text x="85" y="${y + 5}" text-anchor="middle" font-weight="700" fill="${hasO(r) ? c.no : c.ink}">${esc(r)}</text>`; return; }
    g += `<line x1="45" y1="${y}" x2="125" y2="${y}" stroke="${c.ink}" stroke-width="2"/>`;
    g += `<text x="40" y="${y + 5}" text-anchor="end" fill="${hasO(r[0]) ? c.no : c.ink}">${esc(r[0])}</text><text x="130" y="${y + 5}" fill="${hasO(r[1]) ? c.no : c.ink}">${esc(r[1])}</text>`;
    g += `<text x="89" y="${y - 5}" font-size="10" fill="${c.muted}">C${i + 2}</text>`;
  });
  g += `<text x="85" y="${yb + 4}" text-anchor="middle" font-weight="700" fill="${c.ink}">${esc(f.bottom)}</text>`;
  return `<svg viewBox="0 0 ${W} ${yb + 14}" font-family="var(--fb), sans-serif" font-size="15" role="img">${g}</svg>`;
}

function haworth(h, c){
  // ring corners: anomeric carbon on the right, ring O at the back right; front edges drawn thick
  const py = h.ring === 'pyranose';
  const P = py ? {O: [150, 66], C: [[182, 96], [150, 124], [86, 124], [54, 96], [86, 66]]}
               : {O: [118, 58], C: [[172, 92], [146, 126], [90, 126], [64, 92]]};
  const pts = [P.O, ...P.C], n = pts.length;
  let g = '';
  for (let i = 0; i < n; i++){
    const a = pts[i], b = pts[(i + 1) % n];
    const front = (i >= 1 && i <= n - 2 && (a[1] >= 92 && b[1] >= 92));
    g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c.ink}" stroke-width="${front ? 5 : 2}" stroke-linecap="round"/>`;
  }
  g += `<circle cx="${P.O[0]}" cy="${P.O[1]}" r="10" fill="var(--card, #fff)"/><text x="${P.O[0]}" y="${P.O[1] + 5}" text-anchor="middle" font-weight="700" fill="${c.no}">O</text>`;
  const cx = pts.reduce((t, p) => t + p[0], 0) / n, cy = pts.reduce((t, p) => t + p[1], 0) / n;
  h.subs.forEach(([up, dn], i) => {
    const [x, y] = P.C[i], back = y < 80;
    const stick = (lab, dir) => { const y2 = y + dir * 26;
      return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y2}" stroke="${c.ink}" stroke-width="1.6"/><text x="${x}" y="${dir < 0 ? y2 - 5 : y2 + 15}" text-anchor="middle" fill="${hasO(lab) ? c.no : c.ink}">${esc(lab)}</text>`; };
    // a back carbon's downward H would point into the ring and hide the front labels: omitted, as in most textbooks
    g += stick(up, -1) + (back && dn === 'H' ? '' : stick(dn, 1));
    const last = h.subs.length - 1, end = i === 0 || i === last, d = Math.hypot(cx - x, cy - y) || 1;
    // ring numbers: inside the ring for the front/back carbons, just below the corner for the two side carbons
    const nx = end ? x + (i === 0 ? -9 : 9) : x + (cx - x) / d * 14, ny = end ? y + 15 : y + (cy - y) / d * 14;
    g += `<text x="${nx.toFixed(1)}" y="${(ny + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" fill="${c.muted}">${(h.c1 || 1) + i}</text>`;
  });
  return `<svg viewBox="20 6 196 160" font-family="var(--fb), sans-serif" font-size="14" role="img">${g}</svg>`;
}

// draw one molecule into an element; returns a promise
async function draw(el, m){
  const c = colours();
  if (m.fischer){ el.innerHTML = fischer(m.fischer, c); return; }
  if (m.haworth){ el.innerHTML = haworth(m.haworth, c); return; }
  if (!m.smiles) return;
  el.innerHTML = '<svg></svg>';
  try {
    const SD = await lib(); const svg = el.firstChild;
    await new Promise((ok, no) => SD.parse(m.smiles, tree => {
      new SD.SvgDrawer({width: 260, height: 190, themes: theme(c), bondThickness: 1.3, fontFamily: getComputedStyle(document.body).fontFamily || 'sans-serif', compactDrawing: false, padding: 8}).draw(tree, svg, 'laso');
      svg.removeAttribute('width'); svg.removeAttribute('height'); svg.style.width = svg.style.height = '';
      svg.setAttribute('role', 'img'); ok();
    }, no));
  } catch (e) { el.innerHTML = `<code class="small">${esc(m.smiles)}</code>`; }
}
window.LMol = {draw};
})();
