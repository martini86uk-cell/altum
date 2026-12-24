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

// ---- Analytics (Microsoft Clarity), only after consent ----
const CK = 'altum-cookies';
let ck = null; try { ck = localStorage.getItem(CK); } catch (e) {}
function loadClarity() {
  if (window.clarity || !SITE.clarity) return;
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",SITE.clarity);
  window.clarity('consent');
}
const track = (ev, key, val) => { try { if (!window.clarity) return; if (key) window.clarity('set', key, val); window.clarity('event', ev); } catch (e) {} };
function setCk(v) { ck = v; try { localStorage.setItem(CK, v); } catch (e) {} $('#ck').hidden = true; if (v === 'yes') { loadClarity(); track('page_' + (location.hash.slice(1) || 'home')); } }
if (ck === 'yes') loadClarity(); else if (ck !== 'no') $('#ck').hidden = false;
$('#ckyes').onclick = () => setCk('yes');
$('#ckno').onclick = () => setCk('no');
$('#ckopen').onclick = e => { e.preventDefault(); $('#ck').hidden = false; };
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  if (a.classList.contains('wa')) track('whatsapp_click');
  else if (a.classList.contains('tel')) track('call_click');
  else if (a.classList.contains('sms')) track('sms_click');
  else if (a.classList.contains('fb')) track('facebook_click');
  else if (a.classList.contains('map')) track('map_click');
  else if (a.classList.contains('patreon')) track('patreon_click');
});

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
  // academy
  const A = ACADEMY;
  $('#vids').innerHTML = A.free_videos.length
    ? A.free_videos.map(id => `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="Video" loading="lazy" allowfullscreen></iframe>`).join('')
    : `<p class="empty">${esc(T.ac_free_empty)}</p>`;
  const tier = (name, price, items, pro) => `<div class="tier${pro ? ' pro' : ''}">${pro ? `<span class="tag">${esc(T.popular)}</span>` : ''}<h4>${name}</h4>
    <p class="pr">${price ? esc(price) + ` <small>${esc(T.per_month)}</small>` : `<small>${esc(T.soon)}</small>`}</p>
    <ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <a class="btn${pro ? '' : ' alt'} patreon" ${A.patreon ? `href="${esc(A.patreon)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>${esc(A.patreon ? T.join : T.soon)}</a></div>`;
  $('#tiers').innerHTML = tier('Beginners', A.beginners, T.b_items, false) + tier('Professionals', A.professionals, T.p_items, true);
  $('#steps').innerHTML = T.steps.map(([h, t]) => `<li><b>${esc(h)}</b>${esc(t)}</li>`).join('');
  route();
}

let cur = null, idx = 0;
function route() {
  const h = location.hash.slice(1) || 'home';
  const album = h.startsWith('p-') ? ALBUMS.find(a => 'p-' + a.slug === h) : null;
  const page = album ? 'gallery' : (['home', 'gallery', 'academy', 'quote', 'contact'].includes(h) ? h : 'home');
  $$('.page').forEach(p => p.hidden = p.dataset.page !== page);
  track('page_' + page, 'page', page);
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
    track('album_' + album.slug, 'album', album.slug);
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
$('#grid').onclick = e => { const b = e.target.closest('button'); if (!b) return; show(+b.dataset.i); $('#lb').hidden = false; document.body.style.overflow = 'hidden'; track('photo_open', 'album', cur.slug); };
$('#lb .x').onclick = closeLb;
$('#lb .p').onclick = () => show(idx - 1);
$('#lb .n').onclick = () => show(idx + 1);
$('#lb').onclick = e => { if (e.target.id === 'lb') closeLb(); };
let sx = null;
$('#lb').addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
$('#lb').addEventListener('touchend', e => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); sx = null; });
addEventListener('keydown', e => { if ($('#lb').hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
// ---- Quote form: goes to the owner's email through his own Google script (SITE.form), photos are shrunk on the phone first ----
const Q = { name: $('#q-name'), phone: $('#q-phone'), what: $('#q-what') };
const valid = { name: v => v.trim() !== '', phone: v => v.replace(/\D/g, '').length >= 7, what: v => v.trim().length > 2 };
const MAX_SHOTS = 10;
let shots = [], adding = Promise.resolve();
const say = (el, key) => { el.hidden = !key; if (key) { el.dataset.t = key; el.textContent = TEXT[lang][key]; } };
function check(k) {
  const ok = valid[k](Q[k].value);
  Q[k].setAttribute('aria-invalid', !ok); $('#qe-' + k).hidden = ok;
  return ok;
}
Object.keys(Q).forEach(k => Q[k].oninput = () => { if (Q[k].getAttribute('aria-invalid') === 'true') check(k); });

async function shrink(file) {
  const url = URL.createObjectURL(file), im = new Image();
  try {
    im.src = url; await im.decode();
    const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    let b;
    for (const q of [.8, .6, .4, .25]) { b = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (b.size < 9e5) break; } // ten photos stay well under Gmail's limit
    return b;
  } finally { URL.revokeObjectURL(url); }
}
function drawShots() {
  const box = $('#q-shots');
  box.hidden = !shots.length;
  box.innerHTML = shots.map((s, i) => `<div><img src="${s.url}" alt=""><button type="button" data-i="${i}" aria-label="${esc(TEXT[lang].q_remove)} ${i + 1}"></button></div>`).join('');
}
async function addShots(files) {
  say($('#qe-photo'), '');
  for (const f of files) {
    if (shots.length >= MAX_SHOTS) { say($('#qe-photo'), 'q_e_max'); break; }
    try { const b = await shrink(f); shots.push({ b, url: URL.createObjectURL(b) }); drawShots(); }
    catch (e) { say($('#qe-photo'), 'q_e_photo'); }
  }
}
$('#q-files').onchange = e => { const f = [...e.target.files]; e.target.value = ''; adding = adding.then(() => addShots(f)); };
$('#q-shots').onclick = e => { const b = e.target.closest('button'); if (!b) return; URL.revokeObjectURL(shots.splice(+b.dataset.i, 1)[0].url); say($('#qe-photo'), ''); drawShots(); };

// number for a wa.me link, only when the country code is certain
const waNum = p => { const d = p.replace(/\D/g, ''); return /^\s*\+/.test(p) ? d : d.startsWith('00') ? d.slice(2) : /^[6-9]\d{8}$/.test(d) ? '34' + d : ''; };

const b64 = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.onerror = no; f.readAsDataURL(b); });

// SITE.form empty: the form opens WhatsApp with the text ready and photos are added in the chat
if (!SITE.form) {
  $('#q-photos').hidden = true; $('#q-send').dataset.t = 'q_wa';
  $('[data-t=q_lead]').dataset.t = 'q_lead_wa'; $('[data-t=q_priv]').dataset.t = 'q_priv_wa';
}

$('#qf').onsubmit = async e => {
  e.preventDefault();
  const bad = Object.keys(Q).filter(k => !check(k));
  if (bad.length) return Q[bad[0]].focus();
  const btn = $('#q-send'), T = TEXT[lang], name = Q.name.value.trim(), phone = Q.phone.value.trim(), what = Q.what.value.trim();
  const link = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(`${T.wa_msg}\n\n${T.q_name}: ${name}\n${T.phone}: ${phone}\n\n${what}`);
  const note = (msg, act, isBad) => { $('#q-wa').href = link; say($('#q-msg'), msg); say($('#q-wa'), act); const n = $('#q-note'); n.classList.toggle('bad', isBad); n.hidden = false; n.scrollIntoView({ block: 'nearest' }); };
  if (!SITE.form) {
    const w = open(link, '_blank'); if (w) w.opener = null; else location.href = link;
    note('q_wa_next', 'q_wa_open', false); return track('quote_whatsapp');
  }
  btn.disabled = true; say(btn, 'q_sending'); $('#q-note').hidden = true;
  const stop = new AbortController(); let t;
  try {
    await adding;
    const photos = []; for (const s of shots) photos.push(await b64(s.b));
    t = setTimeout(() => stop.abort(), 60000 + photos.length * 6000);
    const r = await fetch(SITE.form, { method: 'POST', signal: stop.signal, // plain text body: Google scripts accept it from another site
      body: JSON.stringify({ name, phone, wa: waNum(phone), what, lang, hp: $('#q-hp').value, photos }) });
    const j = await r.json();
    if (!r.ok || j.ok !== true) throw new Error(j.error || r.status);
    $('#qf').reset(); shots.forEach(s => URL.revokeObjectURL(s.url)); shots = []; drawShots(); say($('#qe-photo'), '');
    $('#qf').hidden = true; $('#q-ok').hidden = false; scrollTo(0, 0); $('#q-ok').focus({ preventScroll: true });
    track('quote_sent');
  } catch (err) {
    console.warn('quote form:', err);
    note('q_fail', 'q_wa', true); track('quote_error');
  }
  clearTimeout(t); btn.disabled = false; say(btn, 'q_send');
};
$('#q-again').onclick = () => { $('#q-ok').hidden = true; $('#qf').hidden = false; Q.name.focus(); };

addEventListener('hashchange', () => { closeLb(); route(); scrollTo(0, 0); });
render();
}
