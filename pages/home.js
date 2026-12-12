// Home page: hero carousel + 3D emblem, services strip, money transfer hub, categories bento,
// PS5/VR spotlight, repair quote flow, visit us.
import { L, tr, esc, waLink, icon, productCard, sectionHead, WA_DISPLAY, MAPS_URL } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { products, categories, productsIn } from '../products.js';
import { mountEmblemCSS } from '../emblem-css.js';

const S = {
  en: {
    // hero
    s1Eyebrow: 'Sidon · Tech · Gaming · Money Transfer',
    s1Title: 'Your All-in-One Hub for <em>Money Transfers, Mobiles, Gaming &amp; Tech</em> in Sidon.',
    s1Sub: 'Send or receive funds in minutes, shop original gaming gear and smartphones, or get expert device repairs under one roof.',
    s1Cta1: 'Send / Receive Money',
    s1Cta2: 'Shop Tech & Gaming',
    s1Cta3: 'WhatsApp Us:',
    s2Eyebrow: 'New drop · 100% Original',
    s2Title: 'Original PS5 <em>DualSense</em> Controllers &amp; VR, on the wall now.',
    s2Sub: 'Every colourway sealed and 100% original, plus PlayStation VR2 and pro gaming headsets. Feel it in-store, take it home the same day.',
    s2Cta1: 'Shop Gaming & VR',
    s2Cta2: 'Check stock on WhatsApp',
    s2Wa: 'Hi Pigo, which DualSense colours and VR gear do you have in stock?',
    s3Eyebrow: 'Repair Center · Phones · Consoles · Laptops',
    s3Title: 'Cracked screen? Weak battery? <em>Expert repairs</em>, done right.',
    s3Sub: 'iPhone, Samsung, PlayStation and laptops, diagnosed by our technicians and fixed with quality parts. Get an instant quote on WhatsApp.',
    s3Cta1: 'Get a Repair Quote',
    s3Cta2: 'Ask on WhatsApp',
    s3Wa: 'Hi Pigo, I need a device repair. Can you help?',
    dots: ['All-in-one hub', 'DualSense drop', 'Repair center'],
    slidesLabel: 'Featured highlights',
    slideOf: 'Slide {n} of 3',
    meta1: 'Google Maps', meta2: 'Open daily', meta3: 'Original products',
    altStore: 'Pigo Megastore storefront at night in Sidon',
    altWall: 'Wall of PS5 DualSense controllers, consoles and racing wheels',
    altShelf: 'Gaming keyboards and mice on lit shelves',
    altCases: 'RGB gaming PC cases on display',
    tagStore: 'Sidon storefront', tagWall: 'Gaming wall',
    // services
    servicesLabel: 'Our services',
    svc: ['Mobiles', 'Repair', 'Laptops', 'Gaming', 'Crypto', 'Money Transfer'],
    // transfer
    txKicker: 'Money Transfer',
    txTitle: 'Money Transfer &amp; <em>Remittance Hub</em>',
    txSub: 'Send and receive money at our Sidon counter, open daily until 1 AM. Walk in with your ID and walk out with your cash in minutes.',
    wuName: 'Western Union', wuDesc: 'Fast international & local cash transfers', wuTag: 'International · Local',
    mgName: 'MoneyGram', mgDesc: 'Reliable global send & receive services', mgTag: 'Send · Receive',
    whName: 'Whish Money', whDesc: 'Instant local transfers, bill payments & digital top-ups', whTag: 'Bills · Top-ups',
    alsoTitle: 'Also available',
    also: ['Currency Exchange $ € £', 'Vodafone Cash', 'Zain Cash'],
    alsoNote: 'No appointment needed. Ask at the counter or message us first to check rates.',
    bringTitle: 'What to Bring',
    bring: ['Valid Government ID / Passport', 'Tracking Number (MTCN / Reference Code)', 'Sender / Recipient Full Name & Country'],
    txCta: 'Ask about a transfer',
    txWa: 'Hi Pigo, I would like to ask about a money transfer.',
    // categories
    catKicker: 'Shop by category',
    catTitle: 'Gear up, <em>your way</em>',
    catSub: 'Original phones, gaming and PC gear, laptops and certified refurbished devices, all on our shelves in Sidon.',
    shop: 'Shop',
    shopAll: 'Shop all products',
    shopAllSub: 'Browse the full catalogue',
    items: '{n} items',
    item: '1 item',
    // spotlight
    spKicker: 'Spotlight · PS5 & VR',
    spTitle: 'Original PS5 <em>DualSense</em> Controllers',
    spSub: 'Straight from our gaming wall: sealed, 100% original controllers in every colour, plus VR gear to go all in.',
    spPoints: ['Sealed & 100% original', 'Try the feel in-store', 'Pickup today or Sidon delivery'],
    spCta: 'Shop all gaming',
    spCaption: 'The gaming wall at Pigo Megastore',
    // repairs
    rpKicker: 'Repair Center',
    rpTitle: 'Repair Center &amp; <em>E-Recycling</em>',
    rpSub: 'Screens, batteries, charging ports and software issues on phones, consoles and laptops. Pick your device and the issue, and we will reply with a quote on WhatsApp.',
    rpPoints: ['Clear quote before any work starts', 'Quality replacement parts', 'Your data stays private'],
    step1: 'Select Your Device', step2: 'Describe the Issue', step3: 'Get an Instant Quote on WhatsApp',
    devices: { iphone: 'iPhone', samsung: 'Samsung', playstation: 'PlayStation', laptop: 'Laptop' },
    issues: { screen: 'Screen', battery: 'Battery', port: 'Charging Port', software: 'Software' },
    yourReq: 'Your request',
    pick: 'Choose a device and an issue',
    rpBtn: 'Get My Quote on WhatsApp',
    rpMsg: 'Hi Pigo, I need a repair quote: {d} – {i}',
    stepLabel: 'Step',
    ecoTitle: 'E-Recycling drop-off',
    ecoText: 'Bring your old batteries and electronics for safe recycling.',
    ecoCta: 'Find the store',
    // visit
    vKicker: 'Visit us',
    vTitle: 'Location, Payments &amp; <em>Reviews</em>',
    vSub: 'Find us on Rafic Hariri Street in Sidon, open every day from 8 AM until 1 AM.',
    rating: 'Rating on Google Maps',
    ratingLink: 'Read reviews on Google Maps',
    payTitle: 'Payments',
    pays: ['Credit & Debit Cards', 'NFC Mobile Pay (Apple Pay / Google Pay)', 'Cash & Checks'],
    amenTitle: 'Amenities',
    amens: ['Free Parking (On-site, Garage & Street)', 'Wheelchair Accessible Entrance & Seating', 'Free Wi-Fi'],
    addrLabel: 'Address', hoursLabel: 'Hours', waLabel: 'WhatsApp',
    directions: 'Get Directions',
    vWa: 'WhatsApp Us',
    vWaMsg: 'Hi Pigo, I am planning to visit the store. Is it open now?',
  },
  ar: {
    s1Eyebrow: 'صيدا · تكنولوجيا · ألعاب · تحويل أموال',
    s1Title: 'وجهتك المتكاملة <em>لتحويل الأموال، الهواتف الذكية، الألعاب والتكنولوجيا</em> في صيدا.',
    s1Sub: 'أرسل واستلم حوالاتك خلال دقائق، تسوّق أحدث أجهزة الألعاب والهواتف الأصلية، أو أصلح جهازك باحترافية في مكان واحد.',
    s1Cta1: 'أرسل / استلم حوالة',
    s1Cta2: 'تسوّق التكنولوجيا والألعاب',
    s1Cta3: 'تواصل معنا عبر واتساب:',
    s2Eyebrow: 'وصل حديثاً · أصلي ١٠٠٪',
    s2Title: 'يد تحكم <em>DualSense</em> الأصلية لـ PS5 ونظارات الواقع الافتراضي، متوفرة الآن.',
    s2Sub: 'جميع الألوان مختومة وأصلية ١٠٠٪، إلى جانب PlayStation VR2 وسماعات ألعاب احترافية. جرّبها في المتجر واستلمها في اليوم نفسه.',
    s2Cta1: 'تسوّق الألعاب والواقع الافتراضي',
    s2Cta2: 'اسأل عن التوفر عبر واتساب',
    s2Wa: 'مرحباً بيغو، ما هي ألوان DualSense ومعدات VR المتوفرة لديكم؟',
    s3Eyebrow: 'مركز الصيانة · هواتف · أجهزة ألعاب · لابتوب',
    s3Title: 'شاشة مكسورة؟ بطارية ضعيفة؟ <em>صيانة احترافية</em> بإتقان.',
    s3Sub: 'آيفون، سامسونج، بلايستيشن واللابتوب، يشخّصها فنيّونا ويصلحونها بقطع عالية الجودة. احصل على تسعيرة فورية عبر واتساب.',
    s3Cta1: 'احصل على تسعيرة صيانة',
    s3Cta2: 'اسألنا عبر واتساب',
    s3Wa: 'مرحباً بيغو، أحتاج إلى صيانة جهازي. هل يمكنكم المساعدة؟',
    dots: ['وجهتك المتكاملة', 'يد DualSense الأصلية', 'مركز الصيانة'],
    slidesLabel: 'أبرز العروض',
    slideOf: 'الشريحة {n} من 3',
    meta1: 'خرائط جوجل', meta2: 'مفتوح يومياً', meta3: 'منتجات أصلية',
    altStore: 'واجهة متجر بيغو ميغاستور ليلاً في صيدا',
    altWall: 'جدار من أذرع تحكم DualSense وأجهزة الألعاب ومقاود السباق',
    altShelf: 'لوحات مفاتيح وفأرات ألعاب على رفوف مضاءة',
    altCases: 'صناديق كمبيوتر ألعاب بإضاءة RGB معروضة',
    tagStore: 'فرعنا في صيدا', tagWall: 'جدار الألعاب',
    servicesLabel: 'خدماتنا',
    svc: ['الهواتف', 'الصيانة', 'اللابتوب', 'الألعاب', 'العملات الرقمية', 'تحويل الأموال'],
    txKicker: 'تحويل الأموال',
    txTitle: 'مركز <em>تحويل الأموال</em> والحوالات',
    txSub: 'أرسل واستلم أموالك من فرعنا في صيدا، المفتوح يومياً حتى الواحدة بعد منتصف الليل. أحضر هويتك واستلم حوالتك خلال دقائق.',
    wuName: 'ويسترن يونيون', wuDesc: 'تحويلات مالية دولية ومحلية سريعة', wuTag: 'دولي · محلي',
    mgName: 'موني جرام', mgDesc: 'خدمات إرسال واستلام عالمية موثوقة', mgTag: 'إرسال · استلام',
    whName: 'ويش موني', whDesc: 'تحويلات محلية فورية، دفع فواتير وتعبئة رصيد', whTag: 'فواتير · تعبئة رصيد',
    alsoTitle: 'متوفر أيضاً',
    also: ['صرافة العملات $ € £', 'فودافون كاش', 'زين كاش'],
    alsoNote: 'لا حاجة لموعد مسبق. اسأل عند الصندوق أو راسلنا أولاً لمعرفة الأسعار.',
    bringTitle: 'متطلبات استلام أو إرسال الحوالة',
    bring: ['هوية شخصية صالحة أو جواز سفر', 'رقم تتبع الحوالة (MTCN / الرمز المرجعي)', 'الاسم الكامل للمرسل أو المستلم والبلد'],
    txCta: 'استفسر عن حوالة',
    txWa: 'مرحباً بيغو، أود الاستفسار عن حوالة مالية.',
    catKicker: 'تسوّق حسب القسم',
    catTitle: 'جهّز نفسك <em>على طريقتك</em>',
    catSub: 'هواتف أصلية، معدات ألعاب وكمبيوتر، لابتوبات وأجهزة مجددة مضمونة، جميعها على رفوفنا في صيدا.',
    shop: 'تسوّق',
    shopAll: 'تسوّق جميع المنتجات',
    shopAllSub: 'تصفّح الكتالوج الكامل',
    items: '{n} منتج',
    item: 'منتج واحد',
    spKicker: 'تحت الضوء · PS5 والواقع الافتراضي',
    spTitle: 'يد تحكم <em>DualSense</em> الأصلية لـ PS5',
    spSub: 'مباشرة من جدار الألعاب لدينا: أذرع تحكم مختومة وأصلية ١٠٠٪ بكل الألوان، ومعدات VR لتجربة كاملة.',
    spPoints: ['مختومة وأصلية ١٠٠٪', 'جرّبها بيدك في المتجر', 'استلام اليوم أو توصيل ضمن صيدا'],
    spCta: 'تسوّق جميع الألعاب',
    spCaption: 'جدار الألعاب في بيغو ميغاستور',
    rpKicker: 'مركز الصيانة',
    rpTitle: 'مركز الصيانة <em>وإعادة تدوير الإلكترونيات</em>',
    rpSub: 'الشاشات، البطاريات، منافذ الشحن ومشاكل البرمجيات للهواتف وأجهزة الألعاب واللابتوب. اختر جهازك والمشكلة، وسنرسل لك التسعيرة عبر واتساب.',
    rpPoints: ['تسعيرة واضحة قبل بدء العمل', 'قطع غيار عالية الجودة', 'بياناتك تبقى خاصة'],
    step1: 'اختر جهازك', step2: 'حدد المشكلة', step3: 'احصل على تسعيرة فورية عبر واتساب',
    devices: { iphone: 'آيفون', samsung: 'سامسونج', playstation: 'بلايستيشن', laptop: 'لابتوب' },
    issues: { screen: 'الشاشة', battery: 'البطارية', port: 'منفذ الشحن', software: 'البرمجيات' },
    yourReq: 'طلبك',
    pick: 'اختر الجهاز والمشكلة',
    rpBtn: 'احصل على التسعيرة عبر واتساب',
    rpMsg: 'مرحباً بيغو، أحتاج تسعيرة صيانة: {d} – {i}',
    stepLabel: 'الخطوة',
    ecoTitle: 'نقطة إعادة تدوير الإلكترونيات',
    ecoText: 'ساهم في حماية البيئة عبر تسليم البطاريات والأجهزة الإلكترونية القديمة لإعادة تدويرها بأمان.',
    ecoCta: 'موقع المتجر',
    vKicker: 'زورونا',
    vTitle: 'موقعنا، طرق الدفع <em>وآراء العملاء</em>',
    vSub: 'تجدنا في شارع رفيق الحريري في صيدا، مفتوحون كل يوم من الثامنة صباحاً حتى الواحدة بعد منتصف الليل.',
    rating: 'تقييم على خرائط جوجل',
    ratingLink: 'اقرأ التقييمات على خرائط جوجل',
    payTitle: 'طرق الدفع',
    pays: ['البطاقات المصرفية', 'الدفع اللاتلامسي (NFC)', 'الدفع النقدي والشيكات'],
    amenTitle: 'المرافق',
    amens: ['موقف مجاني', 'مدخل ومقاعد مجهزة لذوي الاحتياجات الخاصة', 'خدمة واي فاي مجانية'],
    addrLabel: 'العنوان', hoursLabel: 'ساعات العمل', waLabel: 'واتساب',
    directions: 'احصل على الاتجاهات',
    vWa: 'راسلنا عبر واتساب',
    vWaMsg: 'مرحباً بيغو، أخطط لزيارة المتجر. هل أنتم مفتوحون الآن؟',
  },
};

const SLIDE_MS = 7000;
const DEVICE_ICONS = { iphone: 'phone', samsung: 'phone', playstation: 'controller', laptop: 'laptop' };
const ISSUE_ICONS = { screen: 'screen', battery: 'battery', port: 'port', software: 'software' };

// Module-level state survives a language re-render.
let heroIdx = 0;
const repair = { device: null, issue: null };

const fill = (s, map) => s.replace(/\{(\w)\}/g, (_, k) => map[k] ?? '');
const stars = (n = 5) => `<span class="stars" aria-hidden="true">${icon('star').repeat(n)}</span>`;

// ---------------------------------------------------------------- Hero
function heroHTML() {
  const slides = [
    { eb: 's1Eyebrow', title: 's1Title', sub: 's1Sub', ctas: `
        <a class="btn btn-red" href="#/transfer">${icon('transfer')}<span>${esc(L(S, 's1Cta1'))}</span></a>
        <a class="btn btn-ghost" href="#/category/all"><span>${esc(L(S, 's1Cta2'))}</span>${icon('arrow')}</a>
        <a class="btn btn-wa" href="${waLink(t('wa.default'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 's1Cta3'))} <span dir="ltr">${WA_DISPLAY}</span></span></a>` },
    { eb: 's2Eyebrow', title: 's2Title', sub: 's2Sub', ctas: `
        <a class="btn btn-red" href="#/category/gaming">${icon('controller')}<span>${esc(L(S, 's2Cta1'))}</span></a>
        <a class="btn btn-wa" href="${waLink(L(S, 's2Wa'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 's2Cta2'))}</span></a>` },
    { eb: 's3Eyebrow', title: 's3Title', sub: 's3Sub', ctas: `
        <a class="btn btn-red" href="#/repairs">${icon('repair')}<span>${esc(L(S, 's3Cta1'))}</span></a>
        <a class="btn btn-wa" href="${waLink(L(S, 's3Wa'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 's3Cta2'))}</span></a>` },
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

function servicesHTML() {
  const items = [
    ['phone', '#/category/phones'], ['repair', '#/repairs'], ['laptop', '#/category/laptops'],
    ['controller', '#/category/gaming'], ['crypto', '#/transfer'], ['transfer', '#/transfer'],
  ];
  const labels = L(S, 'svc');
  return `
  <nav class="services" aria-label="${esc(L(S, 'servicesLabel'))}">
    <div class="container">
      ${items.map(([ic, href], i) => `<a class="svc" href="${href}">${icon(ic)}<span>${esc(labels[i])}</span></a>`).join('')}
    </div>
  </nav>`;
}

// ---------------------------------------------------------------- Money transfer
function transferHTML() {
  const ar = getLang() === 'ar';
  const partners = [
    { k: 'wu', mono: 'WU', word: 'WESTERN UNION', icon: 'transfer' },
    { k: 'mg', mono: 'MG', word: 'MoneyGram', icon: 'transfer' },
    { k: 'wh', mono: 'W', word: 'whish money', icon: 'transfer' },
  ];
  const alsoIcons = ['cash', 'phone', 'phone'];
  return `
  <section class="section tx" id="transfer">
    <div class="container">
      ${sectionHead({ kicker: L(S, 'txKicker'), title: L(S, 'txTitle'), sub: L(S, 'txSub') })}
      <div class="tx-partners">
        ${partners.map((p) => `
        <article class="partner partner--${p.k} glass tilt" data-reveal>
          <span class="partner-led" aria-hidden="true"></span>
          <div class="partner-top">
            <span class="partner-mono" aria-hidden="true">${p.mono}</span>
            <span class="partner-tag">${esc(L(S, p.k + 'Tag'))}</span>
          </div>
          <h3 class="partner-word"><span lang="en" dir="ltr">${esc(p.word)}</span>${ar ? `<small>${esc(L(S, p.k + 'Name'))}</small>` : ''}</h3>
          <p>${esc(L(S, p.k + 'Desc'))}</p>
        </article>`).join('')}
      </div>
      <div class="tx-bottom">
        <div class="tx-also glass" data-reveal>
          <h3 class="mini-title">${esc(L(S, 'alsoTitle'))}</h3>
          <ul class="chips tx-chips">
            ${L(S, 'also').map((a, i) => `<li class="chip">${icon(alsoIcons[i])}<span>${esc(a)}</span></li>`).join('')}
          </ul>
          <p class="tx-note">${esc(L(S, 'alsoNote'))}</p>
          <span class="tx-mark" aria-hidden="true">${icon('transfer')}</span>
          <div class="tx-ticker" aria-hidden="true"><span>USD</span><span>EUR</span><span>GBP</span><span>LBP</span></div>
        </div>
        <div class="tx-bring glass" data-reveal>
          <h3 class="mini-title">${esc(L(S, 'bringTitle'))}</h3>
          <ol class="checklist">
            ${L(S, 'bring').map((b, i) => `<li><span class="ck" aria-hidden="true">${icon('check')}</span><span><small>0${i + 1}</small>${esc(b)}</span></li>`).join('')}
          </ol>
          <a class="btn btn-wa" href="${waLink(L(S, 'txWa'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 'txCta'))}</span></a>
        </div>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Categories
function categoriesHTML() {
  const cats = categories.filter((c) => c.slug !== 'all');
  const tile = (c) => {
    const n = productsIn(c.slug).length;
    const count = n ? `<span class="cat-count">${esc(n === 1 ? L(S, 'item') : fill(L(S, 'items'), { n }))}</span>` : '';
    const body = `
      <div class="cat-body">
        ${count}
        <h3>${esc(tr(c.name))}</h3>
        <p>${esc(tr(c.blurb))}</p>
        <span class="cat-go">${esc(L(S, 'shop'))} ${icon('arrow')}</span>
      </div>`;
    if (c.photo) {
      return `<a class="cat cat--photo cat--${c.slug} tilt" href="#/category/${c.slug}" data-reveal>
        <img src="${esc(c.photo)}" alt="${esc(tr(c.name))}" loading="lazy" decoding="async" />
        <span class="cat-shade" aria-hidden="true"></span>${body}</a>`;
    }
    return `<a class="cat cat--icon cat--${c.slug} tilt" href="#/category/${c.slug}" data-reveal>
      <span class="cat-ico" aria-hidden="true">${icon(c.icon)}</span>${body}</a>`;
  };
  return `
  <section class="section section--alt cats-sec">
    <div class="container">
      <div class="cats-head">
        ${sectionHead({ kicker: L(S, 'catKicker'), title: L(S, 'catTitle'), sub: L(S, 'catSub') })}
      </div>
      <div class="bento">
        ${cats.map(tile).join('')}
        <a class="cat cat--all tilt" href="#/category/all" data-reveal>
          <span class="cat-ico" aria-hidden="true">${icon('grid')}</span>
          <div class="cat-body"><h3>${esc(L(S, 'shopAll'))}</h3><p>${esc(L(S, 'shopAllSub'))}</p></div>
          <span class="cat-arrow" aria-hidden="true">${icon('arrow')}</span>
        </a>
      </div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Spotlight
function spotlightHTML() {
  let list = products.filter((p) => p.spotlight);
  if (!list.length) list = products.filter((p) => p.category === 'gaming');
  list = list.slice(0, 4);
  return `
  <section class="section section--charcoal spot" aria-labelledby="spotTitle">
    <div class="spot-rgb" aria-hidden="true"></div>
    <div class="container">
      <div class="spot-top">
        <figure class="frame rgb-frame" data-reveal>
          <img src="assets/gaming-wall.jpg" alt="${esc(L(S, 'altWall'))}" width="1337" height="665" loading="lazy" decoding="async" />
          <figcaption>${esc(L(S, 'spCaption'))}</figcaption>
        </figure>
        <div class="spot-copy">
          <header class="section-head" data-reveal>
            <span class="kicker"><b></b>${esc(L(S, 'spKicker'))}</span>
            <h2 id="spotTitle">${L(S, 'spTitle')}</h2>
            <p>${esc(L(S, 'spSub'))}</p>
          </header>
          <ul class="ticks" data-reveal>
            ${L(S, 'spPoints').map((p) => `<li>${icon('check')}<span>${esc(p)}</span></li>`).join('')}
          </ul>
          <a class="btn btn-ghost" href="#/category/gaming" data-reveal><span>${esc(L(S, 'spCta'))}</span>${icon('arrow')}</a>
        </div>
      </div>
      ${list.length ? `<div class="pgrid spot-grid">${list.map((p) => productCard(p, { dark: true })).join('')}</div>` : ''}
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Repairs
function repairStateHTML() {
  const d = repair.device ? L(S, 'devices')[repair.device] : null;
  const i = repair.issue ? L(S, 'issues')[repair.issue] : null;
  return d || i ? `${esc(d || '…')} <span aria-hidden="true">–</span> ${esc(i || '…')}` : esc(L(S, 'pick'));
}

function repairsHTML() {
  const devs = L(S, 'devices');
  const iss = L(S, 'issues');
  const chips = (obj, key, icons) => Object.keys(obj).map((k) =>
    `<button type="button" class="chip" data-r${key}="${k}" aria-pressed="${repair[key === 'dev' ? 'device' : 'issue'] === k}">${icon(icons[k])}<span>${esc(obj[k])}</span></button>`).join('');
  return `
  <section class="section rp" id="repairs">
    <div class="container">
      <div class="rp-grid">
        <div class="rp-intro">
          ${sectionHead({ kicker: L(S, 'rpKicker'), title: L(S, 'rpTitle'), sub: L(S, 'rpSub') })}
          <ul class="ticks" data-reveal>
            ${L(S, 'rpPoints').map((p) => `<li>${icon('shield')}<span>${esc(p)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="rflow glass" data-reveal id="rflow">
          <ol class="rsteps" aria-hidden="true">
            <li data-step="1"><span>1</span></li><li data-step="2"><span>2</span></li><li data-step="3"><span>3</span></li>
            <i class="rsteps-fill"></i>
          </ol>
          <fieldset class="rstep">
            <legend><small>${esc(L(S, 'stepLabel'))} 1</small>${esc(L(S, 'step1'))}</legend>
            <div class="chips">${chips(devs, 'dev', DEVICE_ICONS)}</div>
          </fieldset>
          <fieldset class="rstep">
            <legend><small>${esc(L(S, 'stepLabel'))} 2</small>${esc(L(S, 'step2'))}</legend>
            <div class="chips">${chips(iss, 'iss', ISSUE_ICONS)}</div>
          </fieldset>
          <div class="rstep rstep--go">
            <p class="legend"><small>${esc(L(S, 'stepLabel'))} 3</small>${esc(L(S, 'step3'))}</p>
            <div class="rsummary"><span class="rs-label">${esc(L(S, 'yourReq'))}</span><strong id="rSummary" aria-live="polite">${repairStateHTML()}</strong></div>
            <button type="button" class="btn btn-wa btn-block" id="repairGo"${repair.device && repair.issue ? '' : ' disabled'}>${icon('whatsapp')}<span>${esc(L(S, 'rpBtn'))}</span></button>
          </div>
        </div>
      </div>
      <aside class="eco" data-reveal>
        <span class="eco-ico" aria-hidden="true">${icon('leaf')}</span>
        <div><h3>${esc(L(S, 'ecoTitle'))}</h3><p>${esc(L(S, 'ecoText'))}</p></div>
        <a class="btn btn-ghost btn-sm" href="#/visit">${icon('pin')}<span>${esc(L(S, 'ecoCta'))}</span></a>
      </aside>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- Visit
function visitHTML() {
  const payIcons = ['card', 'nfc', 'cash'];
  const amenIcons = ['parking', 'accessible', 'wifi'];
  return `
  <section class="section section--alt visit" id="visit">
    <div class="container">
      ${sectionHead({ kicker: L(S, 'vKicker'), title: L(S, 'vTitle'), sub: L(S, 'vSub') })}
      <div class="visit-grid">
        <figure class="frame visit-photo" data-reveal>
          <img src="assets/storefront.jpg" alt="${esc(L(S, 'altStore'))}" width="1336" height="1400" loading="lazy" decoding="async" />
          <figcaption>${icon('pin')}<span>${esc(t('strip.address'))}</span></figcaption>
        </figure>
        <div class="visit-info">
          <div class="rating glass" data-reveal>
            <div class="rating-num"><strong>5.0</strong>${stars()}</div>
            <div>
              <p class="rating-label">${esc(L(S, 'rating'))}</p>
              <a class="rating-link" href="${MAPS_URL}" target="_blank" rel="noopener">${esc(L(S, 'ratingLink'))} ${icon('arrow')}</a>
            </div>
          </div>
          <dl class="vfacts" data-reveal>
            <div>${icon('pin')}<dt>${esc(L(S, 'addrLabel'))}</dt><dd>${esc(t('strip.address'))}</dd></div>
            <div>${icon('clock')}<dt>${esc(L(S, 'hoursLabel'))}</dt><dd>${esc(t('footer.hoursValue'))}</dd></div>
            <div>${icon('whatsapp')}<dt>${esc(L(S, 'waLabel'))}</dt><dd dir="ltr">${WA_DISPLAY}</dd></div>
          </dl>
          <div class="vblocks">
            <div class="vblock glass" data-reveal>
              <h3 class="mini-title">${esc(L(S, 'payTitle'))}</h3>
              <ul class="vlist">${L(S, 'pays').map((p, i) => `<li>${icon(payIcons[i])}<span>${esc(p)}</span></li>`).join('')}</ul>
            </div>
            <div class="vblock glass" data-reveal>
              <h3 class="mini-title">${esc(L(S, 'amenTitle'))}</h3>
              <ul class="vlist">${L(S, 'amens').map((p, i) => `<li>${icon(amenIcons[i])}<span>${esc(p)}</span></li>`).join('')}</ul>
            </div>
          </div>
          <div class="visit-ctas" data-reveal>
            <a class="btn btn-red" href="${MAPS_URL}" target="_blank" rel="noopener">${icon('pin')}<span>${esc(L(S, 'directions'))}</span></a>
            <a class="btn btn-wa" href="${waLink(L(S, 'vWaMsg'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(L(S, 'vWa'))}</span></a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

const led = () => '<div class="led-line" aria-hidden="true"></div>';

export default {
  title: () => '',
  render() {
    return heroHTML() + servicesHTML() + transferHTML() + led() + categoriesHTML() + spotlightHTML()
      + repairsHTML() + led() + visitHTML();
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
      const rx = Math.min(w * (w < 560 ? 0.4 : 0.44), 270);
      geo = { ox: h3dEl.offsetLeft + h3dEl.offsetWidth / 2, oy: h3dEl.offsetTop + h3dEl.offsetHeight / 2, rx, ry: rx * 0.36 };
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
    function loop() {
      raf = 0;
      if (!heroOn) return;
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      const now = performance.now();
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

    // --- Repair quote flow
    const flow = root.querySelector('#rflow');
    const btn = root.querySelector('#repairGo');
    const summary = root.querySelector('#rSummary');
    const sync = () => {
      const step = repair.device && repair.issue ? 3 : repair.device || repair.issue ? 2 : 1;
      flow.dataset.step = step;
      flow.querySelectorAll('.rsteps li').forEach((li) => {
        const n = +li.dataset.step;
        const done = (n === 1 && repair.device) || (n === 2 && repair.issue) || (n === 3 && repair.device && repair.issue);
        li.classList.toggle('done', !!done);
      });
      const doneCount = (repair.device ? 1 : 0) + (repair.issue ? 1 : 0);
      flow.style.setProperty('--prog', doneCount / 2);
      flow.querySelectorAll('[data-rdev]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.rdev === repair.device)));
      flow.querySelectorAll('[data-riss]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.riss === repair.issue)));
      btn.disabled = !(repair.device && repair.issue);
      summary.innerHTML = repairStateHTML();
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
