/* ==========================================================================
   أنسك للحج والعمرة — نظام الترجمة الثنائي (عربي / إنجليزي)
   ========================================================================== */

const TRANSLATIONS = {
  ar: {
    // شريط علوي وهيدر
    top_license: 'مرخص رسمياً من وزارة الحج والعمرة (رقم 4082)',
    top_support: 'خدمة ضيوف الرحمن (<span dir="ltr">24/7</span>): <span dir="ltr">920004821</span>',
    top_promo: 'موسم 1448هـ — باب التسجيل مفتوح الآن',
    brand_name: 'أنسك للسياحة الدينية',
    brand_tagline: 'رفيقك الأمين في رحاب الحرمين',
    nav_home: 'الرئيسية',
    nav_packages: 'الباقات والأسعار',
    nav_guide: 'دليل المعتمر والحاج',
    nav_contact: 'تواصل معنا',
    btn_browse_packages: 'تصفح الباقات',
    btn_book_consult: 'احجز استشارة',
    btn_custom_pkg: 'اطلب باقة مخصصة',
    btn_packages_short: 'الباقات',
    lang_btn_label: 'EN',
    lang_btn_aria: 'Switch to English',

    // عناوين الصفحات
    title_home: 'أنسك للحج والعمرة | رحلتك الإيمانية براحة واطمئنان',
    title_packages: 'الباقات والأسعار | أنسك للحج والعمرة',
    title_guide: 'دليل المعتمر والحاج والتأشيرات | أنسك للحج والعمرة',
    title_contact: 'تواصل معنا | أنسك للحج والعمرة',

    // الهيرو
    hero_pill: 'خبرة تمتد لأكثر من 15 عاماً في خدمة ضيوف الرحمن',
    hero_title: 'رحلتك الإيمانية إلى بيت الله الحرام تبدأ بـ <span>راحة واطمئنان</span>',
    hero_desc: 'نعتني بكافة تفاصيل التأشيرة، الإقامة القريبة من الحرمين الشريفين، والتنقلات المريحة مع إشراف شرعي متكامل لتتفرغ تماماً للعبادة والخشوع.',
    hero_cta_primary: 'استعرض باقات العمرة والحج',
    hero_cta_secondary: 'تحدث مع مستشار الرحلات',

    // البحث السريع
    search_type_label: 'نوع الرحلة',
    search_type_all: 'جميع الباقات',
    search_type_umrah: 'عمرة ميسّرة',
    search_type_ramadan: 'عمرة رمضان',
    search_type_hajj: 'حج موسم 1448هـ',
    search_month_label: 'الشهر المفضل',
    search_month_any: 'أقرب موعد متاح',
    search_month_rajab: 'رجب',
    search_month_shaban: 'شعبان',
    search_month_ramadan: 'رمضان المبارك',
    search_month_dhulhijjah: 'ذو الحجة',
    search_budget_label: 'الفئة السعرية',
    search_budget_all: 'كل الميزانيات',
    search_budget_low: 'اقتصادية (حتى 5,000 ر.س)',
    search_budget_mid: 'متوسطة وفاخرة (5,000 – 12,000 ر.س)',
    search_budget_high: 'باقات الحج وVIP (+12,000 ر.س)',
    search_guests_label: 'عدد الأفراد',
    search_guests_1: '1 – 2 فرد',
    search_guests_2: 'عائلة (3 – 5 أفراد)',
    search_guests_3: 'مجموعة (+6 أفراد)',
    search_submit: 'ابحث عن الباقة',

    // شريط الثقة
    trust_1_num: '+18,500',
    trust_1_lbl: 'حاج ومعتمر تشرفنا بخدمتهم',
    trust_2_num: '15+ عاماً',
    trust_2_lbl: 'من الخبرة والترخيص الرسمي',
    trust_3_num: '50 – 150م',
    trust_3_lbl: 'فنادق مختارة على ساحات الحرمين',
    trust_4_num: '98.4%',
    trust_4_lbl: 'نسبة رضا العائلات وكبار السن',

    // الباقات
    pkg_sec_badge: 'برامج مختارة بعناية',
    pkg_sec_title: 'أبرز باقات الحج والعمرة',
    pkg_sec_sub: 'صُممت باقاتنا لتجمع بين القرب من المسجد الحرام والمسجد النبوي، والأسعار الواضحة بدون أي رسوم خفية.',
    filter_all: 'الكل',
    filter_all_count: 'جميع الباقات (6)',
    filter_umrah: 'باقات العمرة',
    filter_umrah_year: 'عمرة طوال العام',
    filter_ramadan: 'عمرة رمضان',
    filter_hajj: 'باقات الحج',
    filter_hajj_prog: 'برامج الحج',
    btn_all_packages: 'عرض جميع الباقات ومقارنة الأسعار',
    badge_popular: 'الأكثر طلباً',
    price_from: 'يبدأ من / للفرد',
    btn_details: 'التفاصيل',
    btn_book_short: 'احجز',
    empty_title: 'لا توجد باقات مطابقة تماماً لهذا البحث',
    empty_desc: 'يمكننا تفصيل برنامج خاص يناسب ميزانيتك وموعد سفرك.',
    empty_btn: 'اطلب باقة مخصصة',

    // لماذا تختارنا
    why_badge: 'معاييرنا في الضيافة',
    why_title: 'لماذا يثق ضيوف الرحمن بحملة أنسك؟',
    why_sub: 'لأن رحلة العمر تستحق عناية استثنائية، نهتم بأدق التفاصيل قبل سفرك وحتى عودتك.',
    why_1_t: 'إشراف شرعي متواصل',
    why_1_d: 'مرشدون ودعاة مرافقون لشرح المناسك خطوة بخطوة والإجابة عن الفتاوى خلال الطواف والسعي.',
    why_2_t: 'فنادق قريبة من الحرم',
    why_2_d: 'نلتزم بذكر المسافة الحقيقية بالمتر واسم الفندق بدقة لتسهيل التنقل للصلوات الخمس.',
    why_3_t: 'رعاية خاصة لكبار السن',
    why_3_d: 'توفير الكراسي المتحركة، الغرف القريبة من المصاعد، ومتابعة طبية وإدارية على مدار الساعة.',
    why_4_t: 'إنجاز سريع للتأشيرات',
    why_4_d: 'إصدار تأشيرات العمرة وتصاريح نسك والروضة الشريفة دون عناء المراجعات.',

    // خطوات الحجز
    steps_badge: 'بساطة ووضوح',
    steps_title: 'كيف تحجز رحلتك في 4 خطوات؟',
    steps_sub: 'إجراءات ميسرة تبدأ باختيار الباقة وتنتهي باستقبالك في المطار.',
    step_1_t: 'اختر الباقة المناسبة',
    step_1_d: 'قارن بين برامج العمرة والحج وحدد المدة ومستوى الفندق المناسب لعائلتك.',
    step_2_t: 'أرسل المستندات',
    step_2_d: 'صورة الجواز ساري المفعول والصورة الشخصية عبر الواتساب أو في مكتبنا.',
    step_3_t: 'إصدار التأشيرة والحجز',
    step_3_d: 'نستخرج التأشيرة وتذاكر الطيران المؤكدة ونرسل لك ملف الرحلة الكامل.',
    step_4_t: 'الاستقبال والمرافقة',
    step_4_d: 'يستقبلك فريقنا في المطار ويرافقك في مكة والمدينة حتى العودة بسلام.',

    // آراء المعتمرين
    testi_badge: 'تجارب حقيقية',
    testi_title: 'ماذا قال ضيوفنا عن رحلتهم معنا؟',
    testi_1_q: '"رافقت والدي ووالدتي في عمرة الصفوة، وكان التنظيم فوق الممتاز. الفندق فعلاً على ساحة الحرم ووفروا لنا كراسي متحركة ومرافقاً منذ لحظة الوصول لجدة."',
    testi_1_n: 'أحمد المنصور',
    testi_1_t: 'عمرة الصفوة الذهبية — رجب',
    testi_2_q: '"أكثر ما أراحنا هو الصدق في المواعيد واسم الفندق الفعلي، والمرشد الديني كان يشرح لنا مناسك العمرة بهدوء ويسر دون استعجال."',
    testi_2_n: 'أم عبدالله السالم',
    testi_2_t: 'عمرة السكينة العائلية',
    testi_3_q: '"حج العام الماضي مع حملة أنسك كان من أيسر أيام حياتي؛ المخيمات نظيفة ومكيفة والتنقل بقطار المشاعر وفّر علينا مشقة كبيرة."',
    testi_3_n: 'د. خالد الدوسري',
    testi_3_t: 'باقة حج الضيافة VIP',

    // الأسئلة الشائعة
    faq_badge: 'استفسارات شائعة',
    faq_title: 'أسئلة تهمك قبل الحجز',
    faq_1_q: 'ما هي المستندات المطلوبة لإصدار تأشيرة العمرة؟',
    faq_1_a: 'جواز سفر ساري المفعول لمدة لا تقل عن 6 أشهر من تاريخ السفر، وصورة شخصية حديثة بخلفية بيضاء، مع إمكانية إنهاء كافة الإجراءات إلكترونياً خلال 48 ساعة.',
    faq_2_q: 'هل يمكن تعديل موعد السفر أو تخصيص باقة لعائلة كاملة؟',
    faq_2_a: 'نعم بالتأكيد، نوفر برامج مرنة للعائلات والمجموعات مع إمكانية اختيار عدد الليالي في مكة والمدينة ونوع الغرف المتصلة أو الأجنحة الفندقية.',
    faq_3_q: 'هل يتوفر مرافق خاص لكبار السن وأصحاب الاحتياجات؟',
    faq_3_a: 'نعم، نوفر كراسي متحركة مجانية وخدمة الدافع المعتمد في الطواف والسعي عند الطلب، بالإضافة لاختيار فنادق بمصاعد قريبة من الساحات.',
    faq_4_q: 'هل الأسعار المعروضة شاملة للضريبة والتأمين الطبي؟',
    faq_4_a: 'جميع الأسعار تشمل التأمين الطبي الشامل وضريبة القيمة المضافة والرسوم الفندقية المعلنة دون أي رسوم مفاجئة عند الوصول.',

    // CTA & Footer
    cta_title: 'هل تحتاج مساعدة في اختيار الباقة الأنسب لك أو لوالديك؟',
    cta_desc: 'تواصل مع مستشار الرحلات الدينية مجاناً لنرشح لك أنسب برنامج حسب ميزانيتك وموعد سفرك.',
    cta_btn_1: 'اطلب استشارة مجانية',
    cta_btn_2: 'اقرأ دليل المناسك',
    footer_license: 'ترخيص وزارة الحج والعمرة #4082',
    footer_about: 'مؤسسة مرخصة لتنظيم رحلات الحج والعمرة والزيارة بأعلى معايير الضيافة والأمانة والوضوح.',
    footer_col_1: 'روابط سريعة',
    footer_col_2: 'خدماتنا',
    footer_col_3: 'معلومات التواصل',
    footer_srv_1: 'عمرة الأفراد والعائلات',
    footer_srv_2: 'برامج شهر رمضان',
    footer_srv_3: 'حملات الحج الرسمية',
    footer_srv_4: 'تأشيرات الزيارة والعمرة',
    footer_phone: 'الهاتف الموحد: <span dir="ltr">920004821</span>',
    footer_wa: 'واتساب: <span dir="ltr" style="display:inline-block;">+966 50 123 4567</span>',
    footer_email: 'البريد: info@onsuktravel.com',
    footer_hours: 'ساعات العمل: 9 ص – 10 م يومياً',
    footer_copy: '© 2026 أنسك للسياحة الدينية — جميع الحقوق محفوظة.',
    footer_reg: 'سجل تجاري رقم 1010482910 — مرخصة لخدمة ضيوف الرحمن',
    footer_back: 'العودة للرئيسية',
    wa_float: 'تواصل واتساب',

    // صفحة الباقات
    page_pkg_h1: 'جميع باقات الحج والعمرة',
    page_pkg_desc: 'اختر الباقة المناسبة لك واضغط على "التفاصيل" لاستعراض أسماء الفنادق، المسافة للحرم، وجدول الرحلة يومياً.',

    // صفحة الدليل
    page_guide_h1: 'الدليل الروحي والعملي للمناسك والتأشيرات',
    page_guide_desc: 'كل ما تحتاجه لتؤدي مناسكك بسكينة وعلم، مع قائمة الوثائق المطلوبة والتجهيزات العملية قبل السفر.',
    guide_badge_1: 'مناسك العمرة الميسرة',
    guide_title_1: 'أركان العمرة وواجباتها خطوة بخطوة',
    g1_t: '1. الإحرام من الميقات',
    g1_d: 'الغسل والتطيب قبل ارتداء ملابس الإحرام، ثم عقد نية العمرة عند المرور بالميقات والتلبية بلسان خاشع.',
    g1_dua: '«لَبَّيْكَ اللَّهُمَّ عُمْرَةً — لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ»',
    g2_t: '2. الطواف بالبيت العتيق (7 أشواط)',
    g2_d: 'يبدأ كل شوط من الحجر الأسود وينتهي إليه، مع الإكثار من الذكر والدعاء، ثم صلاة ركعتين خلف مقام إبراهيم عليه السلام.',
    g2_dua: '«رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ»',
    g3_t: '3. السعي بين الصفا والمروة',
    g3_d: 'سبعة أشواط تبدأ من الصفا وتنتهي بالمروة؛ الذهاب شوط والعودة شوط، مع التيسير لكبار السن باستخدام العربات في الطوابق المخصصة.',
    g3_dua: '«إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ»',
    g4_t: '4. الحلق أو التقصير',
    g4_d: 'بعد إتمام الشوط السابع عند المروة، يحلق الرجل رأسه أو يقصره، وتقصر المرأة قدر أنملة من أطراف شعرها، وبذلك تتحلل العمرة.',
    g4_dua: 'تقبّل الله منكم صالح الأعمال وكتب لكم الأجر والمثوبة.',
    guide_badge_2: 'التجهيز الإداري',
    guide_title_2: 'متطلبات التأشيرة وحقيبة المعتمر',
    visa_t: 'المستندات المطلوبة للتأشيرة',
    visa_1: '✓ جواز سفر ساري لمدة لا تقل عن 6 أشهر.',
    visa_2: '✓ صورة شخصية حديثة بخلفية بيضاء واضحة.',
    visa_3: '✓ تفعيل تطبيق "نسك" لحجز مواعيد العمرة والروضة الشريفة.',
    visa_4: '✓ التطعيمات المعتمدة (الحمى الشوكية / الإنفلونزا الموسمية وفق التعليمات).',
    bag_t: 'نصائح لحقيبة السفر المريحة',
    bag_1: '✓ حذاء طبي مريح وخفيف للمشي الطويل في الساحات.',
    bag_2: '✓ ملابس قطنية فضفاضة ومظلة شمسية خفيفة.',
    bag_3: '✓ حقيبة يد صغيرة لحمل المصحف، الجوال، والأدوية الشخصية.',
    bag_4: '✓ كريم مرطب خالٍ من العطور للاستخدام أثناء الإحرام.',

    // صفحة التواصل
    page_contact_h1: 'يسعدنا الرد على استفساراتكم',
    page_contact_desc: 'فريق الاستشارات متاح يومياً لمساعدتك في اختيار الباقة المناسبة وإنهاء إجراءات السفر.',
    contact_info_title: 'بيانات المكتب المباشرة',
    contact_addr_lbl: 'العنوان الرئيسي',
    contact_addr_val: 'طريق الملك فهد، برج الضيافة — الطابق الرابع، مكتب 402',
    contact_phone_lbl: 'الهاتف الموحد',
    contact_wa_lbl: 'الواتساب المباشر للحجوزات',
    contact_hours_lbl: 'ساعات استقبال المراجعين',
    contact_hours_val: 'السبت – الخميس: 9:00 صباحاً حتى 10:00 مساءً',
    contact_lic_lbl: 'رقم الترخيص الرسمي',
    contact_lic_val: 'وزارة الحج والعمرة — ترخيص رقم 4082',
    contact_form_title: 'أرسل لنا استفسارك',
    contact_name_lbl: 'الاسم الكامل',
    contact_name_ph: 'اكتب اسمك الكريم',
    contact_phone_in_lbl: 'رقم الجوال / الواتساب',
    contact_topic_lbl: 'موضوع الاستفسار',
    contact_topic_1: 'حجز باقة عمرة',
    contact_topic_2: 'التسجيل في حملة الحج',
    contact_topic_3: 'باقة عائلية مخصصة',
    contact_topic_4: 'استفسار عن التأشيرات',
    contact_msg_lbl: 'تفاصيل الطلب',
    contact_msg_ph: 'اذكر الموعد التقريبي وعدد الأفراد',
    contact_submit: 'إرسال الرسالة',

    // النوافذ المنبثقة
    modal_details_title: 'تفاصيل الباقة',
    modal_consult_title: 'حجز استشارة أو طلب باقة',
    modal_pkg_lbl: 'الباقة المطلوبة',
    modal_pkg_default: 'استشارة عامة للحج والعمرة',
    modal_name_lbl: 'الاسم الكامل',
    modal_name_ph: 'مثال: محمد العبدالله',
    modal_phone_lbl: 'رقم الجوال / الواتساب',
    modal_notes_lbl: 'عدد المسافرين وملاحظات إضافية',
    modal_notes_ph: 'مثال: 3 أشخاص، نحتاج كرسي متحرك للوالدة',
    modal_submit: 'إرسال الطلب الآن',
    modal_makkah_hotel: 'فندق مكة المكرمة',
    modal_madinah_hotel: 'فندق المدينة المنورة',
    modal_itinerary: 'برنامج الرحلة',
    modal_includes: 'يشمل السعر',
    modal_excludes: 'لا يشمل',
    modal_est_price: 'السعر التقديري للفرد',
    modal_book_pkg: 'احجز أو استفسر عن هذه الباقة',
    toast_consult: 'تم استلام طلبك بنجاح! سيتواصل معك مستشارنا خلال 15 دقيقة.',
    toast_contact: 'شكراً لتواصلك معنا! تم تسجيل رسالتك وسنرد عليك في أقرب وقت.'
  },
  en: {
    // Top bar & Header
    top_license: 'Officially Licensed by Ministry of Hajj & Umrah (#4082)',
    top_support: 'Pilgrim Care (24/7): 920004821',
    top_promo: '1448 AH Season — Registration Open Now',
    brand_name: 'Onsuk Religious Travel',
    brand_tagline: 'Your Trusted Companion to the Two Holy Mosques',
    nav_home: 'Home',
    nav_packages: 'Packages & Pricing',
    nav_guide: 'Pilgrim Guide',
    nav_contact: 'Contact Us',
    btn_browse_packages: 'Browse Packages',
    btn_book_consult: 'Book Consultation',
    btn_custom_pkg: 'Request Custom Package',
    btn_packages_short: 'Packages',
    lang_btn_label: 'عربي',
    lang_btn_aria: 'التبديل إلى اللغة العربية',

    // Page Titles
    title_home: 'Onsuk Hajj & Umrah | Your Spiritual Journey in Peace & Comfort',
    title_packages: 'Packages & Pricing | Onsuk Hajj & Umrah',
    title_guide: 'Pilgrim Rituals & Visa Guide | Onsuk Hajj & Umrah',
    title_contact: 'Contact Us | Onsuk Hajj & Umrah',

    // Hero
    hero_pill: 'Over 15 Years of Excellence Serving Guests of Allah',
    hero_title: 'Your Spiritual Journey to Makkah Begins with <span>Peace & Comfort</span>',
    hero_desc: 'We take care of every detail—visas, Haram-view accommodation, comfortable transfers, and dedicated scholarly guidance—so you can devote yourself completely to worship.',
    hero_cta_primary: 'Explore Hajj & Umrah Packages',
    hero_cta_secondary: 'Speak with a Travel Advisor',

    // Quick Search
    search_type_label: 'Journey Type',
    search_type_all: 'All Packages',
    search_type_umrah: 'Umrah Packages',
    search_type_ramadan: 'Ramadan Umrah',
    search_type_hajj: 'Hajj 1448 AH',
    search_month_label: 'Preferred Month',
    search_month_any: 'Earliest Available',
    search_month_rajab: 'Rajab',
    search_month_shaban: 'Shaban',
    search_month_ramadan: 'Ramadan',
    search_month_dhulhijjah: 'Dhul Hijjah',
    search_budget_label: 'Budget Range',
    search_budget_all: 'All Budgets',
    search_budget_low: 'Economy (Up to 5,000 SAR)',
    search_budget_mid: 'Standard & Luxury (5,000 – 12,000 SAR)',
    search_budget_high: 'Hajj & VIP (+12,000 SAR)',
    search_guests_label: 'Travelers',
    search_guests_1: '1 – 2 Guests',
    search_guests_2: 'Family (3 – 5 Guests)',
    search_guests_3: 'Group (6+ Guests)',
    search_submit: 'Search Packages',

    // Trust Bar
    trust_1_num: '18,500+',
    trust_1_lbl: 'Pilgrims served with honor',
    trust_2_num: '15+ Years',
    trust_2_lbl: 'Licensed industry experience',
    trust_3_num: '50 – 150m',
    trust_3_lbl: 'Curated hotels facing the Haram',
    trust_4_num: '98.4%',
    trust_4_lbl: 'Family & senior satisfaction rate',

    // Packages
    pkg_sec_badge: 'Thoughtfully Curated',
    pkg_sec_title: 'Featured Hajj & Umrah Packages',
    pkg_sec_sub: 'Designed to combine proximity to Masjid al-Haram and Masjid an-Nabawi with transparent pricing and zero hidden fees.',
    filter_all: 'All',
    filter_all_count: 'All Packages (6)',
    filter_umrah: 'Umrah Packages',
    filter_umrah_year: 'Year-Round Umrah',
    filter_ramadan: 'Ramadan Umrah',
    filter_hajj: 'Hajj Packages',
    filter_hajj_prog: 'Hajj Programs',
    btn_all_packages: 'View All Packages & Compare Prices',
    badge_popular: 'Most Popular',
    price_from: 'Starting from / person',
    btn_details: 'Details',
    btn_book_short: 'Book',
    empty_title: 'No packages match this exact filter',
    empty_desc: 'We can tailor a custom itinerary around your dates and budget.',
    empty_btn: 'Request Custom Package',

    // Why Us
    why_badge: 'Our Hospitality Standards',
    why_title: 'Why Pilgrims Trust Onsuk Travel',
    why_sub: 'A once-in-a-lifetime journey deserves meticulous care from departure until your safe return home.',
    why_1_t: 'Dedicated Scholarly Guidance',
    why_1_d: 'Knowledgeable religious guides accompany every group to explain rituals step-by-step and answer questions.',
    why_2_t: 'Steps Away from the Haram',
    why_2_d: 'We specify exact hotel names and real walking distances in meters for effortless access to all five daily prayers.',
    why_3_t: 'Senior & Mobility Care',
    why_3_d: 'Complimentary wheelchairs, elevator-adjacent rooms, and 24/7 medical and administrative assistance.',
    why_4_t: 'Fast Visa Processing',
    why_4_d: 'Seamless Umrah visa issuance and Nusuk / Rawdah permit coordination without paperwork hassle.',

    // Steps
    steps_badge: 'Simple & Transparent',
    steps_title: 'Book Your Journey in 4 Easy Steps',
    steps_sub: 'Streamlined steps from choosing your package to airport meet-and-assist.',
    step_1_t: 'Choose Your Package',
    step_1_d: 'Compare Hajj and Umrah itineraries, hotel distances, and dates for you and your family.',
    step_2_t: 'Submit Documents',
    step_2_d: 'Share a valid passport copy and photo via WhatsApp or at our office.',
    step_3_t: 'Visa & Confirmations',
    step_3_d: 'We issue your visa, confirm flights and hotels, and send your complete travel dossier.',
    step_4_t: 'Arrival & Escort',
    step_4_d: 'Our team greets you at the airport and stays with you across Makkah and Madinah.',

    // Testimonials
    testi_badge: 'Verified Experiences',
    testi_title: 'Words from Our Returning Pilgrims',
    testi_1_q: '"I accompanied my elderly parents on the Safwa package and the organization exceeded expectations. The hotel was truly on the Haram plaza with wheelchair support from Jeddah airport."',
    testi_1_n: 'Ahmed Al-Mansour',
    testi_1_t: 'Safwa Gold Umrah — Rajab',
    testi_2_q: '"What gave us the greatest peace of mind was full honesty on hotel names and schedules, plus a calm, patient scholar guiding us through every ritual."',
    testi_2_n: 'Umm Abdullah Al-Salem',
    testi_2_t: 'Sakinah Family Umrah',
    testi_3_q: '"Performing Hajj with Onsuk last year was remarkably smooth; clean air-conditioned Mina camps and Mashair train access saved us tremendous effort."',
    testi_3_n: 'Dr. Khalid Al-Dosari',
    testi_3_t: 'VIP Hospitality Hajj Package',

    // FAQ
    faq_badge: 'Common Questions',
    faq_title: 'Helpful Answers Before You Book',
    faq_1_q: 'What documents are required for an Umrah visa?',
    faq_1_a: 'A passport valid for at least 6 months from your travel date and a recent white-background photo; electronic processing is completed within 48 hours.',
    faq_2_q: 'Can we customize travel dates or book a private family package?',
    faq_2_a: 'Yes, we offer flexible family and group itineraries where you can choose the number of nights in Makkah and Madinah as well as connecting rooms or suites.',
    faq_3_q: 'Do you provide special assistance for elderly pilgrims?',
    faq_3_a: 'Yes, complimentary wheelchairs and certified Tawaf/Sa’i pushers are available upon request, alongside hotels with close elevator access.',
    faq_4_q: 'Do listed prices include VAT and medical insurance?',
    faq_4_a: 'All displayed prices include comprehensive medical insurance, VAT, and hotel taxes with no surprise fees upon arrival.',

    // CTA & Footer
    cta_title: 'Need Help Choosing the Right Package for You or Your Parents?',
    cta_desc: 'Speak with a travel advisor free of charge to recommend the best itinerary for your budget and preferred dates.',
    cta_btn_1: 'Request Free Consultation',
    cta_btn_2: 'Read Rituals Guide',
    footer_license: 'Ministry of Hajj & Umrah License #4082',
    footer_about: 'A licensed Hajj, Umrah, and Ziyarah operator committed to hospitality, transparency, and pilgrim care.',
    footer_col_1: 'Quick Links',
    footer_col_2: 'Our Services',
    footer_col_3: 'Contact Details',
    footer_srv_1: 'Individual & Family Umrah',
    footer_srv_2: 'Ramadan Programs',
    footer_srv_3: 'Official Hajj Campaigns',
    footer_srv_4: 'Umrah & Visit Visas',
    footer_phone: 'Unified Phone: 920004821',
    footer_wa: 'WhatsApp: +966 50 123 4567',
    footer_email: 'Email: info@onsuktravel.com',
    footer_hours: 'Hours: 9:00 AM – 10:00 PM Daily',
    footer_copy: '© 2026 Onsuk Religious Travel. All rights reserved.',
    footer_reg: 'CR No. 1010482910 — Licensed Hajj & Umrah Operator',
    footer_back: 'Back to Home',
    wa_float: 'WhatsApp Us',

    // Packages Page
    page_pkg_h1: 'All Hajj & Umrah Packages',
    page_pkg_desc: 'Select your preferred package and click "Details" to view hotel names, distance to the Haram, and day-by-day itinerary.',

    // Guide Page
    page_guide_h1: 'Spiritual & Practical Guide to Rituals & Visas',
    page_guide_desc: 'Everything you need to perform your rituals with clarity and peace of mind, plus required documents and packing tips.',
    guide_badge_1: 'Step-by-Step Umrah',
    guide_title_1: 'Essential Pillars & Rituals of Umrah',
    g1_t: '1. Ihram from the Miqat',
    g1_d: 'Perform Ghusl, apply light scent before wearing Ihram garments, make the intention for Umrah at the Miqat, and recite the Talbiyah.',
    g1_dua: '“Labbayka Allahumma Umrah — Labbayka Allahumma labbayk, labbayka la sharika laka labbayk.”',
    g2_t: '2. Tawaf Around the Kaaba (7 Circuits)',
    g2_d: 'Each circuit begins and ends at the Black Stone line with heartfelt supplication, followed by two Rakaat behind Maqam Ibrahim.',
    g2_dua: '“Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.”',
    g3_t: '3. Sa’i Between Safa & Marwah',
    g3_d: 'Seven laps starting at Safa and ending at Marwah; wheelchair lanes are available on dedicated floors for elderly pilgrims.',
    g3_dua: '“Innas-Safa wal-Marwata min sha’a’irillah.”',
    g4_t: '4. Shaving or Trimming (Halq / Taqsir)',
    g4_d: 'After completing the seventh lap at Marwah, men shave or trim their hair and women trim a fingertip’s length, completing Umrah.',
    g4_dua: 'May Allah accept your worship and grant you an accepted Umrah.',
    guide_badge_2: 'Travel Readiness',
    guide_title_2: 'Visa Requirements & Packing Checklist',
    visa_t: 'Required Documents for Visa',
    visa_1: '✓ Passport valid for at least 6 months.',
    visa_2: '✓ Recent passport photo with white background.',
    visa_3: '✓ Active "Nusuk" app for Umrah and Rawdah bookings.',
    visa_4: '✓ Required vaccinations (Meningitis / seasonal flu as advised).',
    bag_t: 'Comfort Packing Tips',
    bag_1: '✓ Lightweight cushioned walking shoes for mosque courtyards.',
    bag_2: '✓ Breathable cotton clothing and a compact sun umbrella.',
    bag_3: '✓ Small crossbody pouch for Mushaf, phone, and personal medicine.',
    bag_4: '✓ Fragrance-free moisturizer suitable during Ihram.',

    // Contact Page
    page_contact_h1: 'We Are Happy to Assist You',
    page_contact_desc: 'Our travel advisors are available daily to help you select the right package and complete travel formalities.',
    contact_info_title: 'Direct Office Information',
    contact_addr_lbl: 'Head Office',
    contact_addr_val: 'King Fahd Road, Diyafah Tower — 4th Floor, Suite 402',
    contact_phone_lbl: 'Unified Phone',
    contact_wa_lbl: 'Direct Booking WhatsApp',
    contact_hours_lbl: 'Office Hours',
    contact_hours_val: 'Saturday – Thursday: 9:00 AM to 10:00 PM',
    contact_lic_lbl: 'Official License',
    contact_lic_val: 'Ministry of Hajj & Umrah — License #4082',
    contact_form_title: 'Send Us Your Inquiry',
    contact_name_lbl: 'Full Name',
    contact_name_ph: 'Enter your full name',
    contact_phone_in_lbl: 'Mobile / WhatsApp Number',
    contact_topic_lbl: 'Inquiry Subject',
    contact_topic_1: 'Umrah Package Booking',
    contact_topic_2: 'Hajj Campaign Registration',
    contact_topic_3: 'Custom Family Package',
    contact_topic_4: 'Visa Inquiry',
    contact_msg_lbl: 'Request Details',
    contact_msg_ph: 'Share approximate dates and number of travelers',
    contact_submit: 'Send Message',

    // Modals
    modal_details_title: 'Package Details',
    modal_consult_title: 'Book Consultation or Package',
    modal_pkg_lbl: 'Selected Package',
    modal_pkg_default: 'General Hajj & Umrah Consultation',
    modal_name_lbl: 'Full Name',
    modal_name_ph: 'e.g. Mohammed Al-Abdullah',
    modal_phone_lbl: 'Mobile / WhatsApp Number',
    modal_notes_lbl: 'Travelers & Additional Notes',
    modal_notes_ph: 'e.g. 3 guests, wheelchair needed for mother',
    modal_submit: 'Submit Request',
    modal_makkah_hotel: 'Makkah Hotel',
    modal_madinah_hotel: 'Madinah Hotel',
    modal_itinerary: 'Trip Itinerary',
    modal_includes: 'Included',
    modal_excludes: 'Not Included',
    modal_est_price: 'Estimated Price / Person',
    modal_book_pkg: 'Book or Inquire About This Package',
    toast_consult: 'Request received! Our advisor will contact you within 15 minutes.',
    toast_contact: 'Thank you for reaching out! Your message has been received.'
  }
};

function getCurrentLang() {
  try {
    return localStorage.getItem('onsuk_lang') === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function t(key) {
  const lang = getCurrentLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.ar[key] || key;
}

function setLanguage(lang) {
  const normalized = lang === 'en' ? 'en' : 'ar';
  try {
    localStorage.setItem('onsuk_lang', normalized);
  } catch {
    // ignore storage errors
  }
  applyLanguage(normalized);
}

function applyLanguage(lang = getCurrentLang()) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'en' ? 'ltr' : 'rtl';

  // تحديث عنوان الصفحة
  const pageKey = document.body?.dataset?.pageTitle;
  if (pageKey && TRANSLATIONS[lang][pageKey]) {
    document.title = TRANSLATIONS[lang][pageKey];
  }

  // النصوص العادية
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  // النصوص التي تحتوي HTML (مثل span أو dir="ltr")
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (TRANSLATIONS[lang][key]) {
      el.innerHTML = TRANSLATIONS[lang][key];
    }
  });

  // نصوص الـ placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (TRANSLATIONS[lang][key]) {
      el.setAttribute('placeholder', TRANSLATIONS[lang][key]);
    }
  });

  // زر تبديل اللغة
  const switchBtn = document.getElementById('langToggle');
  if (switchBtn) {
    const labelSpan = switchBtn.querySelector('.lang-label');
    if (labelSpan) labelSpan.textContent = TRANSLATIONS[lang].lang_btn_label;
    switchBtn.setAttribute('aria-label', TRANSLATIONS[lang].lang_btn_aria);
  }

  // إعادة رسم الباقات إن وجدت في الصفحة الحالية
  if (typeof window.refreshPackagesForLanguage === 'function') {
    window.refreshPackagesForLanguage();
  }
}
