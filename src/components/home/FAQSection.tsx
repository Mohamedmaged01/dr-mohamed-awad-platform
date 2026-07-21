'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FAQSectionProps {
  locale?: 'ar' | 'en';
}

export function FAQSection({ locale = 'ar' }: FAQSectionProps) {
  const isRTL = locale === 'ar';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = isRTL ? [
    {
      question: 'ما هي نسبة نجاح الحقن المجهري لديكم؟',
      answer: 'تصل نسب النجاح لدينا إلى 70% وهي من أعلى النسب في المنطقة. تعتمد النسبة على عدة عوامل منها: عمر الزوجة، جودة البويضات والحيوانات المنوية، وسبب العقم. نقوم بتقييم كل حالة بشكل فردي لتحديد أفضل خطة علاجية.',
    },
    {
      question: 'كم تستغرق دورة الحقن المجهري؟',
      answer: 'تستغرق دورة الحقن المجهري الكاملة من 4 إلى 6 أسابيع تقريباً. تبدأ بالتحضير والفحوصات، ثم تنشيط المبايض لمدة 10-14 يوماً، يليها سحب البويضات وعملية الحقن في المختبر، ثم زرع الأجنة وانتظار نتيجة تحليل الحمل.',
    },
    {
      question: 'هل جراحات المناظير آمنة؟',
      answer: 'نعم، جراحات المناظير تعتبر من أكثر الجراحات أماناً. نستخدم أحدث الأجهزة العالمية وتتميز بشقوق صغيرة جداً (5-10 ملم)، ألم أقل بعد العملية، تعافي سريع، وإقامة قصيرة بالمستشفى. معظم المريضات يعدن لنشاطهن الطبيعي خلال أيام قليلة.',
    },
    {
      question: 'ما هي خطوات متابعة الحمل لديكم؟',
      answer: 'نقدم برنامج متابعة حمل شامل يتضمن: زيارات دورية شهرية (وأكثر في الأشهر الأخيرة)، سونار دوري لمتابعة نمو الجنين، تحاليل دورية للاطمئنان على صحة الأم والجنين، متابعة خاصة للحمل عالي الخطورة، ونصائح غذائية وصحية مستمرة.',
    },
    {
      question: 'هل تقدمون استشارات عن بعد؟',
      answer: 'نعم، نقدم خدمة الاستشارات الإلكترونية عبر مكالمات الفيديو للحالات التي لا تستدعي فحصاً سريرياً. يمكنك حجز موعد استشارة عن بعد من خلال الموقع أو التواصل معنا عبر الواتساب.',
    },
    {
      question: 'كيف يمكنني حجز موعد؟',
      answer: 'يمكنك حجز موعدك بسهولة عبر: نموذج الحجز على الموقع، الاتصال بنا على أرقام العيادة، التواصل عبر الواتساب، أو الحضور شخصياً لأحد فروعنا. سيتم التأكيد معك على الموعد المناسب.',
    },
  ] : [
    {
      question: 'What is your IVF/ICSI success rate?',
      answer: 'Our success rates reach up to 70%, among the highest in the region. The rate depends on several factors including: wife\'s age, egg and sperm quality, and cause of infertility. We evaluate each case individually to determine the best treatment plan.',
    },
    {
      question: 'How long does an IVF cycle take?',
      answer: 'A complete IVF cycle takes approximately 4 to 6 weeks. It starts with preparation and tests, then ovarian stimulation for 10-14 days, followed by egg retrieval and laboratory fertilization, then embryo transfer and waiting for the pregnancy test result.',
    },
    {
      question: 'Is laparoscopic surgery safe?',
      answer: 'Yes, laparoscopic surgery is considered one of the safest surgeries. We use the latest global equipment. It features very small incisions (5-10 mm), less post-operative pain, quick recovery, and short hospital stay. Most patients return to normal activity within a few days.',
    },
    {
      question: 'What are your pregnancy follow-up steps?',
      answer: 'We offer a comprehensive pregnancy follow-up program including: regular monthly visits (more frequent in later months), regular ultrasound to monitor fetal growth, periodic tests to check mother and baby health, special high-risk pregnancy follow-up, and ongoing nutritional and health advice.',
    },
    {
      question: 'Do you offer remote consultations?',
      answer: 'Yes, we offer teleconsultation services via video calls for cases that don\'t require clinical examination. You can book a remote consultation through the website or contact us via WhatsApp.',
    },
    {
      question: 'How can I book an appointment?',
      answer: 'You can easily book your appointment through: the booking form on the website, calling us at the clinic numbers, contacting us via WhatsApp, or visiting one of our branches in person. We will confirm the suitable appointment with you.',
    },
  ];

  return (
    <section className="section-padding" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-medical-blue dark:text-light-gold font-semibold mb-4">
            {isRTL ? 'الأسئلة الشائعة' : 'FAQ'}
          </span>
          <h2 className="heading-primary mb-6">
            {isRTL ? 'أسئلة متكررة' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {isRTL
              ? 'إجابات على أكثر الأسئلة شيوعاً حول خدماتنا وعلاجاتنا'
              : 'Answers to the most common questions about our services and treatments'}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                'bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-all duration-300',
                openIndex === index && 'ring-2 ring-medical-blue'
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-start"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                    openIndex === index 
                      ? 'bg-medical-blue text-white' 
                      : 'bg-gray-100 dark:bg-gray-700 text-medical-blue'
                  )}>
                    <HelpCircle size={20} />
                  </div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  size={24}
                  className={cn(
                    'text-gray-400 transition-transform duration-300 flex-shrink-0',
                    openIndex === index && 'rotate-180 text-medical-blue'
                  )}
                />
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                )}
              >
                <div className="px-6 pb-6 pt-0">
                  <div className="ps-14">
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {isRTL ? 'لم تجدي إجابة سؤالك؟' : "Didn't find your answer?"}
          </p>
          <a
            href="https://wa.me/201234567890"
            className="inline-flex items-center gap-2 text-medical-blue dark:text-light-gold font-semibold hover:underline"
          >
            {isRTL ? 'تواصلي معنا عبر الواتساب' : 'Contact us via WhatsApp'}
          </a>
        </div>
      </div>
    </section>
  );
}
