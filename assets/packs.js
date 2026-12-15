/* LASO — optional download packs (data/packs.json, written by tools/build.py). Pack files are not in the main offline
   bundle: they are fetched when first used, or all at once from the "Packs" panel, and kept in their own cache
   (lasopack-<name>-<version>), which the service worker also reads. Plain JS, offline-first. */
(() => {
const L = (fr, en, de) => ({fr, en, de});
let LANG = 'fr', INFO = null;
const tr = o => o == null ? '' : (typeof o === 'string' ? o : (o[LANG] || o.fr || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const mb = b => new Intl.NumberFormat(LANG, {maximumFractionDigits: 1}).format(b / 1048576) + (LANG === 'fr' ? ' Mo' : ' MB');
const U = {
  title: L('Packs à télécharger', 'Download packs', 'Download-Pakete'),
  intro: L('Contenus en plus, téléchargés seulement si tu les veux. Une fois téléchargés, ils marchent hors ligne. Sans téléchargement, ils s’ouvrent quand même avec une connexion.',
           'Extra content, downloaded only if you want it. Once downloaded, it works offline. Without downloading, it still opens when you are online.',
           'Zusätzliche Inhalte, nur auf Wunsch geladen. Einmal geladen, funktionieren sie offline. Ohne Download öffnen sie sich trotzdem, wenn du online bist.'),
  get: L('Télécharger', 'Download', 'Herunterladen'), del: L('Supprimer', 'Remove', 'Entfernen'), ok: L('Hors ligne ✓', 'Offline ✓', 'Offline ✓'),
  part: L('Partiel', 'Partial', 'Teilweise'), err: L('Échec du téléchargement — réessaie avec une connexion.', 'Download failed — try again when online.', 'Download fehlgeschlagen — versuche es online erneut.'),
};
async function info(){ if (INFO) return INFO; try { INFO = await (await fetch('data/packs.json')).json(); } catch (e){ INFO = {}; } return INFO; }
const cname = (n, p) => `lasopack-${n}-${p.version}`;
async function status(name){ const I = await info(), p = I[name]; if (!p || !('caches' in self)) return {have: 0, n: p ? p.files.length : 0};
  const c = await caches.open(cname(name, p)); let have = 0; for (const f of p.files) if (await c.match(f)) have++; return {have, n: p.files.length}; }
async function download(name, prog){ const I = await info(), p = I[name], c = await caches.open(cname(name, p)); let k = 0;
  for (const f of p.files){ if (!(await c.match(f))){ const r = await fetch(f, {cache: 'reload'}); if (!r.ok) throw new Error(f); await c.put(f, r); } prog && prog(++k / p.files.length); }
  for (const key of await caches.keys()) if (key.startsWith(`lasopack-${name}-`) && key !== cname(name, p)) await caches.delete(key); }
async function remove(name){ for (const key of await caches.keys()) if (key.startsWith(`lasopack-${name}-`)) await caches.delete(key); }
// a pack file as text or script: from the pack cache if it is there, otherwise from the network (the service worker then keeps it)
async function text(name, f){ const I = await info(), p = I[name];
  if (p && 'caches' in self){ const hit = await (await caches.open(cname(name, p))).match(f); if (hit) return hit.text(); }
  const r = await fetch(f); if (!r.ok) throw new Error(f); return r.text(); }
const scripts = {};
function script(name, f){ return scripts[f] || (scripts[f] = text(name, f).then(src => { const s = document.createElement('script'); s.text = src + `\n//# sourceURL=${f}`; document.head.append(s); })); }
async function size(name){ const I = await info(); return I[name] ? I[name].bytes : 0; }

async function panel(el, lang){
  LANG = lang || 'fr'; const I = await info(); const names = Object.keys(I); if (!names.length){ el.innerHTML = ''; return; }
  const row = async n => { const p = I[n], s = await status(n), full = s.have === s.n;
    return `<div class="pk" data-pk="${n}"><div><strong>${esc(tr(p.title))}</strong> <span class="small muted">${esc(mb(p.bytes))}</span><p class="small muted">${esc(tr(p.desc))}</p></div>
      <div class="pkb">${full ? `<span class="pill ok">${esc(tr(U.ok))}</span> <button class="btn" data-del="${n}">${esc(tr(U.del))}</button>` : `${s.have ? `<span class="pill">${esc(tr(U.part))} ${s.have}/${s.n}</span> ` : ''}<button class="btn p" data-get="${n}">⤓ ${esc(tr(U.get))}</button>`}</div></div>`; };
  const paint = async () => { el.innerHTML = `<h2>${esc(tr(U.title))}</h2><p class="muted" style="margin:-4px 0 12px">${esc(tr(U.intro))}</p>${(await Promise.all(names.map(row))).join('')}`; };
  await paint();
  el.onclick = async e => { const g = e.target.closest('[data-get]'), d = e.target.closest('[data-del]');
    if (g){ g.disabled = true; try { await download(g.dataset.get, f => g.textContent = `${Math.round(f * 100)} %`); } catch (err){ alert(tr(U.err)); } await paint(); }
    if (d){ await remove(d.dataset.del); await paint(); } };
}
window.LPacks = {info, status, download, remove, text, script, size, panel, mb: b => mb(b)};
})();
