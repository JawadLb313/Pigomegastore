// Home page: hero carousel + 3D emblem, "Hot right now" showcase (with the DualSense colour picker),
// cinematic PC banner, photo categories, then the services: money transfer, repairs and visit us.
import { L, tr, esc, waLink, icon, productTile, fmtPrice, MAPS_URL } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { products, categories, productsIn } from '../products.js';
import { mountEmblemCSS } from '../emblem-css.js';

const S = {
  en: {
    // hero
    s1Eyebrow: 'Sidon · Gaming · Mobiles · Tech',
    s1Title: '<em>Gaming, Mobiles &amp; Tech</em> in Sidon.',
    s1Sub: '100% original gear, ready to take home today.',
    s1Cta1: 'Shop now',
    s1Cta2: 'Gaming',
    s2Eyebrow: 'New drop · 100% original',
    s2Title: 'PS5 <em>DualSense</em> in every colour.',
    s2Sub: 'Sealed controllers and PS VR2, on the wall now.',
    s2Cta1: 'Shop gaming',
    s2Cta2: 'Check stock',
    s2Wa: 'Hi Pigo, which DualSense colours and VR gear do you have in stock?',
    s3Eyebrow: 'Phones · iPhone · Galaxy',
    s3Title: 'The latest <em>iPhone &amp; Galaxy</em>, in stock.',
    s3Sub: 'New flagships and certified refurbished phones.',
    s3Cta1: 'Shop phones',
    s3Cta2: 'Ask on WhatsApp',
    s3Wa: 'Hi Pigo, which iPhone and Galaxy models do you have in stock?',
    dots: ['Gaming & tech', 'DualSense drop', 'Latest phones'],
    slidesLabel: 'Featured highlights',
    slideOf: 'Slide {n} of 3',
    meta1: 'Google Maps', meta2: 'Open daily', meta3: 'Original',
    altStore: 'Pigo Megastore storefront at night in Sidon',
    altWall: 'Wall of PS5 DualSense controllers, consoles and racing wheels',
    altShelf: 'Gaming keyboards and mice on lit shelves',
    altCases: 'RGB gaming PC cases on display',
    tagStore: 'Sidon storefront', tagWall: 'Gaming wall',
    // hot right now
    hotTitle: 'Hot right now',
    shopAll: 'Shop all',
    shopAllLong: 'Shop all products',
    dsKicker: 'Spotlight · PS5',
    dsName: 'DualSense Wireless Controller',
    colour: 'Colour',
    // banner
    bnTitle: 'Build your <em>dream setup.</em>',
    bnCta: 'Shop PC gaming',
    // categories
    catTitle: 'Shop by category',
    catShort: { gaming: 'Gaming & VR', phones: 'Phones', pc: 'PC Gaming', laptops: 'Laptops', accessories: 'Accessories', refurbished: 'Refurbished', all: 'Shop all' },
    items: '{n} items',
    item: '1 item',
    // transfer
    txTitle: 'Send money',
    txSub: 'Whish, Western Union &amp; more, at our Sidon counter until 1 AM.',
    txPartners: 'Partners',
    fx: '$ € £ Exchange',
    txCta: 'Send money',
    txWa: 'Hi Pigo, I would like to send money.',
    altTx: 'Paying with a phone at the counter',
    // repairs
    rpTitle: 'Repairs, <em>done right.</em>',
    rpSub: 'Phones, consoles and laptops, fixed with quality parts.',
    altRepair: 'Technician repairing a smartphone',
    devLabel: 'Device', issLabel: 'Issue',
    devices: { iphone: 'iPhone', samsung: 'Samsung', playstation: 'PlayStation', laptop: 'Laptop' },
    issues: { screen: 'Screen', battery: 'Battery', port: 'Charging port', software: 'Software' },
    pick: 'Pick a device and an issue',
    rpBtn: 'Get a quote on WhatsApp',
    rpMsg: 'Hi Pigo, I need a repair quote: {d} – {i}',
    // visit
    vTitle: 'Visit the store',
    parking: 'Free parking',
    rating: '5.0 on Google Maps',
    directions: 'Get directions',
    vWa: 'WhatsApp us',
    vWaMsg: 'Hi Pigo, I am planning to visit the store. Is it open now?',
  },
  ar: {
    s1Eyebrow: 'صيدا · ألعاب · هواتف · تكنولوجيا',
    s1Title: '<em>الألعاب، الهواتف والتكنولوجيا</em> في صيدا.',
    s1Sub: 'منتجات أصلية ١٠٠٪، جاهزة للاستلام اليوم.',
    s1Cta1: 'تسوّق الآن',
    s1Cta2: 'الألعاب',
    s2Eyebrow: 'وصل حديثاً · أصلي ١٠٠٪',
    s2Title: 'يد تحكم <em>DualSense</em> بكل الألوان.',
    s2Sub: 'أذرع تحكم مختومة ونظارة PS VR2، متوفرة الآن.',
    s2Cta1: 'تسوّق الألعاب',
    s2Cta2: 'اسأل عن التوفر',
    s2Wa: 'مرحباً بيغو، ما هي ألوان DualSense ومعدات VR المتوفرة لديكم؟',
    s3Eyebrow: 'هواتف · آيفون · جالكسي',
    s3Title: 'أحدث هواتف <em>آيفون وجالكسي</em>، متوفرة الآن.',
    s3Sub: 'أحدث الأجهزة الرائدة وهواتف مجددة معتمدة.',
    s3Cta1: 'تسوّق الهواتف',
    s3Cta2: 'اسألنا عبر واتساب',
    s3Wa: 'مرحباً بيغو، ما هي موديلات آيفون وجالكسي المتوفرة لديكم؟',
    dots: ['ألعاب وتكنولوجيا', 'DualSense الجديدة', 'أحدث الهواتف'],
    slidesLabel: 'أبرز العروض',
    slideOf: 'الشريحة {n} من 3',
    meta1: 'خرائط جوجل', meta2: 'مفتوح يومياً', meta3: 'أصلي',
    altStore: 'واجهة متجر بيغو ميغاستور ليلاً في صيدا',
    altWall: 'جدار من أذرع تحكم DualSense وأجهزة الألعاب ومقاود السباق',
    altShelf: 'لوحات مفاتيح وفأرات ألعاب على رفوف مضاءة',
    altCases: 'صناديق كمبيوتر ألعاب بإضاءة RGB معروضة',
    tagStore: 'فرعنا في صيدا', tagWall: 'جدار الألعاب',
    hotTitle: 'الأكثر طلباً الآن',
    shopAll: 'تسوّق الكل',
    shopAllLong: 'تسوّق جميع المنتجات',
    dsKicker: 'تحت الضوء · PS5',
    dsName: 'يد تحكم DualSense اللاسلكية',
    colour: 'اللون',
    bnTitle: 'جهّز <em>تجميعة أحلامك.</em>',
    bnCta: 'تسوّق معدات الكمبيوتر',
    catTitle: 'تسوّق حسب القسم',
    catShort: { gaming: 'الألعاب و VR', phones: 'الهواتف', pc: 'ألعاب الكمبيوتر', laptops: 'اللابتوبات', accessories: 'الإكسسوارات', refurbished: 'أجهزة مجددة', all: 'تسوّق الكل' },
    items: '{n} منتج',
    item: 'منتج واحد',
    txTitle: 'أرسل حوالة',
    txSub: 'ويش، ويسترن يونيون والمزيد، في فرعنا في صيدا حتى الواحدة فجراً.',
    txPartners: 'شركاؤنا',
    fx: 'صرافة $ € £',
    txCta: 'أرسل حوالة',
    txWa: 'مرحباً بيغو، أود إرسال حوالة.',
    altTx: 'الدفع بالهاتف عند الصندوق',
    rpTitle: 'صيانة <em>باحترافية.</em>',
    rpSub: 'هواتف، أجهزة ألعاب ولابتوبات، بقطع غيار عالية الجودة.',
    altRepair: 'فنّي يصلح هاتفاً ذكياً',
    devLabel: 'الجهاز', issLabel: 'المشكلة',
    devices: { iphone: 'آيفون', samsung: 'سامسونج', playstation: 'بلايستيشن', laptop: 'لابتوب' },
    issues: { screen: 'الشاشة', battery: 'البطارية', port: 'منفذ الشحن', software: 'البرمجيات' },
    pick: 'اختر الجهاز والمشكلة',
    rpBtn: 'احصل على تسعيرة عبر واتساب',
    rpMsg: 'مرحباً بيغو، أحتاج تسعيرة صيانة: {d} – {i}',
    vTitle: 'زورونا في المتجر',
    parking: 'موقف مجاني',
    rating: '5.0 على خرائط جوجل',
    directions: 'احصل على الاتجاهات',
    vWa: 'راسلنا عبر واتساب',
    vWaMsg: 'مرحباً بيغو، أخطط لزيارة المتجر. هل أنتم مفتوحون الآن؟',
  },
};

const DEVICE_ICONS = { iphone: 'phone', samsung: 'phone', playstation: 'controller', laptop: 'laptop' };
const ISSUE_ICONS = { screen: 'screen', battery: 'battery', port: 'port', software: 'software' };
const HOT_ORDER = ['gaming', 'phones', 'laptops', 'pc']; // one of each first, so the grid mixes categories
const CAT_ORDER = ['gaming', 'phones', 'pc', 'laptops', 'accessories', 'refurbished', 'all'];

// Module-level state survives a language re-render.
let heroIdx = 0;
let dsIdx = 0;
const repair = { device: null, issue: null };

const fill = (s, map) => s.replace(/\{(\w)\}/g, (_, k) => map[k] ?? '');
const priceHTML = (p) => `${fmtPrice(p.price)}${p.compareAt ? `<s>${fmtPrice(p.compareAt)}</s>` : ''}`;
const productHref = (p) => `#/product/${encodeURIComponent(p.id)}`;
const waBtn = (msg, label, cls = '') => `<a class="btn btn-wa${cls}" href="${waLink(msg)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(label)}</span></a>`;

/** Short section head: a title and, optionally, one link at the end. */
const head = (id, title, link) => `
  <header class="hhead" data-reveal>
    <h2 id="${id}">${title}</h2>
    ${link ? `<a class="hlink" href="${link.href}">${esc(link.label)}${icon('arrow')}</a>` : ''}
  </header>`;

// ---------------------------------------------------------------- Hero
function heroHTML() {
  const slides = [
    { eb: 's1Eyebrow', title: 's1Title', sub: 's1Sub', ctas: `
        <a class="btn btn-red" href="#/category/all">${icon('cart')}<span>${esc(L(S, 's1Cta1'))}</span></a>
        <a class="btn btn-ghost" href="#/category/gaming">${icon('controller')}<span>${esc(L(S, 's1Cta2'))}</span></a>` },
    { eb: 's2Eyebrow', title: 's2Title', sub: 's2Sub', ctas: `
        <a class="btn btn-red" href="#/category/gaming">${icon('controller')}<span>${esc(L(S, 's2Cta1'))}</span></a>
        ${waBtn(L(S, 's2Wa'), L(S, 's2Cta2'))}` },
    { eb: 's3Eyebrow', title: 's3Title', sub: 's3Sub', ctas: `
        <a class="btn btn-red" href="#/category/phones">${icon('phone')}<span>${esc(L(S, 's3Cta1'))}</span></a>
        ${waBtn(L(S, 's3Wa'), L(S, 's3Cta2'))}` },
  ];
  const dots = L(S, 'dots');
  return `
  <section class="hero" data-slide="${heroIdx}">
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="hero-led l1" aria-hidden="true"></div>
    <div class="hero-led l2" aria-hidden="true"></div>
    <div class="container">
      <div class="hero-copy">
        <div class="hero-stack" id="heroStack" aria-live="off" aria-roledescription="carousel" aria-label="${esc(L(S, 'slidesLabel'))}">
          ${slides.map((s, i) => `
          <div class="hero-slide${i === heroIdx ? ' is-active' : ''}" id="hs-${i}" role="group" aria-roledescription="slide" aria-label="${esc(fill(L(S, 'slideOf'), { n: i + 1 }))}"${i === heroIdx ? '' : ' inert aria-hidden="true"'}>
            <span class="eyebrow" style="--i:0"><b></b>${esc(L(S, s.eb))}</span>
            ${i === 0 ? `<h1 class="hero-title" style="--i:1">${L(S, s.title)}</h1>` : `<h2 class="hero-title" style="--i:1">${L(S, s.title)}</h2>`}
            <p class="sub" style="--i:2">${esc(L(S, s.sub))}</p>
            <div class="hero-ctas" style="--i:3">${s.ctas}</div>
          </div>`).join('')}
        </div>
        <div class="hero-meta">
          <div><strong>5.0 <span class="star-ico">${icon('star')}</span></strong>${esc(L(S, 'meta1'))}</div>
          <div><strong>${getLang() === 'ar' ? '٨ص – ١ فجراً' : '8 AM – 1 AM'}</strong>${esc(L(S, 'meta2'))}</div>
          <div><strong>100%</strong>${esc(L(S, 'meta3'))}</div>
        </div>
      </div>
      <div class="stage" aria-hidden="false">
        <div class="stage-3d" id="hero3d" aria-hidden="true"></div>
        <div class="stage-cards">
          <figure class="photo-card pc-a"><img src="assets/storefront.jpg" alt="${esc(L(S, 'altStore'))}" width="1336" height="1400" fetchpriority="high" /><span class="tag">${esc(L(S, 'tagStore'))}</span></figure>
          <figure class="photo-card pc-b"><img src="assets/gaming-wall.jpg" alt="${esc(L(S, 'altWall'))}" width="1337" height="665" /><span class="tag">${esc(L(S, 'tagWall'))}</span></figure>
          <figure class="photo-card pc-c"><img src="assets/shelf-peripherals.jpg" alt="${esc(L(S, 'altShelf'))}" width="898" height="1400" decoding="async" /></figure>
          <figure class="photo-card pc-d"><img src="assets/pc-cases.jpg" alt="${esc(L(S, 'altCases'))}" width="1400" height="898" decoding="async" /></figure>
        </div>
      </div>
    </div>
    <div class="hero-slides">
      <div class="container" role="group" aria-label="${esc(L(S, 'slidesLabel'))}">
        ${dots.map((d, i) => `<button type="button" class="slide-dot${i === heroIdx ? ' active' : ''}" data-go="${i}" aria-controls="hs-${i}"${i === heroIdx ? ' aria-current="true"' : ''} aria-label="${esc(fill(L(S, 'slideOf'), { n: i + 1 }))}: ${esc(d)}">
          <span class="bar" aria-hidden="true"><i></i></span><span class="lbl"><span class="num">0${i + 1}</span> · ${esc(d)}</span>
        </button>`).join('')}
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Hot right now (+ DualSense colours)
const dualsenses = () => products.filter((p) => p.id.startsWith('dualsense-'));
const colourOf = (p) => tr(p.name).split(' – ').pop();

function hotList() {
  const pool = products.filter((p) => p.featured && !p.id.startsWith('dualsense-'));
  const out = [];
  // round-robin through the categories so the first four already mix gaming, phones, laptops and PC
  while (pool.length) {
    let took = false;
    for (const c of HOT_ORDER) {
      const i = pool.findIndex((p) => p.category === c);
      if (i > -1) { out.push(pool.splice(i, 1)[0]); took = true; }
    }
    if (!took) out.push(...pool.splice(0));
  }
  return out.slice(0, 6);
}

function hotCard(p) {
  const name = tr(p.name);
  return `<article class="hcard tilt" data-reveal>
    <a class="hcard-media" href="${productHref(p)}" tabindex="-1" aria-hidden="true">${productTile(p, 'card')}</a>
    <div class="hcard-body">
      <a class="hcard-name" href="${productHref(p)}">${esc(name)}</a>
      <div class="hcard-buy">
        <span class="price">${priceHTML(p)}</span>
        <button type="button" class="btn btn-red hcard-add" data-add="${esc(p.id)}" aria-label="${esc(t('common.addToCart'))}: ${esc(name)}" title="${esc(t('common.addToCart'))}">${icon('cart')}</button>
      </div>
    </div>
  </article>`;
}

function dsCardHTML(list) {
  if (!list.length) return '';
  if (dsIdx >= list.length) dsIdx = 0;
  const p = list[dsIdx];
  return `<article class="ds tilt" id="dsCard" data-reveal>
    <span class="ds-glow" style="--c:${esc(p.tint || '#e3051b')}" aria-hidden="true"></span>
    <a class="ds-media" id="dsLink" href="${productHref(p)}" aria-label="${esc(tr(p.name))}">
      <img id="dsImg" src="${esc(p.image || '')}" alt="${esc(tr(p.name))}" width="900" height="900" loading="lazy" decoding="async" />
    </a>
    <div class="ds-body">
      <p class="ds-kicker">${esc(L(S, 'dsKicker'))}</p>
      <h3 class="ds-name">${esc(L(S, 'dsName'))}</h3>
      <div class="ds-pick">
        <div class="swatches" role="group" aria-label="${esc(L(S, 'colour'))}">
          ${list.map((d, i) => `<button type="button" class="sw" data-ds="${i}" style="--c:${esc(d.tint || '#888')}" aria-pressed="${i === dsIdx}" aria-label="${esc(colourOf(d))}" title="${esc(colourOf(d))}"></button>`).join('')}
        </div>
        <span class="ds-colour" id="dsColour" aria-live="polite">${esc(colourOf(p))}</span>
      </div>
      <div class="ds-buy">
        <span class="price" id="dsPrice">${priceHTML(p)}</span>
        <button type="button" class="btn btn-red" id="dsAdd" data-add="${esc(p.id)}">${icon('cart')}<span>${esc(t('common.addToCart'))}</span></button>
      </div>
    </div>
  </article>`;
}

function hotHTML() {
  return `
  <section class="hsec hot" aria-labelledby="hotTitle">
    <div class="container">
      ${head('hotTitle', esc(L(S, 'hotTitle')), { href: '#/category/all', label: L(S, 'shopAll') })}
      <div class="hot-grid">
        ${dsCardHTML(dualsenses())}
        <div class="hot-track">
          ${hotList().map(hotCard).join('')}
          <a class="hcard hcard--all" href="#/category/all"><span class="hcard-all-ico" aria-hidden="true">${icon('arrow')}</span><span>${esc(L(S, 'shopAllLong'))}</span></a>
        </div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Cinematic PC banner
function bannerHTML() {
  return `
  <section class="hsec hsec--tight" aria-labelledby="bnTitle">
    <div class="container">
      <a class="banner tilt" href="#/category/pc" data-reveal>
        <img src="assets/photos/banner-gaming.jpg" alt="" width="2000" height="1000" loading="lazy" decoding="async" />
        <span class="banner-shade" aria-hidden="true"></span>
        <span class="banner-copy">
          <h2 id="bnTitle">${L(S, 'bnTitle')}</h2>
          <span class="btn btn-red"><span>${esc(L(S, 'bnCta'))}</span>${icon('arrow')}</span>
        </span>
      </a>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Categories
function categoriesHTML() {
  const short = L(S, 'catShort');
  const slugs = CAT_ORDER.filter((s) => categories.some((c) => c.slug === s));
  const tile = (slug) => {
    const n = slug === 'all' ? products.length : productsIn(slug).length;
    const count = n === 1 ? L(S, 'item') : fill(L(S, 'items'), { n });
    return `<a class="ctile ctile--${slug} tilt" href="#/category/${slug}" data-reveal>
      <img src="assets/photos/cat-${slug}.jpg" alt="" width="1200" height="1200" loading="lazy" decoding="async" />
      <span class="ctile-copy"><strong>${esc(short[slug])}</strong><small>${esc(count)}</small></span>
      <span class="ctile-go" aria-hidden="true">${icon('arrow')}</span>
    </a>`;
  };
  return `
  <section class="hsec cats" aria-labelledby="catTitle">
    <div class="container">
      ${head('catTitle', esc(L(S, 'catTitle')))}
      <div class="cgrid">${slugs.map(tile).join('')}</div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Money transfer
function transferHTML() {
  const marks = [['wu', 'WESTERN UNION'], ['mg', 'MoneyGram'], ['wh', 'whish money'], ['vf', 'Vodafone Cash'], ['zn', 'Zain Cash']];
  return `
  <section class="hsec tx" id="transfer" aria-labelledby="txTitle">
    <div class="container">
      <div class="tx-band" data-reveal>
        <div class="tx-media"><img src="assets/photos/banner-transfer.jpg" alt="${esc(L(S, 'altTx'))}" width="1600" height="1000" loading="lazy" decoding="async" /></div>
        <div class="tx-copy">
          <h2 id="txTitle">${esc(L(S, 'txTitle'))}</h2>
          <p>${L(S, 'txSub')}</p>
          <ul class="tx-marks" aria-label="${esc(L(S, 'txPartners'))}">
            ${marks.map(([k, w]) => `<li class="mk mk--${k}" lang="en" dir="ltr">${esc(w)}</li>`).join('')}
            <li class="mk mk--fx">${esc(L(S, 'fx'))}</li>
          </ul>
          ${waBtn(L(S, 'txWa'), L(S, 'txCta'))}
        </div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Repairs
function repairStateHTML() {
  const d = repair.device ? L(S, 'devices')[repair.device] : null;
  const i = repair.issue ? L(S, 'issues')[repair.issue] : null;
  return d || i ? `${esc(d || '…')} <span aria-hidden="true">·</span> ${esc(i || '…')}` : esc(L(S, 'pick'));
}

function repairsHTML() {
  const chips = (obj, key, icons) => Object.keys(obj).map((k) =>
    `<button type="button" class="chip" data-r${key}="${k}" aria-pressed="${repair[key === 'dev' ? 'device' : 'issue'] === k}">${icon(icons[k])}<span>${esc(obj[k])}</span></button>`).join('');
  return `
  <section class="hsec rp" id="repairs" aria-labelledby="rpTitle">
    <div class="container rp-grid">
      <div class="rp-media" data-reveal>
        <img src="assets/photos/banner-repair.jpg" alt="${esc(L(S, 'altRepair'))}" width="1600" height="1000" loading="lazy" decoding="async" />
      </div>
      <div class="rp-copy" data-reveal>
        <h2 id="rpTitle">${L(S, 'rpTitle')}</h2>
        <p class="hsub">${esc(L(S, 'rpSub'))}</p>
        <div class="rflow" id="rflow">
          <div class="rrow" role="group" aria-label="${esc(L(S, 'devLabel'))}"><span class="rlbl" aria-hidden="true">${esc(L(S, 'devLabel'))}</span><div class="chips">${chips(L(S, 'devices'), 'dev', DEVICE_ICONS)}</div></div>
          <div class="rrow" role="group" aria-label="${esc(L(S, 'issLabel'))}"><span class="rlbl" aria-hidden="true">${esc(L(S, 'issLabel'))}</span><div class="chips">${chips(L(S, 'issues'), 'iss', ISSUE_ICONS)}</div></div>
          <div class="rgo">
            <button type="button" class="btn btn-wa" id="repairGo"${repair.device && repair.issue ? '' : ' disabled'}>${icon('whatsapp')}<span>${esc(L(S, 'rpBtn'))}</span></button>
            <span class="rsum" id="rSummary" aria-live="polite">${repairStateHTML()}</span>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Visit
function visitHTML() {
  const facts = [
    ['pin', esc(t('strip.address'))],
    ['clock', esc(t('footer.hoursValue'))],
    ['parking', esc(L(S, 'parking'))],
    ['star', esc(L(S, 'rating'))],
  ];
  return `
  <section class="hsec visit" id="visit" aria-labelledby="vTitle">
    <div class="container visit-grid">
      <div class="visit-copy" data-reveal>
        <h2 id="vTitle">${esc(L(S, 'vTitle'))}</h2>
        <ul class="vfacts">${facts.map(([ic, txt]) => `<li class="vf--${ic}">${icon(ic)}<span>${txt}</span></li>`).join('')}</ul>
        <div class="visit-ctas">
          <a class="btn btn-red" href="${MAPS_URL}" target="_blank" rel="noopener">${icon('pin')}<span>${esc(L(S, 'directions'))}</span></a>
          ${waBtn(L(S, 'vWaMsg'), L(S, 'vWa'))}
        </div>
      </div>
      <figure class="visit-photo" data-reveal>
        <img src="assets/storefront.jpg" alt="${esc(L(S, 'altStore'))}" width="1336" height="1400" loading="lazy" decoding="async" />
      </figure>
    </div>
  </section>`;
}

const led = () => '<div class="led-line" aria-hidden="true"></div>';

export default {
  title: () => '',
  render() {
    return heroHTML() + hotHTML() + bannerHTML() + categoriesHTML() + led() + transferHTML() + repairsHTML() + visitHTML();
  },
  mount(root) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offs = [];
    const on = (el, ev, fn, opt) => { if (!el) return; el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };

    // --- 3D emblem. three.js starts downloading now (during the intro); the scene is built once the
    // intro hands over, so its set-up never stutters the intro. Without WebGL 2 (common on PCs with no
    // graphics acceleration), or if three.js fails to load or the GPU context is lost, a CSS 3D emblem
    // takes its place so the photos always orbit something.
    const host3d = document.getElementById('hero3d');
    const mod3d = import('../hero3d.js').catch(() => null);
    let h3d = null, alive = true, usingCSS = false;
    const useCSS = () => {
      if (!alive || usingCSS) return;
      usingCSS = true;
      try { h3d?.destroy(); } catch (e) { /* already gone */ }
      h3d = mountEmblemCSS(host3d);
    };
    const mount3d = async () => {
      const m = await mod3d;
      if (!alive || h3d) return;
      let r = null;
      try { r = m ? m.mountHero3D(host3d, { onFail: useCSS }) : null; } catch (e) { r = null; }
      if (r && alive && !usingCSS) h3d = r; else { r?.destroy(); useCSS(); }
    };
    if (window.__pigoIntro) on(window, 'pigo:intro', mount3d, { once: true }); else mount3d();

    // --- Hero carousel
    const hero = root.querySelector('.hero');
    const stack = root.querySelector('#heroStack');
    const slides = [...root.querySelectorAll('.hero-slide')];
    const dots = [...root.querySelectorAll('.slide-dot')];
    const go = (i, user = false) => {
      heroIdx = (i + slides.length) % slides.length;
      hero.dataset.slide = heroIdx;
      slides.forEach((s, k) => {
        const act = k === heroIdx;
        s.classList.toggle('is-active', act);
        s.toggleAttribute('inert', !act);
        if (act) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      });
      dots.forEach((d, k) => {
        d.classList.toggle('active', k === heroIdx);
        if (k === heroIdx) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
      if (user) stack.setAttribute('aria-live', 'polite');
    };
    if (reduce) hero.classList.add('no-auto');
    else {
      // The active indicator's progress animation is the timer: pausing the animation pauses the carousel.
      on(hero, 'animationend', (e) => { if (e.animationName === 'heroProg') go(heroIdx + 1); });
    }
    dots.forEach((d) => on(d, 'click', () => go(+d.dataset.go, true)));
    on(hero.querySelector('.hero-slides'), 'keydown', (e) => {
      const k = e.key;
      const rtl = document.documentElement.dir === 'rtl';
      let n = null;
      if (k === 'ArrowRight') n = heroIdx + (rtl ? -1 : 1);
      else if (k === 'ArrowLeft') n = heroIdx + (rtl ? 1 : -1);
      else if (k === 'Home') n = 0;
      else if (k === 'End') n = slides.length - 1;
      if (n === null) return;
      e.preventDefault();
      go(n, true);
      dots[heroIdx].focus();
    });
    const pauseOn = (el, cls) => {
      on(el, 'pointerenter', (e) => { if (e.pointerType === 'mouse') hero.classList.add(cls); });
      on(el, 'pointerleave', () => hero.classList.remove(cls));
    };
    pauseOn(root.querySelector('.hero-copy'), 'p-hover');
    pauseOn(root.querySelector('.hero-slides'), 'p-hover2');
    on(hero, 'focusin', () => hero.classList.add('p-focus'));
    on(hero, 'focusout', (e) => { if (!hero.contains(e.relatedTarget)) hero.classList.remove('p-focus'); });

    // --- Photo cards orbit the 3D power emblem. They pass in front of it (above the canvas)
    // and behind it (below the canvas), and burst out of the emblem when it powers on.
    const stage = root.querySelector('.stage');
    const h3dEl = root.querySelector('#hero3d');
    const cards = [...root.querySelectorAll('.stage-cards .photo-card')];
    const TAU = Math.PI * 2;
    let raf = 0, heroOn = true, tx = 0, ty = 0, cx = 0, cy = 0;
    let geo = { ox: 0, oy: 0, rx: 0, ry: 0 };
    const measure = () => {
      const w = stage.clientWidth;
      const ox = h3dEl.offsetLeft + h3dEl.offsetWidth / 2;
      // Keep the side cards inside the window (Windows laptops at 1280-1366px clipped them).
      const cxPage = stage.getBoundingClientRect().left + ox;
      const vw = document.documentElement.clientWidth;
      const half = 0.82 * Math.max(...cards.map((c) => c.offsetWidth)) / 2 + 8;
      const rx = Math.max(60, Math.min(w * (w < 560 ? 0.4 : 0.44), 270, vw - cxPage - half, cxPage - half));
      geo = { ox, oy: h3dEl.offsetTop + h3dEl.offsetHeight / 2, rx, ry: rx * 0.36 };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    const easeOutBack = (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
    let bootAt = null;
    const boot = () => { bootAt = performance.now(); };
    if (window.__pigoIntro) on(window, 'pigo:intro', boot, { once: true }); else boot();
    function place(tm, k) {
      const rtl = document.documentElement.dir === 'rtl';
      const dir = rtl ? -1 : 1;
      const spin = (1 - Math.min(1, k)) * Math.PI * 1.2; // sweep-in on power-on
      const base = dir * (tm / (reduce ? 75 : 28) * TAU + spin) + 0.35;
      const tilt = -0.17 * dir + cx * 0.18;
      const ox = geo.ox + cx * 16, oy = geo.oy + cy * 12;
      const rx = geo.rx * k, ry = geo.ry * k * (1 + cy * 0.35);
      cards.forEach((c, i) => {
        const th = base + i * TAU / cards.length;
        const x = rx * Math.cos(th), y = ry * Math.sin(th);
        const z = Math.sin(th); // +1 nearest, -1 farthest
        const n = (z + 1) / 2;
        const X = ox + x * Math.cos(tilt) - y * Math.sin(tilt);
        const Y = oy + x * Math.sin(tilt) + y * Math.cos(tilt) + Math.sin(tm * 1.3 + i * 1.7) * (reduce ? 0 : 5);
        const sc = (0.64 + 0.36 * n) * (0.35 + 0.65 * Math.min(1, k));
        c.style.setProperty('--ox', `${X.toFixed(1)}px`);
        c.style.setProperty('--oy', `${Y.toFixed(1)}px`);
        c.style.setProperty('--s', sc.toFixed(3));
        c.style.setProperty('--ry', `${(Math.cos(th) * 26 * dir + cx * 8).toFixed(1)}deg`);
        c.style.setProperty('--rx', `${(-cy * 8 + 4).toFixed(1)}deg`);
        c.style.setProperty('--o', (Math.min(1, k * 1.6) * (0.5 + 0.5 * n)).toFixed(3));
        c.style.filter = n < 0.45 ? `blur(${((0.45 - n) * 4).toFixed(2)}px) brightness(${(0.65 + n * 0.7).toFixed(2)})` : '';
        c.style.zIndex = z > 0 ? String(2 + Math.round(z * 10)) : String(-1 - Math.round(-z * 10));
      });
    }
    const io = new IntersectionObserver(([en]) => {
      heroOn = en.isIntersecting;
      hero.classList.toggle('p-off', !heroOn);
      if (heroOn && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(hero);
    const t0 = performance.now();
    let lastT = t0;
    function loop() {
      raf = 0;
      if (!heroOn) return;
      const now = performance.now();
      const dt = Math.min((now - lastT) / 1000, 0.1); lastT = now;
      const ease = 1 - Math.pow(0.94, dt * 60); // same feel on 60 Hz phones and 144 Hz monitors
      cx += (tx - cx) * ease; cy += (ty - cy) * ease;
      const b = reduce ? 1 : bootAt === null ? 0 : Math.min(1, (now - bootAt) / 1500);
      place((now - t0) / 1000, b === 0 ? 0 : easeOutBack(b));
      raf = requestAnimationFrame(loop);
    }
    // Reduced motion: a slow lap (75 s) with no burst, bob or pointer tilt, rather than a frozen hero.
    if (!reduce) on(window, 'pointermove', (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
    place(0, reduce ? 1 : 0);
    raf = requestAnimationFrame(loop);
    const onVis = () => hero.classList.toggle('p-hidden', document.hidden);
    on(document, 'visibilitychange', onVis);

    // --- DualSense colour picker: swaps photo, link, price and the add-to-cart id in place.
    const ds = root.querySelector('#dsCard');
    if (ds) {
      const list = dualsenses();
      const img = ds.querySelector('#dsImg');
      on(ds, 'click', (e) => {
        const sw = e.target.closest('[data-ds]');
        if (!sw) return;
        const i = +sw.dataset.ds;
        const p = list[i];
        if (!p || i === dsIdx) return;
        dsIdx = i;
        const name = tr(p.name);
        ds.querySelectorAll('[data-ds]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.ds === i)));
        ds.querySelector('#dsLink').href = productHref(p);
        ds.querySelector('#dsLink').setAttribute('aria-label', name);
        ds.querySelector('#dsColour').textContent = colourOf(p);
        ds.querySelector('#dsPrice').innerHTML = priceHTML(p);
        ds.querySelector('#dsAdd').dataset.add = p.id;
        ds.querySelector('.ds-glow').style.setProperty('--c', p.tint || '#e3051b');
        img.alt = name;
        if (p.image) {
          img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
          img.src = p.image;
        }
      });
    }

    // --- Repair quick quote
    const flow = root.querySelector('#rflow');
    const btn = root.querySelector('#repairGo');
    const summary = root.querySelector('#rSummary');
    const sync = () => {
      flow.querySelectorAll('[data-rdev]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.rdev === repair.device)));
      flow.querySelectorAll('[data-riss]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.riss === repair.issue)));
      btn.disabled = !(repair.device && repair.issue);
      summary.innerHTML = repairStateHTML();
      summary.classList.toggle('ready', !btn.disabled);
    };
    on(flow, 'click', (e) => {
      const dev = e.target.closest('[data-rdev]');
      const iss = e.target.closest('[data-riss]');
      if (dev) { repair.device = repair.device === dev.dataset.rdev ? null : dev.dataset.rdev; sync(); return; }
      if (iss) { repair.issue = repair.issue === iss.dataset.riss ? null : iss.dataset.riss; sync(); return; }
      if (e.target.closest('#repairGo') && repair.device && repair.issue) {
        const msg = fill(L(S, 'rpMsg'), { d: L(S, 'devices')[repair.device], i: L(S, 'issues')[repair.issue] });
        window.open(waLink(msg), '_blank', 'noopener');
      }
    });
    sync();

    return () => {
      alive = false; h3d?.destroy();
      cancelAnimationFrame(raf); raf = 0; heroOn = false;
      io.disconnect(); ro.disconnect();
      offs.forEach((off) => off());
    };
  },
};
