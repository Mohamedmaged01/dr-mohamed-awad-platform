'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Phone, MessageCircle, Play, Award, Users, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface HeroSectionProps {
  locale?: 'ar' | 'en';
}

export function HeroSection({ locale = 'ar' }: HeroSectionProps) {
  const isRTL = locale === 'ar';

  const stats = isRTL ? [
    { value: '20+', label: 'سنة خبرة', icon: Award },
    { value: '15000+', label: 'عملية ناجحة', icon: Heart },
    { value: '70%', label: 'نسبة نجاح الحقن', icon: Sparkles },
    { value: '25000+', label: 'مريضة سعيدة', icon: Users },
  ] : [
    { value: '20+', label: 'Years Experience', icon: Award },
    { value: '15000+', label: 'Successful Surgeries', icon: Heart },
    { value: '70%', label: 'IVF Success Rate', icon: Sparkles },
    { value: '25000+', label: 'Happy Patients', icon: Users },
  ];

  return (
    <section 
      className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-medical" />
      <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-light-gold/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-soft-pink/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles size={16} className="text-light-gold" />
              <span className="text-sm">
                {isRTL ? 'مرحباً بكِ في عيادة د. محمد عوض' : 'Welcome to Dr. Mohamed Awad Clinic'}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {isRTL ? (
                <>
                  <span className="text-light-gold">د. محمد عوض</span>
                  <br />
                  استشاري النساء والتوليد
                  <br />
                  والحقن المجهري
                </>
              ) : (
                <>
                  <span className="text-light-gold">Dr. Mohamed Awad</span>
                  <br />
                  Obstetrics, Gynecology
                  <br />
                  & IVF Consultant
                </>
              )}
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-xl">
              {isRTL
                ? 'نقدم أعلى معايير الرعاية الطبية للمرأة في مجالات النساء والتوليد، علاج العقم والحقن المجهري، وجراحات المناظير المتقدمة بأحدث التقنيات العالمية.'
                : 'We provide the highest standards of medical care for women in obstetrics, gynecology, infertility treatment, IVF, and advanced laparoscopic surgery using the latest global technologies.'}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/booking">
                <Button variant="gold" size="lg" leftIcon={<Calendar size={20} />}>
                  {isRTL ? 'احجز موعدك الآن' : 'Book Your Appointment'}
                </Button>
              </Link>
              <a href="tel:+201234567890">
                <Button variant="outline" size="lg" leftIcon={<Phone size={20} />} className="border-white/50 text-white hover:bg-white hover:text-medical-blue">
                  {isRTL ? 'اتصل بنا' : 'Call Us'}
                </Button>
              </a>
              <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="lg" leftIcon={<MessageCircle size={20} />} className="bg-green-500 text-white hover:bg-green-600 border-none">
                  {isRTL ? 'واتساب' : 'WhatsApp'}
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl"
                >
                  <stat.icon size={24} className="mx-auto mb-2 text-light-gold" />
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image/Video Section */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Image Circle */}
              <div className="absolute inset-8 rounded-full bg-white shadow-2xl overflow-hidden animate-pulse-glow border-4 border-white/50">
                <img 
                  src="/images/dr-mohamed-awad.jpg" 
                  alt={isRTL ? 'د. محمد عوض' : 'Dr. Mohamed Awad'} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute top-0 right-0 bg-white rounded-2xl shadow-xl p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Heart size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{isRTL ? 'معدل النجاح' : 'Success Rate'}</p>
                    <p className="text-sm text-green-600">70%+</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-10 left-0 bg-white rounded-2xl shadow-xl p-4 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Award size={20} className="text-medical-blue" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{isRTL ? 'خبرة' : 'Experience'}</p>
                    <p className="text-sm text-medical-blue">{isRTL ? '+20 سنة' : '20+ Years'}</p>
                  </div>
                </div>
              </div>

              {/* Video Play Button */}
              <button className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-light-gold rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform">
                <Play size={24} fill="white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}
