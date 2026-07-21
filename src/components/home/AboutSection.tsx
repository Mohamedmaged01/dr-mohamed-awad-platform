'use client';

import React from 'react';
import Link from 'next/link';
import { Award, GraduationCap, Building, Globe, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AboutSectionProps {
  locale?: 'ar' | 'en';
}

export function AboutSection({ locale = 'ar' }: AboutSectionProps) {
  const isRTL = locale === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const achievements = isRTL ? [
    { icon: GraduationCap, label: 'دكتوراه النساء والتوليد', desc: 'جامعة القاهرة' },
    { icon: Award, label: 'زمالة الكلية الملكية', desc: 'MRCOG - بريطانيا' },
    { icon: Building, label: 'استشاري بالمستشفيات الكبرى', desc: 'أكثر من 20 عاماً' },
    { icon: Globe, label: 'عضو الجمعيات الدولية', desc: 'ESHRE - ASRM' },
  ] : [
    { icon: GraduationCap, label: 'PhD in OB/GYN', desc: 'Cairo University' },
    { icon: Award, label: 'Royal College Fellowship', desc: 'MRCOG - UK' },
    { icon: Building, label: 'Major Hospitals Consultant', desc: '20+ Years' },
    { icon: Globe, label: 'International Memberships', desc: 'ESHRE - ASRM' },
  ];

  const highlights = isRTL ? [
    'أكثر من 15,000 عملية جراحية ناجحة',
    'نسب نجاح مرتفعة في الحقن المجهري تصل إلى 70%',
    'أحدث أجهزة المناظير والسونار رباعي الأبعاد',
    'فريق طبي متكامل على أعلى مستوى',
    'متابعة شخصية لكل حالة',
    'بيئة طبية مريحة وآمنة',
  ] : [
    'Over 15,000 successful surgeries',
    'High IVF success rates up to 70%',
    'Latest laparoscopy and 4D ultrasound equipment',
    'Top-tier integrated medical team',
    'Personalized follow-up for each case',
    'Comfortable and safe medical environment',
  ];

  return (
    <section className="section-padding" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/images/dr-mohamed-awad.jpg" 
                alt={isRTL ? 'د. محمد عوض' : 'Dr. Mohamed Awad'} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-medical-blue/80 via-transparent to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-1">
                    {isRTL ? 'د. محمد عوض' : 'Dr. Mohamed Awad'}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {isRTL ? 'استشاري النساء والتوليد والحقن المجهري' : 'OB/GYN & IVF Consultant'}
                  </p>
                </div>
              </div>
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-6 -left-6 bg-light-gold text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl font-bold">20+</div>
              <div className="text-sm">
                {isRTL ? 'سنة خبرة' : 'Years Experience'}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-soft-pink rounded-full -z-10" />
            <div className="absolute -bottom-8 right-1/4 w-16 h-16 bg-medical-blue/20 rounded-full -z-10" />
          </div>

          {/* Content Section */}
          <div>
            <span className="inline-block text-medical-blue dark:text-light-gold font-semibold mb-4">
              {isRTL ? 'عن الدكتور' : 'About Doctor'}
            </span>
            <h2 className="heading-primary mb-6">
              {isRTL ? 'د. محمد عوض' : 'Dr. Mohamed Awad'}
            </h2>
            <p className="text-xl text-medical-blue dark:text-light-gold font-medium mb-4">
              {isRTL 
                ? 'استشاري النساء والتوليد والحقن المجهري وجراحات المناظير' 
                : 'Consultant of Obstetrics, Gynecology, IVF & Laparoscopic Surgery'}
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              {isRTL
                ? 'يتمتع الدكتور محمد عوض بخبرة تزيد عن 20 عاماً في مجال النساء والتوليد وعلاج العقم. حاصل على درجة الدكتوراه من جامعة القاهرة وزمالة الكلية الملكية البريطانية، ويعتمد في علاجاته على أحدث التقنيات العالمية والبروتوكولات العلاجية المتطورة.'
                : 'Dr. Mohamed Awad has over 20 years of experience in obstetrics, gynecology, and infertility treatment. He holds a PhD from Cairo University and MRCOG fellowship from the UK, utilizing the latest global technologies and advanced treatment protocols.'}
            </p>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {achievements.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                >
                  <div className="w-12 h-12 rounded-lg bg-medical-blue/10 flex items-center justify-center">
                    <item.icon size={24} className="text-medical-blue" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white text-sm">{item.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="space-y-3 mb-8">
              {highlights.slice(0, 4).map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link href="/about">
              <Button variant="primary" size="lg" rightIcon={<ArrowIcon size={20} />}>
                {isRTL ? 'تعرف على المزيد' : 'Learn More'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
