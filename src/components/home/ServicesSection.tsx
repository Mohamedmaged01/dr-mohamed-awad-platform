'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Baby, 
  Heart, 
  Microscope, 
  Stethoscope,
  ArrowLeft,
  ArrowRight,
  Syringe,
  Activity
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface ServicesSectionProps {
  locale?: 'ar' | 'en';
}

export function ServicesSection({ locale = 'ar' }: ServicesSectionProps) {
  const isRTL = locale === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const services = isRTL ? [
    {
      icon: Baby,
      title: 'النساء والتوليد',
      description: 'رعاية شاملة للمرأة خلال فترة الحمل والولادة ومتابعة ما بعد الولادة مع أحدث التقنيات الطبية.',
      features: ['متابعة الحمل', 'الولادة الطبيعية', 'الولادة القيصرية', 'الحمل عالي الخطورة'],
      href: '/services/obstetrics-gynecology',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Microscope,
      title: 'الحقن المجهري وأطفال الأنابيب',
      description: 'أحدث تقنيات علاج العقم والإخصاب المساعد بنسب نجاح عالية تصل إلى 70%.',
      features: ['الحقن المجهري ICSI', 'أطفال الأنابيب IVF', 'التلقيح الصناعي', 'تجميد الأجنة'],
      href: '/services/ivf-icsi',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Activity,
      title: 'جراحات المناظير',
      description: 'جراحات متقدمة بأقل تدخل جراحي وتعافي سريع باستخدام أحدث أجهزة المناظير.',
      features: ['منظار الرحم', 'منظار البطن', 'إزالة الألياف', 'علاج البطانة المهاجرة'],
      href: '/services/laparoscopy',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Stethoscope,
      title: 'علاج أمراض النساء',
      description: 'تشخيص وعلاج جميع أمراض النساء بأحدث الأساليب العلاجية والجراحية.',
      features: ['تكيس المبايض', 'الأورام الليفية', 'اضطرابات الدورة', 'سن اليأس'],
      href: '/services/gynecology',
      color: 'from-purple-500 to-violet-500',
    },
  ] : [
    {
      icon: Baby,
      title: 'Obstetrics & Gynecology',
      description: 'Comprehensive care for women during pregnancy and delivery with the latest medical technologies.',
      features: ['Pregnancy Follow-up', 'Natural Delivery', 'Cesarean Section', 'High-Risk Pregnancy'],
      href: '/services/obstetrics-gynecology',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Microscope,
      title: 'IVF & ICSI',
      description: 'Latest infertility treatment technologies with high success rates up to 70%.',
      features: ['ICSI', 'IVF', 'IUI', 'Embryo Freezing'],
      href: '/services/ivf-icsi',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Activity,
      title: 'Laparoscopic Surgery',
      description: 'Advanced minimally invasive surgery with quick recovery using the latest equipment.',
      features: ['Hysteroscopy', 'Laparoscopy', 'Fibroid Removal', 'Endometriosis Treatment'],
      href: '/services/laparoscopy',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Stethoscope,
      title: 'Gynecological Treatments',
      description: 'Diagnosis and treatment of all gynecological conditions with modern therapeutic approaches.',
      features: ['PCOS', 'Fibroids', 'Menstrual Disorders', 'Menopause'],
      href: '/services/gynecology',
      color: 'from-purple-500 to-violet-500',
    },
  ];

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-medical-blue dark:text-light-gold font-semibold mb-4">
            {isRTL ? 'خدماتنا الطبية' : 'Our Medical Services'}
          </span>
          <h2 className="heading-primary mb-6">
            {isRTL ? 'نقدم أفضل الخدمات الطبية المتخصصة' : 'We Provide The Best Medical Services'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {isRTL
              ? 'نقدم مجموعة شاملة من الخدمات الطبية المتخصصة في مجالات النساء والتوليد وعلاج العقم وجراحات المناظير بأحدث التقنيات العالمية.'
              : 'We offer a comprehensive range of specialized medical services in obstetrics, gynecology, infertility treatment, and laparoscopic surgery using the latest global technologies.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} hover className="group overflow-hidden">
              <CardContent className="p-0">
                {/* Icon Header */}
                <div className={`bg-gradient-to-r ${service.color} p-6`}>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                    <service.icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-blue" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Link */}
                  <Link href={service.href}>
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-medical-blue group-hover:text-white transition-all"
                      rightIcon={<ArrowIcon size={18} />}
                    >
                      {isRTL ? 'اعرف المزيد' : 'Learn More'}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="primary" size="lg" rightIcon={<ArrowIcon size={20} />}>
              {isRTL ? 'عرض جميع الخدمات' : 'View All Services'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
