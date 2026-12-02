export type Language = 'ku' | 'ar' | 'en';

export type CategoryId = 'school' | 'office' | 'printing' | 'art';

export interface TranslationStrings {
  dir: 'rtl' | 'ltr';
  brandName: string;
  brandSubtitle: string;
  nav: {
    school: string;
    office: string;
    printing: string;
    art: string;
  };
  controls: {
    bag: string;
    lightMode: string;
    darkMode: string;
    autoDayNote: string;
    autoNightNote: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    menuTitle: string;
    departmentsLabel: string;
    preferencesLabel: string;
  };
  bottomNav: {
    home: string;
    search: string;
    cart: string;
    account: string;
  };
  pwa: {
    installButton: string;
    installShort: string;
    bannerSubtitle: string;
    dismissLabel: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    browserTitle: string;
    browserStep1: string;
    browserStep2: string;
  };
  account: {
    triggerLabel: string;
    modalTitle: string;
    modalSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitButton: string;
    errorRequired: string;
    errorPasswordLength: string;
    successTitle: string;
    successSubtitle: string;
    signOut: string;
    done: string;
  };
  hero: {
    greeting: string;
    subtitle: string;
    searchPlaceholder: string;
    searchInCategoryPlaceholder: string;
    clearSearch: string;
    allCategories: string;
    resultsCount: string;
    filteringPrefix: string;
    clickForMore: string;
    featuredHighlightTitle: string;
    featuredHighlightDesc: string;
    highlights: [
      { label: string; value: string },
      { label: string; value: string },
      { label: string; value: string },
    ];
  };
  showcase: {
    previousSlide: string;
    nextSlide: string;
    exploreAction: string;
    slides: {
      category: CategoryId;
      kicker: string;
      title: string;
      description: string;
      cta: string;
    }[];
  };
  categories: Record<
    CategoryId,
    {
      title: string;
      shortTitle: string;
      description: string;
      index: string;
    }
  >;
  product: {
    addToBag: string;
    added: string;
    viewCart: string;
    viewDetails: string;
    currency: string;
    quantity: string;
    close: string;
    specifications: string;
    categoryLabel: string;
  };
  emptyState: {
    title: string;
    description: string;
    resetButton: string;
  };
  bag: {
    title: string;
    emptyTitle: string;
    emptyDescription: string;
    subtotal: string;
    itemCount: string;
    remove: string;
    clearAll: string;
    buyNow: string;
    copyOrder: string;
    copied: string;
    orderNote: string;
    checkoutModal: {
      title: string;
      subtitle: string;
      phoneLabel: string;
      previewLabel: string;
      whatsappLabel: string;
      whatsappHint: string;
      telegramLabel: string;
      telegramHint: string;
      telegramDirect: string;
      viberLabel: string;
      viberHint: string;
      copiedHint: string;
      back: string;
    };
  };
  footer: {
    tagline: string;
    categoriesTitle: string;
    contactTitle: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    locationLabel: string;
    locationValue: string;
    servicesLabel: string;
    servicesValue: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  ku: {
    dir: 'rtl',
    brandName: 'پەڕاوگەی زانیار',
    brandSubtitle: 'Zanyar Stationery',
    nav: {
      school: 'قوتابخانە',
      office: 'نووسینگە',
      printing: 'چاپ و کۆپی',
      art: 'هونەری',
    },
    controls: {
      bag: 'سەبەتە',
      lightMode: 'دۆخی ڕووناک',
      darkMode: 'دۆخی تاریک',
      autoDayNote: 'ڕۆژ لە کوردستان',
      autoNightNote: 'شەو لە کوردستان',
      languageLabel: 'زمان',
      menuOpen: 'کردنەوەی مینیو',
      menuClose: 'داخستنی مینیو',
      menuTitle: 'لیستی سەرەکی',
      departmentsLabel: 'بەشەکانی پەڕاوگە',
      preferencesLabel: 'ڕێکخستنەکان',
    },
    bottomNav: {
      home: 'سەرەکی',
      search: 'گەڕان',
      cart: 'سەبەتە',
      account: 'هەژمار',
    },
    pwa: {
      installButton: 'دابەزاندنی ئەپ',
      installShort: 'دابەزاندن',
      bannerSubtitle: 'بە خێرایی وەک ئەپ لەسەر شاشەی مۆبایلەکەت بیکەرەوە',
      dismissLabel: 'داخستن',
      iosTitle: 'دابەزاندن لەسەر ئایفۆن',
      iosStep1: '١. دوگمەی Share لە خوارەوەی Safari دابگرە.',
      iosStep2: '٢. بڕۆ خوارەوە و «Add to Home Screen» هەڵبژێرە.',
      browserTitle: 'دابەزاندنی ئەپ',
      browserStep1: '١. لیستی مینیوی بڕاوزەرەکەت (⋮ یان ⋯) بکەرەوە.',
      browserStep2: '٢. «Install app» یان «Add to Home screen» هەڵبژێرە.',
    },
    account: {
      triggerLabel: 'دروستکردنی ئەکاونت',
      modalTitle: 'دروستکردنی ئەکاونت',
      modalSubtitle: 'ئەکاونتێک دروست بکە بۆ هەڵگرتنی زانیاری داواکارییەکانت.',
      nameLabel: 'ناوی تەواو',
      namePlaceholder: 'ناوی خۆت بنووسە',
      contactLabel: 'ژمارەی مۆبایل یان ئیمەیڵ',
      contactPlaceholder: '0750 XXX XXXX یان name@example.com',
      passwordLabel: 'وشەی نهێنی',
      passwordPlaceholder: 'لانی کەم ٦ پیت یان ژمارە',
      submitButton: 'دروستکردنی ئەکاونت',
      errorRequired: 'تکایە هەموو خانەکان بە تەواوی پڕ بکەرەوە.',
      errorPasswordLength: 'وشەی نهێنی پێویستە لانی کەم ٦ پیت یان ژمارە بێت.',
      successTitle: 'ئەکاونتەکەت دروست کرا',
      successSubtitle: 'بەخێربێیت بۆ پەڕاوگەی زانیار! ئێستا دەتوانیت بە ئاسانی داواکارییەکانت بنێریت.',
      signOut: 'دەرچوون',
      done: 'تەواو',
    },
    hero: {
      greeting: 'بەخێربێن بۆ پەڕاوگەی زانیار',
      subtitle:
        'هەموو پێداویستییەکانی قوتابخانە، نووسینگە، چاپ و فۆتۆکۆپی پێشکەوتوو و کەلوپەلی هونەری بە بەرزترین کوالێتی لە یەک شوێندا.',
      searchPlaceholder: 'بگەڕێ بۆ دەفتەر، قەڵەم، کاغەزی A4، چاپ یان بۆیە...',
      searchInCategoryPlaceholder: 'گەڕان تەنها لە ناو بەشی:',
      clearSearch: 'سڕینەوەی گەڕان',
      allCategories: 'هەموو بەشەکان',
      resultsCount: 'کاڵا دۆزرایەوە',
      filteringPrefix: 'بەشی چالاک:',
      clickForMore: 'بۆ زیاتر کلیک بکە',
      featuredHighlightTitle: 'کوالێتی و وردبینی لە هەموو کاڵایەکدا',
      featuredHighlightDesc: 'خزمەتگوزاری خێرای چاپ و دابینکردنی باشترین مارکە جیهانییەکان بۆ خوێندکاران و نووسینگەکان.',
      highlights: [
        { label: 'بەشە سەرەکییەکان', value: '٤ بەش' },
        { label: 'خزمەتگوزاری چاپ', value: 'لە هەمان ڕۆژدا' },
        { label: 'جۆری کاڵا', value: '١٦+ هەڵبژاردە' },
      ],
    },
    showcase: {
      previousSlide: 'سلایدی پێشوو',
      nextSlide: 'سلایدی داهاتوو',
      exploreAction: 'سەردانی بەش بکە',
      slides: [
        {
          category: 'school',
          kicker: 'ئامادەکاری خوێندن',
          title: 'هەموو پێداویستییەکانی قوتابخانە و زانکۆ',
          description: 'دەفتەری سپایڕاڵ، قەڵەمی جێڵی نەرم، جانتای دژە ئاو و دەستەی ئەندازەیی ورد بۆ ساڵێکی خوێندنی سەرکەوتوو.',
          cta: 'بینینی کەلوپەلی قوتابخانە',
        },
        {
          category: 'printing',
          kicker: 'چاپی لەیزەری خێرا',
          title: 'چاپی ڕەنگاوڕەنگ، سپایڕاڵ و نەخشەی ئەندازیاری',
          description: 'چاپکردنی توێژینەوە، مەلزەمە و پڕۆژەکان بە ڕوونی ١٢٠٠ DPI و تەغلیفی خێرا لە هەمان ڕۆژدا.',
          cta: 'خزمەتگوزارییەکانی چاپ',
        },
        {
          category: 'office',
          kicker: 'نووسینگە و کۆمپانیاکان',
          title: 'ڕێکخستنی نووسینگەکەت بە باشترین ئامرازەکان',
          description: 'فایلی ئەرشیفی قفڵدار، تێلبەندی کانزایی بەهێز، کاغەزی A4 ٨٠ گرام و ڕێکخەری مێزی مۆدێرن.',
          cta: 'بینینی پێداویستی نووسینگە',
        },
        {
          category: 'art',
          kicker: 'ستۆدیۆی هونەری',
          title: 'بۆیەی ئاوی، فڵچە و دەفتەری سکێچی پیشەگەر',
          description: 'کەرەستەی هونەری دەوڵەمەند بۆ وێنەکێشان، دیزاینەران و خولیایانی کاری دەستی و ڕەنگ.',
          cta: 'بینینی کەلوپەلی هونەری',
        },
      ],
    },
    categories: {
      school: {
        index: '٠١',
        title: 'کەلوپەل و پێداویستی قوتابخانە',
        shortTitle: 'پێداویستی قوتابخانە',
        description: 'دەفتەر، قەڵەم، جانتای پشت و دەستەی ئەندازەیی بە دیزاین و کوالێتی بەرزی خوێندن.',
      },
      office: {
        index: '٠٢',
        title: 'پێداویستی نووسینگە',
        shortTitle: 'پێداویستی نووسینگە',
        description: 'فایل، تێلبەند، کاغەزی A4 و ڕێکخەری مێز بۆ بەڕێوەبردنی کارەکانت بە ڕێکوپێکی.',
      },
      printing: {
        index: '٠٣',
        title: 'خزمەتگوزاری چاپ و فۆتۆکۆپی',
        shortTitle: 'چاپ و فۆتۆکۆپی',
        description: 'چاپی ڕەنگاوڕەنگ، سپایڕاڵ و لامینەیشن بە ڕوونی و خێرایی بەرز بۆ پڕۆژە و توێژینەوەکان.',
      },
      art: {
        index: '٠٤',
        title: 'کەلوپەلی هونەری و وێنەکێشان',
        shortTitle: 'هونەری و وێنەکێشان',
        description: 'بۆیەی ئاوی و ئەکریلیک، فڵچە و دەفتەری سکێچ بۆ هونەرمەندان و خولیایانی وێنەکێشان.',
      },
    },
    product: {
      addToBag: 'زیادکردن',
      added: 'زیادکرا',
      viewCart: 'پیشاندانی سەبەتە',
      viewDetails: 'وردەکاری',
      currency: 'د.ع',
      quantity: 'بڕ',
      close: 'داخستن',
      specifications: 'تایبەتمەندییەکان',
      categoryLabel: 'بەش',
    },
    emptyState: {
      title: 'هیچ کاڵایەک نەدۆزرایەوە',
      description: 'وشەی گەڕانەکەت بگۆڕە یان فلتەری بەشەکان ڕێکبخەرەوە بۆ بینینی هەموو بەرهەمەکان.',
      resetButton: 'پاککردنەوەی گەڕان',
    },
    bag: {
      title: 'لیستی داواکاری',
      emptyTitle: 'سەبەتەکەت بەتاڵە',
      emptyDescription: 'کاڵاکان یان خزمەتگوزارییەکانی چاپ زیاد بکە بۆ ئامادەکردنی لیستی داواکاریت.',
      subtotal: 'کۆی گشتی',
      itemCount: 'بڕگە',
      remove: 'لابردن',
      clearAll: 'بەتاڵکردنەوە',
      buyNow: 'کڕین',
      copyOrder: 'کۆپیکردن',
      copied: 'کۆپی کرا!',
      orderNote: 'دوگمەی «کڕین» دابگرە بۆ ناردنی ڕاستەوخۆ لە ڕێگەی واتسئەپ، تێلێگرام یان ڤایبەر، یان لیستەکە کۆپی بکە.',
      checkoutModal: {
        title: 'ناردنی داواکاری (کڕین)',
        subtitle: 'بەرنامەیەک هەڵبژێرە بۆ ناردنی داواکارییەکەت ڕاستەوخۆ بۆ پەڕاوگەی زانیار.',
        phoneLabel: 'ژمارەی پەڕاوگە',
        previewLabel: 'پوختەی داواکاری',
        whatsappLabel: 'واتسئەپ (WhatsApp)',
        whatsappHint: 'ناردنی نامەی ئامادەکراو ڕاستەوخۆ',
        telegramLabel: 'تێلێگرام (Telegram)',
        telegramHint: 'هاوبەشکردنی نامە یان چاتی ڕاستەوخۆ',
        telegramDirect: 'کردنەوەی چاتی ڕاستەوخۆ',
        viberLabel: 'ڤایبەر (Viber)',
        viberHint: 'کردنەوەی چات لەگەڵ کۆپیکردنی خۆکاری نامە',
        copiedHint: 'نامەکە کۆپی کرا — دەتوانیت لە چاتەکەدا Paste بکەیت.',
        back: 'گەڕانەوە',
      },
    },
    footer: {
      tagline: 'هاوبەشی متمانەپێکراوت بۆ خوێندن، کاری نووسینگە، چاپەمەنی و داهێنانی هونەری.',
      categoriesTitle: 'بەشەکانی پەڕاوگە',
      contactTitle: 'زانیاری پەڕاوگە',
      phoneLabel: 'پەیوەندی و داواکاری',
      hoursLabel: 'کاتەکانی کارکردن',
      hoursValue: 'شەممە – پێنجشەممە، ٨:٣٠ بەیانی – ٨:٠٠ ئێوارە',
      locationLabel: 'ناونیشان',
      locationValue: 'شەقامی سەرەکی، ناوەندی بازرگانی پەڕاوگە',
      servicesLabel: 'خزمەتگوزاری خێرا',
      servicesValue: 'چاپی بەکۆمەڵ و دابینکردنی پێداویستی قوتابخانە و کۆمپانیاکان',
      copyright: '© ٢٠٢٦ پەڕاوگەی زانیار — هەموو مافەکان پارێزراون.',
    },
  },
  ar: {
    dir: 'rtl',
    brandName: 'قرطاسية زانيار',
    brandSubtitle: 'Zanyar Stationery',
    nav: {
      school: 'المدرسة',
      office: 'المكتب',
      printing: 'الطباعة',
      art: 'الفنون',
    },
    controls: {
      bag: 'السلة',
      lightMode: 'الوضع الفاتح',
      darkMode: 'الوضع الداكن',
      autoDayNote: 'نهاراً بتوقيت كوردستان',
      autoNightNote: 'ليلاً بتوقيت كوردستان',
      languageLabel: 'اللغة',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      menuTitle: 'القائمة الرئيسية',
      departmentsLabel: 'أقسام القرطاسية',
      preferencesLabel: 'الإعدادات',
    },
    bottomNav: {
      home: 'الرئيسية',
      search: 'بحث',
      cart: 'السلة',
      account: 'الحساب',
    },
    pwa: {
      installButton: 'تثبيت التطبيق',
      installShort: 'تثبيت',
      bannerSubtitle: 'وصول أسرع وتجربة تطبيق متكاملة على شاشة هاتفك',
      dismissLabel: 'إغلاق',
      iosTitle: 'التثبيت على آيفون',
      iosStep1: '١. اضغط على زر المشاركة (Share) في شريط Safari.',
      iosStep2: '٢. مرّر للأسفل واختر «Add to Home Screen».',
      browserTitle: 'تثبيت التطبيق',
      browserStep1: '١. افتح قائمة المتصفح (⋮ أو ⋯).',
      browserStep2: '٢. اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».',
    },
    account: {
      triggerLabel: 'إنشاء حساب',
      modalTitle: 'إنشاء حساب',
      modalSubtitle: 'أنشئ حساباً لحفظ تفاصيل طلباتك بسهولة.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      contactLabel: 'رقم الهاتف أو البريد الإلكتروني',
      contactPlaceholder: '0750 XXX XXXX أو name@example.com',
      passwordLabel: 'كلمة المرور',
      passwordPlaceholder: '٦ أحرف أو أرقام على الأقل',
      submitButton: 'إنشاء حساب',
      errorRequired: 'يرجى تعبئة جميع الحقول المطلوبة.',
      errorPasswordLength: 'يجب أن تتكون كلمة المرور من ٦ أحرف أو أرقام على الأقل.',
      successTitle: 'تم إنشاء حسابك بنجاح',
      successSubtitle: 'أهلاً بك في قرطاسية زانيار! يمكنك الآن متابعة التسوق وإرسال الطلبات.',
      signOut: 'تسجيل الخروج',
      done: 'تم',
    },
    hero: {
      greeting: 'أهلاً بكم في قرطاسية زانيار',
      subtitle:
        'وجهتكم المتكاملة للمستلزمات المدرسية، التجهيزات المكتبية، خدمات الطباعة والتصوير الاحترافية، وأدوات الرسم والفنون.',
      searchPlaceholder: 'ابحث عن دفاتر، أقلام، ورق A4، طباعة أو ألوان...',
      searchInCategoryPlaceholder: 'ابحث فقط داخل قسم:',
      clearSearch: 'مسح البحث',
      allCategories: 'جميع الأقسام',
      resultsCount: 'منتج مطابق',
      filteringPrefix: 'القسم المحدد:',
      clickForMore: 'انقر للمزيد',
      featuredHighlightTitle: 'جودة ودقة في كل تفصيل',
      featuredHighlightDesc: 'خدمات طباعة فورية وتشكيلة منتقاة من أفضل العلامات للطلاب والمكاتب والفنانين.',
      highlights: [
        { label: 'الأقسام الرئيسية', value: '٤ أقسام' },
        { label: 'خدمة الطباعة', value: 'في نفس اليوم' },
        { label: 'تشكيلة المنتجات', value: '١٦+ خيار' },
      ],
    },
    showcase: {
      previousSlide: 'الشريحة السابقة',
      nextSlide: 'الشريحة التالية',
      exploreAction: 'تصفح القسم',
      slides: [
        {
          category: 'school',
          kicker: 'تجهيز الدراسة',
          title: 'كل ما يحتاجه الطالب من المدرسة إلى الجامعة',
          description: 'دفاتر سلكية متينة، أقلام جل سريعة الجفاف، حقائب مقاومة للماء، وأطقم هندسية معدنية دقيقة.',
          cta: 'تصفح مستلزمات المدرسة',
        },
        {
          category: 'printing',
          kicker: 'طباعة فورية',
          title: 'طباعة ليزرية ملونة وتجليد حلزوني ومخططات هندسية',
          description: 'طباعة الأبحاث والملازم والمشاريع بدقة ١٢٠٠ DPI مع تغليف حراري وتسليم في نفس اليوم.',
          cta: 'استكشف خدمات الطباعة',
        },
        {
          category: 'office',
          kicker: 'تجهيز المكاتب',
          title: 'تنظيم مكتبي متكامل للشركات والمؤسسات',
          description: 'ملفات أرشفة رافعة، دباسات فولاذية قوية، ورق طباعة A4 ناصع البياض، ومنظمات مكتب عملية.',
          cta: 'تصفح المستلزمات المكتبية',
        },
        {
          category: 'art',
          kicker: 'أدوات الإبداع',
          title: 'ألوان مائية، فرش احترافية وكراسات اسكتش قطنية',
          description: 'مجموعة منتقاة للفنانين وطلاب الفنون الجميلة والمهتمين بالرسم والتصميم اليدوي.',
          cta: 'تصفح أدوات الفن',
        },
      ],
    },
    categories: {
      school: {
        index: '٠١',
        title: 'المستلزمات المدرسية والدراسية',
        shortTitle: 'مستلزمات المدرسة',
        description: 'دفاتر عالية الجودة، أقلام جافة وجل، حقائب مدرسية متينة، وأدوات هندسية دقيقة.',
      },
      office: {
        index: '٠٢',
        title: 'المستلزمات المكتبية',
        shortTitle: 'المستلزمات المكتبية',
        description: 'ملفات الأرشفة، الدباسات المعدنية، ورق A4 الفاخر، ومنظمات المكتب العملية.',
      },
      printing: {
        index: '٠٣',
        title: 'خدمات الطباعة والتصوير',
        shortTitle: 'الطباعة والتصوير',
        description: 'طباعة ملونة عالية الدقة، تغليف حراري، وتجليد حلزوني للأبحاث والمشاريع.',
      },
      art: {
        index: '٠٤',
        title: 'أدوات الفن والرسم',
        shortTitle: 'الفن والرسم',
        description: 'ألوان مائية وأكريليك، فرش رسم احترافية، وكراسات اسكتش لورق سميك.',
      },
    },
    product: {
      addToBag: 'إضافة',
      added: 'تمت الإضافة',
      viewCart: 'عرض السلة',
      viewDetails: 'التفاصيل',
      currency: 'د.ع',
      quantity: 'الكمية',
      close: 'إغلاق',
      specifications: 'المواصفات',
      categoryLabel: 'القسم',
    },
    emptyState: {
      title: 'لم يتم العثور على نتائج',
      description: 'جرّب تعديل كلمات البحث أو إعادة تعيين الفلتر لعرض كافة المنتجات والخدمات.',
      resetButton: 'إعادة تعيين البحث',
    },
    bag: {
      title: 'قائمة الطلبات',
      emptyTitle: 'قائمتك فارغة حالياً',
      emptyDescription: 'أضف المستلزمات أو خدمات الطباعة لتجهيز قائمة طلبك بسهولة.',
      subtotal: 'المجموع التقديري',
      itemCount: 'عنصر',
      remove: 'حذف',
      clearAll: 'إفراغ',
      buyNow: 'شراء الآن',
      copyOrder: 'نسخ القائمة',
      copied: 'تم النسخ!',
      orderNote: 'اضغط على «شراء الآن» لإرسال الطلب مباشرة عبر واتساب أو تيليغرام أو فايبر، أو انسخ القائمة.',
      checkoutModal: {
        title: 'إرسال الطلب (شراء)',
        subtitle: 'اختر التطبيق المفضل لإرسال تفاصيل طلبك مباشرة إلى قرطاسية زانيار.',
        phoneLabel: 'رقم المتجر',
        previewLabel: 'معاينة رسالة الطلب',
        whatsappLabel: 'واتساب (WhatsApp)',
        whatsappHint: 'إرسال رسالة طلب جاهزة مباشرة',
        telegramLabel: 'تيليغرام (Telegram)',
        telegramHint: 'مشاركة الطلب أو فتح محادثة مباشرة',
        telegramDirect: 'محادثة مباشرة',
        viberLabel: 'فايبر (Viber)',
        viberHint: 'فتح المحادثة مع نسخ الرسالة تلقائياً',
        copiedHint: 'تم نسخ نص الطلب — يمكنك لصقه مباشرة داخل المحادثة.',
        back: 'رجوع',
      },
    },
    footer: {
      tagline: 'شريككم الموثوق للدراسة، تنظيم المكاتب، الطباعة الاحترافية، والإبداع الفني.',
      categoriesTitle: 'أقسام القرطاسية',
      contactTitle: 'معلومات المتجر',
      phoneLabel: 'الهاتف والطلبات',
      hoursLabel: 'ساعات العمل',
      hoursValue: 'السبت – الخميس، ٨:٣٠ صباحاً – ٨:٠٠ مساءً',
      locationLabel: 'الموقع',
      locationValue: 'الشارع الرئيسي، مركز المستلزمات والطباعة',
      servicesLabel: 'تجهيز فوري',
      servicesValue: 'تجهيز طلبات المدارس والشركات والطباعة الكمية',
      copyright: '© ٢٠٢٦ قرطاسية زانيار — جميع الحقوق محفوظة.',
    },
  },
  en: {
    dir: 'ltr',
    brandName: 'Zanyar Stationery',
    brandSubtitle: 'پەڕاوگەی زانیار',
    nav: {
      school: 'School',
      office: 'Office',
      printing: 'Printing',
      art: 'Art Supplies',
    },
    controls: {
      bag: 'Order List',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      autoDayNote: 'Kurdistan Day',
      autoNightNote: 'Kurdistan Night',
      languageLabel: 'Language',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      menuTitle: 'Navigation Menu',
      departmentsLabel: 'Store Departments',
      preferencesLabel: 'Preferences',
    },
    bottomNav: {
      home: 'Home',
      search: 'Search',
      cart: 'Cart',
      account: 'Account',
    },
    pwa: {
      installButton: 'Install App',
      installShort: 'Install',
      bannerSubtitle: 'Quick access from your home screen like a native app',
      dismissLabel: 'Dismiss',
      iosTitle: 'Install on iPhone / iPad',
      iosStep1: '1. Tap the Share button in the Safari toolbar.',
      iosStep2: '2. Scroll down and tap "Add to Home Screen".',
      browserTitle: 'Install App',
      browserStep1: '1. Open your browser menu (⋮ or ⋯).',
      browserStep2: '2. Tap "Install app" or "Add to Home Screen".',
    },
    account: {
      triggerLabel: 'Create Account',
      modalTitle: 'Create Account',
      modalSubtitle: 'Create an account to save your details for faster orders.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      contactLabel: 'Phone Number or Email',
      contactPlaceholder: '0750 XXX XXXX or name@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Minimum 6 characters',
      submitButton: 'Create Account',
      errorRequired: 'Please complete all required fields.',
      errorPasswordLength: 'Password must be at least 6 characters long.',
      successTitle: 'Account Created',
      successSubtitle: 'Welcome to Zanyar Stationery! You are all set to browse and order.',
      signOut: 'Sign Out',
      done: 'Done',
    },
    hero: {
      greeting: 'Welcome to Zaniar Stationery',
      subtitle:
        'Your curated destination for school essentials, executive office supplies, precision printing & binding, and fine art materials.',
      searchPlaceholder: 'Search notebooks, gel pens, A4 paper, binding, watercolors...',
      searchInCategoryPlaceholder: 'Search inside:',
      clearSearch: 'Clear search',
      allCategories: 'All Categories',
      resultsCount: 'items matched',
      filteringPrefix: 'Active category:',
      clickForMore: 'Click for more',
      featuredHighlightTitle: 'Crafted Tools for Study & Studio',
      featuredHighlightDesc: 'Same-day laser printing and trusted stationery essentials for students, offices, and creators.',
      highlights: [
        { label: 'Core Departments', value: '4 Sections' },
        { label: 'Print Turnaround', value: 'Same Day' },
        { label: 'Curated Stock', value: '16+ Essentials' },
      ],
    },
    showcase: {
      previousSlide: 'Previous slide',
      nextSlide: 'Next slide',
      exploreAction: 'Explore section',
      slides: [
        {
          category: 'school',
          kicker: 'Classroom Ready',
          title: 'Essential Gear for School & University Terms',
          description: '200-page 80gsm notebooks, smooth 0.5mm gel ink pens, water-resistant campus backpacks, and steel geometry sets.',
          cta: 'Browse School Supplies',
        },
        {
          category: 'printing',
          kicker: 'Same-Day Print Lab',
          title: '1200 DPI Color Printing, Spiral Binding & CAD Plots',
          description: 'Sharp laser output for theses, booklets, certificates, and architectural A1/A0 drawings ready the same day.',
          cta: 'Explore Printing Services',
        },
        {
          category: 'office',
          kicker: 'Workplace Essentials',
          title: 'Clean Organization for Productive Offices',
          description: 'Archival A4 lever files, heavy-duty steel staplers, bright 80gsm copy reams, and modular desk caddies.',
          cta: 'Browse Office Supplies',
        },
        {
          category: 'art',
          kicker: 'Fine Art Studio',
          title: 'Watercolors, Taklon Brushes & 300gsm Sketchbooks',
          description: 'Vibrant pigments, dual-tip illustration markers, and acid-free cold-press paper crafted for creators.',
          cta: 'Browse Art Supplies',
        },
      ],
    },
    categories: {
      school: {
        index: '01',
        title: 'School Supplies',
        shortTitle: 'School Supplies',
        description: 'Durable spiral notebooks, smooth gel pens, ergonomic backpacks, and precision geometry sets.',
      },
      office: {
        index: '02',
        title: 'Office Supplies',
        shortTitle: 'Office Supplies',
        description: 'Archival lever files, steel staplers, bright 80gsm A4 reams, and modular desk organizers.',
      },
      printing: {
        index: '03',
        title: 'Printing & Photocopying Services',
        shortTitle: 'Printing & Copy',
        description: 'Crisp full-color laser printing, spiral & wire binding, lamination, and large-format plans.',
      },
      art: {
        index: '04',
        title: 'Art & Drawing Supplies',
        shortTitle: 'Art & Drawing',
        description: 'Rich watercolor pans, natural hair brush sets, cold-press sketchbooks, and twin-tip markers.',
      },
    },
    product: {
      addToBag: 'Add',
      added: 'Added',
      viewCart: 'View Cart',
      viewDetails: 'Details',
      currency: 'IQD',
      quantity: 'Quantity',
      close: 'Close',
      specifications: 'Specifications',
      categoryLabel: 'Department',
    },
    emptyState: {
      title: 'No matching items found',
      description: 'Try adjusting your search keywords or switching back to all categories.',
      resetButton: 'Reset Filters',
    },
    bag: {
      title: 'Order Inquiry List',
      emptyTitle: 'Your list is empty',
      emptyDescription: 'Add stationery items or print services to prepare a quick order for checkout.',
      subtotal: 'Estimated Total',
      itemCount: 'items',
      remove: 'Remove',
      clearAll: 'Clear All',
      buyNow: 'Order Now',
      copyOrder: 'Copy List',
      copied: 'Copied!',
      orderNote: 'Tap "Order Now" to send directly via WhatsApp, Telegram, or Viber, or copy the itemized list.',
      checkoutModal: {
        title: 'Send Order (Checkout)',
        subtitle: 'Choose a messaging app to send your formatted order directly to Zanyar Stationery.',
        phoneLabel: 'Store Number',
        previewLabel: 'Order Message Preview',
        whatsappLabel: 'WhatsApp',
        whatsappHint: 'Send pre-filled order message directly',
        telegramLabel: 'Telegram',
        telegramHint: 'Share pre-filled order or open direct chat',
        telegramDirect: 'Open direct chat',
        viberLabel: 'Viber',
        viberHint: 'Open Viber chat (auto-copies order text)',
        copiedHint: 'Order text copied — paste it directly into the chat.',
        back: 'Back',
      },
    },
    footer: {
      tagline: 'Trusted essentials for classrooms, modern offices, print production, and studio art.',
      categoriesTitle: 'Departments',
      contactTitle: 'Store Details',
      phoneLabel: 'Orders & Direct Chat',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Sat – Thu, 8:30 AM – 8:00 PM',
      locationLabel: 'Location',
      locationValue: 'Main Boulevard, Stationery & Print Center',
      servicesLabel: 'Bulk & Custom Orders',
      servicesValue: 'School kits, corporate office supply & thesis printing',
      copyright: '© 2026 Zanyar Stationery — All rights reserved.',
    },
  },
};
