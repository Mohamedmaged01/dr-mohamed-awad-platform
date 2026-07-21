export type Locale = 'ar' | 'en';

export const defaultLocale: Locale = 'ar';

export const locales: Locale[] = ['ar', 'en'];

export const translations = {
  ar: {
    // Navigation
    home: 'الرئيسية',
    about: 'عن الدكتور',
    services: 'الخدمات',
    booking: 'حجز موعد',
    contact: 'تواصل معنا',
    blog: 'المدونة',
    patientPortal: 'بوابة المريضات',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    
    // Hero Section
    heroTitle: 'د. محمد عوض',
    heroSubtitle: 'استشاري النساء والتوليد والحقن المجهري وجراحات المناظير',
    heroDescription: 'نقدم أعلى معايير الرعاية الطبية للمرأة في مجالات النساء والتوليد، علاج العقم، والحقن المجهري، وجراحات المناظير المتقدمة',
    bookNow: 'احجز موعدك الآن',
    callNow: 'اتصل بنا',
    whatsapp: 'واتساب',
    
    // Statistics
    yearsExperience: 'سنوات الخبرة',
    successfulSurgeries: 'عملية ناجحة',
    ivfSuccessRate: 'نسبة نجاح الحقن المجهري',
    happyPatients: 'مريضة سعيدة',
    
    // Services
    servicesTitle: 'خدماتنا الطبية',
    servicesSubtitle: 'نقدم مجموعة شاملة من الخدمات الطبية المتخصصة',
    obgyn: 'النساء والتوليد',
    obgynDesc: 'رعاية شاملة للمرأة خلال فترة الحمل والولادة ومتابعة ما بعد الولادة',
    ivf: 'الحقن المجهري وأطفال الأنابيب',
    ivfDesc: 'أحدث تقنيات علاج العقم والإخصاب المساعد بنسب نجاح عالية',
    laparoscopy: 'جراحات المناظير',
    laparoscopyDesc: 'جراحات متقدمة بأقل تدخل جراحي وتعافي سريع',
    
    // Services Details
    pregnancyFollowup: 'متابعة الحمل',
    highRiskPregnancy: 'الحمل عالي الخطورة',
    naturalDelivery: 'الولادة الطبيعية',
    cesareanDelivery: 'الولادة القيصرية',
    postpartumCare: 'رعاية ما بعد الولادة',
    menopauseCare: 'رعاية سن اليأس',
    menstrualDisorders: 'اضطرابات الدورة الشهرية',
    pcos: 'تكيس المبايض',
    fibroids: 'الأورام الليفية',
    endometriosis: 'بطانة الرحم المهاجرة',
    
    icsi: 'الحقن المجهري',
    ivfTreatment: 'أطفال الأنابيب',
    iui: 'التلقيح الصناعي',
    ovulationTracking: 'متابعة التبويض',
    embryoFreezing: 'تجميد الأجنة',
    eggFreezing: 'تجميد البويضات',
    pgs: 'الفحص الجيني للأجنة',
    
    diagnosticHysteroscopy: 'منظار الرحم التشخيصي',
    operativeHysteroscopy: 'منظار الرحم العلاجي',
    diagnosticLaparoscopy: 'منظار البطن التشخيصي',
    fibroidRemoval: 'إزالة الألياف الرحمية',
    ovarianCystRemoval: 'استئصال أكياس المبيض',
    adhesionLysis: 'فك الالتصاقات',
    
    // About Doctor
    aboutTitle: 'عن الدكتور محمد عوض',
    qualifications: 'المؤهلات العلمية',
    experience: 'الخبرات المهنية',
    memberships: 'العضويات',
    certificates: 'الشهادات والاعتمادات',
    
    // Booking
    bookingTitle: 'حجز موعد',
    selectBranch: 'اختر الفرع',
    selectService: 'اختر الخدمة',
    selectDate: 'اختر التاريخ',
    selectTime: 'اختر الوقت',
    patientInfo: 'بيانات المريضة',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    email: 'البريد الإلكتروني',
    confirmBooking: 'تأكيد الحجز',
    bookingSuccess: 'تم الحجز بنجاح',
    
    // Patient Portal
    myProfile: 'ملفي الشخصي',
    myAppointments: 'مواعيدي',
    medicalRecords: 'السجل الطبي',
    pregnancyTracking: 'متابعة الحمل',
    ivfTracking: 'متابعة الحقن المجهري',
    labResults: 'نتائج التحاليل',
    prescriptions: 'الوصفات الطبية',
    messages: 'الرسائل',
    
    // Contact
    contactTitle: 'تواصل معنا',
    sendMessage: 'أرسل رسالة',
    yourMessage: 'رسالتك',
    messageSent: 'تم إرسال رسالتك بنجاح',
    
    // Common
    readMore: 'اقرأ المزيد',
    viewAll: 'عرض الكل',
    submit: 'إرسال',
    cancel: 'إلغاء',
    save: 'حفظ',
    delete: 'حذف',
    edit: 'تعديل',
    add: 'إضافة',
    search: 'بحث',
    filter: 'تصفية',
    loading: 'جاري التحميل...',
    noResults: 'لا توجد نتائج',
    success: 'نجاح',
    error: 'خطأ',
    warning: 'تحذير',
    
    // Success Stories
    successStories: 'قصص النجاح',
    testimonials: 'آراء المرضى',
    
    // FAQ
    faq: 'الأسئلة الشائعة',
    
    // Footer
    quickLinks: 'روابط سريعة',
    contactInfo: 'معلومات التواصل',
    workingHours: 'ساعات العمل',
    followUs: 'تابعونا',
    allRightsReserved: 'جميع الحقوق محفوظة',
    
    // Admin
    dashboard: 'لوحة التحكم',
    patients: 'المريضات',
    appointments: 'المواعيد',
    surgeries: 'العمليات',
    ivfCenter: 'مركز الحقن المجهري',
    content: 'المحتوى',
    reviews: 'التقييمات',
    settings: 'الإعدادات',
    reports: 'التقارير',
    staff: 'الفريق الطبي',
    branches: 'الفروع',
    payments: 'المدفوعات',
  },
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    services: 'Services',
    booking: 'Book Appointment',
    contact: 'Contact Us',
    blog: 'Blog',
    patientPortal: 'Patient Portal',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    
    // Hero Section
    heroTitle: 'Dr. Mohamed Awad',
    heroSubtitle: 'Consultant of Obstetrics, Gynecology, IVF & Laparoscopic Surgery',
    heroDescription: 'We provide the highest standards of medical care for women in obstetrics, gynecology, infertility treatment, IVF, and advanced laparoscopic surgery',
    bookNow: 'Book Your Appointment',
    callNow: 'Call Us',
    whatsapp: 'WhatsApp',
    
    // Statistics
    yearsExperience: 'Years of Experience',
    successfulSurgeries: 'Successful Surgeries',
    ivfSuccessRate: 'IVF Success Rate',
    happyPatients: 'Happy Patients',
    
    // Services
    servicesTitle: 'Our Medical Services',
    servicesSubtitle: 'We offer a comprehensive range of specialized medical services',
    obgyn: 'Obstetrics & Gynecology',
    obgynDesc: 'Comprehensive care for women during pregnancy, delivery, and postpartum',
    ivf: 'IVF & ICSI',
    ivfDesc: 'Latest infertility treatment technologies with high success rates',
    laparoscopy: 'Laparoscopic Surgery',
    laparoscopyDesc: 'Advanced minimally invasive surgery with quick recovery',
    
    // Services Details
    pregnancyFollowup: 'Pregnancy Follow-up',
    highRiskPregnancy: 'High-Risk Pregnancy',
    naturalDelivery: 'Natural Delivery',
    cesareanDelivery: 'Cesarean Delivery',
    postpartumCare: 'Postpartum Care',
    menopauseCare: 'Menopause Care',
    menstrualDisorders: 'Menstrual Disorders',
    pcos: 'PCOS',
    fibroids: 'Fibroids',
    endometriosis: 'Endometriosis',
    
    icsi: 'ICSI',
    ivfTreatment: 'IVF Treatment',
    iui: 'IUI',
    ovulationTracking: 'Ovulation Tracking',
    embryoFreezing: 'Embryo Freezing',
    eggFreezing: 'Egg Freezing',
    pgs: 'PGS Testing',
    
    diagnosticHysteroscopy: 'Diagnostic Hysteroscopy',
    operativeHysteroscopy: 'Operative Hysteroscopy',
    diagnosticLaparoscopy: 'Diagnostic Laparoscopy',
    fibroidRemoval: 'Fibroid Removal',
    ovarianCystRemoval: 'Ovarian Cyst Removal',
    adhesionLysis: 'Adhesion Lysis',
    
    // About Doctor
    aboutTitle: 'About Dr. Mohamed Awad',
    qualifications: 'Qualifications',
    experience: 'Experience',
    memberships: 'Memberships',
    certificates: 'Certificates',
    
    // Booking
    bookingTitle: 'Book Appointment',
    selectBranch: 'Select Branch',
    selectService: 'Select Service',
    selectDate: 'Select Date',
    selectTime: 'Select Time',
    patientInfo: 'Patient Information',
    fullName: 'Full Name',
    phone: 'Phone Number',
    email: 'Email',
    confirmBooking: 'Confirm Booking',
    bookingSuccess: 'Booking Successful',
    
    // Patient Portal
    myProfile: 'My Profile',
    myAppointments: 'My Appointments',
    medicalRecords: 'Medical Records',
    pregnancyTracking: 'Pregnancy Tracking',
    ivfTracking: 'IVF Tracking',
    labResults: 'Lab Results',
    prescriptions: 'Prescriptions',
    messages: 'Messages',
    
    // Contact
    contactTitle: 'Contact Us',
    sendMessage: 'Send Message',
    yourMessage: 'Your Message',
    messageSent: 'Message sent successfully',
    
    // Common
    readMore: 'Read More',
    viewAll: 'View All',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    filter: 'Filter',
    loading: 'Loading...',
    noResults: 'No results found',
    success: 'Success',
    error: 'Error',
    warning: 'Warning',
    
    // Success Stories
    successStories: 'Success Stories',
    testimonials: 'Testimonials',
    
    // FAQ
    faq: 'FAQ',
    
    // Footer
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Info',
    workingHours: 'Working Hours',
    followUs: 'Follow Us',
    allRightsReserved: 'All Rights Reserved',
    
    // Admin
    dashboard: 'Dashboard',
    patients: 'Patients',
    appointments: 'Appointments',
    surgeries: 'Surgeries',
    ivfCenter: 'IVF Center',
    content: 'Content',
    reviews: 'Reviews',
    settings: 'Settings',
    reports: 'Reports',
    staff: 'Staff',
    branches: 'Branches',
    payments: 'Payments',
  }
} as const;

export type TranslationKey = keyof typeof translations.ar;

export function t(key: TranslationKey, locale: Locale = 'ar'): string {
  return translations[locale][key] || key;
}
