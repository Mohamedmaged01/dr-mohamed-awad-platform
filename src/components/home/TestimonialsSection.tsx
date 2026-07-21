'use client';

import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

interface TestimonialsSectionProps {
  locale?: 'ar' | 'en';
}

export function TestimonialsSection({ locale = 'ar' }: TestimonialsSectionProps) {
  const isRTL = locale === 'ar';
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = isRTL ? [
    {
      name: 'سارة أحمد',
      location: 'القاهرة',
      rating: 5,
      content: 'بعد سنوات من المحاولات، رزقني الله بتوأم بفضل الله ثم بفضل خبرة الدكتور محمد عوض. كان معنا في كل خطوة وأعطانا الأمل والثقة.',
      service: 'الحقن المجهري',
    },
    {
      name: 'منى خالد',
      location: 'الجيزة',
      rating: 5,
      content: 'تجربتي مع الدكتور محمد في متابعة الحمل كانت رائعة. المتابعة الدقيقة والاهتمام بكل التفاصيل جعلتني أشعر بالأمان.',
      service: 'متابعة الحمل',
    },
    {
      name: 'نورا محمد',
      location: 'الإسكندرية',
      rating: 5,
      content: 'أجريت عملية منظار رحم وكانت التجربة ممتازة. الدكتور شرح لي كل شيء بوضوح والتعافي كان سريعاً.',
      service: 'جراحات المناظير',
    },
    {
      name: 'هالة عبدالله',
      location: 'المنصورة',
      rating: 5,
      content: 'الحمد لله رزقت بطفلتي الأولى بعد علاج تكيس المبايض. الدكتور محمد طبيب ماهر وإنسان راقي.',
      service: 'علاج تكيس المبايض',
    },
    {
      name: 'ريم سعيد',
      location: 'طنطا',
      rating: 5,
      content: 'من أفضل أطباء النساء والتوليد. متابعة ممتازة، تعامل راقي، ونتائج مبهرة. أنصح به كل سيدة.',
      service: 'النساء والتوليد',
    },
  ] : [
    {
      name: 'Sarah Ahmed',
      location: 'Cairo',
      rating: 5,
      content: 'After years of trying, I was blessed with twins thanks to God and Dr. Mohamed Awad\'s expertise. He was with us every step and gave us hope and confidence.',
      service: 'IVF/ICSI',
    },
    {
      name: 'Mona Khaled',
      location: 'Giza',
      rating: 5,
      content: 'My experience with Dr. Mohamed in pregnancy follow-up was wonderful. The careful monitoring and attention to detail made me feel safe.',
      service: 'Pregnancy Care',
    },
    {
      name: 'Noura Mohamed',
      location: 'Alexandria',
      rating: 5,
      content: 'I had a hysteroscopy and the experience was excellent. The doctor explained everything clearly and recovery was quick.',
      service: 'Laparoscopic Surgery',
    },
    {
      name: 'Hala Abdullah',
      location: 'Mansoura',
      rating: 5,
      content: 'I was blessed with my first baby after PCOS treatment. Dr. Mohamed is a skilled doctor and a wonderful person.',
      service: 'PCOS Treatment',
    },
    {
      name: 'Reem Saeed',
      location: 'Tanta',
      rating: 5,
      content: 'One of the best OB/GYN doctors. Excellent follow-up, professional treatment, and amazing results. I recommend him to every woman.',
      service: 'Obstetrics & Gynecology',
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-gradient-to-br from-soft-pink to-white dark:from-gray-800 dark:to-gray-900" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-medical-blue dark:text-light-gold font-semibold mb-4">
            {isRTL ? 'آراء المريضات' : 'Patient Testimonials'}
          </span>
          <h2 className="heading-primary mb-6">
            {isRTL ? 'قصص نجاح ملهمة' : 'Inspiring Success Stories'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {isRTL
              ? 'آلاف السيدات حققن حلمهن بالأمومة وتغلبن على التحديات الصحية بفضل الله ثم بفضل خبرتنا ورعايتنا المتميزة.'
              : 'Thousands of women achieved their dream of motherhood and overcame health challenges with God\'s help and our expertise and exceptional care.'}
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={isRTL ? nextSlide : prevSlide}
            className="absolute top-1/2 -translate-y-1/2 -start-4 md:-start-12 z-10 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-medical-blue hover:bg-medical-blue hover:text-white transition-colors"
          >
            {isRTL ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
          </button>
          <button
            onClick={isRTL ? prevSlide : nextSlide}
            className="absolute top-1/2 -translate-y-1/2 -end-4 md:-end-12 z-10 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-medical-blue hover:bg-medical-blue hover:text-white transition-colors"
          >
            {isRTL ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
          </button>

          {/* Main Testimonial */}
          <Card className="overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <Quote size={48} className="text-medical-blue/20 mb-6" />
              
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                {testimonials[activeIndex].content}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-medical-blue to-light-gold flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[activeIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-white">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonials[activeIndex].location}
                    </p>
                  </div>
                </div>

                <div className="text-end">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-medical-blue dark:text-light-gold font-medium">
                    {testimonials[activeIndex].service}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex
                    ? 'bg-medical-blue w-8'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {[
            { value: '4.9', label: isRTL ? 'تقييم المرضى' : 'Patient Rating' },
            { value: '25000+', label: isRTL ? 'مريضة سعيدة' : 'Happy Patients' },
            { value: '98%', label: isRTL ? 'نسبة الرضا' : 'Satisfaction Rate' },
            { value: '5000+', label: isRTL ? 'قصة نجاح' : 'Success Stories' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
              <div className="text-3xl md:text-4xl font-bold text-medical-blue dark:text-light-gold mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
