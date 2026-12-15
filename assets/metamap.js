/* LASO — interactive metabolic maps (chapter block {"t":"map","path":"glyco|krebs|box|uree|overview"}).
   The build attaches the pathway (from content/metamap.json, written by tools/metamap_spec.py) as block.data.
   Tap an enzyme for its reaction, cofactors, reversibility, regulation and location; step through the pathway;
   quiz modes hide the enzymes or the metabolites until tapped. Plain JS, no dependencies, works offline. */
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const tr = (o, l) => o == null ? '' : (typeof o === 'string' ? o : (o[l] || o.fr || ''));
const UI = {
  fr: {all: 'Tout voir', qe: 'Quiz : enzymes', qm: 'Quiz : molécules', enz: 'Enzyme', co: 'Cofacteurs', rev: 'Réversibilité', revY: 'réversible (proche de l’équilibre)', revN: 'irréversible', act: 'Activée par', inh: 'Inhibée par', where: 'Lieu', step: 'Étape', prev: '← Précédente', next: 'Suivante →', tap: 'Touche une enzyme (pastille) ou une molécule.', key: 'étape régulée', open: 'Ouvrir la carte détaillée →', quizHint: 'Touche un « ? » pour le révéler.', found: 'révélés', x2: '×2 par glucose', met: 'Molécule', inSteps: 'Intervient dans'},
  en: {all: 'Show all', qe: 'Quiz: enzymes', qm: 'Quiz: molecules', enz: 'Enzyme', co: 'Cofactors', rev: 'Reversibility', revY: 'reversible (near equilibrium)', revN: 'irreversible', act: 'Activated by', inh: 'Inhibited by', where: 'Location', step: 'Step', prev: '← Previous', next: 'Next →', tap: 'Tap an enzyme (pill) or a molecule.', key: 'regulated step', open: 'Open the detailed map →', quizHint: 'Tap a “?” to reveal it.', found: 'revealed', x2: '×2 per glucose', met: 'Molecule', inSteps: 'Takes part in'},
  de: {all: 'Alles zeigen', qe: 'Quiz: Enzyme', qm: 'Quiz: Moleküle', enz: 'Enzym', co: 'Cofaktoren', rev: 'Reversibilität', revY: 'reversibel (nahe am Gleichgewicht)', revN: 'irreversibel', act: 'Aktiviert durch', inh: 'Gehemmt durch', where: 'Ort', step: 'Schritt', prev: '← Zurück', next: 'Weiter →', tap: 'Tippe auf ein Enzym (Plakette) oder ein Molekül.', key: 'regulierter Schritt', open: 'Detailkarte öffnen →', quizHint: 'Tippe auf ein „?“, um es aufzudecken.', found: 'aufgedeckt', x2: '×2 pro Glucose', met: 'Molekül', inSteps: 'Beteiligt an'},
};
const NH = 32, FS = 13, PFS = 12, CFS = 10.5, cw = (s, f) => String(s).length * f * 0.56;   // rough text width
// point where the segment from the centre of box a towards (tx, ty) leaves the box
function edge(n, tx, ty, pad = 3){
  const dx = tx - n.x, dy = ty - n.y, hw = n.w / 2 + pad, hh = NH / 2 + pad;
  if (!dx && !dy) return [n.x, n.y];
  const s = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
  return [n.x + dx * s, n.y + dy * s];
}
const head = (x, y, ux, uy, s = 7) => `M${x},${y} L${x - ux * s - uy * s * 0.55},${y - uy * s + ux * s * 0.55} L${x - ux * s + uy * s * 0.55},${y - uy * s - ux * s * 0.55}Z`;

function geometry(m){
  // arrows of every step and where its pill / cofactor note go
  const G = [];
  for (const [i, s] of m.steps.entries()){
    const lines = [];
    for (const f of s.from) for (const t of s.to){
      const a = m.mets[f], b = m.mets[t]; if (!a || !b) continue;
      const [x1, y1] = edge(a, b.x, b.y), [x2, y2] = edge(b, a.x, a.y);
      lines.push({x1, y1, x2, y2, f, t});
    }
    const L0 = lines[0]; if (!L0) continue;
    const mx = (L0.x1 + L0.x2) / 2, my = (L0.y1 + L0.y2) / 2, dx = L0.x2 - L0.x1, dy = L0.y2 - L0.y1, len = Math.hypot(dx, dy) || 1;
    let px, py, pa, cx, cy, ca;
    const onRing = m.center && m.ring?.includes(s.from[0]) && m.ring.includes(s.to[0]);
    if (s.pill === 'above' || (Math.abs(dx) > Math.abs(dy) * 1.6 && !onRing)){
      [px, py, pa, cx, cy, ca] = [mx, my - 9, 'middle', mx, my + 15, 'middle'];
    } else if (m.center && m.ring?.includes(s.from[0]) && m.ring.includes(s.to[0])){   // ring steps: pill outside, note inside
      let ox = mx - m.center[0], oy = my - m.center[1]; const ol = Math.hypot(ox, oy) || 1; ox /= ol; oy /= ol;
      const anc = v => v > 0.3 ? 'start' : v < -0.3 ? 'end' : 'middle';
      [px, py, pa] = [mx + ox * 16, my + oy * 16 + 4, anc(ox)];
      [cx, cy, ca] = [mx - ox * 16, my - oy * 16 + 4, anc(-ox)];
    } else {               // vertical-ish: pill on the right, note on the left (or under the pill if it would not fit)
      const nx = dy / len >= 0 ? 1 : -1;
      [px, py, pa] = [mx + 12 * nx, my + 4, nx > 0 ? 'start' : 'end'];
      [cx, cy, ca] = [mx - 12 * nx, my + 4, nx > 0 ? 'end' : 'start'];
      const co = tr(s.co, 'fr');
      if (co && ca === 'end' && cx - cw(co, CFS) < 2){ [cx, cy, ca] = [px + 4, py + 15, 'start']; py -= 4; }
    }
    if (s.pp) [px, py, pa] = s.pp;     // fixed positions from the spec win
    if (s.cp) [cx, cy, ca] = s.cp;
    G.push({i, s, lines, px, py, pa, cx, cy, ca});
  }
  return G;
}

function mount(el, b, lang, opt = {}){
  const m = b.data; if (!m){ el.textContent = ''; return; }
  const U = UI[lang] || UI.fr, T = o => tr(o, lang);
  const st = {mode: 'all', sel: null, met: null, shown: new Set()};
  const G = geometry(m);
  const draw = () => {
    const [W, H] = m.vb;
    let g = '';
    for (const z of m.zones || []) g += `<rect class="mz" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="10"/><text class="mzl" x="${z.x + 8}" y="${z.y + 15}">${esc(T(z.label))}</text>`;
    for (const lp of m.loops || []){
      const a = m.mets[lp.from], c = m.mets[lp.to], xr = Math.max(a.x + a.w / 2, c.x + c.w / 2) + 70;
      const x1 = a.x + a.w / 2 + 3, x2 = c.x + c.w / 2 + 3;
      g += `<path class="ml" d="M${x1},${a.y} C${xr},${a.y} ${xr},${c.y} ${x2 + 6},${c.y}"/><path class="mlh" d="${head(x2 + 2, c.y, -1, 0)}"/>`;
      const lx = xr - 14, ly = (a.y + c.y) / 2;   // label written along the loop
      g += `<text class="mll" transform="translate(${lx} ${ly}) rotate(90)" text-anchor="middle" dy="-4">${esc(T(lp.label))}</text>`;
    }
    for (const q of G){
      const on = st.sel === q.i, cls = `ma${q.s.key ? ' key' : ''}${on ? ' on' : ''}`;
      for (const L of q.lines){
        const dx = L.x2 - L.x1, dy = L.y2 - L.y1, ln = Math.hypot(dx, dy) || 1, ux = dx / ln, uy = dy / ln;
        g += `<line class="${cls}" x1="${L.x1}" y1="${L.y1}" x2="${L.x2 - ux * 5}" y2="${L.y2 - uy * 5}"/><path class="${cls} mh" d="${head(L.x2, L.y2, ux, uy)}"/>`;
        if (q.s.rev) g += `<path class="${cls} mh" d="${head(L.x1, L.y1, -ux, -uy)}"/>`;
      }
    }
    for (const [k, n] of Object.entries(m.mets)){
      const hid = st.mode === 'qm' && !st.shown.has('m:' + k), on = st.met === k;
      const t = hid ? '?' : T(n.t), fs = Math.min(FS, (n.w - 10) / (String(t).length * 0.56));
      g += `<g class="mn${n.path ? ' link' : ''}${hid ? ' hid' : ''}${on ? ' on' : ''}" data-m="${esc(k)}" role="button" tabindex="0" aria-label="${esc(hid ? '?' : T(n.full))}">
        <rect x="${n.x - n.w / 2}" y="${n.y - NH / 2}" width="${n.w}" height="${NH}" rx="${n.path ? 16 : 8}"/><text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-size="${fs.toFixed(1)}">${esc(t)}</text></g>`;
    }
    for (const q of G){
      const s = q.s, hid = st.mode === 'qe' && !st.shown.has('s:' + q.i), on = st.sel === q.i;
      const t = hid ? '?' : T(s.enz) + (s.x2 ? ' ×2' : ''), w = cw(t, PFS) + 14;
      const x0 = q.pa === 'start' ? q.px : q.pa === 'end' ? q.px - w : q.px - w / 2;
      g += `<g class="mp${s.key ? ' key' : ''}${hid ? ' hid' : ''}${on ? ' on' : ''}" data-s="${q.i}" role="button" tabindex="0" aria-label="${esc(hid ? '?' : T(s.full))}">
        <rect x="${x0}" y="${q.py - 13}" width="${w}" height="19" rx="9.5"/><text x="${x0 + w / 2}" y="${q.py + 0.5}" text-anchor="middle" font-size="${PFS}">${esc(t)}</text></g>`;
      if (s.co && !(st.mode === 'qe' && hid)) g += `<text class="mc" x="${q.cx}" y="${q.cy}" text-anchor="${q.ca}" font-size="${CFS}">${esc(T(s.co))}</text>`;
    }
    el.querySelector('.mmsvg').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T(m.title))}">${g}</svg>`;
    panel();
  };
  const row = (k, v) => v ? `<div><span>${esc(k)}</span><b>${v}</b></div>` : '';
  const names = ks => ks.map(k => esc(T(m.mets[k]?.full))).join(' + ');
  const panel = () => {
    const p = el.querySelector('.mmp'); let h = '';
    const nQ = st.mode === 'qe' ? G.length : st.mode === 'qm' ? Object.keys(m.mets).length : 0;
    const nF = [...st.shown].filter(x => x[0] === (st.mode === 'qe' ? 's' : 'm')).length;
    if (st.sel != null){
      const s = m.steps[st.sel], i = G.findIndex(q => q.i === st.sel);
      if (m.overview){
        const path = s.path || m.mets[s.to[0]]?.path, href = path && opt.href ? opt.href(path) : null;
        h = `<p class="mpt"><b>${esc(T(s.enz))}</b> · ${names(s.from)} → ${names(s.to)}</p><p>${esc(T(s.full))}${s.co ? ` (${esc(T(s.co))})` : ''}</p>${href ? `<p><a href="${esc(href)}">${esc(U.open)}</a></p>` : ''}`;
      } else {
        h = `<p class="mpt"><span class="mps">${esc(U.step)} ${i + 1} / ${G.length}</span>${s.key ? ` <span class="mpk">● ${esc(U.key)}</span>` : ''}</p>
          <p class="mpr">${names(s.from)} ${s.rev ? '⇄' : '→'} ${names(s.to)}</p>
          <div class="mpg">${row(U.enz, esc(T(s.full)))}${row(U.co, s.co ? esc(T(s.co)) + (s.x2 ? ` · ${esc(U.x2)}` : '') : (s.x2 ? esc(U.x2) : ''))}
          ${row(U.rev, esc(s.rev ? U.revY : U.revN) + (s.dg ? ` · ΔG ≈ ${esc(lang === 'en' ? s.dg : s.dg)} kJ/mol` : ''))}${row(U.act, s.act ? esc(T(s.act)) : '')}${row(U.inh, s.inh ? esc(T(s.inh)) : '')}${row(U.where, s.where ? esc(T(s.where)) : '')}</div>
          ${s.note ? `<p class="mpn">${esc(T(s.note))}</p>` : ''}
          <div class="mpb"><button type="button" class="btn" data-mv="-1" ${i <= 0 ? 'disabled' : ''}>${esc(U.prev)}</button><button type="button" class="btn p" data-mv="1" ${i >= G.length - 1 ? 'disabled' : ''}>${esc(U.next)}</button></div>`;
      }
    } else if (st.met){
      const n = m.mets[st.met], used = G.filter(q => q.s.from.includes(st.met) || q.s.to.includes(st.met)).map(q => esc(T(q.s.enz)));
      const href = n.path && opt.href ? opt.href(n.path) : null;
      h = `<p class="mpr">${esc(T(n.full))}</p>${used.length && !m.overview ? `<div class="mpg">${row(U.inSteps, used.join(', '))}</div>` : ''}${href ? `<p><a href="${esc(href)}">${esc(U.open)}</a></p>` : ''}`;
    } else h = `<p class="mpn">${esc(T(m.sum))}</p><p class="small muted">${esc(st.mode === 'all' ? U.tap : U.quizHint)}</p>`;
    if (nQ) h = `<p class="small muted mpq">${nF} / ${nQ} ${esc(U.found)}</p>` + h;
    p.innerHTML = h;
  };
  el.innerHTML = `${m.overview ? '' : `<div class="seg mmseg">${['all', 'qe', 'qm'].map(k => `<button type="button" data-mode="${k}" class="${k === st.mode ? 'on' : ''}">${esc(U[k])}</button>`).join('')}</div>`}
    <div class="mmsvg"></div><div class="mmp" aria-live="polite"></div>`;
  const pick = t => {
    const sEl = t.closest('.mp'), mEl = t.closest('.mn');
    if (sEl){ const i = +sEl.dataset.s; if (st.mode === 'qe' && !st.shown.has('s:' + i)) st.shown.add('s:' + i); st.sel = i; st.met = null; draw(); return true; }
    if (mEl){ const k = mEl.dataset.m; if (st.mode === 'qm' && !st.shown.has('m:' + k)) st.shown.add('m:' + k); st.met = k; st.sel = null;
      if (m.overview && m.mets[k].path && !st.shown.has('x')){ /* overview boxes just describe and link */ } draw(); return true; }
    return false;
  };
  el.addEventListener('click', e => {
    const md = e.target.closest('[data-mode]');
    if (md){ st.mode = md.dataset.mode; st.shown.clear(); st.sel = st.met = null; el.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x === md)); draw(); return; }
    const mv = e.target.closest('[data-mv]');
    if (mv){ const i = G.findIndex(q => q.i === st.sel) + +mv.dataset.mv; if (G[i]){ st.sel = G[i].i; if (st.mode === 'qe') st.shown.add('s:' + st.sel); draw(); } return; }
    pick(e.target);
  });
  el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.mp, .mn')){ e.preventDefault(); pick(e.target); } });
  draw();
}
window.LMap = {mount};
})();
