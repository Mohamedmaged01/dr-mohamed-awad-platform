import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, Clock } from 'lucide-react';

const articles = [
  {
    id: '1',
    title: 'كل ما تحتاجين معرفته عن الحقن المجهري',
    excerpt: 'الحقن المجهري (ICSI) هو أحد أكثر تقنيات الإخصاب المساعد تقدماً وفعالية. تعرفي على مراحل العملية ونسب النجاح والعوامل المؤثرة.',
    image: '/images/blog/ivf.jpg',
    category: 'الحقن المجهري',
    author: 'د. محمد عوض',
    date: '2024-01-15',
    readTime: '8 دقائق',
  },
  {
    id: '2',
    title: 'متابعة الحمل: دليلك الشامل للأشهر التسعة',
    excerpt: 'متابعة الحمل المنتظمة ضرورية لصحة الأم والجنين. تعرفي على الفحوصات المطلوبة في كل مرحلة ونصائح للحفاظ على حمل صحي.',
    image: '/images/blog/pregnancy.jpg',
    category: 'متابعة الحمل',
    author: 'د. محمد عوض',
    date: '2024-01-12',
    readTime: '10 دقائق',
  },
  {
    id: '3',
    title: 'جراحات المناظير النسائية: تقنية متقدمة بأقل تدخل',
    excerpt: 'جراحات المناظير توفر بديلاً آمناً وفعالاً للجراحات التقليدية. تعرفي على أنواعها ومميزاتها وفترة التعافي المتوقعة.',
    image: '/images/blog/laparoscopy.jpg',
    category: 'جراحات المناظير',
    author: 'د. محمد عوض',
    date: '2024-01-10',
    readTime: '6 دقائق',
  },
  {
    id: '4',
    title: 'تكيس المبايض: الأسباب والأعراض وطرق العلاج',
    excerpt: 'متلازمة تكيس المبايض من أكثر اضطرابات الغدد الصماء شيوعاً. تعرفي على أحدث طرق التشخيص والعلاج.',
    image: '/images/blog/pcos.jpg',
    category: 'أمراض النساء',
    author: 'د. محمد عوض',
    date: '2024-01-08',
    readTime: '7 دقائق',
  },
  {
    id: '5',
    title: 'الأورام الليفية الرحمية: كل ما تحتاجين معرفته',
    excerpt: 'الأورام الليفية شائعة ولكن معظمها حميد. تعرفي على الأعراض وخيارات العلاج المتاحة بما في ذلك العلاج بالمنظار.',
    image: '/images/blog/fibroids.jpg',
    category: 'أمراض النساء',
    author: 'د. محمد عوض',
    date: '2024-01-05',
    readTime: '8 دقائق',
  },
  {
    id: '6',
    title: 'تجميد البويضات: الحفاظ على الخصوبة للمستقبل',
    excerpt: 'تجميد البويضات خيار متاح للنساء اللواتي يرغبن في تأجيل الإنجاب. تعرفي على العملية والعمر المناسب ونسب النجاح.',
    image: '/images/blog/egg-freezing.jpg',
    category: 'الخصوبة',
    author: 'د. محمد عوض',
    date: '2024-01-02',
    readTime: '6 دقائق',
  },
];

const categories = [
  'الكل',
  'الحقن المجهري',
  'متابعة الحمل',
  'جراحات المناظير',
  'أمراض النساء',
  'الخصوبة',
];

export default function BlogPage() {
  return (
    <main className="min-h-screen" dir="rtl">
      <Header locale="ar" />
      
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-medical">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">المدونة الطبية</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            مقالات طبية موثوقة ونصائح صحية من د. محمد عوض
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-20 z-30">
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

      {/* Articles Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article 
                key={article.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden card-hover"
              >
                <div className="aspect-video bg-gradient-to-br from-medical-blue to-medical-blue-dark flex items-center justify-center">
                  <span className="text-6xl text-white/20">📄</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-medical-blue/10 text-medical-blue rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock size={14} />
                      {article.readTime}
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-3 line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <User size={14} />
                      {article.author}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar size={14} />
                      {new Date(article.date).toLocaleDateString('ar-EG')}
                    </div>
                  </div>
                  <Link
                    href={`/blog/${article.id}`}
                    className="mt-4 flex items-center gap-2 text-medical-blue font-medium hover:underline"
                  >
                    اقرأ المزيد
                    <ArrowLeft size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                السابق
              </button>
              <button className="px-4 py-2 bg-medical-blue text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">3</button>
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                التالي
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            اشتركي في نشرتنا البريدية
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
            احصلي على أحدث المقالات الطبية والنصائح الصحية مباشرة في بريدك الإلكتروني
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-medical-blue"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-medical-blue text-white rounded-lg font-semibold hover:bg-medical-blue-dark transition-colors"
            >
              اشتراك
            </button>
          </form>
        </div>
      </section>

      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
