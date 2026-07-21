import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import Link from 'next/link';
import { 
  Award, 
  GraduationCap, 
  Building, 
  Globe,
  CheckCircle,
  Calendar,
  Users,
  Heart,
  Star
} from 'lucide-react';

const qualifications = [
  'بكالوريوس الطب والجراحة - جامعة القاهرة',
  'ماجستير أمراض النساء والتوليد - جامعة القاهرة',
  'دكتوراه أمراض النساء والتوليد - جامعة القاهرة',
  'زمالة الكلية الملكية البريطانية للنساء والتوليد (MRCOG)',
  'دبلوم الموجات فوق الصوتية في النساء والتوليد',
  'دبلوم جراحات المناظير المتقدمة',
];

const experience = [
  'استشاري النساء والتوليد بمستشفى القصر العيني',
  'استشاري الحقن المجهري بمركز الخصوبة الدولي',
  'استشاري جراحات المناظير بالمستشفيات الخاصة',
  'محاضر في الجمعية المصرية للخصوبة',
  'مدرب معتمد في جراحات المناظير',
];

const memberships = [
  'الجمعية الأوروبية للتناسل البشري والأجنة (ESHRE)',
  'الجمعية الأمريكية للطب التناسلي (ASRM)',
  'الكلية الملكية البريطانية للنساء والتوليد (RCOG)',
  'الجمعية المصرية لأمراض النساء والتوليد',
  'الجمعية المصرية للخصوبة',
  'الجمعية العربية للطب التناسلي',
];

const achievements = [
  { value: '20+', label: 'سنة خبرة' },
  { value: '15000+', label: 'عملية ناجحة' },
  { value: '70%', label: 'نسبة نجاح الحقن' },
  { value: '25000+', label: 'مريضة سعيدة' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen" dir="rtl">
      <Header locale="ar" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-medical">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                د. محمد عوض
              </h1>
              <p className="text-xl text-light-gold mb-4">
                استشاري النساء والتوليد والحقن المجهري وجراحات المناظير
              </p>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                خبرة تزيد عن 20 عاماً في مجال النساء والتوليد وعلاج العقم. حاصل على درجة الدكتوراه من جامعة القاهرة وزمالة الكلية الملكية البريطانية.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {achievements.map((item, index) => (
                  <div key={index} className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <div className="text-2xl md:text-3xl font-bold text-light-gold">{item.value}</div>
                    <div className="text-sm text-white/70">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden border-8 border-white/20 shadow-2xl">
                  <img 
                    src="/images/dr-mohamed-awad.jpg" 
                    alt="Dr. Mohamed Awad" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-light-gold text-white rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Star size={20} fill="white" />
                    <span className="font-bold">4.9</span>
                  </div>
                  <p className="text-sm">تقييم المرضى</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Qualifications */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-medical-blue/10 flex items-center justify-center">
                  <GraduationCap size={24} className="text-medical-blue" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  المؤهلات العلمية
                </h2>
              </div>
              <ul className="space-y-3">
                {qualifications.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-light-gold/10 flex items-center justify-center">
                  <Building size={24} className="text-light-gold" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  الخبرات المهنية
                </h2>
              </div>
              <ul className="space-y-3">
                {experience.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <Award size={20} className="text-light-gold flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-full bg-medical-blue/10 flex items-center justify-center mx-auto mb-4">
              <Globe size={32} className="text-medical-blue" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              العضويات الدولية والمحلية
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              عضوية فعالة في أهم الجمعيات الطبية العالمية والمحلية
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memberships.map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-medical-blue to-light-gold flex items-center justify-center text-white">
                  <Award size={20} />
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              لماذا تختارين د. محمد عوض؟
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: 'خبرة واسعة', desc: 'أكثر من 20 عاماً من الخبرة في المجال الطبي' },
              { icon: Users, title: 'فريق متكامل', desc: 'فريق طبي متخصص على أعلى مستوى' },
              { icon: Heart, title: 'رعاية شخصية', desc: 'متابعة شخصية لكل حالة بعناية فائقة' },
              { icon: Calendar, title: 'مواعيد مرنة', desc: 'مواعيد متاحة طوال أيام الأسبوع' },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
                <div className="w-16 h-16 rounded-full bg-medical-blue/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={28} className="text-medical-blue" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-medical">
        <div className="container-custom text-center text-white">
          <h2 className="text-3xl font-bold mb-4">احجزي موعدك الآن</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            نحن هنا لمساعدتك في رحلتك نحو الأمومة أو للعناية بصحتك النسائية
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 bg-light-gold text-white px-8 py-4 rounded-lg font-semibold hover:bg-light-gold-light transition-colors text-lg"
          >
            <Calendar size={20} />
            احجزي موعد
          </Link>
        </div>
      </section>

      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
