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

export const products = [
  // Filled in by the catalogue build step: 16–20 products across every category.
];

export const getProduct = (id) => products.find((p) => p.id === id);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
/** 'refurbished' category also includes every product with condition 'refurbished'. */
export const productsIn = (slug) =>
  slug === 'all' ? products.slice()
    : slug === 'refurbished' ? products.filter((p) => p.category === 'refurbished' || p.condition === 'refurbished')
      : products.filter((p) => p.category === slug);
