// Pigo Megastore — catalogue data. Sample USD prices; edit freely.
//
// PRODUCT SCHEMA (every field required unless marked optional)
// {
//   id: 'dualsense-white',            // unique, url-safe; used in #/product/:id
//   slug: 'dualsense-white',          // same as id
//   category: 'gaming',               // one of the category slugs below (never 'all')
//   name: { en: '', ar: '' },
//   description: { en: '', ar: '' },  // 1–2 sentences
//   price: 74,                        // USD number
//   compareAt: 89,                    // optional, USD "was" price
//   condition: 'new' | 'refurbished',
//   edition: { en: '100% Original', ar: 'أصلي ١٠٠٪' }   // or Certified Refurbished – Grade A
//   stock: 'in' | 'low' | 'order',
//   specs: [{ k: { en, ar }, v: { en, ar } }],          // 3–5 rows
//   image: null,                      // ONE-LINE SWAP: set to 'assets/products/xyz.jpg' for a real photo
//   icon: 'controller',               // placeholder tile icon (see ui.js ICONS)
//   tint: '#e3051b',                  // placeholder tile glow colour
//   featured: true,                   // shown first in "featured" sort
//   spotlight: true,                  // optional, home "PS5 DualSense & VR" dark spotlight (exactly 4 products)
// }

export const categories = [
  { slug: 'all', icon: 'grid', photo: null,
    name: { en: 'All Products', ar: 'جميع المنتجات' },
    blurb: { en: 'Everything on our shelves in Sidon: original, warrantied and ready to go.', ar: 'كل ما على رفوفنا في صيدا: منتجات أصلية، مكفولة وجاهزة للاستلام.' } },
  { slug: 'phones', icon: 'phone', photo: null,
    name: { en: 'Smartphones & Flagships', ar: 'الهواتف الذكية والأجهزة الحديثة' },
    blurb: { en: 'The latest iPhone and Samsung flagships, 100% original.', ar: 'أحدث هواتف آيفون وسامسونج الرائدة، أصلية ١٠٠٪.' } },
  { slug: 'gaming', icon: 'controller', photo: 'assets/gaming-wall.jpg',
    name: { en: 'Gaming & VR Gear', ar: 'معدات الألعاب والواقع الافتراضي' },
    blurb: { en: 'Original PS5 DualSense controllers, headsets, consoles and VR.', ar: 'يد تحكم PS5 أصلية، سماعات، أجهزة ألعاب ونظارات VR.' } },
  { slug: 'pc', icon: 'pccase', photo: 'assets/pc-cases.jpg',
    name: { en: 'PC Gaming & Peripherals', ar: 'الكمبيوتر وملحقات الألعاب' },
    blurb: { en: 'Cases, cooling, RGB keyboards and pro-grade mice for your build.', ar: 'صناديق، تبريد، لوحات مفاتيح RGB وفأرات احترافية لتجميعتك.' } },
  { slug: 'laptops', icon: 'laptop', photo: null,
    name: { en: 'Laptops', ar: 'اللابتوبات' },
    blurb: { en: 'Gaming and everyday laptops, set up and ready when you pick up.', ar: 'لابتوبات للألعاب والاستخدام اليومي، جاهزة عند الاستلام.' } },
  { slug: 'accessories', icon: 'charger', photo: 'assets/shelf-peripherals.jpg',
    name: { en: 'Mobile Accessories & Chargers', ar: 'إكسسوارات الهواتف والشواحن الأصلية' },
    blurb: { en: 'Original fast chargers, cases and cables that actually last.', ar: 'شواحن سريعة أصلية، أغطية وكابلات تدوم فعلاً.' } },
  { slug: 'refurbished', icon: 'refurb', photo: null,
    name: { en: 'Certified Used & Refurbished Devices', ar: 'أجهزة مستعملة ومجددة مضمونة' },
    blurb: { en: 'Tested, graded and guaranteed. Flagship performance for less.', ar: 'مفحوصة ومصنّفة ومضمونة. أداء الأجهزة الرائدة بسعر أقل.' } },
];

const NEW = { en: '100% Original', ar: 'أصلي ١٠٠٪' };
const REFURB = { en: 'Certified Refurbished – Grade A', ar: 'مجدد معتمد – الفئة A' };
const s = (ken, kar, ven, var_ = ven) => ({ k: { en: ken, ar: kar }, v: { en: ven, ar: var_ } });
const dsSpecs = (colorEn, colorAr) => [
  s('Colour', 'اللون', colorEn, colorAr),
  s('Connectivity', 'الاتصال', 'Bluetooth / USB-C', 'بلوتوث / USB-C'),
  s('Feedback', 'الاستجابة', 'Haptic + adaptive triggers', 'اهتزاز لمسي + أزرار تكيفية'),
  s('Battery', 'البطارية', 'Up to 6 h', 'حتى ٦ ساعات'),
  s('Warranty', 'الكفالة', '1 year', 'سنة واحدة'),
];
const dsDesc = (colorEn, colorAr) => ({
  en: `Original Sony DualSense in ${colorEn}, with haptic feedback, adaptive triggers and a built-in mic. Works with PS5 and PC.`,
  ar: `يد تحكم DualSense أصلية من Sony باللون ${colorAr}، مع اهتزاز لمسي وأزرار تكيفية وميكروفون مدمج. تعمل مع PS5 والكمبيوتر.`,
});
const ds = (id, colorEn, colorAr, tint, price, stock, extra = {}) => ({
  id, slug: id, category: 'gaming',
  name: { en: `DualSense Wireless Controller – ${colorEn}`, ar: `يد تحكم DualSense لاسلكية – ${colorAr}` },
  description: dsDesc(colorEn, colorAr),
  price, condition: 'new', edition: NEW, stock,
  specs: dsSpecs(colorEn, colorAr),
  image: `assets/photos/p/${id}.jpg`, icon: 'controller', tint, featured: false, ...extra,
});

export const products = [
  ds('dualsense-white', 'White', 'أبيض', '#f2f4f8', 69, 'in', { featured: true, spotlight: true }),
  ds('dualsense-midnight-black', 'Midnight Black', 'أسود ليلي', '#5b6478', 74, 'in', { featured: true, spotlight: true }),
  ds('dualsense-cosmic-red', 'Cosmic Red', 'أحمر كوني', '#e3051b', 74, 'low', { featured: true, spotlight: true, compareAt: 84 }),
  ds('dualsense-nova-pink', 'Nova Pink', 'وردي نوفا', '#ff5fa8', 74, 'in'),
  ds('dualsense-starlight-blue', 'Starlight Blue', 'أزرق ستارلايت', '#4f8dff', 74, 'order'),
  {
    id: 'ps5-slim-disc', slug: 'ps5-slim-disc', category: 'gaming',
    name: { en: 'PlayStation 5 Slim (Disc Edition)', ar: 'PlayStation 5 Slim (إصدار الأقراص)' },
    description: { en: 'The slimmer PS5 with an Ultra HD Blu-ray drive, 1TB SSD and one DualSense in the box.', ar: 'نسخة PS5 الأنحف مع مشغّل أقراص Ultra HD Blu-ray وذاكرة SSD سعة 1TB ويد DualSense في العلبة.' },
    price: 549, compareAt: 599, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Storage', 'التخزين', '1TB SSD', '1TB SSD'),
      s('Output', 'الدقة', 'Up to 4K 120Hz', 'حتى 4K بتردد 120Hz'),
      s('Drive', 'مشغّل الأقراص', 'Ultra HD Blu-ray', 'Ultra HD Blu-ray'),
      s('In the box', 'في العلبة', 'Console + 1 DualSense', 'الجهاز + يد DualSense واحدة'),
      s('Warranty', 'الكفالة', '1 year', 'سنة واحدة'),
    ],
    image: 'assets/photos/p/ps5-slim-disc.jpg', icon: 'console', tint: '#dfe6ff', featured: true,
  },
  {
    id: 'nintendo-switch-2', slug: 'nintendo-switch-2', category: 'gaming',
    name: { en: 'Nintendo Switch 2', ar: 'Nintendo Switch 2' },
    description: { en: 'Nintendo’s new hybrid console with a bigger 1080p screen, magnetic Joy-Con 2 and 4K docked play.', ar: 'جهاز Nintendo الهجين الجديد بشاشة أكبر بدقة 1080p ووحدات Joy-Con 2 مغناطيسية ولعب بدقة 4K عند التوصيل بالتلفاز.' },
    price: 499, condition: 'new', edition: NEW, stock: 'low',
    specs: [
      s('Screen', 'الشاشة', '7.9" LCD, 1080p, 120Hz', 'LCD مقاس 7.9 إنش، 1080p، 120Hz'),
      s('Docked', 'على التلفاز', 'Up to 4K', 'حتى 4K'),
      s('Storage', 'التخزين', '256GB', '256GB'),
      s('Controllers', 'وحدات التحكم', 'Joy-Con 2 (magnetic)', 'Joy-Con 2 (مغناطيسية)'),
    ],
    image: 'assets/photos/p/nintendo-switch-2.jpg', icon: 'handheld', tint: '#ff3b4f', featured: true,
  },
  {
    id: 'logitech-g923', slug: 'logitech-g923', category: 'gaming',
    name: { en: 'Logitech G923 Racing Wheel & Pedals', ar: 'مقود سباق Logitech G923 مع الدواسات' },
    description: { en: 'TrueForce racing wheel with responsive pedals for PS5, PS4 and PC. Leather-wrapped rim, real feel on every corner.', ar: 'مقود سباق بتقنية TrueForce مع دواسات دقيقة لأجهزة PS5 وPS4 والكمبيوتر. إطار مغلّف بالجلد وإحساس حقيقي في كل منعطف.' },
    price: 349, compareAt: 399, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Compatibility', 'التوافق', 'PS5 / PS4 / PC', 'PS5 / PS4 / كمبيوتر'),
      s('Force feedback', 'الاستجابة', 'TrueForce', 'TrueForce'),
      s('Rotation', 'زاوية الدوران', '900°', '900°'),
      s('Pedals', 'الدواسات', '3-pedal set', 'طقم من ٣ دواسات'),
    ],
    image: 'assets/photos/p/logitech-g923.jpg', icon: 'wheel', tint: '#ff8a3d', featured: false,
  },
  {
    id: 'playstation-vr2', slug: 'playstation-vr2', category: 'gaming',
    name: { en: 'PlayStation VR2 Headset', ar: 'نظارة PlayStation VR2' },
    description: { en: 'Next-gen VR for PS5: 4K HDR OLED displays, eye tracking and Sense controllers for total immersion.', ar: 'واقع افتراضي من الجيل الجديد لجهاز PS5: شاشات OLED بدقة 4K HDR، تتبّع حركة العين ووحدات Sense لتجربة غامرة بالكامل.' },
    price: 399, compareAt: 549, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Display', 'الشاشة', 'OLED, 2000×2040 per eye', 'OLED، 2000×2040 لكل عين'),
      s('Refresh rate', 'معدل التحديث', 'Up to 120Hz', 'حتى 120Hz'),
      s('Tracking', 'التتبّع', 'Eye + inside-out', 'تتبّع العين + تتبّع داخلي'),
      s('Compatibility', 'التوافق', 'PS5 / PC (adapter)', 'PS5 / كمبيوتر (مع محوّل)'),
    ],
    image: 'assets/photos/p/playstation-vr2.jpg', icon: 'vr', tint: '#8fb4ff', featured: true, spotlight: true,
  },
  {
    id: 'pulse-elite', slug: 'pulse-elite', category: 'gaming',
    name: { en: 'PlayStation Pulse Elite Wireless Headset', ar: 'سماعة PlayStation Pulse Elite اللاسلكية' },
    description: { en: 'Planar magnetic drivers, lossless PlayStation Link audio and a retractable AI noise-rejecting mic.', ar: 'مشغلات صوت مستوية مغناطيسية، صوت بلا فقدان عبر PlayStation Link، وميكروفون قابل للسحب بخاصية عزل الضجيج.' },
    price: 149, condition: 'new', edition: NEW, stock: 'low',
    specs: [
      s('Drivers', 'مشغلات الصوت', 'Planar magnetic', 'مستوية مغناطيسية'),
      s('Connection', 'الاتصال', 'PlayStation Link + Bluetooth', 'PlayStation Link + بلوتوث'),
      s('Battery', 'البطارية', 'Up to 30 h', 'حتى ٣٠ ساعة'),
      s('Mic', 'الميكروفون', 'Retractable, noise-rejecting', 'قابل للسحب، يعزل الضجيج'),
    ],
    image: 'assets/photos/p/pulse-elite.jpg', icon: 'headset', tint: '#c9d3ff', featured: false,
  },
  {
    id: 'mechanical-rgb-keyboard-tkl', slug: 'mechanical-rgb-keyboard-tkl', category: 'pc',
    name: { en: 'Mechanical RGB Gaming Keyboard (TKL)', ar: 'لوحة مفاتيح ألعاب ميكانيكية RGB (TKL)' },
    description: { en: 'Compact tenkeyless board with hot-swappable switches, per-key RGB and an aluminium top plate.', ar: 'لوحة مدمجة بدون أرقام جانبية، مفاتيح قابلة للتبديل، إضاءة RGB لكل مفتاح وسطح من الألمنيوم.' },
    price: 89, compareAt: 109, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Layout', 'التصميم', 'TKL (87 keys)', 'TKL (٨٧ مفتاحاً)'),
      s('Switches', 'المفاتيح', 'Hot-swap linear', 'خطية قابلة للتبديل'),
      s('Lighting', 'الإضاءة', 'Per-key RGB', 'RGB لكل مفتاح'),
      s('Connection', 'الاتصال', 'USB-C, detachable', 'USB-C قابل للفصل'),
    ],
    image: 'assets/photos/p/mechanical-rgb-keyboard-tkl.jpg', icon: 'keyboard', tint: '#a26bff', featured: true,
  },
  {
    id: 'pro-wireless-mouse', slug: 'pro-wireless-mouse', category: 'pc',
    name: { en: 'Pro Wireless Gaming Mouse', ar: 'فأرة ألعاب لاسلكية احترافية' },
    description: { en: 'Ultralight 60g esports mouse with a 26K DPI sensor and lag-free 2.4GHz wireless.', ar: 'فأرة رياضات إلكترونية فائقة الخفة بوزن ٦٠ غراماً، بمستشعر 26K DPI واتصال لاسلكي 2.4GHz بلا تأخير.' },
    price: 79, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Sensor', 'المستشعر', '26,000 DPI optical', 'بصري 26,000 DPI'),
      s('Weight', 'الوزن', '60 g', '٦٠ غراماً'),
      s('Wireless', 'اللاسلكي', '2.4GHz + Bluetooth', '2.4GHz + بلوتوث'),
      s('Battery', 'البطارية', 'Up to 90 h', 'حتى ٩٠ ساعة'),
    ],
    image: 'assets/photos/p/pro-wireless-mouse.jpg', icon: 'mouse', tint: '#3ddcff', featured: false,
  },
  {
    id: 'atx-glass-case-argb', slug: 'atx-glass-case-argb', category: 'pc',
    name: { en: 'Tempered-Glass ATX Mid-Tower Case (4× ARGB Fans)', ar: 'صندوق كمبيوتر ATX متوسط بزجاج مقسّى (٤ مراوح ARGB)' },
    description: { en: 'Panoramic glass mid-tower with four pre-installed ARGB fans, clean cable routing and 360mm radiator support.', ar: 'صندوق متوسط بواجهة زجاجية بانورامية، مع أربع مراوح ARGB مركّبة مسبقاً، تنظيم أنيق للكابلات ودعم لمبرّد 360mm.' },
    price: 119, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Form factor', 'المقاس', 'ATX / mATX / ITX', 'ATX / mATX / ITX'),
      s('Fans', 'المراوح', '4× 120mm ARGB included', '٤ مراوح ARGB مقاس 120mm مرفقة'),
      s('Radiator', 'المبرّد', 'Up to 360mm', 'حتى 360mm'),
      s('GPU clearance', 'مساحة كرت الشاشة', 'Up to 400mm', 'حتى 400mm'),
    ],
    image: 'assets/photos/p/atx-glass-case-argb.jpg', icon: 'pccase', tint: '#e3051b', featured: false,
  },
  {
    id: 'aio-cooler-360-argb', slug: 'aio-cooler-360-argb', category: 'pc',
    name: { en: '360mm ARGB Liquid CPU Cooler', ar: 'مبرّد معالج مائي 360mm بإضاءة ARGB' },
    description: { en: 'All-in-one 360mm liquid cooler with three ARGB fans and a mirror pump cap. Fits Intel LGA1700/1851 and AMD AM5.', ar: 'مبرّد مائي متكامل 360mm بثلاث مراوح ARGB وغطاء مضخة عاكس. متوافق مع Intel LGA1700/1851 وAMD AM5.' },
    price: 129, compareAt: 149, condition: 'new', edition: NEW, stock: 'order',
    specs: [
      s('Radiator', 'المبرّد', '360mm aluminium', '360mm ألمنيوم'),
      s('Fans', 'المراوح', '3× 120mm ARGB', '٣ مراوح ARGB مقاس 120mm'),
      s('Sockets', 'المقابس', 'LGA1700/1851, AM4/AM5', 'LGA1700/1851، AM4/AM5'),
      s('Warranty', 'الكفالة', '2 years', 'سنتان'),
    ],
    image: 'assets/photos/p/aio-cooler-360-argb.jpg', icon: 'cooler', tint: '#36e0c8', featured: false,
  },
  {
    id: 'gaming-laptop-rtx4060', slug: 'gaming-laptop-rtx4060', category: 'laptops',
    name: { en: '16" Gaming Laptop RTX 4060', ar: 'لابتوب ألعاب 16 إنش RTX 4060' },
    description: { en: 'A 16-inch 165Hz gaming laptop with RTX 4060 graphics, 16GB RAM and a fast 1TB SSD. Set up and updated before pickup.', ar: 'لابتوب ألعاب بشاشة 16 إنش بتردد 165Hz، كرت شاشة RTX 4060، ذاكرة 16GB وSSD سريع سعة 1TB. نجهّزه ونحدّثه قبل الاستلام.' },
    price: 1299, compareAt: 1449, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Graphics', 'كرت الشاشة', 'NVIDIA GeForce RTX 4060 8GB', 'NVIDIA GeForce RTX 4060 8GB'),
      s('Display', 'الشاشة', '16" QHD+, 165Hz', '16 إنش QHD+، 165Hz'),
      s('Memory', 'الذاكرة', '16GB DDR5', '16GB DDR5'),
      s('Storage', 'التخزين', '1TB NVMe SSD', '1TB NVMe SSD'),
      s('Processor', 'المعالج', 'Intel Core i7 (14th gen)', 'Intel Core i7 (الجيل ١٤)'),
    ],
    image: 'assets/photos/p/gaming-laptop-rtx4060.jpg', icon: 'laptop', tint: '#6f8bff', featured: true,
  },
  {
    id: 'iphone-17-pro-max-256', slug: 'iphone-17-pro-max-256', category: 'phones',
    name: { en: 'iPhone 17 Pro Max 256GB', ar: 'iPhone 17 Pro Max سعة 256GB' },
    description: { en: 'Apple’s top iPhone with the A19 Pro chip, pro triple camera and all-day battery. Brand new, sealed.', ar: 'أقوى آيفون من Apple بمعالج A19 Pro وكاميرا ثلاثية احترافية وبطارية تدوم طوال اليوم. جديد ومختوم.' },
    price: 1499, condition: 'new', edition: NEW, stock: 'low',
    specs: [
      s('Storage', 'السعة', '256GB', '256GB'),
      s('Display', 'الشاشة', '6.9" Super Retina XDR, 120Hz', '6.9 إنش Super Retina XDR، 120Hz'),
      s('Chip', 'المعالج', 'A19 Pro', 'A19 Pro'),
      s('Camera', 'الكاميرا', '48MP triple system', 'نظام ثلاثي 48MP'),
      s('Warranty', 'الكفالة', '1 year', 'سنة واحدة'),
    ],
    image: 'assets/photos/p/iphone-17-pro-max-256.jpg', icon: 'phone', tint: '#ff9a4d', featured: true,
  },
  {
    id: 'galaxy-s25-ultra-256', slug: 'galaxy-s25-ultra-256', category: 'phones',
    name: { en: 'Samsung Galaxy S25 Ultra 256GB', ar: 'Samsung Galaxy S25 Ultra سعة 256GB' },
    description: { en: 'Samsung’s flagship with a 200MP camera, built-in S Pen and Galaxy AI. 100% original.', ar: 'هاتف سامسونج الرائد بكاميرا 200MP وقلم S Pen مدمج وميزات Galaxy AI. أصلي ١٠٠٪.' },
    price: 1149, compareAt: 1299, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Storage', 'السعة', '256GB · 12GB RAM', '256GB · ذاكرة 12GB'),
      s('Display', 'الشاشة', '6.9" QHD+ AMOLED, 120Hz', '6.9 إنش QHD+ AMOLED، 120Hz'),
      s('Camera', 'الكاميرا', '200MP main, 5× zoom', 'رئيسية 200MP، تقريب ٥×'),
      s('Extras', 'إضافات', 'Built-in S Pen', 'قلم S Pen مدمج'),
    ],
    image: 'assets/photos/p/galaxy-s25-ultra-256.jpg', icon: 'phone', tint: '#9aa9c9', featured: false,
  },
  {
    id: 'gan-charger-65w', slug: 'gan-charger-65w', category: 'accessories',
    name: { en: '65W GaN Fast Charger (3 Ports)', ar: 'شاحن سريع GaN بقوة 65W (٣ منافذ)' },
    description: { en: 'Pocket-size GaN charger with 2× USB-C and 1× USB-A. Fast-charges a phone, tablet and laptop at once.', ar: 'شاحن GaN بحجم الجيب مع منفذي USB-C ومنفذ USB-A. يشحن الهاتف والتابلت واللابتوب بسرعة في الوقت نفسه.' },
    price: 39, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Output', 'القدرة', '65W max', '65W كحد أقصى'),
      s('Ports', 'المنافذ', '2× USB-C, 1× USB-A', '٢ USB-C، ١ USB-A'),
      s('Standards', 'المعايير', 'PD 3.0 / PPS / QC', 'PD 3.0 / PPS / QC'),
      s('Plug', 'القابس', 'EU 2-pin', 'أوروبي بطرفين'),
    ],
    image: 'assets/photos/p/gan-charger-65w.jpg', icon: 'charger', tint: '#ffffff', featured: false,
  },
  {
    id: 'magsafe-clear-case', slug: 'magsafe-clear-case', category: 'accessories',
    name: { en: 'MagSafe-Compatible Clear Case', ar: 'غطاء شفاف متوافق مع MagSafe' },
    description: { en: 'Crystal-clear, anti-yellowing case with a strong magnetic ring and raised camera edges. Available for iPhone 15–17.', ar: 'غطاء شفاف تماماً مقاوم للاصفرار، بحلقة مغناطيسية قوية وحواف مرتفعة لحماية الكاميرا. متوفر لهواتف iPhone 15 حتى 17.' },
    price: 19, compareAt: 25, condition: 'new', edition: NEW, stock: 'in',
    specs: [
      s('Fits', 'يناسب', 'iPhone 15 / 16 / 17 series', 'سلسلة iPhone 15 / 16 / 17'),
      s('Magnet', 'المغناطيس', 'MagSafe-compatible ring', 'حلقة متوافقة مع MagSafe'),
      s('Material', 'المادة', 'Anti-yellow TPU + PC', 'TPU + PC مقاوم للاصفرار'),
    ],
    image: 'assets/photos/p/magsafe-clear-case.jpg', icon: 'phonecase', tint: '#bfe9ff', featured: false,
  },
  {
    id: 'iphone-15-pro-128-refurb', slug: 'iphone-15-pro-128-refurb', category: 'refurbished',
    name: { en: 'Certified Refurbished iPhone 15 Pro 128GB', ar: 'iPhone 15 Pro سعة 128GB مجدد معتمد' },
    description: { en: 'Fully tested, Grade A cosmetic condition, battery health 90%+. Flagship performance for less, with our in-store warranty.', ar: 'مفحوص بالكامل، بحالة خارجية من الفئة A وصحة بطارية تفوق ٩٠٪. أداء رائد بسعر أقل، مع كفالة المحل.' },
    price: 699, compareAt: 999, condition: 'refurbished', edition: REFURB, stock: 'low',
    specs: [
      s('Storage', 'السعة', '128GB', '128GB'),
      s('Grade', 'الفئة', 'A – like new', 'A – شبه جديد'),
      s('Battery health', 'صحة البطارية', '90%+', 'أكثر من ٩٠٪'),
      s('Checks', 'الفحص', '60-point inspection', 'فحص من ٦٠ نقطة'),
      s('Warranty', 'الكفالة', '6 months in-store', '٦ أشهر من المحل'),
    ],
    image: 'assets/photos/p/iphone-15-pro-128-refurb.jpg', icon: 'refurb', tint: '#e3051b', featured: false,
  },
];

export const getProduct = (id) => products.find((p) => p.id === id);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
/** 'refurbished' category also includes every product with condition 'refurbished'. */
export const productsIn = (slug) =>
  slug === 'all' ? products.slice()
    : slug === 'refurbished' ? products.filter((p) => p.category === 'refurbished' || p.condition === 'refurbished')
      : products.filter((p) => p.category === slug);
