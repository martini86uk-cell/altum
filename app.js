{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang = 'es';
try { lang = localStorage.getItem('altum-lang') || (navigator.language || '').slice(0, 2); } catch (e) {}
if (!TEXT[lang]) lang = 'es';

// static links
$$('.logo').forEach(i => i.src = SITE.logo);
$('#logofull').src = SITE.logoFull;
$$('.wan').forEach(a => a.textContent = SITE.phone);
$$('.fb').forEach(a => a.href = SITE.facebook);
$$('.tel').forEach(a => a.href = 'tel:+' + SITE.whatsapp);
$$('.num').forEach(a => a.textContent = SITE.phone);
$$('.sms').forEach(a => a.href = 'sms:+' + SITE.whatsapp);
$$('.addr').forEach(a => a.textContent = SITE.address);
$$('.map').forEach(a => a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SITE.address));
$('#yr').textContent = new Date().getFullYear();

const img = (a, n, thumb) => `img/${a.slug}/${thumb ? 'thumb/' : ''}${pad(n)}.jpg`;

function render() {
  const T = TEXT[lang];
  document.documentElement.lang = lang;
  $$('.wa').forEach(a => a.href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(T.wa_msg));
  $$('[data-t]').forEach(e => { const v = T[e.dataset.t]; if (v != null) e.textContent = v; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
  $('#svc').innerHTML = T.svc.map(([h, s]) => `<li>${esc(h)}<small>${esc(s)}</small></li>`).join('');
  $('#strip').innerHTML = ALBUMS.slice(0, 6).map(a => `<a href="#p-${a.slug}" aria-label="${esc(a.name[lang])}"><img src="${img(a, a.cover, 1)}" alt="" loading="lazy"></a>`).join('');
  $('#albums').innerHTML = ALBUMS.map(a => `<a href="#p-${a.slug}"><img src="${img(a, a.cover, 1)}" alt="" loading="lazy"><div><b>${esc(a.name[lang])}</b><small>${a.count} ${esc(T.photos)}</small></div></a>`).join('');
  route();
}

let cur = null, idx = 0;
function route() {
  const h = location.hash.slice(1) || 'home';
  const album = h.startsWith('p-') ? ALBUMS.find(a => 'p-' + a.slug === h) : null;
  const page = album ? 'gallery' : (['home', 'gallery', 'contact'].includes(h) ? h : 'home');
  $$('.page').forEach(p => p.hidden = p.dataset.page !== page);
  $$('nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.p === page) && a.setAttribute('aria-current', 'page'));
  $('#al').hidden = !!album; $('#av').hidden = !album;
  if (album) {
    if (cur !== album) {
      cur = album;
      $('#grid').innerHTML = Array.from({ length: album.count }, (_, i) =>
        `<button data-i="${i}"><img src="${img(album, i + 1, 1)}" alt="${esc(album.name[lang])} ${i + 1}" loading="lazy"></button>`).join('');
    }
    $('#at').textContent = album.name[lang];
    $('#ap').textContent = album.text[lang];
  } else cur = null;
}

function show(i) {
  idx = (i + cur.count) % cur.count;
  $('#lbi').src = img(cur, idx + 1);
  $('#lbc').textContent = `${idx + 1} / ${cur.count}`;
}
function closeLb() { $('#lb').hidden = true; document.body.style.overflow = ''; }

$$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; try { localStorage.setItem('altum-lang', lang); } catch (e) {} render(); });
$('#back').onclick = () => { location.hash = 'gallery'; };
$('#grid').onclick = e => { const b = e.target.closest('button'); if (!b) return; show(+b.dataset.i); $('#lb').hidden = false; document.body.style.overflow = 'hidden'; };
$('#lb .x').onclick = closeLb;
$('#lb .p').onclick = () => show(idx - 1);
$('#lb .n').onclick = () => show(idx + 1);
$('#lb').onclick = e => { if (e.target.id === 'lb') closeLb(); };
let sx = null;
$('#lb').addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
$('#lb').addEventListener('touchend', e => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); sx = null; });
addEventListener('keydown', e => { if ($('#lb').hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
addEventListener('hashchange', () => { closeLb(); route(); scrollTo(0, 0); });
render();
}
