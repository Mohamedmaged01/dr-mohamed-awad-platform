'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Phone, 
  Moon, 
  Sun, 
  Globe,
  Calendar,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface HeaderProps {
  locale?: 'ar' | 'en';
}

export function Header({ locale = 'ar' }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  const isRTL = locale === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const navigation = isRTL ? [
    { name: 'الرئيسية', href: '/' },
    { name: 'عن الدكتور', href: '/about' },
    { name: 'الخدمات', href: '/services' },
    { name: 'فيديوهات', href: '/videos' },
    { name: 'المدونة', href: '/blog' },
    { name: 'تواصل معنا', href: '/contact' },
  ] : [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Videos', href: '/videos' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      )}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Top Bar */}
      <div className="hidden md:block bg-medical-blue text-white py-2">
        <div className="container-custom flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+201234567890" className="flex items-center gap-2 hover:text-light-gold transition-colors">
              <Phone size={14} />
              <span>{isRTL ? '+20 123 456 7890' : '+20 123 456 7890'}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>{isRTL ? 'السبت - الخميس: 9 ص - 9 م' : 'Sat - Thu: 9 AM - 9 PM'}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-white shadow-md overflow-hidden bg-white">
              <img src="/images/dr-mohamed-awad.jpg" alt="Dr. Mohamed Awad" className="w-full h-full object-cover" />
            </div>
            <div className={cn(isScrolled ? 'text-gray-800 dark:text-white' : 'text-white')}>
              <h1 className="font-bold text-lg leading-tight">
                {isRTL ? 'د. محمد عوض' : 'Dr. Mohamed Awad'}
              </h1>
              <p className="text-xs opacity-80">
                {isRTL ? 'استشاري النساء والتوليد' : 'OB/GYN Consultant'}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-medium transition-colors relative py-2',
                  pathname === item.href
                    ? 'text-light-gold'
                    : isScrolled
                    ? 'text-gray-700 dark:text-gray-200 hover:text-medical-blue dark:hover:text-light-gold'
                    : 'text-white/90 hover:text-white'
                )}
              >
                {item.name}
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-light-gold rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={cn(
                'p-2 rounded-lg transition-colors',
                isScrolled
                  ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              )}
              aria-label={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            <Link href="/patient-portal">
              <Button variant="outline" size="sm" className={cn(
                !isScrolled && 'border-white/50 text-white hover:bg-white hover:text-medical-blue'
              )}>
                <User size={18} />
                {isRTL ? 'بوابة المريضات' : 'Patient Portal'}
              </Button>
            </Link>

            <Link href="/booking">
              <Button variant="gold" size="sm">
                <Calendar size={18} />
                {isRTL ? 'احجز موعد' : 'Book Now'}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg',
              isScrolled
                ? 'text-gray-600 dark:text-gray-300'
                : 'text-white'
            )}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800 shadow-lg">
          <div className="container-custom py-4">
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg font-medium transition-colors',
                    pathname === item.href
                      ? 'bg-medical-blue text-white'
                      : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <hr className="my-2 border-gray-200 dark:border-gray-700" />
              <Link
                href="/patient-portal"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg font-medium text-medical-blue dark:text-light-gold"
              >
                {isRTL ? 'بوابة المريضات' : 'Patient Portal'}
              </Link>
              <Link href="/booking" onClick={() => setIsMenuOpen(false)}>
                <Button variant="gold" className="w-full mt-2">
                  <Calendar size={18} />
                  {isRTL ? 'احجز موعد' : 'Book Now'}
                </Button>
              </Link>
              <div className="flex items-center justify-between mt-4 px-4">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                  <span>{isDark ? (isRTL ? 'الوضع النهاري' : 'Light Mode') : (isRTL ? 'الوضع الليلي' : 'Dark Mode')}</span>
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
