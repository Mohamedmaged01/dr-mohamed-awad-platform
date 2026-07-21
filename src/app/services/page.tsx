import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import Link from 'next/link';
import { 
  Baby, 
  Microscope, 
  Activity, 
  Stethoscope,
  Heart,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    id: 'obstetrics-gynecology',
    icon: Baby,
    title: 'النساء والتوليد',
    image: '/images/services/obstetrics.jpg',
    description: 'رعاية شاملة للمرأة خلال فترة الحمل والولادة ومتابعة ما بعد الولادة مع أحدث التقنيات الطبية والمعدات المتطورة.',
    features: [
      'متابعة الحمل الدورية',
      'الحمل عالي الخطورة',
      'الولادة الطبيعية',
      'الولادة القيصرية',
      'متابعة ما بعد الولادة',
      'متابعة سن اليأس',
      'علاج اضطرابات الدورة الشهرية',
    ],
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'ivf-icsi',
    icon: Microscope,
    title: 'الحقن المجهري وأطفال الأنابيب',
    image: '/images/services/ivf.jpg',
    description: 'أحدث تقنيات علاج العقم والإخصاب المساعد بنسب نجاح عالية تصل إلى 70%، مع متابعة دقيقة لكل مرحلة من مراحل العلاج.',
    features: [
      'الحقن المجهري (ICSI)',
      'أطفال الأنابيب (IVF)',
      'التلقيح الصناعي (IUI)',
      'متابعة التبويض',
      'تجميد الأجنة',
      'تجميد البويضات',
      'الفحوصات الوراثية للأجنة (PGS)',
      'برامج علاج العقم المتكاملة',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'laparoscopy',
    icon: Activity,
    title: 'جراحات المناظير',
    image: '/images/services/laparoscopy.jpg',
    description: 'جراحات متقدمة بأقل تدخل جراحي وتعافي سريع باستخدام أحدث أجهزة المناظير الألمانية والسويسرية.',
    features: [
      'منظار الرحم التشخيصي',
      'منظار الرحم العلاجي',
      'منظار البطن النسائي',
      'إزالة الألياف الرحمية',
      'استئصال أكياس المبيض',
      'علاج بطانة الرحم المهاجرة',
      'فك الالتصاقات',
      'الجراحات المحافظة على الخصوبة',
    ],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'gynecology',
    icon: Stethoscope,
    title: 'علاج أمراض النساء',
    image: '/images/services/gynecology.jpg',
    description: 'تشخيص وعلاج جميع أمراض النساء بأحدث الأساليب العلاجية والجراحية مع متابعة دورية لكل حالة.',
    features: [
      'تكيس المبايض',
      'الأورام الليفية الرحمية',
      'اضطرابات الدورة الشهرية',
      'بطانة الرحم المهاجرة',
      'التهابات الجهاز التناسلي',
      'أكياس المبيض',
      'متلازمة ما قبل الحيض',
      'مشاكل سن اليأس',
    ],
    color: 'from-purple-500 to-violet-500',
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen" dir="rtl">
      <Header locale="ar" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-medical">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">خدماتنا الطبية</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            نقدم مجموعة شاملة من الخدمات الطبية المتخصصة في مجالات النساء والتوليد وعلاج العقم وجراحات المناظير
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6`}>
                    <service.icon size={32} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/booking"
                    className="inline-flex items-center gap-2 bg-medical-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-medical-blue-dark transition-colors"
                  >
                    احجزي موعد الآن
                    <ArrowLeft size={18} />
                  </Link>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className={`relative aspect-square rounded-3xl overflow-hidden shadow-2xl`}>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`} />
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                      <service.icon size={32} className="text-medical-blue" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom text-center">
          <Heart size={48} className="mx-auto text-pink-500 mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            هل لديكِ استفسار؟
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            فريقنا الطبي جاهز للرد على جميع استفساراتك ومساعدتك في اختيار العلاج المناسب
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="bg-medical-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-medical-blue-dark transition-colors"
            >
              احجزي موعد
            </Link>
            <a
              href="https://wa.me/201234567890"
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              تواصلي عبر واتساب
            </a>
          </div>
        </div>
      </section>

      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
