/* ==========================================================================
   أنسك للحج والعمرة — المنطق التفاعلي وبيانات الباقات (AR / EN)
   ========================================================================== */

const PACKAGES = [
  {
    id: 'umrah-royal',
    type: 'umrah',
    popular: true,
    price: '6,850',
    image: 'assets/images/makkah-hero.jpg',
    ar: {
      typeLabel: 'باقة عمرة',
      title: 'عمرة الصفوة الذهبية 5 نجوم',
      duration: '10 أيام / 9 ليالٍ',
      makkahHotel: 'فندق ساعة مكة فيرمونت',
      makkahDistance: 'إطلالة مباشرة — 50م من الحرم',
      madinahHotel: 'فندق أنوار المدينة موفنبيك',
      madinahDistance: '100م من المسجد النبوي',
      currency: 'ر.س',
      highlights: [
        'طيران مباشر ذهاب وعودة مع وزن حقائب 30 كجم',
        'إفطار بوفيه مفتوح يومياً في مكة والمدينة',
        'قطار الحرمين السريع أو حافلات VIP حديثة',
        'مرافقة مرشد ديني وإداري على مدار الساعة'
      ],
      includes: [
        'إصدار تأشيرة العمرة والتأمين الطبي الشامل',
        'تذاكر الطيران الدولية والداخلية',
        'الإقامة الفندقية شاملة الإفطار',
        'جولات المزارات التاريخية في مكة والمدينة',
        'حقيبة مستلزمات الإحرام والكتيب الإرشادي'
      ],
      excludes: [
        'المصاريف الشخصية والاتصالات',
        'الغداء والعشاء غير المشمولين في الفندق'
      ],
      itinerary: [
        'اليوم 1–2: الاستقبال في مطار جدة والتوجه لمكة وأداء مناسك العمرة مع المرشد.',
        'اليوم 3–5: التفرغ للعبادة في المسجد الحرام مع درس إيماني يومي بعد العصر.',
        'اليوم 6: جولة المزارات في مكة (جبل النور، منى، عرفات) ثم التوجه للمدينة بقطار الحرمين.',
        'اليوم 7–9: الإقامة في المدينة المنورة وزيارة مسجد قباء وشهداء أحد.',
        'اليوم 10: توديع المسجد النبوي والعودة بسلامة الله.'
      ]
    },
    en: {
      typeLabel: 'Umrah Package',
      title: 'Al-Safwa Golden 5-Star Umrah',
      duration: '10 Days / 9 Nights',
      makkahHotel: 'Makkah Clock Royal Tower, Fairmont',
      makkahDistance: 'Direct View — 50m from Haram',
      madinahHotel: 'Anwar Al Madinah Mövenpick',
      madinahDistance: '100m from Prophet’s Mosque',
      currency: 'SAR',
      highlights: [
        'Direct round-trip flights with 30kg baggage allowance',
        'Daily open-buffet breakfast in Makkah & Madinah',
        'Haramain High-Speed Rail or modern VIP coaches',
        '24/7 dedicated religious guide & coordinator'
      ],
      includes: [
        'Umrah visa issuance & comprehensive medical insurance',
        'International and domestic flight tickets',
        '5-star hotel stays with daily breakfast',
        'Guided historical Ziyarah tours in Makkah & Madinah',
        'Ihram essentials kit and ritual guidebook'
      ],
      excludes: [
        'Personal expenses and telecom',
        'Lunches and dinners not listed in hotel board'
      ],
      itinerary: [
        'Days 1–2: Airport meet & assist in Jeddah, transfer to Makkah, and guided Umrah rituals.',
        'Days 3–5: Devotional stay at Masjid al-Haram with daily afternoon spiritual talks.',
        'Day 6: Makkah Ziyarah tour (Jabal Al-Nour, Mina, Arafat) then Haramain train to Madinah.',
        'Days 7–9: Madinah stay with visits to Masjid Quba and Uhud martyrs site.',
        'Day 10: Farewell prayers at Masjid an-Nabawi and safe return home.'
      ]
    }
  },
  {
    id: 'umrah-family',
    type: 'umrah',
    popular: false,
    price: '4,490',
    image: 'assets/images/madinah.jpg',
    ar: {
      typeLabel: 'باقة عمرة',
      title: 'عمرة السكينة العائلية (مكة والمدينة)',
      duration: '7 أيام / 6 ليالٍ',
      makkahHotel: 'فندق سويس أوتيل المقام',
      makkahDistance: '120م من ساحة الحرم',
      madinahHotel: 'فندق بولمان زمزم المدينة',
      madinahDistance: '150م من المسجد النبوي',
      currency: 'ر.س',
      highlights: [
        'غرف عائلية متصلة ومجهزة لكبار السن',
        'كراسي متحركة مجانية وخدمة مساعدة عند الطلب',
        'استقبال وتوصيل خاص من وإلى المطار',
        'إصدار التأشيرة خلال 48 ساعة عمل'
      ],
      includes: [
        'التأشيرة الإلكترونية والتأمين الصحي',
        'إقامة 4 ليالٍ مكة + 2 ليالٍ المدينة مع الإفطار',
        'التنقلات بسيارات عائلية مكيفة',
        'مرافقة مشرف مختص بالعائلات'
      ],
      excludes: [
        'تذاكر الطيران (متوفرة عند الطلب حسب المدينة)',
        'الوجبات الإضافية خارج الإفطار'
      ],
      itinerary: [
        'اليوم 1: الوصول لمكة والراحة ثم أداء العمرة بإرشاد مباشر.',
        'اليوم 2–4: الصلوات في الحرم مع برامج ميسرة لكبار السن والأطفال.',
        'اليوم 5–6: الانتقال للمدينة المنورة وزيارة الروضة الشريفة (بتنسيق نسك).',
        'اليوم 7: المغادرة والعودة إلى أرض الوطن.'
      ]
    },
    en: {
      typeLabel: 'Umrah Package',
      title: 'Al-Sakinah Family Umrah (Makkah & Madinah)',
      duration: '7 Days / 6 Nights',
      makkahHotel: 'Swissôtel Al Maqam Makkah',
      makkahDistance: '120m from Haram Plaza',
      madinahHotel: 'Pullman Zamzam Madinah',
      madinahDistance: '150m from Prophet’s Mosque',
      currency: 'SAR',
      highlights: [
        'Connecting family rooms tailored for seniors',
        'Complimentary wheelchairs and mobility support',
        'Private airport pickup and intercity transfers',
        'Electronic visa issued within 48 business hours'
      ],
      includes: [
        'Umrah e-Visa & medical insurance',
        '4 nights Makkah + 2 nights Madinah with breakfast',
        'Air-conditioned private family vehicles',
        'Dedicated family hospitality coordinator'
      ],
      excludes: [
        'Airfare (available upon request from your city)',
        'Additional meals beyond daily breakfast'
      ],
      itinerary: [
        'Day 1: Arrival in Makkah, rest, and guided Umrah performance.',
        'Days 2–4: Prayers at the Haram with senior-friendly schedules.',
        'Days 5–6: Transfer to Madinah and Rawdah visit (Nusuk coordinated).',
        'Day 7: Departure and return home safely.'
      ]
    }
  },
  {
    id: 'hajj-vip',
    type: 'hajj',
    popular: true,
    price: '24,900',
    image: 'assets/images/hotel-makkah.jpg',
    ar: {
      typeLabel: 'باقة حج',
      title: 'باقة حج الضيافة الميسّرة (أبراج ومخيمات VIP)',
      duration: '14 يوماً / 13 ليلة',
      makkahHotel: 'فندق جبل عمر ماريوت',
      makkahDistance: '300م من ساحة الحرم',
      madinahHotel: 'فندق كراون بلازا المدينة',
      madinahDistance: '200م من الحرم النبوي',
      currency: 'ر.س',
      highlights: [
        'مخيمات مكيفة ومطورة في منى وعرفات قريبة من الجمرات',
        'إعاشة كاملة (3 وجبات بوفيه يومياً + مشروبات ساخنة وباردة)',
        'إشراف شرعي متكامل وطبيب مرافق للحملة',
        'التنقل بقطار المشاعر وحافلات حديثة مرخصة'
      ],
      includes: [
        'تصريح الحج الرسمي عبر المسار الإلكتروني',
        'جميع التنقلات بين المشاعر المقدسة',
        'الإقامة الفندقية في مكة والمدينة والمخيمات',
        'الهدي (عند التمتع أو القران حسب الرغبة)'
      ],
      excludes: [
        'رسوم الأضحية الإضافية غير الهدي',
        'المشتريات الشخصية'
      ],
      itinerary: [
        'الأيام 1–4: الاستقرار في المدينة المنورة وزيارة المسجد النبوي.',
        'الأيام 5–7: الوصول لمكة والاستعداد ليوم التروية والندوات الفقهية.',
        'الأيام 8–12: أداء مناسك الحج (منى، عرفات، مزدلفة، رمي الجمرات، طواف الإفاضة).',
        'الأيام 13–14: طواف الوداع والعودة بالسلامة.'
      ]
    },
    en: {
      typeLabel: 'Hajj Package',
      title: 'VIP Hospitality Hajj (Towers & Upgraded Camps)',
      duration: '14 Days / 13 Nights',
      makkahHotel: 'Jabal Omar Marriott Hotel Makkah',
      makkahDistance: '300m from Haram Plaza',
      madinahHotel: 'Crowne Plaza Madinah',
      madinahDistance: '200m from Prophet’s Mosque',
      currency: 'SAR',
      highlights: [
        'Upgraded AC camps in Mina & Arafat near Jamarat',
        'Full board (3 daily buffet meals + refreshments)',
        'Continuous scholarly guidance & accompanying physician',
        'Mashair Rail access and licensed luxury coaches'
      ],
      includes: [
        'Official Hajj permit through the authorized portal',
        'All transfers across the Holy Sites',
        '5-star hotels in Makkah & Madinah plus upgraded camps',
        'Hady arrangement (for Tamattu / Qiran)'
      ],
      excludes: [
        'Additional voluntary Udhiyah sacrifices',
        'Personal expenses'
      ],
      itinerary: [
        'Days 1–4: Arrival and peaceful stay in Madinah near Masjid an-Nabawi.',
        'Days 5–7: Transfer to Makkah and pre-Hajj fiqh preparation sessions.',
        'Days 8–12: Full Hajj rites (Mina, Arafat, Muzdalifah, Jamarat, Tawaf al-Ifadah).',
        'Days 13–14: Farewell Tawaf and safe departure.'
      ]
    }
  },
  {
    id: 'ramadan-last10',
    type: 'ramadan',
    popular: true,
    price: '11,200',
    image: 'assets/images/makkah-hero.jpg',
    ar: {
      typeLabel: 'عمرة رمضان',
      title: 'باقة العشر الأواخر في رحاب الحرمين',
      duration: '12 يوماً / 11 ليلة',
      makkahHotel: 'فندق هيلتون أجنحة مكة',
      makkahDistance: '100م من الحرم المكي',
      madinahHotel: 'فندق دار التقوى المدينة',
      madinahDistance: 'مباشر على ساحة الحرم النبوي',
      currency: 'ر.س',
      highlights: [
        'وجبتا إفطار وسحور يومياً بوفيه فاخر',
        'مرافقة لصلاتي التراويح والتهجد في المسجد الحرام',
        'صلاة عيد الفطر المبارك في رحاب مكة المكرمة',
        'خدمة غسيل الملابس وتوصيل الحقائب للغرف'
      ],
      includes: [
        'التأشيرة والتأمين الطبي',
        'الإقامة شاملة الإفطار والسحور',
        'طيران مباشر + قطار الحرمين',
        'برنامج إيماني خاص لليالي الوتر'
      ],
      excludes: [
        'المصاريف الشخصية',
        'ليالي إضافية عند الرغبة بالتمديد'
      ],
      itinerary: [
        'اليوم 1–3: بداية الروحانية في المدينة المنورة وختمات القرآن.',
        'اليوم 4–11: العشر الأواخر في مكة المكرمة وتحري ليلة القدر.',
        'اليوم 12: صلاة عيد الفطر في الحرم والعودة للوطن.'
      ]
    },
    en: {
      typeLabel: 'Ramadan Umrah',
      title: 'Last 10 Nights of Ramadan in the Two Harams',
      duration: '12 Days / 11 Nights',
      makkahHotel: 'Hilton Suites Jabal Omar Makkah',
      makkahDistance: '100m from Masjid al-Haram',
      madinahHotel: 'Dar Al Taqwa Hotel Madinah',
      madinahDistance: 'Directly on Prophet’s Mosque Plaza',
      currency: 'SAR',
      highlights: [
        'Daily gourmet Iftar & Suhoor open buffets',
        'Organized group logistics for Taraweeh & Qiyam prayers',
        'Eid al-Fitr prayers in Masjid al-Haram',
        'Luggage handling and complimentary laundry service'
      ],
      includes: [
        'Umrah visa & comprehensive medical insurance',
        'Stay inclusive of daily Iftar & Suhoor',
        'Direct flights + Haramain High-Speed Rail',
        'Spiritual reminder sessions on odd nights'
      ],
      excludes: [
        'Personal expenses',
        'Extra nights if extending stay'
      ],
      itinerary: [
        'Days 1–3: Spiritual opening in Madinah with Quran circles.',
        'Days 4–11: Last 10 nights in Makkah seeking Laylat al-Qadr.',
        'Day 12: Eid al-Fitr prayer at the Haram and return home.'
      ]
    }
  },
  {
    id: 'umrah-economy',
    type: 'umrah',
    popular: false,
    price: '2,650',
    image: 'assets/images/hotel-makkah.jpg',
    ar: {
      typeLabel: 'باقة عمرة',
      title: 'العمرة الاقتصادية المريحة (4 نجوم)',
      duration: '5 أيام / 4 ليالٍ',
      makkahHotel: 'فندق فوكو مكة (IHG)',
      makkahDistance: 'توصيل مجاني للحرم كل 15 دقيقة',
      madinahHotel: 'فندق إعمار رويال المدينة',
      madinahDistance: '300م من المسجد النبوي',
      currency: 'ر.س',
      highlights: [
        'أفضل قيمة مقابل السعر مع فنادق عالمية نظيفة',
        'حافلات ترددية مكيفة 24 ساعة لباب الحرم',
        'إفطار يومي وتأشيرة عمرة فورية',
        'مثالية لرحلات نهاية الأسبوع القصيرة'
      ],
      includes: [
        'تأشيرة العمرة + التأمين الصحي',
        'الإقامة 4 ليالٍ مع الإفطار',
        'النقل بين مكة والمدينة والمطار',
        'كتيب المناسك وإرشاد ديني'
      ],
      excludes: [
        'تذاكر الطيران الدولي',
        'وجبتي الغداء والعشاء'
      ],
      itinerary: [
        'اليوم 1: الوصول لمكة المكرمة وأداء العمرة.',
        'اليوم 2–3: التفرغ للعبادة في المسجد الحرام.',
        'اليوم 4: زيارة المدينة المنورة والصلاة في المسجد النبوي.',
        'اليوم 5: المغادرة والعودة بسلام.'
      ]
    },
    en: {
      typeLabel: 'Umrah Package',
      title: 'Comfort Economy Umrah (4-Star)',
      duration: '5 Days / 4 Nights',
      makkahHotel: 'voco Makkah (an IHG Hotel)',
      makkahDistance: 'Free shuttle every 15 mins to Haram',
      madinahHotel: 'Emaar Royal Hotel Al Madinah',
      madinahDistance: '300m from Prophet’s Mosque',
      currency: 'SAR',
      highlights: [
        'Best value with clean international-brand hotels',
        '24/7 air-conditioned shuttle buses to Haram gates',
        'Daily breakfast & fast Umrah visa issuance',
        'Ideal for short weekend spiritual getaways'
      ],
      includes: [
        'Umrah visa & health insurance',
        '4 nights accommodation with breakfast',
        'Airport and Makkah–Madinah coach transfers',
        'Umrah guidebook and group orientation'
      ],
      excludes: [
        'International flight tickets',
        'Lunch and dinner'
      ],
      itinerary: [
        'Day 1: Arrival in Makkah and performing Umrah.',
        'Days 2–3: Full devotion and prayers at Masjid al-Haram.',
        'Day 4: Madinah visit and prayers at Masjid an-Nabawi.',
        'Day 5: Departure and safe return.'
      ]
    }
  },
  {
    id: 'hajj-economic',
    type: 'hajj',
    popular: false,
    price: '14,800',
    image: 'assets/images/madinah.jpg',
    ar: {
      typeLabel: 'باقة حج',
      title: 'باقة الحج الميسر (إشراف متكامل)',
      duration: '10 أيام / 9 ليالٍ',
      makkahHotel: 'فندق أبراج الكسوة مكة',
      makkahDistance: '900م (باصات ترددية مخصصة)',
      madinahHotel: 'فندق سجا المدينة',
      madinahDistance: '400م من المسجد النبوي',
      currency: 'ر.س',
      highlights: [
        'مخيمات مكيفة في منى وعرفات بمستوى مريح',
        'وجبات يومية منظمة مع مشروبات وفواكه',
        'دروس تحضيرية قبل السفر وأثناء المناسك',
        'دعم إداري وصحي مستمر لجميع الحجاج'
      ],
      includes: [
        'تصريح الحج الرسمي والتأمين الطبي',
        'الإقامة الفندقية والمخيمات في المشاعر',
        'كافة المواصلات الداخلية المعتمدة',
        'مرشد ديني مرافق للمجموعة'
      ],
      excludes: [
        'الهدي والمصاريف الشخصية',
        'تذاكر الطيران الدولي حسب الوجهة'
      ],
      itinerary: [
        'اليوم 1–3: الاستقرار في مكة المكرمة والاستعداد الفقهي.',
        'اليوم 4–8: تأدية مناسك الحج كاملة بالترتيب والسكينة.',
        'اليوم 9–10: زيارة المسجد النبوي ثم العودة.'
      ]
    },
    en: {
      typeLabel: 'Hajj Package',
      title: 'Essential Guided Hajj Package',
      duration: '10 Days / 9 Nights',
      makkahHotel: 'Kiswah Towers Hotel Makkah',
      makkahDistance: '900m (Dedicated shuttle buses)',
      madinahHotel: 'Saja Al Madinah Hotel',
      madinahDistance: '400m from Prophet’s Mosque',
      currency: 'SAR',
      highlights: [
        'Air-conditioned camps in Mina & Arafat',
        'Organized daily meals with fresh fruit & beverages',
        'Pre-departure and on-site ritual workshops',
        'Continuous administrative & medical support'
      ],
      includes: [
        'Official Hajj permit & medical insurance',
        'Hotel stays and Holy Sites camp accommodation',
        'All authorized ground transportation',
        'Dedicated scholarly group leader'
      ],
      excludes: [
        'Hady sacrifice and personal expenses',
        'International airfare depending on departure city'
      ],
      itinerary: [
        'Days 1–3: Settle in Makkah with spiritual & fiqh orientation.',
        'Days 4–8: Complete Hajj rites smoothly in sequence.',
        'Days 9–10: Visit Masjid an-Nabawi and return home.'
      ]
    }
  }
];

let currentFilterType = 'all';
let currentBudgetFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  initNavbar();
  initFaqAccordion();
  initModals();
  initScrollAnimations();
  initPackagesView();
  initQuickSearch();
  initContactForm();
  applyLanguage(getCurrentLang());
  initTrustCounters();
});

function initTrustCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const formatNumber = (value, decimals) => {
    const formatted = value.toLocaleString(getCurrentLang() === 'ar' ? 'ar' : 'en', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return formatted;
  };

  const animateCounter = (element) => {
    if (element.dataset.counted === 'true') return;
    element.dataset.counted = 'true';

    const target = Number(element.dataset.counter);
    const decimals = Number(element.dataset.counterDecimals || 0);
    const prefix = element.dataset.counterPrefix || '';
    const suffix = element.dataset.counterSuffix || '';
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      element.textContent = `${prefix}${formatNumber(progress === 1 ? target : current, decimals)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => observer.observe(counter));
}

/* --------------------------------------------------------------------------
   تبديل اللغة (عربي / إنجليزي)
   -------------------------------------------------------------------------- */
function initLanguageToggle() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const nextLang = getCurrentLang() === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
  });
}

function getLocalizedPkg(pkg) {
  const lang = getCurrentLang();
  const data = pkg[lang] || pkg.ar;
  return {
    ...pkg,
    ...data
  };
}

/* --------------------------------------------------------------------------
   شريط التنقل والموبايل
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navLinks = document.getElementById('navLinks');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 15);
    });
  }

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const expanded = navLinks.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', expanded);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   عرض وفلترة الباقات
   -------------------------------------------------------------------------- */
function initPackagesView() {
  const grid = document.getElementById('packagesGrid');
  if (!grid) return;

  const isHomePage = grid.dataset.limit === '3';
  const filterButtons = document.querySelectorAll('.filter-tab');
  const params = new URLSearchParams(window.location.search);
  currentFilterType = params.get('type') || 'all';
  currentBudgetFilter = params.get('budget') || 'all';

  filterButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === currentFilterType);
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilterType = btn.dataset.filter;
      currentBudgetFilter = 'all';
      renderPackages(grid, currentFilterType, currentBudgetFilter, isHomePage ? 3 : null);
    });
  });

  window.refreshPackagesForLanguage = () => {
    renderPackages(grid, currentFilterType, currentBudgetFilter, isHomePage ? 3 : null);
  };

  renderPackages(grid, currentFilterType, currentBudgetFilter, isHomePage ? 3 : null);
}

function renderPackages(container, typeFilter, budgetFilter, limit) {
  let list = PACKAGES.filter((pkg) => {
    if (typeFilter !== 'all' && pkg.type !== typeFilter) return false;
    if (budgetFilter && budgetFilter !== 'all') {
      const numericPrice = parseInt(pkg.price.replace(/,/g, ''), 10);
      if (budgetFilter === 'low' && numericPrice > 5000) return false;
      if (budgetFilter === 'mid' && (numericPrice <= 5000 || numericPrice > 12000)) return false;
      if (budgetFilter === 'high' && numericPrice <= 12000) return false;
    }
    return true;
  });

  if (limit && list.length > limit) {
    list = list.slice(0, limit);
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: #fff; border: 1px solid var(--border); border-radius: 16px;">
        <h3 style="color: var(--primary-dark); margin-bottom: 8px;">${t('empty_title')}</h3>
        <p style="color: var(--text-secondary); margin-bottom: 18px;">${t('empty_desc')}</p>
        <button class="btn btn-primary" onclick="openConsultModal('${t('empty_btn')}')">${t('empty_btn')}</button>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map((p) => createPackageCardHTML(getLocalizedPkg(p))).join('');
  observeRevealItems(container.querySelectorAll('.package-card'), true);
}

function createPackageCardHTML(pkg) {
  const popularBadge = pkg.popular
    ? `<span class="badge-popular">${t('badge_popular')}</span>`
    : '';

  const featuresHtml = pkg.highlights
    .slice(0, 3)
    .map(
      (item) => `
      <li>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>${item}</span>
      </li>`
    )
    .join('');

  const safeTitle = pkg.title.replace(/'/g, "\\'");

  return `
    <article class="package-card">
      <div class="package-media">
        <img src="${pkg.image}" alt="${pkg.title}" loading="lazy" />
        <div class="package-badges">
          <span class="badge-type">${pkg.typeLabel}</span>
          ${popularBadge}
        </div>
      </div>
      <div class="package-body">
        <h3 class="package-title">${pkg.title}</h3>
        <div class="package-meta">
          <span class="package-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${pkg.duration}
          </span>
          <span class="package-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${pkg.makkahDistance}
          </span>
        </div>
        <ul class="package-features">
          ${featuresHtml}
        </ul>
        <div class="package-footer">
          <div class="price-box">
            <span class="price-label">${t('price_from')}</span>
            <span class="price-value">${pkg.price} <small style="font-size:0.85rem;font-weight:700;">${pkg.currency}</small></span>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-outline btn-sm" onclick="openPackageDetails('${pkg.id}')">${t('btn_details')}</button>
            <button class="btn btn-primary btn-sm" onclick="openConsultModal('${safeTitle}')">${t('btn_book_short')}</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

/* --------------------------------------------------------------------------
   البحث السريع في الصفحة الرئيسية
   -------------------------------------------------------------------------- */
function initQuickSearch() {
  const form = document.getElementById('quickSearchForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('searchType')?.value || 'all';
    const budget = document.getElementById('searchBudget')?.value || 'all';
    window.location.href = `packages.html?type=${encodeURIComponent(type)}&budget=${encodeURIComponent(budget)}`;
  });
}

/* --------------------------------------------------------------------------
   الأسئلة الشائعة (Accordion)
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   النوافذ المنبثقة (تفاصيل الباقة + حجز استشارة)
   -------------------------------------------------------------------------- */
function initModals() {
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('open');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
    }
  });

  const consultForm = document.getElementById('consultForm');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('consultModal');
      consultForm.reset();
      showToast(t('toast_consult'));
    });
  }
}

function openPackageDetails(pkgId) {
  const rawPkg = PACKAGES.find((p) => p.id === pkgId);
  const modal = document.getElementById('detailsModal');
  const content = document.getElementById('detailsModalContent');
  const titleEl = document.getElementById('detailsModalTitle');
  if (!rawPkg || !modal || !content || !titleEl) return;

  const pkg = getLocalizedPkg(rawPkg);
  const safeTitle = pkg.title.replace(/'/g, "\\'");

  titleEl.textContent = pkg.title;
  content.innerHTML = `
    <div style="border-radius: 12px; overflow:hidden; margin-bottom: 18px; height: 220px;">
      <img src="${pkg.image}" alt="${pkg.title}" style="width:100%; height:100%; object-fit:cover;" />
    </div>

    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap:12px; margin-bottom:20px;">
      <div style="background: var(--bg-ivory); padding: 12px 14px; border-radius: 10px; border: 1px solid var(--border);">
        <div style="font-size:0.82rem; color: var(--text-muted);">${t('modal_makkah_hotel')}</div>
        <div style="font-weight:700; color: var(--primary-dark);">${pkg.makkahHotel}</div>
        <div style="font-size:0.85rem; color: var(--gold-hover);">${pkg.makkahDistance}</div>
      </div>
      <div style="background: var(--bg-ivory); padding: 12px 14px; border-radius: 10px; border: 1px solid var(--border);">
        <div style="font-size:0.82rem; color: var(--text-muted);">${t('modal_madinah_hotel')}</div>
        <div style="font-weight:700; color: var(--primary-dark);">${pkg.madinahHotel}</div>
        <div style="font-size:0.85rem; color: var(--gold-hover);">${pkg.madinahDistance}</div>
      </div>
    </div>

    <h4 style="font-family: var(--font-heading); color: var(--primary-dark); margin-bottom: 10px;">${t('modal_itinerary')}</h4>
    <ul style="list-style:none; display:flex; flex-direction:column; gap:8px; margin-bottom:20px; padding-inline-start: 4px;">
      ${pkg.itinerary.map((day) => `<li style="padding:10px 14px; background: var(--primary-soft); border-radius: 8px; font-size:0.95rem;">${day}</li>`).join('')}
    </ul>

    <div class="modal-split-grid">
      <div>
        <h4 style="font-family: var(--font-heading); color: var(--success); margin-bottom:8px;">${t('modal_includes')}</h4>
        <ul style="padding-inline-start: 18px; font-size:0.92rem; color: var(--text-secondary); display:flex; flex-direction:column; gap:4px;">
          ${pkg.includes.map((i) => `<li>${i}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 style="font-family: var(--font-heading); color: var(--text-muted); margin-bottom:8px;">${t('modal_excludes')}</h4>
        <ul style="padding-inline-start: 18px; font-size:0.92rem; color: var(--text-secondary); display:flex; flex-direction:column; gap:4px;">
          ${pkg.excludes.map((e) => `<li>${e}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; padding-top:16px; border-top:1px solid var(--border);">
      <div>
        <span style="font-size:0.85rem; color:var(--text-muted); display:block;">${t('modal_est_price')}</span>
        <strong style="font-size:1.5rem; color:var(--primary); font-family:var(--font-heading);">${pkg.price} ${pkg.currency}</strong>
      </div>
      <button class="btn btn-gold" onclick="closeModal('detailsModal'); openConsultModal('${safeTitle}')">
        ${t('modal_book_pkg')}
      </button>
    </div>
  `;

  modal.classList.add('open');
}

function openConsultModal(packageName = '') {
  const modal = document.getElementById('consultModal');
  const pkgInput = document.getElementById('consultPackage');
  if (!modal) return;
  if (pkgInput) {
    pkgInput.value = packageName || t('modal_pkg_default');
  }
  modal.classList.add('open');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
}

function showToast(message) {
  let toast = document.getElementById('toastBox');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastBox';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4200);
}

/* --------------------------------------------------------------------------
   نموذج التواصل
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.reset();
    showToast(t('toast_contact'));
  });
}

/* --------------------------------------------------------------------------
   أنيميشن التمرير وشريط التقدم (Scroll Animations & Progress Bar)
   -------------------------------------------------------------------------- */
let revealObserver = null;

function initScrollAnimations() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  const updateProgress = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? Math.min(window.scrollY / scrollHeight, 1) : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    return;
  }

  document.documentElement.classList.add('reveal-ready');

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  const singleTargets = document.querySelectorAll(
    '.quick-search-card, .section-header, .cta-banner, .filter-tabs'
  );
  observeRevealItems(singleTargets, false);

  const staggeredGroups = [
    '.trust-grid .trust-item',
    '.features-grid .feature-card',
    '.steps-grid .step-card',
    '.testimonials-grid .testimonial-card',
    '.faq-list .faq-item',
    '.guide-grid .guide-card',
    '.contact-grid .guide-card'
  ];

  staggeredGroups.forEach((selector) => {
    observeRevealItems(document.querySelectorAll(selector), true);
  });
}

function observeRevealItems(elements, stagger = false) {
  if (!elements || elements.length === 0) return;

  elements.forEach((el, index) => {
    el.classList.add('reveal-item');
    if (el.classList.contains('package-card') || el.classList.contains('step-card')) {
      el.classList.add('reveal-scale');
    }
    if (stagger) {
      el.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    }

    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add('is-visible');
    }
  });
}
