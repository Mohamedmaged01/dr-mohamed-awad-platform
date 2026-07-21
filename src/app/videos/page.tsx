import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import Link from 'next/link';
import { Play, Calendar, Eye, Clock } from 'lucide-react';

const videos = [
  {
    id: 'vtSX64QP7ts',
    title: 'معلومات مهمة عن الحقن المجهري',
    description: 'شرح تفصيلي عن عملية الحقن المجهري ومراحلها وأهم النصائح للنجاح',
    category: 'الحقن المجهري',
    duration: '10:25',
    views: '15K',
    date: '2024-01-15',
  },
  {
    id: 'y02Pagf4lZ0',
    title: 'متابعة الحمل - نصائح مهمة',
    description: 'كل ما تحتاجين معرفته عن متابعة الحمل والفحوصات الدورية المطلوبة',
    category: 'متابعة الحمل',
    duration: '08:30',
    views: '12K',
    date: '2024-01-10',
  },
  {
    id: 'ykDMhc2Ma-0',
    title: 'جراحات المناظير النسائية',
    description: 'شرح عن جراحات المناظير ومميزاتها وفترة التعافي المتوقعة',
    category: 'جراحات المناظير',
    duration: '12:15',
    views: '8K',
    date: '2024-01-05',
  },
  {
    id: 'ZcqhfPNRZS4',
    title: 'علاج تأخر الإنجاب',
    description: 'أسباب تأخر الإنجاب وطرق العلاج المتاحة ونسب النجاح',
    category: 'علاج العقم',
    duration: '15:40',
    views: '20K',
    date: '2024-01-01',
  },
];

const categories = ['الكل', 'الحقن المجهري', 'متابعة الحمل', 'جراحات المناظير', 'علاج العقم'];

export default function VideosPage() {
  return (
    <main className="min-h-screen" dir="rtl">
      <Header locale="ar" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 gradient-medical">
        <div className="container-custom text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6">
            <Play size={40} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">فيديوهات طبية</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            مجموعة من الفيديوهات التعليمية والتوعوية من د. محمد عوض حول أهم المواضيع الطبية في مجال النساء والتوليد والحقن المجهري
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-20 z-30">
        <div className="container-custom">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-5 py-2 rounded-full whitespace-nowrap transition-colors ${
                  index === 0
                    ? 'bg-medical-blue text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-medical-blue/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {videos.map((video) => (
              <article 
                key={video.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden card-hover group"
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                
                {/* Video Info */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-medical-blue/10 text-medical-blue rounded-full text-sm font-medium">
                      {video.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock size={14} />
                      {video.duration}
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                    {video.title}
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {video.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Eye size={14} />
                        {video.views} مشاهدة
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(video.date).toLocaleDateString('ar-EG')}
                      </span>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-medical-blue font-medium hover:underline flex items-center gap-1"
                    >
                      مشاهدة على يوتيوب
                      <Play size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-red-700">
        <div className="container-custom text-center text-white">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4">اشترك في قناتنا على يوتيوب</h2>
            <p className="text-white/80 text-lg mb-8">
              تابعونا للحصول على أحدث الفيديوهات التعليمية والنصائح الطبية المفيدة
            </p>
            <a
              href="https://www.youtube.com/@DrMohamedAwad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              اشترك الآن
            </a>
          </div>
        </div>
      </section>

      {/* More Videos Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              هل لديكِ سؤال؟
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              إذا كان لديكِ أي استفسار طبي، لا تترددي في التواصل معنا أو حجز موعد للاستشارة
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/booking"
              className="bg-medical-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-medical-blue-dark transition-colors"
            >
              احجزي موعد استشارة
            </Link>
            <a
              href="https://wa.me/201234567890"
              target="_blank"
              rel="noopener noreferrer"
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
