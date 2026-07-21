'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  MessageCircle
} from 'lucide-react';

interface FooterProps {
  locale?: 'ar' | 'en';
}

export function Footer({ locale = 'ar' }: FooterProps) {
  const isRTL = locale === 'ar';
  const currentYear = new Date().getFullYear();

  const quickLinks = isRTL ? [
    { name: 'الرئيسية', href: '/' },
    { name: 'عن الدكتور', href: '/about' },
    { name: 'الخدمات', href: '/services' },
    { name: 'فيديوهات', href: '/videos' },
    { name: 'حجز موعد', href: '/booking' },
    { name: 'المدونة', href: '/blog' },
    { name: 'تواصل معنا', href: '/contact' },
  ] : [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Videos', href: '/videos' },
    { name: 'Book Appointment', href: '/booking' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const services = isRTL ? [
    { name: 'النساء والتوليد', href: '/services/obstetrics-gynecology' },
    { name: 'الحقن المجهري', href: '/services/ivf-icsi' },
    { name: 'جراحات المناظير', href: '/services/laparoscopy' },
    { name: 'متابعة الحمل', href: '/services/pregnancy-care' },
    { name: 'علاج العقم', href: '/services/infertility' },
  ] : [
    { name: 'Obstetrics & Gynecology', href: '/services/obstetrics-gynecology' },
    { name: 'IVF & ICSI', href: '/services/ivf-icsi' },
    { name: 'Laparoscopic Surgery', href: '/services/laparoscopy' },
    { name: 'Pregnancy Care', href: '/services/pregnancy-care' },
    { name: 'Infertility Treatment', href: '/services/infertility' },
  ];

  return (
    <footer className="bg-gray-900 text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full gradient-medical flex items-center justify-center text-white font-bold text-xl">
                م.ع
              </div>
              <div>
                <h3 className="font-bold text-lg">
                  {isRTL ? 'د. محمد عوض' : 'Dr. Mohamed Awad'}
                </h3>
                <p className="text-sm text-gray-400">
                  {isRTL ? 'استشاري النساء والتوليد' : 'OB/GYN Consultant'}
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {isRTL
                ? 'نقدم أعلى معايير الرعاية الطبية للمرأة في مجالات النساء والتوليد، علاج العقم، والحقن المجهري، وجراحات المناظير المتقدمة.'
                : 'We provide the highest standards of medical care for women in obstetrics, gynecology, infertility treatment, IVF, and advanced laparoscopic surgery.'}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-medical-blue transition-colors"
                aria-label="Facebook"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-medical-blue transition-colors"
                aria-label="Instagram"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-medical-blue transition-colors"
                aria-label="Twitter"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-medical-blue transition-colors"
                aria-label="YouTube"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-light-gold">
              {isRTL ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-light-gold">
              {isRTL ? 'خدماتنا' : 'Our Services'}
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-light-gold">
              {isRTL ? 'معلومات التواصل' : 'Contact Info'}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-light-gold flex-shrink-0 mt-1" />
                <span className="text-gray-400">
                  {isRTL
                    ? 'شارع التحرير، الدقي، الجيزة، مصر'
                    : 'Tahrir St, Dokki, Giza, Egypt'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-light-gold flex-shrink-0" />
                <a
                  href="tel:+201234567890"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  +20 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={20} className="text-light-gold flex-shrink-0" />
                <a
                  href="https://wa.me/201234567890"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {isRTL ? 'واتساب' : 'WhatsApp'}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-light-gold flex-shrink-0" />
                <a
                  href="mailto:info@dr-awad.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  info@dr-awad.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="text-light-gold flex-shrink-0 mt-1" />
                <div className="text-gray-400">
                  <p>{isRTL ? 'السبت - الخميس' : 'Sat - Thu'}</p>
                  <p>{isRTL ? '9 صباحاً - 9 مساءً' : '9 AM - 9 PM'}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} {isRTL ? 'د. محمد عوض. جميع الحقوق محفوظة.' : 'Dr. Mohamed Awad. All rights reserved.'}
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                {isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
