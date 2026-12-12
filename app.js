// Pigo Megastore — app shell: hash router, language switch, nav, cart badge, global behaviours.
import { t, getLang, setLang, applyI18n } from './i18n.js';
import { cart } from './store.js';
import { categories, getProduct } from './products.js';
import {
  icon, logoSVG, waLink, tr, esc, toast, observeReveals, bindTilt, paymentIcons,
  WA_DISPLAY, MAPS_URL, SOCIAL,
} from './ui.js';

const PAGES = {
  home: () => import('./pages/home.js'),
  category: () => import('./pages/category.js'),
  product: () => import('./pages/product.js'),
  cart: () => import('./pages/cart.js'),
};
const SECTION_ROUTES = ['transfer', 'repairs', 'visit'];

// ---------------------------------------------------------------- Shell
function isOpenNow() {
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: 'numeric', hour12: false }).format(new Date())) % 24;
  return h >= 8 || h < 1; // open 08:00 → 01:00 next day
}

function tickerHTML() {
  const items = t('ticker');
  const colors = ['c1', 'c2', 'c3', 'c4', 'c5', 'c1', 'c2'];
  const run = (hidden) => items.map((s, i) =>
    `<span class="${colors[i % colors.length]}"${hidden ? ' aria-hidden="true"' : ''}>${esc(s)}</span><span class="dot" aria-hidden="true">·</span>`).join('');
  return `<div class="ticker" role="marquee" aria-label="${esc(items.join(' · '))}"><div class="ticker-track">${run(false)}${run(true)}${run(true)}${run(true)}</div></div>`;
}

function langToggleHTML() {
  const lang = getLang();
  return `<div class="lang-toggle" role="group" aria-label="${esc(t('nav.language'))}">
    <button type="button" data-lang="en" aria-pressed="${lang === 'en'}" lang="en">EN</button><button type="button" data-lang="ar" aria-pressed="${lang === 'ar'}" lang="ar">عربي</button>
  </div>`;
}

function megaHTML() {
  return `<div class="mega" id="mega" role="menu">
    <div class="mega-inner">
      ${categories.filter((c) => c.slug !== 'all').map((c) => `
        <a class="mega-tile" role="menuitem" href="#/category/${c.slug}">
          <span class="mega-ico">${icon(c.icon)}</span>
          <span><strong>${esc(tr(c.name))}</strong><small>${esc(tr(c.blurb))}</small></span>
        </a>`).join('')}
      <a class="mega-all" role="menuitem" href="#/category/all">${esc(t('nav.shopAll'))} ${icon('arrow')}</a>
    </div>
  </div>`;
}

function headerHTML() {
  const open = isOpenNow();
  return `
  <div class="topstrip">
    <div class="container">
      <span class="status ${open ? '' : 'closed'}"><i aria-hidden="true"></i><span>${esc(t(open ? 'status.open' : 'status.closed'))}</span></span>
      <span class="sep" aria-hidden="true">|</span>
      <span>${esc(t('strip.hours'))}</span>
      <span class="sep hide-sm" aria-hidden="true">|</span>
      <span class="hide-sm">${esc(t('strip.address'))}</span>
      <span class="sep hide-md" aria-hidden="true">|</span>
      <span class="hide-md">${esc(t('strip.parking'))}</span>
    </div>
  </div>
  ${tickerHTML()}
  <header class="nav" id="nav">
    <div class="container">
      <button class="icon-btn nav-burger" type="button" id="burger" aria-expanded="false" aria-controls="drawer" aria-label="${esc(t('nav.menu'))}">${icon('menu')}</button>
      <a class="brand" href="#/" aria-label="${esc(t('nav.home'))}">${logoSVG('dark')}</a>
      <nav class="nav-links" aria-label="Main">
        <div class="nav-shop">
          <button type="button" id="shopBtn" aria-expanded="false" aria-controls="mega" data-nav="category">${esc(t('nav.shop'))} <span class="caret" aria-hidden="true">▾</span></button>
          ${megaHTML()}
        </div>
        <a href="#/transfer" data-nav="transfer">${esc(t('nav.transfer'))}</a>
        <a href="#/repairs" data-nav="repairs">${esc(t('nav.repairs'))}</a>
        <a href="#/visit" data-nav="visit">${esc(t('nav.visit'))}</a>
      </nav>
      <div class="nav-actions">
        ${langToggleHTML()}
        <a class="icon-btn" href="#/cart" aria-label="${esc(t('nav.cart'))}" data-nav="cart">${icon('cart')}<span class="badge" id="cartBadge" hidden>0</span></a>
        <a class="btn btn-wa btn-sm nav-wa" href="${waLink()}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(t('nav.whatsapp'))}</span></a>
      </div>
    </div>
  </header>
  <div class="drawer" id="drawer" hidden>
    <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="${esc(t('nav.menu'))}">
      <div class="drawer-head">
        ${logoSVG('dark', 'drawer-logo')}
        <button class="icon-btn" type="button" id="drawerClose" aria-label="${esc(t('nav.close'))}">${icon('close')}</button>
      </div>
      <nav class="drawer-links">
        <a href="#/transfer">${icon('transfer')}${esc(t('nav.transfer'))}</a>
        <a href="#/repairs">${icon('repair')}${esc(t('nav.repairs'))}</a>
        <a href="#/visit">${icon('pin')}${esc(t('nav.visit'))}</a>
        <a href="#/cart">${icon('cart')}${esc(t('nav.cart'))}</a>
      </nav>
      <p class="drawer-label">${esc(t('nav.categories'))}</p>
      <nav class="drawer-cats">
        ${categories.map((c) => `<a href="#/category/${c.slug}">${icon(c.icon)}<span>${esc(tr(c.name))}</span></a>`).join('')}
      </nav>
      <div class="drawer-foot">
        ${langToggleHTML()}
        <a class="btn btn-wa btn-block" href="${waLink()}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(t('nav.whatsapp'))}: ${WA_DISPLAY}</span></a>
      </div>
    </div>
  </div>`;
}

function footerHTML() {
  return `
  <div class="footer-led" aria-hidden="true"></div>
  <div class="container footer-grid">
    <div class="footer-brand">
      <a href="#/" aria-label="${esc(t('nav.home'))}">${logoSVG('dark', 'footer-logo')}</a>
      <p>${esc(t('footer.tagline'))}</p>
      <div class="socials" aria-label="${esc(t('footer.follow'))}">
        <a class="icon-btn" href="${SOCIAL.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
        <a class="icon-btn" href="${SOCIAL.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon('tiktok')}</a>
        <a class="icon-btn" href="${SOCIAL.facebook}" aria-label="Facebook">${icon('facebook')}</a>
      </div>
    </div>
    <div>
      <h3>${esc(t('footer.shop'))}</h3>
      <ul>${categories.filter((c) => c.slug !== 'all').map((c) => `<li><a href="#/category/${c.slug}">${esc(tr(c.name))}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h3>${esc(t('footer.services'))}</h3>
      <ul>
        <li><a href="#/transfer">${esc(t('nav.transfer'))}</a></li>
        <li><a href="#/repairs">${esc(t('nav.repairs'))}</a></li>
        <li><a href="#/visit">${esc(t('nav.visit'))}</a></li>
      </ul>
    </div>
    <div class="footer-visit">
      <h3>${esc(t('footer.hours'))}</h3>
      <p>${icon('clock')}<span>${esc(t('footer.hoursValue'))}</span></p>
      <h3>${esc(t('footer.address'))}</h3>
      <p>${icon('pin')}<span>${esc(t('strip.address'))}</span></p>
      <h3>${esc(t('footer.contact'))}</h3>
      <p><a href="${waLink()}" target="_blank" rel="noopener">${icon('whatsapp')}<span dir="ltr">${WA_DISPLAY}</span></a></p>
      <a class="btn btn-ghost btn-sm" href="${MAPS_URL}" target="_blank" rel="noopener">${icon('pin')}<span>${esc(t('footer.directions'))}</span></a>
    </div>
  </div>
  <div class="container footer-bottom">
    ${paymentIcons()}
    <p>${esc(t('footer.copy'))}</p>
  </div>`;
}

function renderShell() {
  document.getElementById('shell-top').innerHTML = headerHTML();
  document.getElementById('shell-footer').innerHTML = footerHTML();
  const fw = document.getElementById('float-wa');
  fw.href = waLink();
  fw.setAttribute('aria-label', t('wa.float'));
  fw.querySelector('.float-wa-label').textContent = t('wa.float');
  updateBadge();
  markActive();
}

function updateBadge(animate = false) {
  const b = document.getElementById('cartBadge');
  if (!b) return;
  const n = cart.count();
  b.textContent = n > 99 ? '99+' : String(n);
  b.hidden = n === 0;
  if (animate) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
}

function setDrawer(open) {
  const d = document.getElementById('drawer');
  const btn = document.getElementById('burger');
  if (!d) return;
  d.hidden = !open;
  document.body.classList.toggle('drawer-open', open);
  btn?.setAttribute('aria-expanded', String(open));
  if (open) document.getElementById('drawerClose')?.focus();
}

function setMega(open) {
  const btn = document.getElementById('shopBtn');
  btn?.setAttribute('aria-expanded', String(open));
  document.getElementById('mega')?.classList.toggle('open', open);
}

// ---------------------------------------------------------------- Router
let cleanup = null;
let routeSeq = 0; // guards against overlapping route() calls finishing out of order
let currentKey = '';

function parse(hash) {
  const h = (hash || '').replace(/^#/, '');
  let m;
  if (h === '' || h === '/') return { page: 'home', params: {} };
  if ((m = h.match(/^\/(transfer|repairs|visit)\/?$/))) return { page: 'home', params: { section: m[1] } };
  if ((m = h.match(/^\/category\/([\w-]+)\/?$/))) return { page: 'category', params: { slug: m[1] } };
  if ((m = h.match(/^\/product\/([^/?#]+)\/?$/))) return { page: 'product', params: { id: decodeURIComponent(m[1]) } };
  if (h.match(/^\/cart\/?$/)) return { page: 'cart', params: {} };
  // legacy plain anchors (#transfer) → section routes
  if (SECTION_ROUTES.includes(h)) return { page: 'home', params: { section: h } };
  return { page: 'notfound', params: {} };
}

function markActive() {
  const { page, params } = parse(location.hash);
  const key = params.section || page;
  document.querySelectorAll('[data-nav]').forEach((el) => {
    if (el.dataset.nav === key) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
}

function scrollToSection(id, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = (document.getElementById('nav')?.offsetHeight || 70) + 12;
  const y = el.getBoundingClientRect().top + scrollY - navH;
  scrollTo({ top: y, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
}

async function route({ keepScroll = false } = {}) {
  const { page, params } = parse(location.hash);
  const main = document.getElementById('app');
  const key = page + JSON.stringify(params);
  setDrawer(false); setMega(false);

  // Section link while already on home: just scroll, don't re-render.
  if (!keepScroll && page === 'home' && params.section && currentKey.startsWith('home')) {
    currentKey = key; markActive(); scrollToSection(params.section); return;
  }

  if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { console.error(e); } }
  cleanup = null;

  const seq = ++routeSeq;
  let mod;
  try {
    mod = page === 'notfound' ? null : (await PAGES[page]()).default;
  } catch (e) {
    console.error(e);
    mod = null;
  }
  if (seq !== routeSeq) return; // a newer navigation started while this page module loaded
  const scrollY0 = scrollY;
  if (!mod) {
    main.innerHTML = `<section class="section notfound"><div class="container"><h1>${esc(t('common.notFound'))}</h1><a class="btn btn-red" href="#/">${esc(t('common.backHome'))}</a></div></section>`;
    document.title = `${t('common.notFound')} | Pigo Megastore`;
  } else {
    main.innerHTML = mod.render(params);
    const pageTitle = mod.title ? mod.title(params) : '';
    document.title = pageTitle ? `${pageTitle} | Pigo Megastore` : 'Pigo Megastore | Mobiles & Tech — Sidon';
    try { cleanup = mod.mount ? mod.mount(main, params) : null; } catch (e) { console.error(e); }
  }
  observeReveals(main);
  bindTilt(main);
  markActive();
  currentKey = key;

  if (keepScroll) scrollTo(0, scrollY0);
  else if (params.section) requestAnimationFrame(() => scrollToSection(params.section, false));
  else scrollTo(0, 0);
  if (!keepScroll) main.focus({ preventScroll: true });
}

// ---------------------------------------------------------------- Global events
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add) {
    e.preventDefault();
    const id = add.dataset.add;
    const qty = Math.max(1, parseInt(add.dataset.qty || '1', 10) || 1);
    const p = getProduct(id);
    if (!p) return;
    cart.add(id, qty);
    add.classList.add('added');
    setTimeout(() => add.classList.remove('added'), 900);
    toast(`${t('common.added')}: ${tr(p.name)}`, { href: '#/cart', label: t('common.viewCart') });
    return;
  }
  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) { setLang(langBtn.dataset.lang); return; }
  if (e.target.closest('#burger')) { setDrawer(true); return; }
  if (e.target.closest('#drawerClose') || e.target.id === 'drawer') { setDrawer(false); return; }
  if (e.target.closest('#shopBtn')) {
    const open = document.getElementById('shopBtn').getAttribute('aria-expanded') !== 'true';
    setMega(open); return;
  }
  if (!e.target.closest('.nav-shop')) setMega(false);
  // Same-hash section links don't fire hashchange: scroll manually.
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute('href') === location.hash) {
    const p = parse(location.hash);
    if (p.params.section) { e.preventDefault(); setDrawer(false); scrollToSection(p.params.section); }
  }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setDrawer(false); setMega(false); } });

window.addEventListener('hashchange', () => route());
window.addEventListener('langchange', () => { renderShell(); route({ keepScroll: true }); });
cart.subscribe(() => updateBadge(true));

// Sticky-nav shadow once scrolled
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { document.body.classList.toggle('scrolled', scrollY > 40); ticking = false; });
}, { passive: true });

// Refresh open/closed status every minute
setInterval(() => {
  const s = document.querySelector('.topstrip .status');
  if (!s) return;
  const open = isOpenNow();
  s.classList.toggle('closed', !open);
  s.querySelector('span').textContent = t(open ? 'status.open' : 'status.closed');
}, 60000);

applyI18n(document);
renderShell();
route();
