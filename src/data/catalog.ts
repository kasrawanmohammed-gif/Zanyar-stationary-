import type { CategoryId, Language } from './translations';

export type IllustrationKey =
  | 'notebook'
  | 'gel_pens'
  | 'backpack'
  | 'geometry_set'
  | 'lever_files'
  | 'stapler'
  | 'a4_paper'
  | 'desk_organizer'
  | 'color_print'
  | 'spiral_binding'
  | 'lamination'
  | 'large_format'
  | 'watercolor'
  | 'brushes'
  | 'sketchbook'
  | 'markers';

export interface LocalizedText {
  ku: string;
  ar: string;
  en: string;
}

export interface CatalogItem {
  id: string;
  category: CategoryId;
  illustration: IllustrationKey;
  priceIqd: number;
  unit: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  spec: LocalizedText;
  highlight?: LocalizedText;
}

export const CATEGORY_ORDER: CategoryId[] = ['school', 'office', 'printing', 'art'];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. School Supplies
  {
    id: 'sch-notebook',
    category: 'school',
    illustration: 'notebook',
    priceIqd: 4500,
    unit: { ku: 'دانە', ar: 'قطعة', en: 'Each' },
    title: {
      ku: 'دەفتەری سپایڕاڵی A4 (٢٠٠ لاپەڕە)',
      ar: 'دفتر سلك حلزوني A4 (٢٠٠ صفحة)',
      en: 'Hardcover Spiral Notebook A4',
    },
    description: {
      ku: 'کاغەزی سپی ئەستووری ٨٠ گرام، بەرگی پارێزەری بەرگەگرتوو بۆ تێبینی وانەکان.',
      ar: 'ورق أبيض سميك ٨٠ غرام مع غلاف متين لحفظ المحاضرات والواجبات.',
      en: '200 ruled pages on smooth 80gsm ivory paper with a scuff-resistant cover.',
    },
    spec: {
      ku: 'A4 · ٢٠٠ لاپەڕە · ٨٠ گرام',
      ar: 'A4 · ٢٠٠ صفحة · ٨٠ غرام',
      en: 'A4 · 200 Pages · 80gsm',
    },
    highlight: { ku: 'پڕفرۆش', ar: 'الأكثر طلباً', en: 'Popular' },
  },
  {
    id: 'sch-pens',
    category: 'school',
    illustration: 'gel_pens',
    priceIqd: 6000,
    unit: { ku: 'پاکەت (١٢ قەڵەم)', ar: 'علبة (١٢ قلم)', en: 'Pack of 12' },
    title: {
      ku: 'سێتی قەڵەمی جێڵی ٠.٥ ملم',
      ar: 'طقم أقلام جل ناعمة ٠.٥ ملم',
      en: 'Precision Gel Ink Pen Set',
    },
    description: {
      ku: 'مەرەکەبی خێرا وشکبوو بە ڕەنگەکانی ڕەش، شین و سوور بۆ نووسینێکی خاوێن.',
      ar: 'حبر سريع الجفاف لا يترك أثراً باللون الأسود والأزرق والأحمر.',
      en: 'Fast-drying 0.5mm needle-tip gel ink in black, blue, and crimson.',
    },
    spec: {
      ku: '٠.٥ ملم · ١٢ قەڵەم · جێڵ',
      ar: '٠.٥ ملم · ١٢ قلم · حبر جل',
      en: '0.5mm Tip · 12 Pens · Quick-Dry',
    },
  },
  {
    id: 'sch-backpack',
    category: 'school',
    illustration: 'backpack',
    priceIqd: 28000,
    unit: { ku: 'دانە', ar: 'قطعة', en: 'Each' },
    title: {
      ku: 'جانتای پشتی قوتابخانە و زانکۆ',
      ar: 'حقيبة ظهر مدرسية وجامعية',
      en: 'Ergonomic Campus Backpack',
    },
    description: {
      ku: 'قوماشی دژە ئاو، شوێنی تایبەتی لاپتۆپ و کتێبەکان لەگەڵ شانی ئاسوودە.',
      ar: 'نسيج مقاوم للماء مع جيب مبطن للحاسوب المحمول وتوزيع مريح للوزن.',
      en: 'Water-resistant weave with padded 15.6" laptop sleeve and reinforced base.',
    },
    spec: {
      ku: '٢٤ لیتر · دژە ئاو · شوێنی لاپتۆپ',
      ar: '٢٤ لتر · مقاوم للماء · جيب لابتوب',
      en: '24L · Water-Resistant · Padded',
    },
    highlight: { ku: 'نوێ', ar: 'وصل حديثاً', en: 'New Arrival' },
  },
  {
    id: 'sch-geometry',
    category: 'school',
    illustration: 'geometry_set',
    priceIqd: 7500,
    unit: { ku: 'سێت', ar: 'طقم', en: 'Set' },
    title: {
      ku: 'دەستەی ئەندازەیی کانزایی (٨ پارچە)',
      ar: 'طقم هندسة معدني متكامل (٨ قطع)',
      en: 'Steel Precision Geometry Set',
    },
    description: {
      ku: 'فەرجار، گۆشەپێو، سێگۆشە و ڕاستەی ڕوون لەناو قوتووی پارێزەری کانزاییدا.',
      ar: 'فرجار معدني دقيق، منقلة، مثلثات ومسطرة داخل علبة حفظ معدنية.',
      en: 'All-metal compass, protractor, set squares, and ruler in a fitted tin case.',
    },
    spec: {
      ku: '٨ پارچە · فەرجاری کانزا · قوتووی تایبەت',
      ar: '٨ قطع · فرجار معدني · علبة حافظة',
      en: '8 Pieces · Metal Compass · Tin Case',
    },
  },

  // 2. Office Supplies
  {
    id: 'off-files',
    category: 'office',
    illustration: 'lever_files',
    priceIqd: 12000,
    unit: { ku: 'سێتی ٤ فایل', ar: 'طقم ٤ ملفات', en: 'Set of 4' },
    title: {
      ku: 'فایلی ئەرشیفی قفڵدار (A4)',
      ar: 'ملفات أرشفة رافعة A4',
      en: 'Archival Lever Arch Files',
    },
    description: {
      ku: 'ئەڵقەی پۆڵای بەهێز بۆ پاراستنی تا ٥٠٠ لاپەڕە و ناونیشانی پشتی گۆڕاو.',
      ar: 'حلقات فولاذية متينة تستوعب حتى ٥٠٠ ورقة مع ملصق فهرسة جانبي.',
      en: 'Heavy-board A4 ring binders holding up to 500 sheets with spine labels.',
    },
    spec: {
      ku: 'A4 · پانی ٧٥ ملم · ٤ دانە',
      ar: 'A4 · عرض ٧٥ ملم · ٤ قطع',
      en: 'A4 · 75mm Spine · Pack of 4',
    },
  },
  {
    id: 'off-stapler',
    category: 'office',
    illustration: 'stapler',
    priceIqd: 9500,
    unit: { ku: 'دانە + تێل', ar: 'قطعة + دبابيس', en: 'Unit + Staples' },
    title: {
      ku: 'تێلبەندی کانزایی نووسینگە + ١٠٠٠ تێل',
      ar: 'دباسة مكتبية معدنية + ١٠٠٠ دبوس',
      en: 'Heavy-Duty Steel Stapler Kit',
    },
    description: {
      ku: 'توانای پێکەوەلکاندنی تا ٤٠ لاپەڕەی لە یەک کاتدا هەیە بە میکانیزمی نەرم.',
      ar: 'قدرة كبس تصل إلى ٤٠ ورقة بسلاسة تامة وهيكل معدني متين.',
      en: 'All-metal mechanism staples up to 40 sheets cleanly; includes 1,000 staples.',
    },
    spec: {
      ku: '٢٤/٦ · تا ٤٠ لاپەڕە · کانزای ڕەق',
      ar: '٢٤/٦ · حتى ٤٠ ورقة · هيكل معدني',
      en: '24/6 Size · 40-Sheet Capacity',
    },
    highlight: { ku: 'کوالێتی بەرز', ar: 'جودة عالية', en: 'Heavy Duty' },
  },
  {
    id: 'off-paper',
    category: 'office',
    illustration: 'a4_paper',
    priceIqd: 6500,
    unit: { ku: 'پاکەت (٥٠٠ لاپەڕە)', ar: 'رزمة (٥٠٠ ورقة)', en: 'Ream (500 Sheets)' },
    title: {
      ku: 'کاغەزی A4 سپی ٨٠ گرام (٥٠٠ لاپەڕە)',
      ar: 'ورق طباعة A4 أبيض ٨٠ غرام',
      en: 'Bright White A4 Copy Paper',
    },
    description: {
      ku: 'تەواو گونجاوە بۆ پرینتەری لەیزەر و جێت، بێ گیران و بە سپێتییەکی بەرز.',
      ar: 'ورق عالي البياض خالٍ من الانحشار ومثالي لطابعات الليزر والحبر.',
      en: 'Ultra-smooth, jam-free 80gsm sheets calibrated for laser and inkjet printers.',
    },
    spec: {
      ku: 'A4 · ٨٠ گرام · ٥٠٠ لاپەڕە',
      ar: 'A4 · ٨٠ غرام · ٥٠٠ ورقة',
      en: 'A4 · 80gsm · 500 Sheets',
    },
    highlight: { ku: 'پڕفرۆش', ar: 'الأكثر طلباً', en: 'Best Seller' },
  },
  {
    id: 'off-organizer',
    category: 'office',
    illustration: 'desk_organizer',
    priceIqd: 14000,
    unit: { ku: 'دانە', ar: 'قطعة', en: 'Each' },
    title: {
      ku: 'ڕێکخەری مێزی تۆڕی کانزایی',
      ar: 'منظم مكتب شبكي معدني',
      en: 'Modular Mesh Desk Organizer',
    },
    description: {
      ku: '٥ بەشی جیاواز و چەکمەجەی خوارەوە بۆ قەڵەم، تێبینی، کلیپس و مۆرەکان.',
      ar: '٥ أقسام منظمة مع درج سفلي لحفظ الأقلام والملاحظات والمستلزمات الصغيرة.',
      en: '5-compartment matte black steel caddy with pull-out tray for clips and notes.',
    },
    spec: {
      ku: 'پۆڵای ڕەش · ٥ خانە + چەکمەجە',
      ar: 'معدن أسود مطفي · ٥ خانات + درج',
      en: 'Matte Steel · 5 Slots + Drawer',
    },
  },

  // 3. Printing & Photocopying Services
  {
    id: 'prt-color',
    category: 'printing',
    illustration: 'color_print',
    priceIqd: 500,
    unit: { ku: 'لاپەڕە (A4)', ar: 'صفحة (A4)', en: 'Per A4 Page' },
    title: {
      ku: 'چاپی لەیزەری ڕەنگاوڕەنگ و فۆتۆکۆپی',
      ar: 'طباعة ليزرية ملونة وتصوير مستندات',
      en: 'High-Speed Color Laser Printing',
    },
    description: {
      ku: 'چاپی ڕەنگاوڕەنگ و ڕەش و سپی لە PDF و USB بە ڕوونی ١٢٠٠ DPI لە هەمان کاتدا.',
      ar: 'طباعة وتصوير ملون وأبيض وأسود بدقة ١٢٠٠ DPI مباشرة من الفلاش أو الهاتف.',
      en: '1200 DPI crisp color & monochrome prints directly from USB, PDF, or mobile.',
    },
    spec: {
      ku: 'A4 / A3 · ١٢٠٠ DPI · چاپی خێرا',
      ar: 'A4 / A3 · دقة ١٢٠٠ · تسليم فوري',
      en: 'A4 / A3 · 1200 DPI · Instant',
    },
    highlight: { ku: 'خزمەتگوزاری خێرا', ar: 'خدمة فورية', en: 'Same-Day' },
  },
  {
    id: 'prt-spiral',
    category: 'printing',
    illustration: 'spiral_binding',
    priceIqd: 2500,
    unit: { ku: 'بەرگ', ar: 'تغليف', en: 'Per Document' },
    title: {
      ku: 'بەرگتێگرتن بە سپایڕاڵ (پلاستیک و کانزا)',
      ar: 'تجليد حلزوني وسلكي للأبحاث',
      en: 'Spiral & Wire-O Binding Service',
    },
    description: {
      ku: 'سپایڕاڵکردنی کتێب، مەلزەمە و توێژینەوەی دەرچوون لەگەڵ بەرگی پلاستیکی ڕوون.',
      ar: 'تجليد احترافي للملازم ومشاريع التخرج مع غلاف أمامي شفاف وخلفي مقوى.',
      en: 'Clean comb or twin-loop wire binding with clear front acetate & textured back.',
    },
    spec: {
      ku: 'تا ٣٥٠ لاپەڕە · بەرگی ڕوون',
      ar: 'حتى ٣٥٠ ورقة · غلاف شفاف',
      en: 'Up to 350 Pages · Acetate Cover',
    },
  },
  {
    id: 'prt-lamination',
    category: 'printing',
    illustration: 'lamination',
    priceIqd: 1000,
    unit: { ku: 'لاپەڕە', ar: 'ورقة', en: 'Per Sheet' },
    title: {
      ku: 'کەپسی گەرمی (لامینەیشن) A4 و A3',
      ar: 'تغليف حراري لامع ومطفي A4 و A3',
      en: 'Thermal Matte & Gloss Lamination',
    },
    description: {
      ku: 'پاراستنی بڕوانامە، پۆستەر، کارت و دۆکیومێنتە گرنگەکان بە نایلۆنی ١٢٥ مایکرۆن.',
      ar: 'حماية الشهادات والبطاقات واللوحات التعليمية بطبقة حرارية ١٢٥ مايكرون.',
      en: '125-micron sealed thermal pouch protection for certificates, menus, and IDs.',
    },
    spec: {
      ku: '١٢٥ مایکرۆن · مات یان بریقەدار',
      ar: '١٢٥ مايكرون · مطفي أو لامع',
      en: '125 Micron · Matte or Gloss',
    },
  },
  {
    id: 'prt-large',
    category: 'printing',
    illustration: 'large_format',
    priceIqd: 5000,
    unit: { ku: 'چاپ', ar: 'لوحة', en: 'Per Sheet' },
    title: {
      ku: 'چاپی نەخشەی ئەندازیاری و پۆستەر (A1/A0)',
      ar: 'طباعة مخططات هندسية وبوسترات A1/A0',
      en: 'Architectural Plans & Poster Print',
    },
    description: {
      ku: 'چاپی پڕۆژەی تەلارسازی، نەخشەی ئۆتۆکاد و پۆستەری زانستی بە وردی بەرز.',
      ar: 'طباعة دقيقة لمخططات الأوتوكاد والمشاريع الهندسية والملصقات العلمية.',
      en: 'Wide-format CAD blueprint and presentation poster output on heavy bond paper.',
    },
    spec: {
      ku: 'A2 / A1 / A0 · AutoCAD / PDF',
      ar: 'A2 / A1 / A0 · مخططات هندسية',
      en: 'A2 / A1 / A0 · CAD Ready',
    },
  },

  // 4. Art & Drawing Supplies
  {
    id: 'art-watercolor',
    category: 'art',
    illustration: 'watercolor',
    priceIqd: 16500,
    unit: { ku: 'سێت', ar: 'علبة', en: 'Set' },
    title: {
      ku: 'سێتی بۆیەی ئاوی هونەری (٢٤ ڕەنگ)',
      ar: 'طقم ألوان مائية احترافية (٢٤ لون)',
      en: 'Artist Studio Watercolor Set (24)',
    },
    description: {
      ku: 'ڕەنگی تێر و گەش کە بە ئاسانی تێکەڵ دەبن، لەگەڵ تەختەی تێکەڵکردن و فڵچەی ئاو.',
      ar: 'أصباغ عالية التركيز سريعة الذوبان والدمج مع باليت مدمج وفرشاة خزان ماء.',
      en: 'High-pigment half-pans in a travel tin with mixing wells and refillable water brush.',
    },
    spec: {
      ku: '٢٤ ڕەنگ · پیگمێنتی بەرز · فڵچەی ئاو',
      ar: '٢٤ لون · أصباغ مركزة · باليت معدني',
      en: '24 Half-Pans · High Pigment · Tin',
    },
    highlight: { ku: 'هەڵبژاردەی هونەرمەند', ar: 'اختيار الفنانين', en: 'Studio Choice' },
  },
  {
    id: 'art-brushes',
    category: 'art',
    illustration: 'brushes',
    priceIqd: 11000,
    unit: { ku: 'سێتی ١٢ فڵچە', ar: 'طقم ١٢ فرشاة', en: '12-Brush Set' },
    title: {
      ku: 'دەستەی فڵچەی وێنەکێشانی پیشەگەر (١٢ دانە)',
      ar: 'طقم فرش رسم احترافية (١٢ قطعة)',
      en: 'Fine Taklon Artist Brush Kit',
    },
    description: {
      ku: 'قەبارە جیاوازەکانی خڕ و تەخت بۆ بۆیەی ئاوی، ئەکریلیک و گواش بە دەسکی دار.',
      ar: 'أحجام متنوعة مدببة ومسطحة للألوان المائية والأكريليك بمقابض خشبية متوازنة.',
      en: 'Round, flat, filbert, and detail brushes crafted for watercolor and acrylic control.',
    },
    spec: {
      ku: '١٢ قەبارە · مووی نەرم · دەسکی دار',
      ar: '١٢ مقاساً · شعيرات ناعمة · مقبض خشبي',
      en: '12 Sizes · Synthetic Taklon · Wood',
    },
  },
  {
    id: 'art-sketchbook',
    category: 'art',
    illustration: 'sketchbook',
    priceIqd: 9000,
    unit: { ku: 'دەفتەر', ar: 'كراسة', en: 'Each' },
    title: {
      ku: 'دەفتەری سکێچ و وێنەکێشان (٣٠٠ گرام)',
      ar: 'كراسة اسكتش وألوان مائية (٣٠٠ غرام)',
      en: 'Cold-Press Sketchbook (300gsm)',
    },
    description: {
      ku: 'کاغەزی ئەستووری بێ ترش کە بەرگەی ئاو، خەڵوز و مەرەکەب دەگرێت بێ چرچبوون.',
      ar: 'ورق قطني سميك خالٍ من الأحماض يتحمل الألوان المائية والفحم والحبر.',
      en: '40 acid-free cold-press sheets built to hold watercolor washes, ink, and charcoal.',
    },
    spec: {
      ku: 'A4 · ٣٠٠ گرام · ٤٠ لاپەڕە',
      ar: 'A4 · ٣٠٠ غرام · ٤٠ ورقة',
      en: 'A4 · 300gsm · 40 Acid-Free Sheets',
    },
  },
  {
    id: 'art-markers',
    category: 'art',
    illustration: 'markers',
    priceIqd: 22000,
    unit: { ku: 'سێتی ٢٤ قەڵەم', ar: 'طقم ٢٤ قلم', en: 'Set of 24' },
    title: {
      ku: 'مارکەری دووسەری دیزاین و وێنەکێشان',
      ar: 'أقلام ماركر مزدوجة الرأس للتصميم',
      en: 'Dual-Tip Graphic Illustration Markers',
    },
    description: {
      ku: 'سەرێکی باریک بۆ هێڵکاری ورد و سەرێکی پان بۆ ڕەنگکردنی یەکسان و نەرم.',
      ar: 'رأس رفيع للتفاصيل الدقيقة ورأس عريض للتلوين السلس والتدرجات اللونية.',
      en: 'Alcohol-based ink with fine bullet and broad chisel nibs for smooth color blending.',
    },
    spec: {
      ku: '٢٤ ڕەنگ · دوو سەر · جانتای هەڵگرتن',
      ar: '٢٤ لوناً · رأس مزدوج · حقيبة قماشية',
      en: '24 Colors · Fine + Chisel · Zip Case',
    },
  },
];

export function formatPrice(price: number, lang: Language): string {
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'en-US').format(price);
  return formatted;
}
