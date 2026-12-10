/**
 * هنرمند — مخزن داده مشترک
 */
(function (global) {
  const KEYS = {
    content: "honarmand_site_content_v1",
    appointments: "honarmand_appointments_v1",
    patientPhone: "honarmand_patient_phone",
    articles: "honarmand_articles_v1",
    faq: "honarmand_faq_v1",
    model3dMeta: "honarmand_3d_meta_v1",
    products: "honarmand_products_v1",
    diseases: "honarmand_diseases_v1",
    bookingSettings: "honarmand_booking_settings_v1",
    analytics: "honarmand_analytics_v1",
  };
  const IDB_NAME = "honarmand_db";
  const IDB_STORE = "files";

  const DEFAULT_CONTENT = {
    brand: { name: "هنرمند", tagline: "آزمایشگاه ارتوزهای دقیق پا", logoUrl: "" },
    contact: {
      phone: "۰۲۱-۰۰۰۰۰۰۰۰",
      email: "info@honarmand.ir",
      address: "تهران، ایران",
      workHours: "شنبه تا پنج‌شنبه · ۰۹:۰۰ – ۱۷:۰۰",
    },
    home: {
      heroBadge: "آزمایشگاه ارتوزهای دقیق پا",
      heroTitle: "ارتوزهای سفارشی",
      heroTitleHighlight: "با فناوری سه‌بعدی",
      heroDesc:
        "از اسکن دقیق پا تا طراحی و ساخت CAD/CAM — ما ارتوزهایی می‌سازیم که دقیقاً با آناتومی و نیاز درمانی شما هماهنگ است.",
      heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
      ctaPrimary: "رزرو نوبت آنلاین",
      ctaSecondary: "مشاهده خدمات",
      stats: [
        { value: "۱۰+", label: "سال تجربه" },
        { value: "۵۰۰+", label: "کلینیک همکار" },
        { value: "۵ روز", label: "تحویل تضمینی" },
        { value: "ISO", label: "۹۰۰۱ · ۱۴۰۱" },
      ],
      servicesTitle: "آنچه برای شما فراهم می‌کنیم",
      servicesSubtitle: "خدمات ما",
      whyTitle: "دقت، کیفیت و سرعت در خدمت سلامت پای شما",
      whySubtitle: "چرا هنرمند؟",
      whyItems: [
        "اسکن سه‌بعدی دقیق با دستگاه‌های اختصاصی",
        "طراحی CAD و ساخت دیجیتال",
        "تحویل تضمینی در ۵ روز کاری",
        "پشتیبانی تخصصی پس از تحویل",
      ],
      whyImage: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1000&q=80",
      ctaBannerTitle: "آماده شروع هستید؟",
      ctaBannerDesc:
        "نوبت خود را آنلاین رزرو کنید. فرآیند ساده، سریع و بدون نیاز به مراجعه حضوری برای ثبت درخواست.",
      model3dTitle: "نمونه سه‌بعدی ارتوز",
      model3dDesc: "مدل تعاملی را بچرخانید و از نزدیک ببینید.",
    },
    about: {
      title: "ما متعهد به سلامت پای شما هستیم",
      subtitle: "درباره ما",
      body: "هنرمند یک آزمایشگاه تخصصی ارتوزهای پا است که با ترکیب دانش بالینی و فناوری پیشرفته اسکن سه‌بعدی و CAD/CAM، راه‌حل‌های شخصی‌سازی‌شده ارائه می‌دهد.",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1200&q=80",
      cards: [
        { title: "دقت بالا", desc: "اسکن سه‌بعدی و طراحی دیجیتال برای هماهنگی کامل با آناتومی پا" },
        { title: "کیفیت تضمین‌شده", desc: "استانداردهای ISO و کنترل کیفیت در تمام مراحل تولید" },
        { title: "تحویل سریع", desc: "از ثبت داده تا تحویل ارتوز در حداکثر ۵ روز کاری" },
      ],
    },
    servicesPage: {
      title: "خدمات تخصصی ما",
      subtitle: "از ارزیابی اولیه تا ساخت و تنظیم ارتوز سفارشی",
    },
    services: [
      { id: "consultation", title: "مشاوره پودیاتری", description: "ارزیابی بالینی تخصصی پا توسط متخصص", duration: 30, price: 450000, active: true, image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80", icon: "🩺" },
      { id: "3d-scan", title: "اسکن سه‌بعدی پا", description: "ثبت دیجیتال دقیق پا با دستگاه‌های پیشرفته", duration: 20, price: 350000, active: true, image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80", icon: "📡" },
      { id: "fitting", title: "فیتینگ ارتوز", description: "آزمایش و تنظیم ارتوز سفارشی", duration: 40, price: 250000, active: true, image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80", icon: "👟" },
    ],
    contactPage: {
      title: "با ما در ارتباط باشید",
      subtitle: "سوالات خود را بپرسید یا برای هماهنگی بیشتر تماس بگیرید",
    },
    footer: {
      aboutText: "آزمایشگاه تخصصی ارتوزهای پا با فناوری اسکن سه‌بعدی و ساخت سفارشی CAD/CAM",
      copyright: "تمامی حقوق محفوظ است.",
    },
    /* منوی چندمرحله‌ای */
    menu: {
      products: {
        label: "محصولات",
        items: [
          { label: "کفی طبی سفارشی", href: "product.html?id=custom-insole" },
          { label: "ارتوز مچ پا (AFO)", href: "product.html?id=afo" },
          { label: "کفی ورزشی", href: "product.html?id=sport-insole" },
          { label: "پاشنه‌پوش و پدهای طبی", href: "product.html?id=heel-pad" },
        ],
      },
      diseases: {
        label: "بیماری‌های پا",
        items: [
          { label: "التهاب فاشیا پلانتار", href: "disease.html?id=plantar-fasciitis" },
          { label: "هالوکس والگوس (شست کج)", href: "disease.html?id=hallux-valgus" },
          { label: "کف پای صاف", href: "disease.html?id=flat-foot" },
          { label: "خار پاشنه", href: "disease.html?id=heel-spur" },
          { label: "پای دیابتی", href: "disease.html?id=diabetic-foot" },
        ],
      },
    },
  };

  const DEFAULT_ARTICLES = [
    {
      id: "art-1",
      title: "کف پای صاف؛ علت‌ها و راه‌های درمان",
      slug: "flat-foot",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80",
      excerpt: "آشنایی با انواع کف پای صاف و نقش کفی طبی سفارشی در کاهش درد.",
      body: "کف پای صاف یکی از شایع‌ترین مشکلات بیومکانیک پا است. در بسیاری از موارد با ارزیابی تخصصی و ساخت کفی طبی سفارشی می‌توان فشار را توزیع کرد و درد را کاهش داد.\n\nعلائم شایع شامل خستگی زودرس، درد قوس پا و زانو است. تشخیص دقیق با معاینه و در صورت نیاز اسکن سه‌بعدی انجام می‌شود.",
      tags: "کف پا,صافی کف پا,کفی طبی",
      published: true,
      createdAt: "۱۴۰۴/۰۸/۰۱",
    },
    {
      id: "art-2",
      title: "خار پاشنه و التهاب فاشیا پلانتار",
      slug: "heel-spur",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
      excerpt: "تفاوت خار پاشنه و فاشیا، و نقش ارتوز در بهبود.",
      body: "التهاب فاشیا پلانتار اغلب با درد صبحگاهی پاشنه همراه است. ارتوز مناسب می‌تواند کشش فاشیا را کم کند و روند بهبود را تسریع نماید.\n\nدر کنار فیزیوتراپی، کفی با حمایت قوس و بالشتک پاشنه معمولاً توصیه می‌شود.",
      tags: "خار پاشنه,فاشیا,درد پاشنه",
      published: true,
      createdAt: "۱۴۰۴/۰۸/۱۵",
    },
    {
      id: "art-3",
      title: "اسکن سه‌بعدی پا چگونه کار می‌کند؟",
      slug: "3d-scan",
      image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=900&q=80",
      excerpt: "از ثبت ابرنقاط تا طراحی CAD و ساخت ارتوز.",
      body: "در اسکن سه‌بعدی، سطح پا با دقت بالا ثبت می‌شود. سپس در نرم‌افزار طراحی، اصلاحات لازم اعمال و فایل برای ساخت ارسال می‌گردد.\n\nاین روش نسبت به قالب‌گیری سنتی دقت بالاتر و تکرارپذیری بهتری دارد.",
      tags: "اسکن سه بعدی,CAD,ارتوز",
      published: true,
      createdAt: "۱۴۰۴/۰۹/۰۱",
    },
  ];

  const DEFAULT_FAQ = [
    { id: "f1", q: "نوبت‌دهی آنلاین چقدر طول می‌کشد؟", a: "ثبت درخواست کمتر از ۲ دقیقه است. پس از تایید کلینیک پیامک دریافت می‌کنید." },
    { id: "f2", q: "آیا برای رزرو باید بیعانه پرداخت کنم؟", a: "خیر؛ در حال حاضر رزرو بدون پیش‌پرداخت انجام می‌شود." },
    { id: "f3", q: "ساخت کفی طبی چند روز زمان می‌برد؟", a: "معمولاً تا ۵ روز کاری پس از اسکن و تایید طرح." },
    { id: "f4", q: "آیا بیمه پوشش می‌دهد؟", a: "بسته به قرارداد بیمه و نوع تجویز متفاوت است. از پذیرش کلینیک سوال کنید." },
  ];

  const SEED_APPOINTMENTS = [
    {
      id: "apt-001",
      patientName: "سارا محمدی",
      phone: "09121234567",
      nationalId: "0012345678",
      serviceId: "3d-scan",
      serviceTitle: "اسکن سه‌بعدی پا",
      date: "",
      dateKey: "",
      time: "۱۰:۳۰",
      status: "confirmed",
      notes: "اولین مراجعه",
      createdAt: "",
    },
    {
      id: "apt-002",
      patientName: "رضا کریمی",
      phone: "09351234567",
      serviceId: "consultation",
      serviceTitle: "مشاوره پودیاتری",
      date: "",
      dateKey: "",
      time: "۱۱:۰۰",
      status: "pending",
      createdAt: "",
    },
  ];

  const STATUS_LABELS = {
    pending: "در انتظار",
    confirmed: "تایید شده",
    completed: "انجام شده",
    cancelled: "لغو شده",
    no_show: "حاضر نشد",
  };
  const STATUS_CLASS = {
    pending: "st-pending",
    confirmed: "st-confirmed",
    completed: "st-completed",
    cancelled: "st-cancelled",
    no_show: "st-no_show",
  };
  const TIME_SLOTS = [
    "۰۹:۰۰", "۰۹:۳۰", "۱۰:۰۰", "۱۰:۳۰", "۱۱:۰۰", "۱۱:۳۰",
    "۱۲:۰۰", "۱۴:۰۰", "۱۴:۳۰", "۱۵:۰۰", "۱۵:۳۰", "۱۶:۰۰", "۱۶:۳۰", "۱۷:۰۰",
  ];


  const DEFAULT_PRODUCTS = [
    { id: "custom-insole", title: "کفی طبی سفارشی", image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&q=80", summary: "کفی ساخته‌شده بر اساس اسکن سه‌بعدی پای شما.", body: "کفی طبی سفارشی با طراحی CAD و ساخت دقیق، فشار را روی کف پا توزیع می‌کند و برای درد پاشنه، قوس و ایستادن طولانی مناسب است.", features: ["اسکن سه‌بعدی", "ساخت دیجیتال", "قابلیت تنظیم"] },
    { id: "afo", title: "ارتوز مچ پا (AFO)", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80", summary: "پشتیبانی مچ و ساق برای ثبات در راه رفتن.", body: "ارتوز AFO برای کنترل حرکت مچ و بهبود الگوی راه رفتن در موارد ضعف عضلانی یا بی‌ثباتی تجویز می‌شود.", features: ["سبک", "قابل تنظیم", "طراحی آناتومیک"] },
    { id: "sport-insole", title: "کفی ورزشی", image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80", summary: "کفی مخصوص دویدن و ورزش با جذب ضربه.", body: "برای ورزشکاران طراحی شده تا شوک ناشی از برخورد پاشنه را کم کند و پایداری را در حرکات سریع افزایش دهد.", features: ["جذب ضربه", "سبک", "تهویه"] },
    { id: "heel-pad", title: "پاشنه‌پوش و پدهای طبی", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80", summary: "محافظت از پاشنه در خار پاشنه و التهاب.", body: "پدهای سیلیکونی و پاشنه‌پوش برای کاهش فشار نقطه‌ای پاشنه و راحتی بیشتر در کفش روزمره.", features: ["نرم", "قابل شستشو", "استفاده آسان"] },
  ];

  const DEFAULT_DISEASES = [
    { id: "plantar-fasciitis", title: "التهاب فاشیا پلانتار", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", summary: "درد پاشنه به‌ویژه در اولین قدم‌های صبح.", body: "التهاب نوار بافتی کف پا که اغلب با درد صبحگاهی پاشنه همراه است. استراحت نسبی، کشش و کفی مناسب معمولاً کمک‌کننده است.", symptoms: ["درد صبحگاهی", "حساسیت پاشنه"], treatments: ["کفی طبی", "فیزیوتراپی", "کشش منظم"] },
    { id: "hallux-valgus", title: "هالوکس والگوس (شست کج)", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", summary: "انحراف شست پا و برجستگی کنار پا.", body: "انحراف مفصل شست می‌تواند باعث درد و سایش کفش شود. کفی و کفش مناسب فشار را کم می‌کند؛ موارد شدید ممکن است نیاز به جراحی داشته باشد.", symptoms: ["انحراف شست", "درد کنار پا"], treatments: ["کفی", "کفش پهن", "ارزیابی تخصصی"] },
    { id: "flat-foot", title: "کف پای صاف", image: "", summary: "کاهش قوس طولی کف پا.", body: "ممکن است مادرزادی یا اکتسابی باشد. کفی با حمایت قوس به توزیع فشار و کاهش خستگی کمک می‌کند.", symptoms: ["خستگی زودرس", "درد قوس"], treatments: ["کفی سفارشی", "تمرین تقویتی"] },
    { id: "heel-spur", title: "خار پاشنه", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80", summary: "رسوب استخوانی پاشنه همراه با درد.", body: "اغلب با التهاب فاشیا همراه است. درمان محافظه‌کارانه شامل کفی، کشش و در صورت نیاز مداخلات پزشکی است.", symptoms: ["درد پاشنه", "تشدید با ایستادن"], treatments: ["کفی", "پد پاشنه", "فیزیوتراپی"] },
    { id: "diabetic-foot", title: "پای دیابتی", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", summary: "مراقبت تخصصی پا در بیماران دیابتی.", body: "کاهش حس و گردش خون، خطر زخم را بالا می‌برد. کفش و کفی مناسب و معاینه منظم ضروری است.", symptoms: ["کاهش حس", "خشکی پوست"], treatments: ["کفی پزشکی", "مراقبت پوست", "ویزیت منظم"] },
  ];

  const DEFAULT_BOOKING_SETTINGS = {
    maxDaysAhead: 14,
    closedWeekdays: [5], /* 5=جمعه در getDay() اگر هفته از یکشنبه؛ در JS: 0=یکشنبه ... 5=جمعه 6=شنبه */
    closedDates: [], /* YYYY-MM-DD */
    slotTimes: ["۰۹:۰۰","۰۹:۳۰","۱۰:۰۰","۱۰:۳۰","۱۱:۰۰","۱۱:۳۰","۱۲:۰۰","۱۴:۰۰","۱۴:۳۰","۱۵:۰۰","۱۵:۳۰","۱۶:۰۰","۱۶:۳۰","۱۷:۰۰"],
    slotCapacity: 1,
  };


  function fillProductImages(list) {
    try {
      list.forEach(function (p) {
        if (!p.image) {
          var m = DEFAULT_PRODUCTS.find(function (x) { return x.id === p.id; });
          if (m && m.image) p.image = m.image;
        }
      });
    } catch (e) {}
    return list;
  }
  function fillDiseaseImages(list) {
    try {
      list.forEach(function (p) {
        if (!p.image) {
          var m = DEFAULT_DISEASES.find(function (x) { return x.id === p.id; });
          if (m && m.image) p.image = m.image;
        }
      });
    } catch (e) {}
    return list;
  }

  function getProducts() {
    try {
      var raw = localStorage.getItem(KEYS.products);
      if (!raw) { localStorage.setItem(KEYS.products, JSON.stringify(DEFAULT_PRODUCTS)); return fillProductImages(DEFAULT_PRODUCTS.map(function(x){return Object.assign({},x);})); }
      return JSON.parse(raw);
    } catch(e) { return DEFAULT_PRODUCTS.map(function(x){return Object.assign({},x);}); }
  }
  function saveProducts(list) { localStorage.setItem(KEYS.products, JSON.stringify(list)); }
  function getProduct(id) { return getProducts().find(function(p){return p.id===id;}) || null; }

  function getDiseases() {
    try {
      var raw = localStorage.getItem(KEYS.diseases);
      if (!raw) { localStorage.setItem(KEYS.diseases, JSON.stringify(DEFAULT_DISEASES)); return fillDiseaseImages(DEFAULT_DISEASES.map(function(x){return Object.assign({},x);})); }
      return JSON.parse(raw);
    } catch(e) { return DEFAULT_DISEASES.map(function(x){return Object.assign({},x);}); }
  }
  function saveDiseases(list) { localStorage.setItem(KEYS.diseases, JSON.stringify(list)); }
  function getDisease(id) { return getDiseases().find(function(p){return p.id===id;}) || null; }

  function getBookingSettings() {
    try {
      var raw = localStorage.getItem(KEYS.bookingSettings);
      if (!raw) {
        localStorage.setItem(KEYS.bookingSettings, JSON.stringify(DEFAULT_BOOKING_SETTINGS));
        return Object.assign({}, DEFAULT_BOOKING_SETTINGS, { closedWeekdays: DEFAULT_BOOKING_SETTINGS.closedWeekdays.slice(), closedDates: [], slotTimes: DEFAULT_BOOKING_SETTINGS.slotTimes.slice() });
      }
      return deepMerge(JSON.parse(JSON.stringify(DEFAULT_BOOKING_SETTINGS)), JSON.parse(raw));
    } catch(e) {
      return Object.assign({}, DEFAULT_BOOKING_SETTINGS);
    }
  }
  function saveBookingSettings(s) { localStorage.setItem(KEYS.bookingSettings, JSON.stringify(s)); }

  function isDateBookable(d) {
    var s = getBookingSettings();
    var key = toDateKey(d);
    if (s.closedDates && s.closedDates.indexOf(key) !== -1) return false;
    var wd = d.getDay();
    if (s.closedWeekdays && s.closedWeekdays.indexOf(wd) !== -1) return false;
    var today = new Date(); today.setHours(0,0,0,0);
    var cur = new Date(d); cur.setHours(0,0,0,0);
    if (cur <= today) return false;
    var max = s.maxDaysAhead || 14;
    var limit = new Date(today); limit.setDate(limit.getDate() + max);
    if (cur > limit) return false;
    return true;
  }

  function getAvailableDays() {
    var s = getBookingSettings();
    var max = s.maxDaysAhead || 14;
    var days = [];
    var d = new Date();
    d.setHours(12,0,0,0);
    for (var i = 1; i <= max + 7; i++) {
      var x = new Date(d); x.setDate(d.getDate() + i);
      if (isDateBookable(x)) days.push(x);
      if (days.length >= max) break;
    }
    return days;
  }

  function getSlotTimes() {
    var s = getBookingSettings();
    return (s.slotTimes && s.slotTimes.length) ? s.slotTimes.slice() : TIME_SLOTS.slice();
  }

  function getAnalytics() {
    try {
      var raw = localStorage.getItem(KEYS.analytics);
      if (!raw) {
        var init = { pageViews: {}, events: [], logins: 0, totalViews: 0 };
        localStorage.setItem(KEYS.analytics, JSON.stringify(init));
        return init;
      }
      return JSON.parse(raw);
    } catch(e) { return { pageViews: {}, events: [], logins: 0, totalViews: 0 }; }
  }
  function saveAnalytics(a) { localStorage.setItem(KEYS.analytics, JSON.stringify(a)); }
  function trackPageView(page) {
    try {
      var a = getAnalytics();
      a.totalViews = (a.totalViews || 0) + 1;
      a.pageViews = a.pageViews || {};
      a.pageViews[page] = (a.pageViews[page] || 0) + 1;
      a.events = a.events || [];
      a.events.unshift({ t: Date.now(), type: "view", page: page });
      if (a.events.length > 200) a.events = a.events.slice(0, 200);
      saveAnalytics(a);
    } catch(e) {}
  }
  function trackLogin() {
    try {
      var a = getAnalytics();
      a.logins = (a.logins || 0) + 1;
      a.events = a.events || [];
      a.events.unshift({ t: Date.now(), type: "login" });
      saveAnalytics(a);
    } catch(e) {}
  }
  function trackBooking() {
    try {
      var a = getAnalytics();
      a.bookings = (a.bookings || 0) + 1;
      a.events = a.events || [];
      a.events.unshift({ t: Date.now(), type: "booking" });
      saveAnalytics(a);
    } catch(e) {}
  }

  function syncMenuFromCatalog() {
    try {
      var c = getContent();
      c.menu = c.menu || {};
      c.menu.products = {
        label: (c.menu.products && c.menu.products.label) || "محصولات",
        items: getProducts().map(function(p){ return { label: p.title, href: "product.html?id=" + p.id }; })
      };
      c.menu.diseases = {
        label: (c.menu.diseases && c.menu.diseases.label) || "بیماری‌های پا",
        items: getDiseases().map(function(p){ return { label: p.title, href: "disease.html?id=" + p.id }; })
      };
      saveContent(c);
    } catch(e) {}
  }


    function deepMerge(base, over) {
    const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    if (!over || typeof over !== "object") return out;
    Object.keys(over).forEach(function (k) {
      var v = over[k];
      if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object") {
        out[k] = deepMerge(base[k], v);
      } else if (v !== undefined) {
        out[k] = v;
      }
    });
    return out;
  }


  function fillEmptyImages(content) {
    try {
      var d = DEFAULT_CONTENT;
      if (content.home && !content.home.heroImage && d.home.heroImage) content.home.heroImage = d.home.heroImage;
      if (content.home && !content.home.whyImage && d.home.whyImage) content.home.whyImage = d.home.whyImage;
      if (content.about && !content.about.image && d.about.image) content.about.image = d.about.image;
      if (Array.isArray(content.services) && Array.isArray(d.services)) {
        content.services.forEach(function (s) {
          if (!s.image) {
            var m = d.services.find(function (x) { return x.id === s.id; });
            if (m && m.image) s.image = m.image;
          }
        });
      }
    } catch (e) {}
    return content;
  }

  function getContent() {
    try {
      var raw = localStorage.getItem(KEYS.content);
      if (!raw) {
        localStorage.setItem(KEYS.content, JSON.stringify(DEFAULT_CONTENT));
        return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
      }
      return fillEmptyImages(deepMerge(JSON.parse(JSON.stringify(DEFAULT_CONTENT)), JSON.parse(raw)));
    } catch (e) {
      return fillEmptyImages(JSON.parse(JSON.stringify(DEFAULT_CONTENT)));
    }
  }
  function saveContent(c) {
    localStorage.setItem(KEYS.content, JSON.stringify(c));
  }
  function resetContent() {
    localStorage.setItem(KEYS.content, JSON.stringify(DEFAULT_CONTENT));
  }

  /* ----- Articles ----- */

  function fillArticleImages(list) {
    try {
      list.forEach(function (a) {
        if (!a.image) {
          var m = DEFAULT_ARTICLES.find(function (x) { return x.id === a.id; });
          if (m && m.image) a.image = m.image;
        }
      });
    } catch (e) {}
    return list;
  }
  function getArticles() {
    try {
      var raw = localStorage.getItem(KEYS.articles);
      if (!raw) {
        localStorage.setItem(KEYS.articles, JSON.stringify(DEFAULT_ARTICLES));
        return fillArticleImages(DEFAULT_ARTICLES.map(function (a) { return Object.assign({}, a); }));
      }
      return fillArticleImages(JSON.parse(raw));
    } catch (e) {
      return fillArticleImages(DEFAULT_ARTICLES.map(function (a) { return Object.assign({}, a); }));
    }
  }
  function saveArticles(list) {
    localStorage.setItem(KEYS.articles, JSON.stringify(list));
  }
  function searchArticles(query) {
    var q = (query || "").trim().toLowerCase();
    var list = getArticles().filter(function (a) { return a.published; });
    if (!q) return list;
    return list.filter(function (a) {
      return (
        (a.title && a.title.toLowerCase().indexOf(q) !== -1) ||
        (a.excerpt && a.excerpt.toLowerCase().indexOf(q) !== -1) ||
        (a.body && a.body.toLowerCase().indexOf(q) !== -1) ||
        (a.tags && a.tags.toLowerCase().indexOf(q) !== -1)
      );
    });
  }
  function getArticleById(id) {
    return getArticles().find(function (a) { return a.id === id; }) || null;
  }
  function upsertArticle(article) {
    var list = getArticles();
    var i = list.findIndex(function (a) { return a.id === article.id; });
    if (i === -1) list.unshift(article);
    else list[i] = article;
    saveArticles(list);
    return article;
  }
  function deleteArticle(id) {
    saveArticles(getArticles().filter(function (a) { return a.id !== id; }));
  }

  /* ----- FAQ ----- */
  function getFaq() {
    try {
      var raw = localStorage.getItem(KEYS.faq);
      if (!raw) {
        localStorage.setItem(KEYS.faq, JSON.stringify(DEFAULT_FAQ));
        return DEFAULT_FAQ.map(function (f) { return Object.assign({}, f); });
      }
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_FAQ.map(function (f) { return Object.assign({}, f); });
    }
  }
  function saveFaq(list) {
    localStorage.setItem(KEYS.faq, JSON.stringify(list));
  }

  /* ----- Appointments (unchanged logic) ----- */
  function ensureSeedDates() {
    var list = getAppointmentsRaw();
    var changed = false;
    var today = new Date();
    list.forEach(function (a, i) {
      if (!a.dateKey) {
        var d = new Date(today);
        d.setDate(d.getDate() + 1 + (i % 3));
        a.dateKey = toDateKey(d);
        a.date = d.toLocaleDateString("fa-IR");
        a.createdAt = a.createdAt || today.toLocaleDateString("fa-IR");
        changed = true;
      }
    });
    if (changed) saveAppointments(list);
    return list;
  }
  function getAppointmentsRaw() {
    try {
      var raw = localStorage.getItem(KEYS.appointments);
      if (!raw) {
        var seed = SEED_APPOINTMENTS.map(function (a) { return Object.assign({}, a); });
        localStorage.setItem(KEYS.appointments, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (e) {
      return SEED_APPOINTMENTS.map(function (a) { return Object.assign({}, a); });
    }
  }
  function getAppointments() { return ensureSeedDates(); }
  function saveAppointments(list) {
    localStorage.setItem(KEYS.appointments, JSON.stringify(list));
  }
  function createAppointment(data) {
    var list = getAppointments();
    var apt = Object.assign({}, data, {
      id: "apt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      status: data.status || "pending",
      createdAt: new Date().toLocaleDateString("fa-IR"),
    });
    list.unshift(apt);
    saveAppointments(list);
    return apt;
  }
  function updateAppointmentStatus(id, status) {
    var list = getAppointments();
    var i = list.findIndex(function (a) { return a.id === id; });
    if (i === -1) return null;
    list[i].status = status;
    saveAppointments(list);
    return list[i];
  }
  function getByPhone(phone) {
    var n = normalizePhone(phone);
    return getAppointments().filter(function (a) {
      var p = String(a.phone).replace(/\D/g, "");
      return p === n || p.endsWith(n) || n.endsWith(p);
    });
  }
  function getTakenSlots(dateKey) {
    return getAppointments()
      .filter(function (a) {
        return a.dateKey === dateKey && (a.status === "pending" || a.status === "confirmed");
      })
      .map(function (a) { return a.time; });
  }
  function toDateKey(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }
  function normalizePhone(input) {
    var p = String(input || "").replace(/\D/g, "");
    if (p.indexOf("98") === 0 && p.length === 12) p = "0" + p.slice(2);
    if (p.charAt(0) === "9" && p.length === 10) p = "0" + p;
    return p;
  }
  function formatPrice(n) {
    return new Intl.NumberFormat("fa-IR").format(n) + " تومان";
  }
  function statusBadge(status) {
    return (
      '<span class="badge-status ' +
      (STATUS_CLASS[status] || "") +
      '">' +
      (STATUS_LABELS[status] || status) +
      "</span>"
    );
  }
  function getPatientPhone() { return localStorage.getItem(KEYS.patientPhone); }
  function setPatientPhone(p) { localStorage.setItem(KEYS.patientPhone, p); }
  function clearPatientPhone() { localStorage.removeItem(KEYS.patientPhone); }

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      if (file.size > 2 * 1024 * 1024) {
        reject(new Error("حجم تصویر حداکثر ۲ مگابایت"));
        return;
      }
      var r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = function () { reject(new Error("خطا در خواندن فایل")); };
      r.readAsDataURL(file);
    });
  }

  /* ----- 3D model via IndexedDB (سریع‌تر از base64 در localStorage) ----- */
  function openIdb() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  function idbPut(key, value) {
    return openIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(value, key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }
  function idbGet(key) {
    return openIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(IDB_STORE, "readonly");
        var req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }
  function idbDel(key) {
    return openIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(key);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function get3dMeta() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.model3dMeta) || "null") || { url: "", name: "", source: "" };
    } catch (e) {
      return { url: "", name: "", source: "" };
    }
  }
  function set3dMeta(meta) {
    localStorage.setItem(KEYS.model3dMeta, JSON.stringify(meta));
  }

  /** آپلود فایل glb/gltf تا ۱۵MB در IndexedDB */
  function save3dFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error("فایلی انتخاب نشده"));
      var ok = /\.(glb|gltf)$/i.test(file.name) ||
        file.type === "model/gltf-binary" ||
        file.type === "model/gltf+json";
      if (!ok) return reject(new Error("فقط فایل‌های .glb یا .gltf"));
      if (file.size > 15 * 1024 * 1024) return reject(new Error("حداکثر حجم ۱۵ مگابایت"));
      var reader = new FileReader();
      reader.onload = function () {
        var buf = reader.result;
        idbPut("model3d", buf)
          .then(function () {
            set3dMeta({ url: "", name: file.name, source: "idb", size: file.size });
            resolve(get3dMeta());
          })
          .catch(reject);
      };
      reader.onerror = function () { reject(new Error("خواندن فایل ناموفق بود")); };
      reader.readAsArrayBuffer(file);
    });
  }
  function save3dUrl(url) {
    var u = (url || "").trim();
    set3dMeta({ url: u, name: u.split("/").pop() || "model", source: u ? "url" : "" });
    return idbDel("model3d").catch(function () {}).then(function () { return get3dMeta(); });
  }
  function clear3d() {
    set3dMeta({ url: "", name: "", source: "" });
    return idbDel("model3d").catch(function () {});
  }
  /** برگرداندن object URL یا URL خارجی برای model-viewer */
  function resolve3dSrc() {
    var meta = get3dMeta();
    if (meta.source === "url" && meta.url) return Promise.resolve(meta.url);
    if (meta.source === "idb") {
      return idbGet("model3d").then(function (buf) {
        if (!buf) return "";
        var blob = new Blob([buf], { type: "model/gltf-binary" });
        return URL.createObjectURL(blob);
      });
    }
    return Promise.resolve("");
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function dropdownHtml(key, data, active) {
    if (!data || !data.items || !data.items.length) return "";
    var items = data.items
      .map(function (it) {
        return '<a href="' + escapeHtml(it.href) + '" class="dropdown-item">' + escapeHtml(it.label) + "</a>";
      })
      .join("");
    return (
      '<div class="nav-item has-dropdown">' +
      '<button type="button" class="nav-link dropdown-toggle" aria-expanded="false" aria-haspopup="true">' +
      escapeHtml(data.label) +
      ' <span class="dd-caret">▾</span></button>' +
      '<div class="dropdown-menu" role="menu">' +
      items +
      "</div></div>"
    );
  }

  function renderHeader(active) {
    var c = getContent();
    var logo = c.brand.logoUrl
      ? '<img loading="eager" decoding="async" fetchpriority="high" width="120" height="40" src="' +
        c.brand.logoUrl +
        '" alt="' +
        escapeHtml(c.brand.name) +
        '" style="height:40px;width:auto">'
      : '<div class="logo"><span class="logo-name">' +
        escapeHtml(c.brand.name) +
        '</span><span class="logo-tag">' +
        escapeHtml(c.brand.tagline) +
        "</span></div>";

    function link(href, id, label) {
      var on = active === id ? ' style="background:var(--brand-50);color:var(--brand-hover)"' : "";
      return '<a href="' + href + '" class="nav-link"' + on + ">" + label + "</a>";
    }

    var desktop =
      link("index.html", "home", "خانه") +
      dropdownHtml("products", c.menu && c.menu.products) +
      dropdownHtml("diseases", c.menu && c.menu.diseases) +
      link("services.html", "services", "خدمات") +
      link("articles.html", "articles", "مقالات") +
      link("faq.html", "faq", "سوالات") +
      link("about.html", "about", "درباره ما") +
      link("booking.html", "booking", "نوبت‌دهی") +
      link("contact.html", "contact", "تماس");

    var mobileLinks = [
      ["index.html", "خانه"],
      ["services.html", "خدمات"],
      ["articles.html", "مقالات"],
      ["faq.html", "سوالات متداول"],
      ["about.html", "درباره ما"],
      ["booking.html", "نوبت‌دهی"],
      ["contact.html", "تماس با ما"],
      ["patient.html", "پنل بیمار"],
    ];
    var mobileExtra = "";
    if (c.menu && c.menu.products) {
      mobileExtra += '<div class="mobile-group"><div class="mobile-group-title">' + escapeHtml(c.menu.products.label) + "</div>";
      c.menu.products.items.forEach(function (it) {
        mobileExtra += '<a href="' + escapeHtml(it.href) + '">' + escapeHtml(it.label) + "</a>";
      });
      mobileExtra += "</div>";
    }
    if (c.menu && c.menu.diseases) {
      mobileExtra += '<div class="mobile-group"><div class="mobile-group-title">' + escapeHtml(c.menu.diseases.label) + "</div>";
      c.menu.diseases.items.forEach(function (it) {
        mobileExtra += '<a href="' + escapeHtml(it.href) + '">' + escapeHtml(it.label) + "</a>";
      });
      mobileExtra += "</div>";
    }

    var mobile =
      mobileLinks.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + "</a>"; }).join("") +
      mobileExtra +
      '<a href="booking.html" class="btn btn-primary w-full" style="margin-top:.5rem;justify-content:center">رزرو نوبت آنلاین</a>';

    return (
      '<header class="site-header"><div class="container header-inner">' +
      '<a href="index.html">' +
      logo +
      "</a>" +
      '<nav class="nav-desktop">' +
      desktop +
      "</nav>" +
      '<div class="header-actions">' +
      '<a href="patient.html" class="hide-sm text-sm" style="padding:.5rem .75rem;border-radius:9999px;color:var(--muted)">پنل بیمار</a>' +
      '<a href="booking.html" class="btn btn-primary btn-sm hide-sm">رزرو نوبت</a>' +
      '<button type="button" class="menu-btn" id="menuBtn" aria-label="منو" aria-expanded="false">☰</button>' +
      "</div></div>" +
      '<div class="mobile-nav" id="mobileNav"><div class="container">' +
      mobile +
      "</div></div></header>"
    );
  }

  function renderFooter() {
    var c = getContent();
    var services = (c.services || [])
      .filter(function (s) { return s.active; })
      .map(function (s) { return "<li>" + escapeHtml(s.title) + "</li>"; })
      .join("");
    return (
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      '<div><div class="footer-brand">' +
      escapeHtml(c.brand.name) +
      '</div><p class="text-sm" style="opacity:.8;margin:0">' +
      escapeHtml(c.footer.aboutText) +
      "</p></div>" +
      '<div class="footer-col"><h4>دسترسی سریع</h4><ul>' +
      '<li><a href="index.html">خانه</a></li><li><a href="about.html">درباره ما</a></li>' +
      '<li><a href="articles.html">مقالات</a></li><li><a href="faq.html">سوالات</a></li>' +
      '<li><a href="services.html">خدمات</a></li><li><a href="booking.html">نوبت‌دهی</a></li>' +
      '<li><a href="contact.html">تماس</a></li></ul></div>' +
      '<div class="footer-col"><h4>خدمات</h4><ul>' +
      services +
      "</ul></div>" +
      '<div class="footer-col"><h4>تماس با ما</h4><ul>' +
      "<li>" +
      escapeHtml(c.contact.address) +
      '</li><li class="ltr">' +
      escapeHtml(c.contact.phone) +
      "</li><li>" +
      escapeHtml(c.contact.email) +
      "</li></ul></div></div>" +
      '<div class="footer-bottom"><p>© ' +
      new Date().getFullYear() +
      " " +
      escapeHtml(c.brand.name) +
      ". " +
      escapeHtml(c.footer.copyright) +
      '</p><div class="flex gap-4"><a href="patient.html">پنل بیمار</a><a href="admin.html">مدیریت</a></div></div></div></footer>'
    );
  }

  function bindMobileMenu() {
    var btn = document.getElementById("menuBtn");
    var nav = document.getElementById("mobileNav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("open");
          document.body.style.overflow = "";
        });
      });
    }
    bindDropdowns();
  }

  function bindDropdowns() {
    document.querySelectorAll(".has-dropdown").forEach(function (item) {
      var btn = item.querySelector(".dropdown-toggle");
      var menu = item.querySelector(".dropdown-menu");
      if (!btn || !menu) return;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        document.querySelectorAll(".has-dropdown.open").forEach(function (other) {
          if (other !== item) {
            other.classList.remove("open");
            var b = other.querySelector(".dropdown-toggle");
            if (b) b.setAttribute("aria-expanded", "false");
          }
        });
      });
    });
    document.addEventListener("click", function () {
      document.querySelectorAll(".has-dropdown.open").forEach(function (item) {
        item.classList.remove("open");
        var b = item.querySelector(".dropdown-toggle");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    });
  }

  global.Honarmand = {
    getContent: getContent,
    saveContent: saveContent,
    resetContent: resetContent,
    getAppointments: getAppointments,
    saveAppointments: saveAppointments,
    createAppointment: createAppointment,
    updateAppointmentStatus: updateAppointmentStatus,
    getByPhone: getByPhone,
    getTakenSlots: getTakenSlots,
    toDateKey: toDateKey,
    normalizePhone: normalizePhone,
    formatPrice: formatPrice,
    statusBadge: statusBadge,
    STATUS_LABELS: STATUS_LABELS,
    TIME_SLOTS: TIME_SLOTS,
    getPatientPhone: getPatientPhone,
    setPatientPhone: setPatientPhone,
    clearPatientPhone: clearPatientPhone,
    fileToDataUrl: fileToDataUrl,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    bindMobileMenu: bindMobileMenu,
    bindDropdowns: bindDropdowns,
    getArticles: getArticles,
    saveArticles: saveArticles,
    searchArticles: searchArticles,
    getArticleById: getArticleById,
    upsertArticle: upsertArticle,
    deleteArticle: deleteArticle,
    getFaq: getFaq,
    saveFaq: saveFaq,
    get3dMeta: get3dMeta,
    save3dFile: save3dFile,
    save3dUrl: save3dUrl,
    clear3d: clear3d,
    resolve3dSrc: resolve3dSrc,
    escapeHtml: escapeHtml,
    getProducts: getProducts,
    saveProducts: saveProducts,
    getProduct: getProduct,
    getDiseases: getDiseases,
    saveDiseases: saveDiseases,
    getDisease: getDisease,
    getBookingSettings: getBookingSettings,
    saveBookingSettings: saveBookingSettings,
    isDateBookable: isDateBookable,
    getAvailableDays: getAvailableDays,
    getSlotTimes: getSlotTimes,
    getAnalytics: getAnalytics,
    trackPageView: trackPageView,
    trackLogin: trackLogin,
    trackBooking: trackBooking,
    syncMenuFromCatalog: syncMenuFromCatalog,
  };
})(window);
