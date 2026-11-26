export type Idea = {
  id: string
  industry: string
  skills: string[]
  difficulty: 'low' | 'medium' | 'high'
  name: { en: string; ar: string }
  pitch: { en: string; ar: string }
  steps: { en: string[]; ar: string[] }
}

export const IDEAS: Idea[] = [
  {
    id: 'tech-1', industry: 'tech', skills: ['programming'], difficulty: 'medium',
    name: { en: 'Local booking widget for small salons', ar: 'أداة حجز محلية للصالونات الصغيرة' },
    pitch: {
      en: 'A simple booking page that salons and clinics embed on their own site. They pay a small monthly fee and stop losing customers to phone calls.',
      ar: 'صفحة حجز بسيطة تضعها الصالونات والعيادات على موقعها. تدفع اشتراكا شهريا صغيرا وتتوقف عن خسارة العملاء بسبب المكالمات.',
    },
    steps: {
      en: ['Talk to 5 salons and list what they need from booking', 'Build a one page booking demo with one salon', 'Charge the first 3 salons a launch price'],
      ar: ['تحدث مع 5 صالونات واسألهم عما يحتاجونه في الحجز', 'ابن صفحة حجز تجريبية مع صالون واحد', 'اعرض سعر إطلاق على أول 3 صالونات'],
    },
  },
  {
    id: 'tech-2', industry: 'tech', skills: ['design', 'marketing'], difficulty: 'low',
    name: { en: 'Menu and catalogue design for local shops', ar: 'تصميم قوائم وكتالوجات للمحلات المحلية' },
    pitch: {
      en: 'Many small shops still use paper menus and blurry photos. Offer a tidy digital menu with photos, prices and a QR code for the table.',
      ar: 'ما زالت محلات كثيرة تستخدم قوائم ورقية وصورا غير واضحة. قدم قائمة رقمية مرتبة بالصور والأسعار ورمز QR للطاولة.',
    },
    steps: {
      en: ['Photograph and redesign the menu of one friendly shop', 'Create a fixed price package for menu plus QR code', 'Visit 10 shops in one street with the sample in hand'],
      ar: ['صوّر وأعد تصميم قائمة محل واحد تربطك به علاقة جيدة', 'حدد باقة بسعر ثابت للقائمة مع رمز QR', 'زر 10 محلات في شارع واحد ومعك النموذج'],
    },
  },
  {
    id: 'tech-3', industry: 'tech', skills: ['programming', 'writing'], difficulty: 'high',
    name: { en: 'Arabic invoicing app for freelancers', ar: 'تطبيق فواتير عربي للمستقلين' },
    pitch: {
      en: 'Freelancers juggle spreadsheets and chat messages to get paid. A small Arabic first invoicing tool with payment reminders solves a weekly chore.',
      ar: 'يتعامل المستقلون مع جداول ورسائل محادثة ليحصلوا على أموالهم. أداة فوترة عربية صغيرة مع تذكير بالدفع تحل مشكلة أسبوعية.',
    },
    steps: {
      en: ['Interview 8 freelancers about how they bill clients', 'Build invoicing and reminders only, nothing else', 'Offer it free to 20 freelancers and collect feedback'],
      ar: ['قابل 8 مستقلين واسألهم كيف يرسلون فواتيرهم', 'ابن الفوترة والتذكير فقط ولا شيء آخر', 'قدمه مجانا لـ 20 مستقلا واجمع الملاحظات'],
    },
  },
  {
    id: 'food-1', industry: 'food', skills: ['cooking'], difficulty: 'low',
    name: { en: 'Weekly home cooked lunch subscriptions', ar: 'اشتراكات غداء منزلي أسبوعية' },
    pitch: {
      en: 'Office workers want a home cooked lunch without cooking. Cook one menu a day, deliver to nearby offices, and charge by the week.',
      ar: 'يريد موظفو المكاتب غداء منزليا دون طهي. اطبخ قائمة واحدة يوميا ووزعها على المكاتب القريبة واشحن بالاشتراك الأسبوعي.',
    },
    steps: {
      en: ['Set a fixed weekly menu of 5 dishes', 'Take pre orders from one office building', 'Deliver at the same time every day for two weeks'],
      ar: ['حدد قائمة أسبوعية ثابتة من 5 أطباق', 'خذ طلبات مسبقة من مبنى مكتبي واحد', 'وزع في الوقت نفسه كل يوم لمدة أسبوعين'],
    },
  },
  {
    id: 'food-2', industry: 'food', skills: ['cooking', 'crafts'], difficulty: 'medium',
    name: { en: 'Small batch preserves and sauces stall', ar: 'كشك مربيات وصلصات بكميات صغيرة' },
    pitch: {
      en: 'A weekend stall selling small batch jams, pickles and sauces. Low stock, clear labels and tasting samples turn a market visit into a repeat order.',
      ar: 'كشك نهاية أسبوع يبيع مربيات ومخللات وصلصات بكميات صغيرة. مخزون قليل وملصقات واضحة وعينات تذوق تحول زيارة السوق إلى طلب متكرر.',
    },
    steps: {
      en: ['Make 3 products and test them with 20 tasters', 'Price by jar with a clear cost per jar', 'Book a weekend market stall for 4 weekends'],
      ar: ['اصنع 3 منتجات وجرّبها مع 20 متذوقا', 'سعّر بالبرطمان مع تكلفة واضحة لكل برطمان', 'احجز كشكا في سوق نهاية الأسبوع لـ 4 أسابيع'],
    },
  },
  {
    id: 'food-3', industry: 'food', skills: ['marketing', 'sales'], difficulty: 'medium',
    name: { en: 'Coffee cart for events and offices', ar: 'عربة قهوة للفعاليات والمكاتب' },
    pitch: {
      en: 'A small coffee cart that serves weddings, markets and office mornings. The cart is the brand, so every event brings the next booking.',
      ar: 'عربة قهوة صغيرة تخدم الأعراس والأسواق وصباحات المكاتب. العربة نفسها هي العلامة، فكل فعالية تجلب الحجز التالي.',
    },
    steps: {
      en: ['Learn the cost of one cup including beans and milk', 'Offer the cart free at one local event for photos', 'List a simple price per hour and per guest'],
      ar: ['اعرف تكلفة الكوب الواحد شاملة البن والحليب', 'قدم العربة مجانا في فعالية محلية واحدة للصور', 'حدد سعرا بسيطا بالساعة وبالضيف'],
    },
  },
  {
    id: 'retail-1', industry: 'retail', skills: ['sales'], difficulty: 'medium',
    name: { en: 'Neighbourhood refill station for home goods', ar: 'محطة تعبئة لحاجات المنزل في الحي' },
    pitch: {
      en: 'Sell detergent, soap and oil by weight so households refill their own bottles. Less packaging, lower prices and a reason to return every week.',
      ar: 'بِع المنظفات والصابون والزيت بالوزن لتعبئ الأسر عبواتها. تغليف أقل وأسعار أقل وسبب للعودة كل أسبوع.',
    },
    steps: {
      en: ['Find 3 wholesale suppliers and compare prices per litre', 'Start with 6 products in one small corner shop', 'Offer a loyalty card for every 5th refill'],
      ar: ['ابحث عن 3 موردي جملة وقارن الأسعار باللتر', 'ابدأ بـ 6 منتجات في محل صغير', 'قدم بطاقة ولاء لكل تعبئة خامسة'],
    },
  },
  {
    id: 'retail-2', industry: 'retail', skills: ['design', 'crafts'], difficulty: 'low',
    name: { en: 'Personalised gift boxes for local occasions', ar: 'علب هدايا مخصصة للمناسبات المحلية' },
    pitch: {
      en: 'Curated gift boxes for graduations, births and housewarmings, assembled from local makers. Customers pick a theme and a budget, you assemble the box.',
      ar: 'علب هدايا منتقاة للتخرج والمواليد وافتتاح المنازل من صناع محليين. يختار العميل الموضوع والميزانية وأنت تجمع العلبة.',
    },
    steps: {
      en: ['Build 3 sample boxes at 3 price points', 'Partner with 5 local makers for stock', 'Take orders through a simple form and deliver in 48 hours'],
      ar: ['جهز 3 علب نموذجية بثلاثة أسعار', 'شارك 5 صناع محليين في التوريد', 'خذ الطلبات بنموذج بسيط ووزع خلال 48 ساعة'],
    },
  },
  {
    id: 'retail-3', industry: 'retail', skills: ['marketing'], difficulty: 'low',
    name: { en: 'Second hand kids clothes pop up', ar: 'سوق ملابس أطفال مستعملة' },
    pitch: {
      en: 'Kids outgrow clothes fast and parents want quality for less. A weekend pop up that buys, checks and resells kids clothes in good condition.',
      ar: 'يكبر الأطفال بسرعة ويريد الأهل جودة بسعر أقل. سوق نهاية أسبوع يشتري ملابس الأطفال الجيدة ويفحصها ويعيد بيعها.',
    },
    steps: {
      en: ['Collect 50 pieces from friends and sort by size', 'Set a simple grading rule for condition', 'Run the first pop up in a community hall'],
      ar: ['اجمع 50 قطعة من الأصدقاء ورتبها بالمقاس', 'حدد قاعدة بسيطة لتصنيف الحالة', 'نظم أول سوق في قاعة مجتمع'],
    },
  },
  {
    id: 'health-1', industry: 'health', skills: ['teaching'], difficulty: 'low',
    name: { en: 'Morning stretch classes in the park', ar: 'حصص تمدد صباحية في الحديقة' },
    pitch: {
      en: 'Short guided stretch sessions for people who sit all day. Low equipment, a regular time and a small group make it easy to keep coming back.',
      ar: 'جلسات تمدد قصيرة لمن يجلسون طوال اليوم. معدات قليلة ووقت ثابت ومجموعة صغيرة تجعل العودة سهلة.',
    },
    steps: {
      en: ['Plan a 30 minute routine for beginners', 'Run 2 free sessions to build a group', 'Charge a weekly pass after the free trial'],
      ar: ['خطط لروتين 30 دقيقة للمبتدئين', 'قدم جلستين مجانيتين لبناء مجموعة', 'اعرض اشتراكا أسبوعيا بعد التجربة المجانية'],
    },
  },
  {
    id: 'health-2', industry: 'health', skills: ['cooking'], difficulty: 'medium',
    name: { en: 'Balanced meal plans for busy families', ar: 'خطط وجبات متوازنة للعائلات المشغولة' },
    pitch: {
      en: 'Families want healthy dinners without planning. Offer a weekly plan with a shopping list and 20 minute recipes, delivered as a simple PDF.',
      ar: 'تريد العائلات عشاء صحيا دون تخطيط. قدم خطة أسبوعية مع قائمة تسوق ووصفات 20 دقيقة في ملف بسيط.',
    },
    steps: {
      en: ['Write one sample week with costs per meal', 'Test the recipes with 3 families', 'Sell the plan as a monthly subscription'],
      ar: ['اكتب أسبوعا نموذجيا مع تكلفة كل وجبة', 'جرّب الوصفات مع 3 عائلات', 'بِع الخطة كاشتراك شهري'],
    },
  },
  {
    id: 'health-3', industry: 'health', skills: ['programming', 'design'], difficulty: 'high',
    name: { en: 'Simple appointment reminders for clinics', ar: 'تذكير بالمواعيد للعيادات' },
    pitch: {
      en: 'Small clinics lose money on missed appointments. A light reminder service by message, booked in minutes, pays for itself in one saved visit.',
      ar: 'تخسر العيادات الصغيرة مالا بسبب المواعيد الفائتة. خدمة تذكير خفيفة بالرسائل تُضبط في دقائق وتدفع ثمنها بزيارة واحدة محفوظة.',
    },
    steps: {
      en: ['Ask 5 clinics how many no shows they get weekly', 'Build reminders for one clinic first', 'Price per reminder sent, not per month'],
      ar: ['اسأل 5 عيادات عن عدد الغائبين أسبوعيا', 'ابن التذكير لعيادة واحدة أولا', 'سعّر لكل تذكير مرسل وليس شهريا'],
    },
  },
  {
    id: 'edu-1', industry: 'education', skills: ['teaching'], difficulty: 'low',
    name: { en: 'After school maths club for primary kids', ar: 'نادي رياضيات بعد المدرسة للأطفال' },
    pitch: {
      en: 'Parents look for patient maths help after school. A small group club with games and clear progress notes builds trust fast.',
      ar: 'يبحث الأهل عن مساعدة صبورة في الرياضيات بعد المدرسة. ناد صغير بألعاب وملاحظات تقدم واضحة يبني الثقة بسرعة.',
    },
    steps: {
      en: ['Design 4 weeks of game based lessons', 'Offer a free first week to 8 children', 'Send parents a short progress note each week'],
      ar: ['صمم 4 أسابيع من الدروس القائمة على اللعب', 'قدم أسبوعا أول مجانيا لـ 8 أطفال', 'أرسل للأهل ملاحظة تقدم قصيرة كل أسبوع'],
    },
  },
  {
    id: 'edu-2', industry: 'education', skills: ['writing', 'design'], difficulty: 'medium',
    name: { en: 'Arabic worksheets shop for teachers', ar: 'متجر أوراق عمل عربية للمعلمين' },
    pitch: {
      en: 'Teachers spend evenings making worksheets. Sell ready printable packs by subject and grade, made once and sold many times.',
      ar: 'يقضي المعلمون أمسياتهم في إعداد أوراق العمل. بِع حزم جاهزة للطباعة حسب المادة والصف، تُصنع مرة وتُباع مرات.',
    },
    steps: {
      en: ['Make 3 packs for one grade and one subject', 'Ask 10 teachers to try them and price them', 'Publish a new pack every week'],
      ar: ['اصنع 3 حزم لصف واحد ومادة واحدة', 'اطلب من 10 معلمين تجربتها وتسعيرها', 'انشر حزمة جديدة كل أسبوع'],
    },
  },
  {
    id: 'edu-3', industry: 'education', skills: ['programming', 'teaching'], difficulty: 'high',
    name: { en: 'Coding club for teenagers', ar: 'نادي برمجة للمراهقين' },
    pitch: {
      en: 'Teenagers want to build games, not study slides. A weekend club where each student ships a small game in 8 weeks.',
      ar: 'يريد المراهقون بناء ألعاب لا دراسة شرائح. ناد نهاية أسبوع يخرج فيه كل طالب بلعبة صغيرة خلال 8 أسابيع.',
    },
    steps: {
      en: ['Pick one beginner friendly tool and build a sample game', 'Run a free taster session at a local school', 'Charge per term with a clear 8 week plan'],
      ar: ['اختر أداة سهلة للمبتدئين وابن لعبة نموذجية', 'قدم جلسة تجريبية مجانية في مدرسة محلية', 'اشحن بالفصل الدراسي مع خطة 8 أسابيع واضحة'],
    },
  },
  {
    id: 'services-1', industry: 'services', skills: ['crafts'], difficulty: 'low',
    name: { en: 'Home repair visits for small fixes', ar: 'زيارات إصلاح منزلي للأعطال الصغيرة' },
    pitch: {
      en: 'Leaking taps, loose shelves and squeaky doors wait weeks for a tradesperson. A reliable same week visit for small fixes fills that gap.',
      ar: 'تنتظر الصنابير والرفوف والأبواب أسابيع لعامل صيانة. زيارة موثوقة في الأسبوع نفسه للأعطال الصغيرة تملأ هذا الفراغ.',
    },
    steps: {
      en: ['List 20 common small fixes with a fixed price each', 'Offer the first visit to 5 neighbours', 'Ask every happy customer for one referral'],
      ar: ['حدد 20 إصلاحا شائعا بسعر ثابت لكل منها', 'قدم أول زيارة لـ 5 جيران', 'اطلب من كل عميل راض إحالة واحدة'],
    },
  },
  {
    id: 'services-2', industry: 'services', skills: ['design', 'marketing'], difficulty: 'medium',
    name: { en: 'Social media setup for local businesses', ar: 'تجهيز وسائل تواصل للمحلات المحلية' },
    pitch: {
      en: 'Many shops have no proper profile, photos or opening hours online. A one week setup package fixes the basics and brings in calls.',
      ar: 'محلات كثيرة بلا ملف تعريفي أو صور أو ساعات عمل صحيحة على الإنترنت. باقة تجهيز في أسبوع تصلح الأساسيات وتجلب المكالمات.',
    },
    steps: {
      en: ['Build a checklist of profile, photos, hours and map pin', 'Fix one shop for free and document the result', 'Sell the package at a flat fee to the next 10 shops'],
      ar: ['جهز قائمة بالملف والصور والساعات وموقع الخريطة', 'أصلح محلا واحدا مجانا ووثق النتيجة', 'بِع الباقة بسعر ثابت لأول 10 محلات'],
    },
  },
  {
    id: 'services-3', industry: 'services', skills: ['sales', 'writing'], difficulty: 'low',
    name: { en: 'Errand and delivery help for busy households', ar: 'مساعدة في المشاوير والتوصيل للأسر المشغولة' },
    pitch: {
      en: 'Busy households need pharmacy pickups, post office runs and market trips. A trusted local runner with a simple booking chat is the whole business.',
      ar: 'تحتاج الأسر المشغولة لجلب الأدوية والبريد والتسوق. عدّاء محلي موثوق مع محادثة حجز بسيطة هو العمل كله.',
    },
    steps: {
      en: ['Set a price per errand and a daily cap', 'Take bookings through one chat number', 'Grow by word of mouth in one neighbourhood first'],
      ar: ['حدد سعرا لكل مشوار وحدا يوميا', 'خذ الحجوزات من رقم محادثة واحد', 'توسع بالكلمة الطيبة في حي واحد أولا'],
    },
  },
]

export function hashString(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function generateIdeas(industry: string, budget: string, seed: string): Idea[] {
  const pool = IDEAS.filter((i) => i.industry === industry)
  const h = hashString(seed + budget)
  const rotated = [...pool.slice(h % pool.length), ...pool.slice(0, h % pool.length)]
  return rotated
}
