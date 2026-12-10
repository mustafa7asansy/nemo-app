// عرض الشرح المشترك حسب الجهاز (موبايل أو كمبيوتر) + التنقل والتكبير
{
const $ = s => document.querySelector(s);
const D = document.body.classList.contains('pc') ? 'pc' : 'm';
const V = window.GVARS[D];
const fill = t => {
  if (t && typeof t === 'object') t = t[D] || '';
  return String(t).replace(/\{(\w+)\}/g, (m, k) => (V[k] != null ? V[k] : m));
};
const frame = (k, alt) => D === 'm'
  ? `<div class="phone"><div class="sc"><img src="img/m/${k}.webp" alt="${alt}" width="600" height="1260" loading="lazy" decoding="async"></div></div>`
  : `<div class="win"><div class="tb"><span class="ti"><i></i>نمو للمحاسبة</span><span class="c">—</span><span class="c">☐</span><span class="c">✕</span></div><div class="vw"><img src="img/pc/${k}.webp" alt="${alt}" width="1200" height="760" loading="lazy" decoding="async"></div></div>`;
const tbl = t => `<div class="xtab"><table><caption>مثال على شكل ملف الإكسل</caption><tr>${t[0].map(x => `<th>${x}</th>`).join('')}</tr>${t.slice(1).map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
let n = 0;
$('#guide').innerHTML = window.GUIDE.map((c, ci) => `<section class="chap" id="g-${c.id}"><header><b>${String(ci + 1).padStart(2, '0')}</b><h2>${c.t}</h2><p>${fill(c.d)}</p></header>` +
  c.s.map(s => {
    const items = s.p.map(fill).filter(Boolean);
    return `<article class="st glass rv"><div class="shot${s.img2 ? ' two' : ''}" role="button" tabindex="0" aria-label="تكبير الصورة">${frame(s.img, s.t)}${s.img2 ? frame(s.img2, s.t) : ''}</div>` +
      `<div><h3><i>${++n}</i>${fill(s.t)}</h3><ol>${items.map(x => `<li>${x}</li>`).join('')}</ol>${s.table ? tbl(s.table) : ''}${s.tip ? `<div class="tip">${fill(s.tip)}</div>` : ''}</div></article>`;
  }).join('') + '</section>').join('');
$('#gnav').innerHTML = window.GUIDE.map(c => `<a href="#g-${c.id}" data-c="${c.id}">${c.t}</a>`).join('');

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
document.querySelectorAll('.rv').forEach(el => RM ? el.classList.add('in') : io.observe(el));

const gl = [...document.querySelectorAll('#gnav a')];
const so = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = e.target.id.slice(2);
  gl.forEach(a => { const on = a.dataset.c === id; a.classList.toggle('on', on); if (on) a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth' }); });
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('.chap').forEach(c => so.observe(c));

const mn = [...document.querySelectorAll('.mnav a')];
const mo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mn.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
mn.forEach(a => { const t = document.getElementById(a.getAttribute('href').slice(1)); if (t) mo.observe(t); });

const dlg = $('#dlg'), dli = $('#dli');
const zoom = img => { if (!img) return; dli.src = img.src; dli.alt = img.alt; try { dlg.showModal(); } catch (e) {} };
document.addEventListener('click', e => { const s = e.target.closest('.shot'); if (s) zoom(e.target.closest('img') || s.querySelector('img')); });
document.addEventListener('keydown', e => { const s = e.target.closest && e.target.closest('.shot'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); zoom(s.querySelector('img')); } });
$('#dlx').onclick = () => dlg.close(); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}
