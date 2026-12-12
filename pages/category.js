// Category / catalogue page — #/category/:slug
import { L, tr, esc, icon, productCard, waLink, observeReveals, bindTilt } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { categories, getCategory, productsIn } from '../products.js';

const S = {
  en: {
    kicker: 'Shop · Sidon',
    cats: 'Categories',
    filters: 'Filters',
    condition: 'Condition',
    all: 'All',
    new: 'New',
    refurb: 'Refurbished',
    inStock: 'In stock only',
    sortBy: 'Sort by',
    featured: 'Featured',
    priceAsc: 'Price: Low to High',
    priceDesc: 'Price: High to Low',
    showing: 'Showing',
    of: 'of',
    emptyTitle: 'Nothing matches those filters',
    emptySub: 'Try another condition, or show everything. Can’t see what you need? Message us — we can usually order it in.',
    reset: 'Reset filters',
    askWa: 'Ask on WhatsApp',
    waLooking: (c) => `Hi, I’m looking for something in ${c}. Can you help?`,
    nfTitle: 'We couldn’t find that category',
    nfSub: 'The link may be old or mistyped. Everything we stock is one click away.',
    nfCta: 'Browse all products',
    perkOriginal: '100% original, warrantied',
    photoAlt: {
      'assets/gaming-wall.jpg': 'Wall of PS5 DualSense controllers, consoles and a racing wheel at Pigo Megastore',
      'assets/pc-cases.jpg': 'PC cases and liquid coolers on LED-lit shelves at Pigo Megastore',
      'assets/shelf-peripherals.jpg': 'Gaming keyboards and mice on lit shelves at Pigo Megastore',
    },
    inStore: 'In store now',
  },
  ar: {
    kicker: 'المتجر · صيدا',
    cats: 'الأقسام',
    filters: 'الفلاتر',
    condition: 'الحالة',
    all: 'الكل',
    new: 'جديد',
    refurb: 'مجدد',
    inStock: 'المتوفر فقط',
    sortBy: 'ترتيب حسب',
    featured: 'الأكثر تميزاً',
    priceAsc: 'السعر: من الأقل إلى الأعلى',
    priceDesc: 'السعر: من الأعلى إلى الأقل',
    showing: 'عرض',
    of: 'من',
    emptyTitle: 'لا توجد منتجات تطابق هذه الخيارات',
    emptySub: 'جرّب حالة أخرى أو اعرض كل المنتجات. لم تجد ما تبحث عنه؟ راسلنا، فغالباً يمكننا تأمينه لك.',
    reset: 'إعادة ضبط الفلاتر',
    askWa: 'اسألنا عبر واتساب',
    waLooking: (c) => `مرحباً، أبحث عن منتج من قسم ${c}. هل يمكنكم مساعدتي؟`,
    nfTitle: 'لم نعثر على هذا القسم',
    nfSub: 'قد يكون الرابط قديماً أو غير صحيح. كل منتجاتنا على بُعد نقرة واحدة.',
    nfCta: 'تصفّح جميع المنتجات',
    perkOriginal: 'أصلي ١٠٠٪ ومكفول',
    photoAlt: {
      'assets/gaming-wall.jpg': 'جدار من أذرع تحكم DualSense وأجهزة ألعاب ومقود سباق في بيغو ميغاستور',
      'assets/pc-cases.jpg': 'صناديق كمبيوتر ومبرّدات مائية على رفوف مضاءة في بيغو ميغاستور',
      'assets/shelf-peripherals.jpg': 'لوحات مفاتيح وفأرات ألعاب على رفوف مضاءة في بيغو ميغاستور',
    },
    inStore: 'متوفر في المتجر الآن',
  },
};

/** "12 products" with proper Arabic number agreement. */
function countLabel(n) {
  if (getLang() !== 'ar') return `${n} ${n === 1 ? 'product' : 'products'}`;
  if (n === 0) return 'لا منتجات';
  if (n === 1) return 'منتج واحد';
  if (n === 2) return 'منتجان';
  if (n <= 10) return `${n} منتجات`;
  return `${n} منتجاً`;
}

// Filter state lives at module scope so it survives a language re-render.
const DEFAULTS = { cond: 'all', inStock: false, sort: 'featured' };
let state = { ...DEFAULTS };
let stateSlug = null;

function filtered(slug) {
  let list = productsIn(slug);
  if (state.cond !== 'all') list = list.filter((p) => p.condition === state.cond);
  if (state.inStock) list = list.filter((p) => p.stock === 'in' || p.stock === 'low');
  const idx = new Map(list.map((p, i) => [p.id, i]));
  if (state.sort === 'priceAsc') list.sort((a, b) => a.price - b.price || idx.get(a.id) - idx.get(b.id));
  else if (state.sort === 'priceDesc') list.sort((a, b) => b.price - a.price || idx.get(a.id) - idx.get(b.id));
  else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || idx.get(a.id) - idx.get(b.id));
  return list;
}

function gridHTML(slug, cat) {
  const list = filtered(slug);
  if (!list.length) {
    return `<div class="shop-empty glass" data-reveal>
      <span class="shop-empty-ico">${icon('filter')}</span>
      <h2>${esc(L(S, 'emptyTitle'))}</h2>
      <p>${esc(L(S, 'emptySub'))}</p>
      <div class="shop-empty-actions">
        <button type="button" class="btn btn-red" data-reset>${esc(L(S, 'reset'))}</button>
        <a class="btn btn-wa" href="${waLink(L(S, 'waLooking')(tr(cat.name)))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 'askWa'))}</span></a>
      </div>
    </div>`;
  }
  return `<div class="pgrid shop-grid">${list.map((p) => productCard(p)).join('')}</div>`;
}

function countHTML(slug) {
  const total = productsIn(slug).length;
  const n = filtered(slug).length;
  return n === total
    ? `<strong>${esc(countLabel(n))}</strong>`
    : `${esc(L(S, 'showing'))} <strong>${n}</strong> ${esc(L(S, 'of'))} ${esc(countLabel(total))}`;
}

function notFound() {
  return `<section class="section shop-nf">
    <div class="container">
      <div class="shop-nf-card glass" data-reveal>
        <span class="shop-emblem shop-emblem--sm" aria-hidden="true">${icon('grid')}</span>
        <h1>${esc(L(S, 'nfTitle'))}</h1>
        <p>${esc(L(S, 'nfSub'))}</p>
        <a class="btn btn-red" href="#/category/all">${esc(L(S, 'nfCta'))}${icon('arrow')}</a>
      </div>
    </div>
  </section>`;
}

export default {
  title(params) {
    const cat = getCategory(params.slug);
    return cat ? tr(cat.name) : t('common.notFound');
  },

  render(params) {
    const slug = params.slug;
    const cat = getCategory(slug);
    if (!cat) return notFound();
    if (stateSlug !== slug) { state = { ...DEFAULTS }; stateSlug = slug; }

    const total = productsIn(slug).length;
    const visual = cat.photo
      ? `<figure class="shop-photo tilt" data-reveal>
          <img src="${esc(cat.photo)}" alt="${esc((L(S, 'photoAlt') || {})[cat.photo] || tr(cat.name))}" width="520" height="400" decoding="async" fetchpriority="high" />
          <figcaption><i></i>${esc(L(S, 'inStore'))}</figcaption>
        </figure>`
      : `<div class="shop-emblem-wrap" data-reveal aria-hidden="true">
          <span class="shop-ring shop-ring--1"></span><span class="shop-ring shop-ring--2"></span>
          <span class="shop-emblem">${icon(cat.icon)}</span>
        </div>`;

    const tabs = categories.map((c) => `
      <a class="chip shop-tab" href="#/category/${c.slug}"${c.slug === slug ? ' aria-current="page"' : ''}>
        ${icon(c.icon)}<span>${esc(tr(c.name))}</span><small>${productsIn(c.slug).length}</small>
      </a>`).join('');

    const condChip = (v, label) => `<button type="button" class="chip chip--sm" data-cond="${v}" aria-pressed="${state.cond === v}">${esc(L(S, label))}</button>`;
    const sortOpt = (v, label) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${esc(L(S, label))}</option>`;

    return `
    <section class="shop-hero${cat.photo ? ' shop-hero--photo' : ''}">
      <div class="shop-hero-bg" aria-hidden="true"></div>
      <div class="container shop-hero-grid">
        <div class="shop-hero-copy" data-reveal>
          <span class="kicker"><b></b>${esc(L(S, 'kicker'))}</span>
          <h1>${esc(tr(cat.name))}</h1>
          <p class="shop-blurb">${esc(tr(cat.blurb))}</p>
          <div class="shop-meta">
            <span class="shop-count-pill"><i></i>${esc(countLabel(total))}</span>
            <ul class="shop-perks">
              <li>${icon('shield')}<span>${esc(L(S, 'perkOriginal'))}</span></li>
              <li>${icon('store')}<span>${esc(t('common.pickup'))}</span></li>
              <li>${icon('truck')}<span>${esc(t('common.delivery'))}</span></li>
            </ul>
          </div>
        </div>
        <div class="shop-hero-visual">${visual}</div>
      </div>
      <div class="led-line shop-led" aria-hidden="true"></div>
    </section>

    <section class="shop-body">
      <div class="container">
        <nav class="shop-tabs" aria-label="${esc(L(S, 'cats'))}">${tabs}</nav>

        <div class="shop-toolbar glass" role="region" aria-label="${esc(L(S, 'filters'))}">
          <div class="shop-tool shop-tool--cond" role="group" aria-label="${esc(L(S, 'condition'))}">
            <span class="shop-tool-label">${esc(L(S, 'condition'))}</span>
            <div class="chips">${condChip('all', 'all')}${condChip('new', 'new')}${condChip('refurbished', 'refurb')}</div>
          </div>
          <button type="button" class="shop-switch" role="switch" aria-checked="${state.inStock}" data-instock>
            <span class="shop-switch-track"><span class="shop-switch-thumb"></span></span>
            <span>${esc(L(S, 'inStock'))}</span>
          </button>
          <label class="shop-tool shop-tool--sort">
            <span class="shop-tool-label">${esc(L(S, 'sortBy'))}</span>
            <select class="select shop-sort" data-sort>
              ${sortOpt('featured', 'featured')}${sortOpt('priceAsc', 'priceAsc')}${sortOpt('priceDesc', 'priceDesc')}
            </select>
          </label>
          <p class="shop-count" aria-live="polite" data-count>${countHTML(slug)}</p>
        </div>

        <div class="shop-results" data-results>${gridHTML(slug, cat)}</div>
      </div>
    </section>`;
  },

  mount(root, params) {
    const slug = params.slug;
    const cat = getCategory(slug);
    if (!cat) return;
    const results = root.querySelector('[data-results]');
    const count = root.querySelector('[data-count]');

    // keep the active tab in view on mobile
    const active = root.querySelector('.shop-tab[aria-current="page"]');
    if (active) {
      const tabs = active.parentElement;
      const a = active.getBoundingClientRect(), r = tabs.getBoundingClientRect();
      tabs.scrollLeft += (a.left + a.width / 2) - (r.left + r.width / 2);
    }

    const sync = () => {
      root.querySelectorAll('[data-cond]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cond === state.cond)));
      root.querySelector('[data-instock]').setAttribute('aria-checked', String(state.inStock));
      root.querySelector('[data-sort]').value = state.sort;
      results.innerHTML = gridHTML(slug, cat);
      count.innerHTML = countHTML(slug);
      observeReveals(results);
      bindTilt(results);
    };

    const onClick = (e) => {
      const c = e.target.closest('[data-cond]');
      if (c) { state.cond = c.dataset.cond; sync(); return; }
      if (e.target.closest('[data-instock]')) { state.inStock = !state.inStock; sync(); return; }
      if (e.target.closest('[data-reset]')) { state = { ...DEFAULTS }; sync(); }
    };
    const onChange = (e) => {
      if (e.target.matches('[data-sort]')) { state.sort = e.target.value; sync(); }
    };
    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);
    return () => { root.removeEventListener('click', onClick); root.removeEventListener('change', onChange); };
  },
};
