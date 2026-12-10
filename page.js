// عارض الشرح: قسم واحد بكل مرة، بلا تمرير طويل
{
const $ = s => document.querySelector(s);
const D = document.body.classList.contains('pc') ? 'pc' : 'm';
const V = window.GVARS[D], G = window.GUIDE, IC = window.GICONS;
const fill = t => String(t && typeof t === 'object' ? (t[D] || '') : t).replace(/\{(\w+)\}/g, (m, k) => (V[k] != null ? V[k] : m));
const src = k => `img/${D}/${k}.webp`;
const tabs = $('#vtabs'), box = $('#vimg'), view = box.querySelector('.sc, .vw'), txt = $('#vtxt');
tabs.innerHTML = G.map((g, i) => `<button role="tab" aria-selected="false" data-i="${i}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[g.ic]}</svg>${g.t}</button>`).join('');
view.innerHTML = `<img src="${src(G[0].img)}" alt="${G[0].t}">`;
let cur = 0;
const show = (i, focus) => {
  cur = (i + G.length) % G.length; const g = G[cur];
  tabs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', j === cur));
  const tb = tabs.children[cur]; if (focus) tb.focus();
  tabs.scrollTo({ left: tb.offsetLeft - tabs.clientWidth / 2 + tb.clientWidth / 2, behavior: 'smooth' });
  txt.innerHTML = `<span class="vn">${cur + 1} من ${G.length}</span><h3>${g.t}</h3><ol>${g.p.map(fill).filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ol>`;
  const old = view.querySelector('img:last-child');
  if (old && old.getAttribute('src') === src(g.img)) return;
  const n = new Image(); n.src = src(g.img); n.alt = g.t; n.className = 'out'; view.appendChild(n);
  const go = () => requestAnimationFrame(() => requestAnimationFrame(() => { n.className = ''; if (old) old.classList.add('out'); setTimeout(() => { while (view.children.length > 1) view.firstChild.remove(); }, 600); }));
  n.complete ? go() : (n.onload = go, n.onerror = go);
};
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
tabs.addEventListener('keydown', e => { const k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (k) { e.preventDefault(); show(cur + k, true); } });
$('#vprev').onclick = () => show(cur - 1);
$('#vnext').onclick = () => show(cur + 1);
let x0 = 0, y0 = 0, swiped = false;
view.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; swiped = false; }, { passive: true });
view.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { swiped = true; show(cur + (dx > 0 ? 1 : -1)); } });
show(0);

const dlg = $('#dlg'), dli = $('#dli');
box.addEventListener('click', () => { if (swiped) return; const i = view.querySelector('img:last-child'); dli.src = i.src; dli.alt = i.alt; try { dlg.showModal(); } catch (e) {} });
box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); box.click(); } });
$('#dlx').onclick = () => dlg.close(); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

const ss = $('#ssb');
if (ss) { $('#ssm').onclick = () => ss.dataset.s = '1'; $('#ssr').onclick = () => { ss.dataset.s = '2'; setTimeout(() => ss.dataset.s = '0', 3500); }; }
}
