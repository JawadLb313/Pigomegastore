// Shared UI helpers & components. Pages import from here; keep page-specific bits in the page module.
import { t, getLang } from './i18n.js';

export const WA_NUMBER = '96178815434';
export const WA_DISPLAY = '78 815 434';
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Pigo Megastore Sidon');
export const SOCIAL = {
  instagram: 'https://instagram.com/pigomegastore',
  tiktok: 'https://www.tiktok.com/@pigomegastore',
  facebook: '#',
};

/** Local string table helper: const S = { en: {...}, ar: {...} }; L(S, 'key') */
export const L = (table, key) => {
  const lang = getLang();
  return (table[lang] && table[lang][key] !== undefined) ? table[lang][key] : (table.en[key] !== undefined ? table.en[key] : key);
};
/** Pick the current-language value from a { en, ar } object. */
export const tr = (obj) => (obj ? (obj[getLang()] ?? obj.en ?? '') : '');

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text || t('wa.default'))}`;

export const fmtPrice = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const stockLabel = (s) => t(s === 'low' ? 'common.lowStock' : s === 'order' ? 'common.onOrder' : 'common.inStock');
export const conditionLabel = (c) => t(c === 'refurbished' ? 'common.refurbished' : 'common.new');

// ---------------------------------------------------------------- Icons (24×24, stroke = currentColor)
const P = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const ICONS = {
  phone: P('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'),
  repair: P('<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L3 18l3 3 6.5-6.5a4 4 0 0 0 5.2-5.2l-2.5 2.5-2.2-.8-.8-2.2Z"/>'),
  laptop: P('<rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>'),
  controller: P('<path d="M7 8h10a5 5 0 0 1 4.8 6.4l-.6 2a2.5 2.5 0 0 1-4.3.9L15 15H9l-1.9 2.3a2.5 2.5 0 0 1-4.3-.9l-.6-2A5 5 0 0 1 7 8Z"/><path d="M8 11v3M6.5 12.5h3M15.5 11.5h.01M17.5 13.5h.01"/>'),
  crypto: P('<circle cx="12" cy="12" r="9"/><path d="M9.5 7.5v9M9.5 8h3.5a2 2 0 0 1 0 4H9.5h4a2 2 0 0 1 0 4H9.5M11 6v2M11 16v2"/>'),
  transfer: P('<path d="M4 9h13l-3-3M20 15H7l3 3"/>'),
  vr: P('<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3.5l-1.8-2.2a2 2 0 0 0-3.4 0L8.5 16H5a2 2 0 0 1-2-2Z"/><path d="M8 4.5h8"/>'),
  headset: P('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/><path d="M19 20a3 3 0 0 1-3 2h-2"/>'),
  keyboard: P('<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M6 13.5h.01M18 13.5h.01M8.5 13.5h7"/>'),
  mouse: P('<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 3v6M6.5 9h11"/>'),
  pccase: P('<rect x="6" y="2.5" width="12" height="19" rx="1.5"/><circle cx="12" cy="13" r="3"/><path d="M9 6h6M12 20v.01"/>'),
  cooler: P('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 1.5-5 4-5M14 12c3 0 5 1.5 5 4M12 14c0 3-1.5 5-4 5M10 12c-3 0-5-1.5-5-4"/>'),
  charger: P('<path d="M8 2.5v4M16 2.5v4M6 6.5h12v4a6 6 0 0 1-12 0Z"/><path d="M12 16.5v5M11 9l-1.5 2.5h3L11 14"/>'),
  phonecase: P('<rect x="5.5" y="2" width="13" height="20" rx="3"/><rect x="8" y="4.5" width="4.5" height="4.5" rx="1.2"/><circle cx="10.25" cy="6.75" r=".6"/>'),
  wheel: P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M3.5 10.5 9.8 12M14.2 12l6.3-1.5M12 14.2V21"/>'),
  console: P('<path d="M9 2.5c-1.5 0-2.5 1-2.5 2.5v14c0 1.5 1 2.5 2.5 2.5h1.5V2.5Z"/><path d="M13.5 2.5h1.5c1.5 0 2.5 1 2.5 2.5v14c0 1.5-1 2.5-2.5 2.5h-1.5Z"/>'),
  handheld: P('<rect x="2" y="7" width="20" height="10" rx="3"/><rect x="7" y="8.5" width="10" height="7" rx="1"/><path d="M4.5 11v2M3.5 12h2M19.5 11h.01M19.5 13h.01"/>'),
  refurb: P('<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/><path d="m9.5 12 1.8 1.8 3.2-3.6"/>'),
  grid: P('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>'),
  cart: P('<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>'),
  store: P('<path d="M4 10v10h16V10M3 6l1.5-3h15L21 6v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z"/><path d="M10 20v-5h4v5"/>'),
  truck: P('<path d="M2.5 6.5h11v9h-11ZM13.5 9.5h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  chat: P('<path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.6A8.5 8.5 0 1 1 20.5 11.5Z"/>'),
  check: P('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.1 6.3 20.1l1.2-6.3-4.6-4.4 6.3-.8Z"/></svg>',
  pin: P('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  parking: P('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 17V7.5H13a3 3 0 0 1 0 6H9.5"/>'),
  wifi: P('<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>'),
  accessible: P('<circle cx="12" cy="4.5" r="1.8"/><path d="M8 8.5h8M12 8.5v5h4l2 5M10 12.5a5 5 0 1 0 5.5 6"/>'),
  card: P('<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/>'),
  nfc: P('<path d="M8 8a6 6 0 0 1 0 8M11.5 5.5a10 10 0 0 1 0 13M15 3a14 14 0 0 1 0 18M4.5 10.5a2 2 0 0 1 0 3"/>'),
  cash: P('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.01M18 14.5v.01"/>'),
  plus: P('<path d="M12 5v14M5 12h14"/>'),
  minus: P('<path d="M5 12h14"/>'),
  trash: P('<path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 13h11l1-13M9 7V4h6v3"/>'),
  close: P('<path d="M6 6l12 12M18 6 6 18"/>'),
  menu: P('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  chevron: P('<path d="m9 6 6 6-6 6"/>', 'class="flip-rtl"'),
  arrow: P('<path d="M5 12h14M13 6l6 6-6 6"/>', 'class="flip-rtl"'),
  filter: P('<path d="M4 6h16M7 12h10M10 18h4"/>'),
  leaf: P('<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>'),
  shield: P('<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>'),
  battery: P('<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M21.5 10.5v3M6 10v4M9.5 10v4"/>'),
  screen: P('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="m9 8 3 3M12 7l4 4M9 12l5 5"/>'),
  port: P('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="9.5" y="17.5" width="5" height="1.6" rx=".8"/><path d="m12.5 8-2 3h3l-2 3"/>'),
  software: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18M8 12l-2 2 2 2M16 12l2 2-2 2M13 11.5l-2 5"/>'),
  playstation: P('<path d="M9 3.5v15l3.5 1.2V7.3c0-.8.4-1.2.9-1 .7.2.8.9.8 1.6v4.3c2.4 1.1 4.3 0 4.3-3 0-3.2-1.1-4.6-4.5-5.7-1.6-.5-3.6-1-5-1.3Z"/><path d="M14 15.5 19.8 13.5c.7-.3.6-.8-.1-1-1-.4-2.5-.3-3.5.1L14 13.4M9 15.3l-4.3 1.5c-1 .4-.9 1 .3 1.3 1.1.3 2.4.3 3.6-.1l.4-.1"/>'),
  instagram: P('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
  tiktok: P('<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.4 5 4.6"/>'),
  facebook: P('<path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a20 20 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H8.6v3h2.6V21"/>'),
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.1.3.6 1.1 1.4 1.8 1 .9 1.8 1.1 2.1 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>',
};
export const icon = (name) => ICONS[name] || ICONS.grid;

// ---------------------------------------------------------------- Logo
/** variant: 'dark' (white letters + red power "o", for dark backgrounds) | 'red' (all red) */
export function logoSVG(variant = 'dark', cls = '') {
  const letters = variant === 'red' ? '#E3051B' : '#FFFFFF';
  return `<svg class="${cls}" viewBox="0 0 152 92" role="img" aria-label="Pigo Megastore">
    <text x="1" y="62" font-family="Nunito, Sora, sans-serif" font-weight="900" font-size="72" textLength="104" lengthAdjust="spacingAndGlyphs" fill="${letters}" direction="ltr">pig</text>
    <g class="logo-power" stroke="#E3051B" stroke-width="10" stroke-linecap="round" fill="none">
      <path d="M137.75 32.94 A13.5 13.5 0 1 1 122.25 32.94"/><line x1="130" y1="18" x2="130" y2="42"/>
    </g>
    <text x="38" y="88" font-family="Nunito, Sora, sans-serif" font-weight="800" font-size="21" textLength="111" lengthAdjust="spacingAndGlyphs" fill="${letters}" direction="ltr">megastore</text>
  </svg>`;
}

// ---------------------------------------------------------------- Product visuals
// Card-level strings that the shared i18n dictionary doesn't carry.
const CARD_S = {
  en: { getIt: 'Ways to get it', save: 'Save' },
  ar: { getIt: 'طرق الاستلام', save: 'وفّر' },
};

/** Product visual: a photo tile when product.image is set, otherwise the glowing icon placeholder.
 *  size: 'card' | 'lg' | 'thumb'. variant 0–3 gives gallery shots a different crop / angle. */
export function productTile(p, size = 'card', variant = 0) {
  const name = tr(p.name);
  const v = ['', 'ptile--v1', 'ptile--v2', 'ptile--v3'][variant % 4];
  if (p.image) {
    // 'lg' is the product page hero (above the fold): load it eagerly with high priority.
    const load = size === 'lg' ? 'fetchpriority="high"' : 'loading="lazy"';
    return `<div class="ptile ptile--${size} ptile--photo ${v}"><img src="${esc(p.image)}" alt="${esc(name)}" width="900" height="900" ${load} decoding="async" /></div>`;
  }
  const tint = p.tint || '#e3051b';
  return `<div class="ptile ptile--${size} ${v}" style="--tint:${esc(tint)}" role="img" aria-label="${esc(name)}">
    <span class="ptile-grid" aria-hidden="true"></span>
    <span class="ptile-glow" aria-hidden="true"></span>
    <span class="ptile-icon">${icon(p.icon)}</span>
    <span class="ptile-floor" aria-hidden="true"></span>
    <span class="ptile-mark" aria-hidden="true">pigo</span>
  </div>`;
}

/** Pickup / delivery / WhatsApp. compact = tiny icon-only chips (cards); otherwise icon + label inline. */
export function fulfillmentBadges(p, compact = false) {
  const q = p ? (getLang() === 'ar' ? `مرحباً، هل المنتج ${tr(p.name)} متوفر؟` : `Hi, is ${tr(p.name)} available?`) : t('wa.default');
  const pickup = t('common.pickup'), delivery = t('common.delivery'), inquire = t('common.inquire');
  if (compact) {
    return `<ul class="fbadges fbadges--compact" aria-label="${esc(L(CARD_S, 'getIt'))}">
    <li class="fb-pickup" title="${esc(pickup)}">${icon('store')}<span class="sr-only">${esc(pickup)}</span></li>
    <li class="fb-delivery" title="${esc(delivery)}">${icon('truck')}<span class="sr-only">${esc(delivery)}</span></li>
    <li class="fb-wa"><a href="${waLink(q)}" target="_blank" rel="noopener" title="${esc(inquire)}" aria-label="${esc(inquire)}">${icon('whatsapp')}</a></li>
  </ul>`;
  }
  return `<ul class="fbadges">
    <li class="fb-pickup">${icon('store')}<span>${esc(pickup)}</span></li>
    <li class="fb-delivery">${icon('truck')}<span>${esc(delivery)}</span></li>
    <li class="fb-wa"><a href="${waLink(q)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(inquire)}</span></a></li>
  </ul>`;
}

export function stockPill(s) {
  return `<span class="stock stock--${esc(s)}"><i aria-hidden="true"></i>${stockLabel(s)}</span>`;
}

/** Standard product card used across category grids, spotlight and "you may also like".
 *  Photo-led: square photo (condition / sale tag + icon-only fulfilment chips over it), then name, stock, price and one add button. */
export function productCard(p, opts = {}) {
  const name = tr(p.name);
  const href = `#/product/${encodeURIComponent(p.id)}`;
  const save = p.compareAt && p.compareAt > p.price ? p.compareAt - p.price : 0;
  const tags = [
    p.condition === 'refurbished' ? `<span class="cond cond--refurbished">${conditionLabel(p.condition)}</span>` : '',
    save ? `<span class="pcard-save">${esc(L(CARD_S, 'save'))} <bdi dir="ltr">${fmtPrice(save)}</bdi></span>` : '',
  ].join('');
  const addLabel = t('common.addToCart');
  return `<article class="pcard tilt${opts.dark ? ' pcard--dark' : ''}" data-reveal>
    <div class="pcard-visual">
      <a class="pcard-media" href="${href}" tabindex="-1" aria-hidden="true">${productTile(p, 'card')}</a>
      ${tags ? `<div class="pcard-tags">${tags}</div>` : ''}
      ${opts.badges === false ? '' : fulfillmentBadges(p, true)}
    </div>
    <div class="pcard-body">
      ${stockPill(p.stock)}
      <a class="pcard-name" href="${href}">${esc(name)}</a>
      <div class="pcard-buy">
        <span class="price">${fmtPrice(p.price)}${p.compareAt ? `<s>${fmtPrice(p.compareAt)}</s>` : ''}</span>
        <button type="button" class="pcard-add" data-add="${esc(p.id)}" title="${esc(addLabel)}" aria-label="${esc(`${addLabel}: ${name}`)}">${icon('cart')}${icon('check')}</button>
      </div>
    </div>
  </article>`;
}

export function paymentIcons() {
  return `<ul class="payicons" aria-label="${esc(t('pay.title'))}">
    <li title="${esc(t('pay.card'))}">${icon('card')}<span>Visa · Mastercard</span></li>
    <li title="${esc(t('pay.nfc'))}">${icon('nfc')}<span>Apple Pay · Google Pay</span></li>
    <li title="${esc(t('pay.cash'))}">${icon('cash')}<span>${esc(t('pay.cash'))}</span></li>
  </ul>`;
}

/** Section heading block */
export function sectionHead({ kicker = '', title = '', sub = '', center = false }) {
  return `<header class="section-head${center ? ' section-head--center' : ''}" data-reveal>
    ${kicker ? `<span class="kicker"><b></b>${esc(kicker)}</span>` : ''}
    <h2>${title}</h2>
    ${sub ? `<p>${esc(sub)}</p>` : ''}
  </header>`;
}

// ---------------------------------------------------------------- Behaviours
let toastTimer;
export function toast(msg, action) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.innerHTML = `${icon('check')}<span>${esc(msg)}</span>${action ? `<a href="${action.href}">${esc(action.label)}</a>` : ''}`;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Reveal-on-scroll for [data-reveal] inside root. */
export function observeReveals(root = document) {
  const els = root.querySelectorAll('[data-reveal]:not(.in)');
  if (reduceMotion() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((e, i) => { e.style.setProperty('--d', `${(i % 6) * 60}ms`); io.observe(e); });
}

/** 3D tilt on .tilt elements (pointer devices only). */
export function bindTilt(root = document) {
  if (reduceMotion() || !matchMedia('(hover: hover)').matches) return;
  root.querySelectorAll('.tilt').forEach((el) => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = '1';
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });
}
