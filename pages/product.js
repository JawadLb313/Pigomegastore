// Product detail page — #/product/:id
import { L, tr, esc, icon, waLink, fmtPrice, productTile, productCard, fulfillmentBadges, stockPill, paymentIcons, sectionHead, bindTilt } from '../ui.js';
import { t } from '../i18n.js';
import { products, getProduct, getCategory } from '../products.js';

const S = {
  en: {
    home: 'Home',
    crumbs: 'Breadcrumb',
    gallery: 'Product images',
    view: (n) => `View image ${n}`,
    save: 'Save',
    qty: 'Quantity',
    dec: 'Decrease quantity',
    inc: 'Increase quantity',
    askWa: 'Ask via WhatsApp',
    waMsg: (n) => `Hi, is ${n} available?`,
    specs: 'Key specs',
    getIt: 'How you get it',
    priceNote: 'Prices in USD. Final price confirmed in store.',
    relKicker: 'Keep browsing',
    relTitle: 'You may also like',
    nfTitle: 'This product isn’t on our shelves',
    nfSub: 'It may have sold out or the link has changed. Browse the catalogue, or ask us on WhatsApp and we’ll check stock for you.',
    nfCta: 'Browse all products',
    nfWa: 'Hi, I’m looking for a product I saw on your website. Can you help?',
    askUs: 'Ask on WhatsApp',
  },
  ar: {
    home: 'الرئيسية',
    crumbs: 'مسار التنقل',
    gallery: 'صور المنتج',
    view: (n) => `عرض الصورة ${n}`,
    save: 'وفّر',
    qty: 'الكمية',
    dec: 'إنقاص الكمية',
    inc: 'زيادة الكمية',
    askWa: 'اسأل عبر واتساب',
    waMsg: (n) => `مرحباً، هل المنتج ${n} متوفر؟`,
    specs: 'المواصفات الرئيسية',
    getIt: 'طرق الاستلام',
    priceNote: 'الأسعار بالدولار الأميركي، ويُؤكَّد السعر النهائي في المتجر.',
    relKicker: 'تابع التصفّح',
    relTitle: 'قد يعجبك أيضاً',
    nfTitle: 'هذا المنتج غير موجود على رفوفنا',
    nfSub: 'ربما نفدت الكمية أو تغيّر الرابط. تصفّح الكتالوج أو راسلنا عبر واتساب لنتحقق من توفره لك.',
    nfCta: 'تصفّح جميع المنتجات',
    nfWa: 'مرحباً، أبحث عن منتج رأيته على موقعكم. هل يمكنكم مساعدتي؟',
    askUs: 'اسألنا عبر واتساب',
  },
};

const MAX_QTY = 10;
// Quantity + selected shot survive a language re-render of the same product.
let mem = { id: null, qty: 1, shot: 0 };

function related(p) {
  const others = products.filter((x) => x.id !== p.id);
  // same category first (different product types before near-duplicates), then featured others
  const same = others.filter((x) => x.category === p.category)
    .sort((a, b) => (a.icon === p.icon) - (b.icon === p.icon) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const feat = others.filter((x) => x.category !== p.category && x.featured);
  const rest = others.filter((x) => x.category !== p.category && !x.featured);
  return [...same, ...feat, ...rest].slice(0, 4);
}

function notFound() {
  return `<section class="section shop-nf">
    <div class="container">
      <div class="shop-nf-card glass" data-reveal>
        <span class="shop-emblem shop-emblem--sm" aria-hidden="true">${icon('cart')}</span>
        <h1>${esc(L(S, 'nfTitle'))}</h1>
        <p>${esc(L(S, 'nfSub'))}</p>
        <div class="shop-empty-actions">
          <a class="btn btn-red" href="#/category/all">${esc(L(S, 'nfCta'))}${icon('arrow')}</a>
          <a class="btn btn-wa" href="${waLink(L(S, 'nfWa'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 'askUs'))}</span></a>
        </div>
      </div>
    </div>
  </section>`;
}

export default {
  title(params) {
    const p = getProduct(params.id);
    return p ? tr(p.name) : t('common.notFound');
  },

  render(params) {
    const p = getProduct(params.id);
    if (!p) return notFound();
    if (mem.id !== p.id) mem = { id: p.id, qty: 1, shot: 0 };

    const name = tr(p.name);
    const cat = getCategory(p.category);
    const save = p.compareAt && p.compareAt > p.price ? p.compareAt - p.price : 0;
    const thumbs = [0, 1, 2, 3].map((v) => `
      <button type="button" class="pd-thumb" data-shot="${v}" aria-pressed="${mem.shot === v}" aria-label="${esc(L(S, 'view')(v + 1))}">
        ${productTile(p, 'thumb', v)}
      </button>`).join('');
    const specs = (p.specs || []).map((r) => `<tr><th scope="row">${esc(tr(r.k))}</th><td>${esc(tr(r.v))}</td></tr>`).join('');

    return `
    <section class="pd">
      <div class="pd-bg" aria-hidden="true"></div>
      <div class="container">
        <nav class="crumbs" aria-label="${esc(L(S, 'crumbs'))}">
          <ol>
            <li><a href="#/">${esc(L(S, 'home'))}</a></li>
            ${cat ? `<li>${icon('chevron')}<a href="#/category/${cat.slug}">${esc(tr(cat.name))}</a></li>` : ''}
            <li>${icon('chevron')}<span aria-current="page">${esc(name)}</span></li>
          </ol>
        </nav>

        <div class="pd-grid">
          <div class="pd-gallery" role="group" aria-label="${esc(L(S, 'gallery'))}">
            <div class="pd-stage">
              <div class="pd-main tilt" data-main>${productTile(p, 'lg', mem.shot)}
                <span class="cond cond--${p.condition}">${esc(t(p.condition === 'refurbished' ? 'common.refurbished' : 'common.new'))}</span>
              </div>
              <span class="pd-glow" aria-hidden="true"></span>
            </div>
            <div class="pd-thumbs">${thumbs}</div>
          </div>

          <div class="pd-info">
            <div class="pd-info-inner">
              ${cat ? `<a class="kicker pd-cat" href="#/category/${cat.slug}"><b></b>${esc(tr(cat.name))}</a>` : ''}
              <h1 class="pd-name">${esc(name)}</h1>
              <div class="pd-tags">
                <span class="pd-edition pd-edition--${p.condition}">${icon(p.condition === 'refurbished' ? 'refurb' : 'shield')}<span>${esc(tr(p.edition))}</span></span>
                ${stockPill(p.stock)}
              </div>
              <div class="pd-price">
                <span class="price">${fmtPrice(p.price)}${p.compareAt ? `<s>${fmtPrice(p.compareAt)}</s>` : ''}</span>
                ${save ? `<span class="pd-save">${esc(L(S, 'save'))} <bdi dir="ltr">${fmtPrice(save)}</bdi></span>` : ''}
              </div>
              <p class="pd-desc">${esc(tr(p.description))}</p>

              <div class="pd-buy">
                <div class="pd-qty" role="group" aria-label="${esc(L(S, 'qty'))}">
                  <button type="button" data-step="-1" aria-label="${esc(L(S, 'dec'))}"${mem.qty <= 1 ? ' disabled' : ''}>${icon('minus')}</button>
                  <output data-qty-out aria-live="polite">${mem.qty}</output>
                  <button type="button" data-step="1" aria-label="${esc(L(S, 'inc'))}"${mem.qty >= MAX_QTY ? ' disabled' : ''}>${icon('plus')}</button>
                </div>
                <button type="button" class="btn btn-red pd-add" data-add="${esc(p.id)}" data-qty="${mem.qty}">${icon('cart')}<span>${esc(t('common.addToCart'))}</span></button>
              </div>
              <a class="btn btn-wa btn-block pd-wa" href="${waLink(L(S, 'waMsg')(name))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 'askWa'))}</span></a>

              <div class="pd-panel glass">
                <h2 class="pd-h">${esc(L(S, 'specs'))}</h2>
                <table class="pd-specs"><tbody>${specs}</tbody></table>
              </div>

              <div class="pd-panel glass">
                <h2 class="pd-h">${esc(L(S, 'getIt'))}</h2>
                ${fulfillmentBadges(p)}
              </div>

              <div class="pd-pay">
                <span class="pd-h">${esc(t('pay.title'))}</span>
                ${paymentIcons()}
                <p class="pd-note">${esc(L(S, 'priceNote'))}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--alt pd-related">
      <div class="container">
        ${sectionHead({ kicker: L(S, 'relKicker'), title: esc(L(S, 'relTitle')) })}
        <div class="pgrid pd-rel-grid">${related(p).map((x) => productCard(x)).join('')}</div>
      </div>
    </section>`;
  },

  mount(root, params) {
    const p = getProduct(params.id);
    if (!p) return;
    const main = root.querySelector('[data-main]');
    const out = root.querySelector('[data-qty-out]');
    const add = root.querySelector('.pd-add');
    const dec = root.querySelector('[data-step="-1"]');
    const inc = root.querySelector('[data-step="1"]');

    const setQty = (q) => {
      mem.qty = Math.min(MAX_QTY, Math.max(1, q));
      out.textContent = String(mem.qty);
      add.dataset.qty = String(mem.qty);
      dec.disabled = mem.qty <= 1;
      inc.disabled = mem.qty >= MAX_QTY;
    };

    const onClick = (e) => {
      const step = e.target.closest('[data-step]');
      if (step) { setQty(mem.qty + Number(step.dataset.step)); return; }
      const th = e.target.closest('[data-shot]');
      if (th) {
        const v = Number(th.dataset.shot);
        if (v === mem.shot) return;
        mem.shot = v;
        root.querySelectorAll('[data-shot]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.shot) === v)));
        const tile = main.querySelector('.ptile');
        const next = document.createElement('div');
        next.innerHTML = productTile(p, 'lg', v);
        const el = next.firstElementChild;
        el.classList.add('pd-swap');
        tile.replaceWith(el);
      }
    };
    root.addEventListener('click', onClick);
    bindTilt(root);
    return () => root.removeEventListener('click', onClick);
  },
};
