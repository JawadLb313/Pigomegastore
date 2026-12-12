// Shell + shared strings. Page modules keep their own local { en, ar } string tables (see ui.js → L()).
export const dict = {
  en: {
    'status.open': 'Open now',
    'status.closed': 'Closed now',
    'strip.hours': 'Open Daily: 8:00 AM – 1:00 AM',
    'strip.address': 'Houssam El Deen, Rafic Hariri St, Sidon',
    'strip.parking': 'Free On-Site Parking',
    'ticker': ['$ € £ Forex', 'Money Transfer', 'Vodafone Cash', 'Zain Cash', 'Western Union', 'MoneyGram', 'Whish Money'],
    'nav.home': 'Pigo Megastore home',
    'nav.shop': 'Shop',
    'nav.transfer': 'Money Transfer',
    'nav.repairs': 'Repairs',
    'nav.visit': 'Visit Us',
    'nav.cart': 'Cart',
    'nav.whatsapp': 'WhatsApp',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'nav.language': 'Language',
    'nav.shopAll': 'Shop all products',
    'nav.categories': 'Categories',
    'common.addToCart': 'Add to Cart',
    'common.added': 'Added to cart',
    'common.viewCart': 'View cart',
    'common.view': 'View',
    'common.inStock': 'In stock',
    'common.lowStock': 'Low stock',
    'common.onOrder': 'On order',
    'common.new': 'New',
    'common.refurbished': 'Refurbished',
    'common.pickup': 'In-Store Pickup',
    'common.delivery': 'Sidon Local Delivery',
    'common.inquire': 'Inquire via WhatsApp',
    'common.from': 'From',
    'common.notFound': 'Page not found',
    'common.backHome': 'Back to home',
    'pay.card': 'Credit & Debit Cards',
    'pay.nfc': 'NFC Mobile Pay',
    'pay.cash': 'Cash & Checks',
    'pay.title': 'We accept',
    'wa.default': 'Hi Pigo Megastore! I have a question.',
    'wa.float': 'Chat with us on WhatsApp',
    'footer.tagline': 'Money transfers, mobiles, gaming & tech, and expert repairs, under one roof in Sidon.',
    'footer.hours': 'Hours',
    'footer.hoursValue': 'Daily 8:00 AM – 1:00 AM',
    'footer.address': 'Address',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow us',
    'footer.shop': 'Shop',
    'footer.services': 'Services',
    'footer.directions': 'Get Directions',
    'footer.copy': '© 2026 Pigo Megastore · Demo designed & built by WebJuicers',
  },
  ar: {
    'status.open': 'مفتوح الآن',
    'status.closed': 'مغلق الآن',
    'strip.hours': 'مفتوح يومياً: ٨:٠٠ صباحاً – ١:٠٠ بعد منتصف الليل',
    'strip.address': 'حسام الدين، شارع رفيق الحريري، صيدا',
    'strip.parking': 'موقف سيارات مجاني',
    'ticker': ['$ € £ صرافة العملات', 'تحويل الأموال', 'فودافون كاش', 'زين كاش', 'ويسترن يونيون', 'موني جرام', 'ويش موني'],
    'nav.home': 'الصفحة الرئيسية لبيغو ميغاستور',
    'nav.shop': 'تسوّق',
    'nav.transfer': 'تحويل الأموال',
    'nav.repairs': 'الصيانة',
    'nav.visit': 'زورونا',
    'nav.cart': 'السلة',
    'nav.whatsapp': 'واتساب',
    'nav.menu': 'القائمة',
    'nav.close': 'إغلاق القائمة',
    'nav.language': 'اللغة',
    'nav.shopAll': 'تسوّق جميع المنتجات',
    'nav.categories': 'الأقسام',
    'common.addToCart': 'أضف إلى السلة',
    'common.added': 'تمت الإضافة إلى السلة',
    'common.viewCart': 'عرض السلة',
    'common.view': 'عرض',
    'common.inStock': 'متوفر',
    'common.lowStock': 'كمية محدودة',
    'common.onOrder': 'حسب الطلب',
    'common.new': 'جديد',
    'common.refurbished': 'مجدد',
    'common.pickup': 'استلام من المتجر',
    'common.delivery': 'توصيل ضمن صيدا',
    'common.inquire': 'استفسر عبر واتساب',
    'common.from': 'ابتداءً من',
    'common.notFound': 'الصفحة غير موجودة',
    'common.backHome': 'العودة إلى الرئيسية',
    'pay.card': 'البطاقات المصرفية',
    'pay.nfc': 'الدفع اللاتلامسي (NFC)',
    'pay.cash': 'الدفع النقدي والشيكات',
    'pay.title': 'طرق الدفع',
    'wa.default': 'مرحباً بيغو ميغاستور! لدي استفسار.',
    'wa.float': 'تواصل معنا عبر واتساب',
    'footer.tagline': 'تحويل الأموال، الهواتف، الألعاب والتكنولوجيا، وصيانة احترافية، في مكان واحد في صيدا.',
    'footer.hours': 'ساعات العمل',
    'footer.hoursValue': 'يومياً ٨:٠٠ صباحاً – ١:٠٠ بعد منتصف الليل',
    'footer.address': 'العنوان',
    'footer.contact': 'تواصل معنا',
    'footer.follow': 'تابعونا',
    'footer.shop': 'المتجر',
    'footer.services': 'الخدمات',
    'footer.directions': 'احصل على الاتجاهات',
    'footer.copy': '© 2026 بيغو ميغاستور · نسخة تجريبية من تصميم وتطوير WebJuicers',
  },
};

const KEY = 'pigo-lang';
let lang = 'en';
try { const s = localStorage.getItem(KEY); if (s === 'ar' || s === 'en') lang = s; } catch (e) { /* storage blocked */ }

export const getLang = () => lang;

/** Translate a shell key. Falls back to English, then to the key itself. */
export function t(key) {
  const v = dict[lang][key];
  return v !== undefined ? v : (dict.en[key] !== undefined ? dict.en[key] : key);
}

/** Apply html lang/dir and all [data-i18n] / [data-i18n-attr] nodes inside root. */
export function applyI18n(root = document) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  // data-i18n-attr="aria-label:nav.cart;title:nav.cart"
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

export function setLang(next) {
  if (next !== 'en' && next !== 'ar') return;
  lang = next;
  try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
  applyI18n(document);
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

// Set direction before first paint of the app.
document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
