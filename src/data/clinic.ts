export type Locale = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface DeviceItem {
  id: 'ultrasound' | 'mri' | 'xray';
  name: LocalizedText;
  description: LocalizedText;
  note: LocalizedText;
  prep: LocalizedText[];
  buttonLabel: LocalizedText;
  waRequest: LocalizedText;
}

export interface DoctorItem {
  id: number;
  name: LocalizedText;
  specialty: LocalizedText;
  avatarText: LocalizedText;
  hours: string;
  days: number[];
  bio: LocalizedText;
}

export interface PharmacyChip {
  label: LocalizedText;
  iconPath: string;
  variant: 'c1' | 'c2';
  ink: string;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface HeroCard {
  id: 'devices' | 'doctors' | 'pharmacy';
  href: string;
  image: string;
  imageAlt: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  line: LocalizedText;
  linkLabel: LocalizedText;
}

export const CLINIC = {
  brandAr: 'الوتين',
  brandEn: 'ALWATEEN CLINIC',
  // Replace with the clinic's real WhatsApp number (digits only, country code + number).
  whatsappNumber: '900000000000',
  phoneDisplay: '+90 000 000 0000',
  phoneNote: {
    ar: '(رقم تجريبي)',
    en: '(sample)',
  },
  address: {
    name: { ar: 'عيادة الوتين', en: 'Alwateen Clinic' },
    line: {
      ar: 'اسم الشارع، الحي، المدينة (عنوان تجريبي)',
      en: 'Street, district, city (sample address)',
    },
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Alwateen Clinic'),
  copyrightYear: { ar: '٢٠٢٦', en: '2026' },
  hours: [
    {
      day: { ar: 'السبت – الخميس', en: 'Saturday – Thursday' },
      time: { ar: '09:00 – 21:00', en: '09:00 – 21:00' },
    },
    {
      day: { ar: 'الجمعة', en: 'Friday' },
      time: { ar: 'مغلق', en: 'Closed' },
    },
  ],
  daysShort: [
    { ar: 'سبت', en: 'Sat' },
    { ar: 'أحد', en: 'Sun' },
    { ar: 'اثنين', en: 'Mon' },
    { ar: 'ثلاثاء', en: 'Tue' },
    { ar: 'أربعاء', en: 'Wed' },
    { ar: 'خميس', en: 'Thu' },
  ],
} as const;

export function buildWhatsAppUrl(locale: Locale, request: string): string {
  const message =
    locale === 'ar'
      ? `مرحباً، ${request}.\nالاسم: \nاليوم المفضل: `
      : `Hello, ${request}.\nName: \nPreferred day: `;
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWaMessage(locale: Locale): string {
  return locale === 'ar'
    ? 'مرحباً، أود حجز موعد.\nالاسم: \nاليوم المفضل: '
    : "Hello, I'd like to book an appointment.\nName: \nPreferred day: ";
}

export const HERO_CARDS: HeroCard[] = [
  {
    id: 'devices',
    href: '#devices',
    image: '/images/devices.jpg',
    imageAlt: {
      ar: 'جهاز التصوير بالرنين المغناطيسي في عيادة الوتين',
      en: 'MRI imaging device at Alwateen Clinic',
    },
    tag: { ar: 'سونار · رنين · أشعة', en: 'ULTRASOUND · MRI · X-RAY' },
    title: { ar: 'أجهزتنا', en: 'Our Devices' },
    line: {
      ar: 'سونار، رنين مغناطيسي، وأشعة سينية',
      en: 'Ultrasound, MRI and X-ray',
    },
    linkLabel: { ar: 'شاهد الأجهزة', en: 'See Devices' },
  },
  {
    id: 'doctors',
    href: '#doctors',
    image: '/images/doctors.jpg',
    imageAlt: {
      ar: 'فريق الأطباء يناقشون صور الأشعة',
      en: 'Doctors reviewing imaging results',
    },
    tag: { ar: 'أكثر من ١٥ طبيباً', en: 'MORE THAN 15 DOCTORS' },
    title: { ar: 'أطباؤنا', en: 'Our Doctors' },
    line: {
      ar: 'أخصائيون وأطباء أشعة',
      en: 'Specialists and radiologists',
    },
    linkLabel: { ar: 'تعرّف على الفريق', en: 'Meet the Team' },
  },
  {
    id: 'pharmacy',
    href: '#pharmacy',
    image: '/images/pharmacy.jpg',
    imageAlt: {
      ar: 'صيدلية داخل عيادة الوتين',
      en: 'On-site pharmacy at Alwateen Clinic',
    },
    tag: { ar: 'داخل العيادة', en: 'ON-SITE PHARMACY' },
    title: { ar: 'صيدلية العيادة', en: 'In-House Pharmacy' },
    line: {
      ar: 'اصرف وصفتك مباشرة بعد زيارتك',
      en: 'Prescriptions filled right after your visit',
    },
    linkLabel: { ar: 'شاهد الصيدلية', en: 'View Pharmacy' },
  },
];

export const DEVICES: DeviceItem[] = [
  {
    id: 'ultrasound',
    name: {
      ar: 'السونار (الموجات فوق الصوتية)',
      en: 'Ultrasound',
    },
    description: {
      ar: 'فحص آمن ومريح للبطن والحمل والغدة الدرقية والأوعية، دون أشعة.',
      en: 'A safe, comfortable scan for abdomen, pregnancy, thyroid and vessels, with no radiation.',
    },
    note: {
      ar: '١٥ – ٣٠ دقيقة غالباً · بعض الفحوص تحتاج صياماً، ونخبرك عند الحجز',
      en: 'Usually 15 – 30 min · some scans need fasting, and we tell you when you book',
    },
    prep: [
      {
        ar: 'لفحص البطن قد تحتاج إلى الصيام، ونخبرك بالمدة عند الحجز',
        en: 'Abdominal scans may need fasting, and we tell you how long when you book',
      },
      {
        ar: 'لفحص الحوض اشرب الماء قبل الموعد ولا تُفرغ المثانة',
        en: 'For a pelvic scan, drink water before and keep your bladder full',
      },
      {
        ar: 'أحضر التحويل والفحوص السابقة إن وُجدت',
        en: 'Bring your referral and any earlier results',
      },
    ],
    buttonLabel: { ar: 'احجز سونار', en: 'Book Ultrasound' },
    waRequest: {
      ar: 'أود حجز سونار',
      en: "I'd like to book an ultrasound",
    },
  },
  {
    id: 'mri',
    name: {
      ar: 'الرنين المغناطيسي',
      en: 'MRI',
    },
    description: {
      ar: 'صور مفصلة للدماغ والعمود الفقري والمفاصل والأنسجة الرخوة، دون أشعة.',
      en: 'Detailed images of the brain, spine, joints and soft tissue, with no radiation.',
    },
    note: {
      ar: '٢٠ – ٤٥ دقيقة غالباً · أخبرنا عن أي معادن أو أجهزة مزروعة في الجسم',
      en: 'Usually 20 – 45 min · tell us about any metal or implanted device',
    },
    prep: [
      {
        ar: 'أخبرنا مسبقاً عن جهاز تنظيم القلب أو أي معدن مزروع',
        en: 'Tell us ahead about a pacemaker or any metal implant',
      },
      {
        ar: 'اترك المجوهرات والساعة والبطاقات خارج الغرفة',
        en: 'Leave jewellery, watches and cards outside the room',
      },
      {
        ar: 'ارتدِ ملابس مريحة بلا أزرار أو سحّابات معدنية',
        en: 'Wear comfortable clothes with no metal buttons or zips',
      },
    ],
    buttonLabel: { ar: 'احجز رنين', en: 'Book MRI' },
    waRequest: {
      ar: 'أود حجز رنين مغناطيسي',
      en: "I'd like to book an MRI",
    },
  },
  {
    id: 'xray',
    name: {
      ar: 'الأشعة السينية',
      en: 'X-ray',
    },
    description: {
      ar: 'تصوير سريع للعظام والصدر.',
      en: 'Quick imaging for bones and chest.',
    },
    note: {
      ar: 'بضع دقائق فقط · أخبرينا إن كان هناك احتمال حمل',
      en: 'A few minutes · tell us if you may be pregnant',
    },
    prep: [
      {
        ar: 'أخبرينا إن كان هناك احتمال حمل',
        en: 'Tell us if you may be pregnant',
      },
      {
        ar: 'أزل المجوهرات من منطقة التصوير',
        en: 'Remove jewellery from the area being imaged',
      },
      {
        ar: 'أحضر صورك السابقة إن وُجدت للمقارنة',
        en: 'Bring earlier X-rays if you have them, for comparison',
      },
    ],
    buttonLabel: { ar: 'احجز أشعة', en: 'Book X-ray' },
    waRequest: {
      ar: 'أود حجز أشعة سينية',
      en: "I'd like to book an X-ray",
    },
  },
];

const SAMPLE_HOURS = [
  '09:00 – 13:00',
  '10:00 – 14:00',
  '13:00 – 17:00',
  '16:00 – 20:00',
  '17:00 – 21:00',
];

const RAW_DOCTORS: [string, string, string, string][] = [
  ['مثال ١', 'Example 1', 'استشارية أشعة رئيسية', 'Lead Consultant Radiologist'],
  ['مثال ٢', 'Example 2', 'استشاري قلب', 'Consultant Cardiologist'],
  ['مثال ٣', 'Example 3', 'استشارية أشعة', 'Consultant Radiologist'],
  ['مثال ٤', 'Example 4', 'استشاري أشعة الأعصاب', 'Consultant Neuroradiologist'],
  ['مثال ٥', 'Example 5', 'استشارية باطنية', 'Internal Medicine Consultant'],
  ['مثال ٦', 'Example 6', 'تصوير العظام والعضلات', 'Musculoskeletal Imaging'],
  ['مثال ٧', 'Example 7', 'استشارية أشعة', 'Consultant Radiologist'],
  ['مثال ٨', 'Example 8', 'أخصائي تصوير الأوعية', 'Vascular Imaging Specialist'],
  ['مثال ٩', 'Example 9', 'أخصائية سونار', 'Clinical Sonographer'],
  ['مثال ١٠', 'Example 10', 'الأشعة التشخيصية', 'Diagnostic Radiology'],
  ['مثال ١١', 'Example 11', 'طبيبة عامة', 'General Practitioner'],
  ['مثال ١٢', 'Example 12', 'أخصائي الأشعة التداخلية', 'Interventional Radiologist'],
  ['مثال ١٣', 'Example 13', 'أخصائية أشعة الأطفال', 'Pediatric Radiologist'],
  ['مثال ١٤', 'Example 14', 'أخصائي أعصاب وعمود فقري', 'Neurologist & Spine Specialist'],
  ['مثال ١٥', 'Example 15', 'استشاري أعصاب', 'Consultant Neurologist'],
];

export const DOCTORS: DoctorItem[] = RAW_DOCTORS.map(([ar, en, sa, se], i) => ({
  id: i,
  name: { ar, en },
  specialty: { ar: sa, en: se },
  avatarText: {
    ar: ar.replace('مثال ', ''),
    en: en.replace('Example ', ''),
  },
  hours: SAMPLE_HOURS[i % SAMPLE_HOURS.length],
  days: i % 3 === 0 ? [0, 2, 4] : i % 3 === 1 ? [1, 3, 5] : [0, 1, 3],
  bio: {
    ar: 'نبذة قصيرة عن الطبيب وخبرته تُضاف هنا من بيانات العيادة.',
    en: "A short note about the doctor and their experience goes here, from the clinic's details.",
  },
}));

const ICONS = {
  pill: 'M10.5 20.5l10-10a4.9 4.9 0 0 0-7-7l-10 10a4.9 4.9 0 0 0 7 7zM8.5 8.5l7 7',
  leaf: 'M4 20c0-9 6-15 16-16-1 10-7 16-16 16zM4 20l9-9',
  temp: 'M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0zM12 9v8',
  snow: 'M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 4l3 2 3-2M9 20l3-2 3 2',
  band: 'M4.9 15.5l10.6-10.6a3 3 0 0 1 4.2 4.2L9.1 19.7a3 3 0 0 1-4.2-4.2zM9.5 9.5l5 5',
  clip: 'M9 4h6v3H9zM6 5h12v16H6zM9 11h6M9 15h4',
  btl: 'M9 2h6v3H9zM8 5h8l1 3v13H7V8zM7 12h10',
  steth: 'M5 3v6a5 5 0 0 0 10 0V3M10 14v2a5 5 0 0 0 10 0v-1M20 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
};

export const PHARMACY_CHIPS: PharmacyChip[] = [
  { label: { ar: 'الصداع والشقيقة', en: 'Headaches & Migraines' }, iconPath: ICONS.pill, variant: 'c1', ink: '#2f7f87' },
  { label: { ar: 'الحساسية الموسمية', en: 'Seasonal Allergies' }, iconPath: ICONS.leaf, variant: 'c2', ink: '#9a6a45' },
  { label: { ar: 'الحمى والقشعريرة', en: 'Fevers & Chills' }, iconPath: ICONS.temp, variant: 'c2', ink: '#9a6a45' },
  { label: { ar: 'الزكام والسعال والإنفلونزا', en: 'Colds, Cough & Flu' }, iconPath: ICONS.snow, variant: 'c1', ink: '#2f7f87' },
  { label: { ar: 'تسكين الألم', en: 'Pain Relief' }, iconPath: ICONS.band, variant: 'c2', ink: '#9a6a45' },
  { label: { ar: 'تجديد الوصفات', en: 'Prescription Refills' }, iconPath: ICONS.clip, variant: 'c1', ink: '#2f7f87' },
  { label: { ar: 'العناية بالبشرة', en: 'Skin Care' }, iconPath: ICONS.btl, variant: 'c1', ink: '#2f7f87' },
  { label: { ar: 'صحة الجهاز الهضمي', en: 'Digestive Health' }, iconPath: ICONS.steth, variant: 'c2', ink: '#9a6a45' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: {
      ar: 'هل أحتاج إلى تحويل من طبيب؟',
      en: 'Do I need a referral?',
    },
    answer: {
      ar: 'للفحوص يمكنك القدوم بتحويل من طبيبك هنا أو من أي طبيب آخر. أرسل لنا صورته عبر واتساب عند الحجز.',
      en: 'For scans you can come with a referral from your doctor here or any other doctor. Send us a photo of it on WhatsApp when you book.',
    },
  },
  {
    question: {
      ar: 'كيف أعرف موعدي بالضبط؟',
      en: 'How do I know my exact time?',
    },
    answer: {
      ar: 'بعد رسالتك على واتساب نرد عليك بأقرب وقت متاح ونؤكده معك.',
      en: 'After your WhatsApp message we reply with the nearest free time and confirm it with you.',
    },
  },
  {
    question: {
      ar: 'هل يمكنني تغيير الموعد أو إلغاؤه؟',
      en: 'Can I change or cancel my visit?',
    },
    answer: {
      ar: 'نعم، أرسل لنا رسالة على واتساب في أي وقت قبل موعدك.',
      en: 'Yes, send us a WhatsApp message any time before your visit.',
    },
  },
  {
    question: {
      ar: 'متى تجهز نتيجة الفحص؟',
      en: 'When are my results ready?',
    },
    answer: {
      ar: 'يختلف ذلك حسب الفحص، ونخبرك بالوقت المتوقع عند الحجز.',
      en: 'It depends on the scan, and we tell you the expected time when you book.',
    },
  },
  {
    question: {
      ar: 'هل الأسعار موجودة على الموقع؟',
      en: 'Are prices on the website?',
    },
    answer: {
      ar: 'لا، اسألنا عبر واتساب ونرسل لك التفاصيل.',
      en: 'No. Ask us on WhatsApp and we send you the details.',
    },
  },
];

export const BOOKING_STEPS = [
  {
    n: '1',
    title: { ar: 'اضغط زر واتساب', en: 'Tap the WhatsApp button' },
    sub: {
      ar: 'تفتح رسالة جاهزة باسم الخدمة',
      en: 'A ready message opens with the service name',
    },
  },
  {
    n: '2',
    title: { ar: 'أضف اسمك واليوم المناسب', en: 'Add your name and a day' },
    sub: { ar: 'ثم أرسل الرسالة', en: 'Then send the message' },
  },
  {
    n: '3',
    title: { ar: 'نؤكد لك الموعد', en: 'We confirm your time' },
    sub: {
      ar: 'نرد عليك بأقرب وقت متاح',
      en: 'We reply with the nearest free time',
    },
  },
] as const;

export const COPY = {
  meta: {
    title: {
      ar: 'عيادة الوتين | فحوصات متقدمة ورعاية متكاملة',
      en: 'Alwateen Clinic | Advanced Scans & Complete Care',
    },
    description: {
      ar: 'سونار ورنين مغناطيسي وأشعة، أطباء، وصيدلية داخل العيادة، كلها في مكان واحد.',
      en: 'Ultrasound, MRI and X-ray, doctors, and an on-site pharmacy, all in one place.',
    },
  },
  nav: {
    devices: { ar: 'الأجهزة', en: 'Devices' },
    doctors: { ar: 'الأطباء', en: 'Doctors' },
    pharmacy: { ar: 'الصيدلية', en: 'Pharmacy' },
    location: { ar: 'الموقع', en: 'Location' },
    switchLang: { ar: 'English', en: 'العربية' },
    switchLangLabel: { ar: 'Switch to English', en: 'التبديل إلى العربية' },
  },
  openStatus: {
    open: { ar: 'مفتوح اليوم', en: 'Open today' },
    closed: { ar: 'مغلق اليوم، نفتح السبت', en: 'Closed today, open Saturday' },
    suffix: { ar: 'نرحّب بالمرضى', en: 'Patients welcome' },
  },
  hero: {
    headingLine1: { ar: 'فحوصات متقدمة.', en: 'Advanced Scans.' },
    headingLine2: { ar: 'رعاية متكاملة.', en: 'Complete Care.' },
    lead: {
      ar: 'سونار ورنين مغناطيسي وأشعة، أطباء، وصيدلية داخل العيادة، كلها في مكان واحد.',
      en: 'Ultrasound, MRI and X-ray, doctors, and an on-site pharmacy, all in one place.',
    },
    bookBtn: { ar: 'احجز موعداً', en: 'Book Appointment' },
    contactBtn: { ar: 'تواصل معنا', en: 'Contact us' },
    meta1: { ar: '+١٥ طبيباً', en: '15+ doctors' },
    meta2: { ar: '٣ أجهزة تصوير', en: '3 imaging services' },
  },
  floatingBook: {
    ar: 'احجز عبر واتساب',
    en: 'Book on WhatsApp',
  },
  devices: {
    eyebrow: { ar: 'التصوير الطبي', en: 'MEDICAL IMAGING' },
    heading: { ar: 'أجهزتنا', en: 'Our Devices' },
    lead: {
      ar: 'ثلاث خدمات تصوير في مكان واحد. تعال بتحويل من طبيبك هنا أو من أي طبيب آخر، ونرتب لك أقرب موعد.',
      en: 'Three imaging services under one roof. Come with a referral from your doctor here or anywhere else, and we arrange the nearest slot.',
    },
    showPrep: { ar: 'قبل الفحص', en: 'Before your scan' },
    hidePrep: { ar: 'إخفاء ما قبل الفحص', en: 'Hide scan tips' },
  },
  doctors: {
    eyebrow: {
      ar: 'دليل الأطباء · أكثر من ١٥ طبيباً',
      en: 'DOCTORS DIRECTORY · 15+ DOCTORS',
    },
    heading: { ar: 'أطباؤنا', en: 'Our Doctors' },
    lead: {
      ar: 'استشر أطباء استشاريين وأطباء أشعة وأخصائيين في مكان واحد.',
      en: 'See consultants, radiologists and specialists in one place.',
    },
    noteCount: {
      ar: '١٥ طبيباً متواجدون هذا الأسبوع',
      en: '15 doctors at the clinic this week',
    },
    noteHint: {
      ar: 'اضغط على أي طبيب لترى ملفه وأيامه وساعاته',
      en: 'Tap any doctor to see their profile, days and hours',
    },
    showCal: { ar: 'عرض جدول الأسبوع كاملاً', en: 'View full weekly schedule' },
    hideCal: { ar: 'إخفاء جدول الأسبوع', en: 'Hide weekly schedule' },
    doctorCol: { ar: 'الطبيب', en: 'Doctor' },
    sampleDisclaimer: {
      ar: 'الأسماء والأوقات هنا أمثلة للعرض، وتُستبدل بجدول العيادة الحقيقي.',
      en: "Names and hours here are samples and will be replaced with the clinic's real schedule.",
    },
    dialog: {
      specialtyLabel: { ar: 'التخصص', en: 'Specialty' },
      hoursLabel: { ar: 'الساعات', en: 'Hours' },
      daysLabel: { ar: 'أيام التواجد', en: 'Days at the clinic' },
      bookBtn: { ar: 'احجز مع الطبيب', en: 'Book with doctor' },
      sampleNote: {
        ar: 'البيانات هنا أمثلة للعرض.',
        en: 'Details here are samples.',
      },
    },
  },
  pharmacy: {
    eyebrow: { ar: 'صيدلية داخل العيادة', en: 'ON-SITE DISPENSARY' },
    heading: { ar: 'الصيدلية', en: 'Pharmacy' },
    lead: {
      ar: 'اصرف وصفتك بسرعة، واحصل على نصيحة الصيدلي للأعراض الشائعة، مباشرة في صيدلية العيادة.',
      en: "Get your prescription filled fast, with the pharmacist's advice on common symptoms, right at the clinic pharmacy.",
    },
    contactBtn: { ar: 'تواصل معنا', en: 'Contact Us' },
    phoneLabel: { ar: 'الهاتف:', en: 'Phone:' },
    quickAdvice: { ar: 'استشارة سريعة', en: 'Quick advice' },
    rightEyebrow: {
      ar: 'الأعراض الشائعة والعلاج',
      en: 'COMMON SYMPTOMS & TREATMENT',
    },
    rightHeading: {
      ar: 'راحة سريعة للمشاكل الصحية الشائعة',
      en: 'Quick relief for common health concerns',
    },
    rightLead: {
      ar: 'يحضّر صيادلتنا العلاج ويصرفون الدواء لـ:',
      en: 'Our pharmacists prepare treatment and dispense medicine for:',
    },
    bottomNote: {
      ar: 'استشر الصيدلي المناوب مباشرة.',
      en: 'Talk to the pharmacist on duty directly.',
    },
    waRequest: {
      ar: 'لدي سؤال للصيدلية',
      en: 'I have a question for the pharmacy',
    },
  },
  location: {
    eyebrow: { ar: 'الموقع', en: 'LOCATION' },
    heading: {
      ar: 'موقع العيادة وساعات العمل',
      en: 'Find us and opening hours',
    },
    lead: {
      ar: 'العنوان والخريطة وساعات العمل هنا أمثلة، وتُستبدل بعنوان العيادة الحقيقي.',
      en: "The address, map and hours here are samples and will be replaced with the clinic's real details.",
    },
    directionsBtn: { ar: 'احصل على الاتجاهات', en: 'Get Directions' },
    whatsappBtn: { ar: 'اسألنا عبر واتساب', en: 'Ask on WhatsApp' },
  },
  faq: {
    eyebrow: { ar: 'أسئلة شائعة', en: 'COMMON QUESTIONS' },
    heading: {
      ar: 'أسئلة يسألها المرضى كثيراً',
      en: 'Questions patients often ask',
    },
  },
  footer: {
    copyright: {
      ar: '© ٢٠٢٦ عيادة الوتين',
      en: '© 2026 Alwateen Clinic',
    },
  },
  guide: {
    heading: {
      ar: 'احجز موعدك عبر واتساب',
      en: 'Book your visit on WhatsApp',
    },
    subtitle: {
      ar: 'بدون حساب أو تسجيل دخول. ثلاث خطوات فقط:',
      en: 'No account or login. Just three steps:',
    },
    readyLabel: {
      ar: 'الرسالة الجاهزة',
      en: 'Ready message',
    },
    openBtn: {
      ar: 'افتح واتساب',
      en: 'Open WhatsApp',
    },
  },
  generalWaRequest: {
    ar: 'أود حجز موعد',
    en: "I'd like to book an appointment",
  },
  closeLabel: { ar: 'إغلاق', en: 'Close' },
} as const;
