'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { 
  User, 
  Calendar, 
  FileText, 
  Baby,
  Microscope,
  MessageSquare,
  Bell,
  Settings,
  Lock,
  Mail,
  Phone,
  LogIn
} from 'lucide-react';

export default function PatientPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  // Demo: Login form
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen" dir="rtl">
        <Header locale="ar" />
        
        <section className="pt-32 pb-16 min-h-[80vh] flex items-center gradient-soft">
          <div className="container-custom">
            <div className="max-w-md mx-auto">
              <Card className="shadow-xl">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-medical flex items-center justify-center">
                      <User size={40} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      بوابة المريضات
                    </h1>
                    <p className="text-gray-500">
                      {showLogin ? 'تسجيل الدخول للوصول لملفك الطبي' : 'إنشاء حساب جديد'}
                    </p>
                  </div>

                  <div className="flex rounded-lg border border-gray-200 dark:border-gray-700 mb-6 overflow-hidden">
                    <button 
                      onClick={() => setShowLogin(true)}
                      className={`flex-1 py-2 text-sm font-medium ${showLogin ? 'bg-medical-blue text-white' : ''}`}
                    >
                      تسجيل الدخول
                    </button>
                    <button 
                      onClick={() => setShowLogin(false)}
                      className={`flex-1 py-2 text-sm font-medium ${!showLogin ? 'bg-medical-blue text-white' : ''}`}
                    >
                      حساب جديد
                    </button>
                  </div>

                  {showLogin ? (
                    <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-5">
                      <Input
                        label="البريد الإلكتروني أو رقم الهاتف"
                        name="email"
                        placeholder="example@email.com"
                        required
                        leftIcon={<Mail size={18} />}
                      />
                      <Input
                        label="كلمة المرور"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        leftIcon={<Lock size={18} />}
                      />
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="rounded" />
                          <span className="text-gray-600 dark:text-gray-400">تذكرني</span>
                        </label>
                        <a href="#" className="text-sm text-medical-blue hover:underline">
                          نسيت كلمة المرور؟
                        </a>
                      </div>
                      <Button type="submit" variant="primary" size="lg" className="w-full" leftIcon={<LogIn size={18} />}>
                        تسجيل الدخول
                      </Button>
                    </form>
                  ) : (
                    <form className="space-y-5">
                      <Input
                        label="الاسم الكامل"
                        name="name"
                        placeholder="أدخلي اسمك"
                        required
                        leftIcon={<User size={18} />}
                      />
                      <Input
                        label="رقم الهاتف"
                        name="phone"
                        type="tel"
                        placeholder="01xxxxxxxxx"
                        required
                        leftIcon={<Phone size={18} />}
                      />
                      <Input
                        label="البريد الإلكتروني"
                        name="email"
                        type="email"
                        placeholder="example@email.com"
                        required
                        leftIcon={<Mail size={18} />}
                      />
                      <Input
                        label="كلمة المرور"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        leftIcon={<Lock size={18} />}
                      />
                      <Input
                        label="رقم الملف (إن وجد)"
                        name="fileNumber"
                        placeholder="P2024XXXXX"
                        leftIcon={<FileText size={18} />}
                      />
                      <Button type="submit" variant="primary" size="lg" className="w-full">
                        إنشاء حساب
                      </Button>
                    </form>
                  )}

                  <p className="text-center text-sm text-gray-500 mt-6">
                    بالتسجيل، أوافق على{' '}
                    <a href="/terms" className="text-medical-blue hover:underline">الشروط والأحكام</a>
                    {' '}و{' '}
                    <a href="/privacy" className="text-medical-blue hover:underline">سياسة الخصوصية</a>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Footer locale="ar" />
        <WhatsAppButton />
      </main>
    );
  }

  // Demo: Patient Dashboard
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900" dir="rtl">
      <Header locale="ar" />
      
      <section className="pt-32 pb-16">
        <div className="container-custom">
          {/* Welcome */}
          <div className="bg-gradient-to-r from-medical-blue to-medical-blue-dark rounded-2xl p-8 text-white mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                س
              </div>
              <div>
                <h1 className="text-2xl font-bold">مرحباً سارة</h1>
                <p className="text-white/80">آخر زيارة: 15 يناير 2024</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'حجز موعد', icon: Calendar, href: '/booking', color: 'bg-blue-500' },
              { label: 'السجل الطبي', icon: FileText, href: '#records', color: 'bg-green-500' },
              { label: 'متابعة الحمل', icon: Baby, href: '#pregnancy', color: 'bg-pink-500' },
              { label: 'رسالة للطبيب', icon: MessageSquare, href: '#messages', color: 'bg-purple-500' },
            ].map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col items-center gap-3"
              >
                <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center`}>
                  <action.icon size={24} className="text-white" />
                </div>
                <span className="font-medium text-gray-800 dark:text-white">{action.label}</span>
              </a>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Appointments */}
              <Card>
                <CardHeader className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-800 dark:text-white">المواعيد القادمة</h2>
                  <Link href="/booking" className="text-medical-blue text-sm hover:underline">
                    حجز جديد
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { date: '20 يناير 2024', time: '10:00 ص', service: 'متابعة حمل', branch: 'فرع الدقي' },
                      { date: '27 يناير 2024', time: '11:30 ص', service: 'سونار 4D', branch: 'فرع الدقي' },
                    ].map((appointment, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-medical-blue/10 flex items-center justify-center">
                            <Calendar size={24} className="text-medical-blue" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white">{appointment.service}</p>
                            <p className="text-sm text-gray-500">{appointment.branch}</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-gray-800 dark:text-white">{appointment.date}</p>
                          <p className="text-sm text-gray-500">{appointment.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pregnancy Tracking (Demo) */}
              <Card>
                <CardHeader className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-800 dark:text-white">متابعة الحمل</h2>
                  <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">الأسبوع 24</span>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-pink-100 flex items-center justify-center">
                      <Baby size={64} className="text-pink-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">طفلك الآن بحجم ثمرة الذرة!</h3>
                    <p className="text-gray-500">الوزن التقريبي: 600 جرام</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      <p className="text-2xl font-bold text-medical-blue">24</p>
                      <p className="text-xs text-gray-500">أسبوع</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      <p className="text-2xl font-bold text-pink-500">112</p>
                      <p className="text-xs text-gray-500">يوم متبقي</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                      <p className="text-2xl font-bold text-green-500">60%</p>
                      <p className="text-xs text-gray-500">اكتمل</p>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full w-3/5 bg-gradient-to-r from-pink-500 to-medical-blue rounded-full" />
                  </div>
                </CardContent>
              </Card>

              {/* Medical Records */}
              <Card>
                <CardHeader>
                  <h2 className="text-lg font-bold text-gray-800 dark:text-white">السجل الطبي</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { type: 'تحاليل', name: 'تحليل CBC', date: '10 يناير 2024' },
                      { type: 'سونار', name: 'سونار الأسبوع 20', date: '5 يناير 2024' },
                      { type: 'وصفة', name: 'فيتامينات الحمل', date: '1 يناير 2024' },
                      { type: 'تقرير', name: 'تقرير المتابعة', date: '25 ديسمبر 2023' },
                    ].map((record, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <FileText size={20} className="text-medical-blue" />
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white">{record.name}</p>
                            <p className="text-xs text-gray-500">{record.type} - {record.date}</p>
                          </div>
                        </div>
                        <button className="text-medical-blue text-sm hover:underline">عرض</button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-medical-blue/10 flex items-center justify-center text-3xl font-bold text-medical-blue">
                      س
                    </div>
                    <h3 className="font-bold text-gray-800 dark:text-white">سارة أحمد</h3>
                    <p className="text-sm text-gray-500 mb-4">رقم الملف: P2024001</p>
                    <div className="text-left space-y-2 text-sm">
                      <p className="text-gray-600 dark:text-gray-400">📱 01012345678</p>
                      <p className="text-gray-600 dark:text-gray-400">✉️ sara@email.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card>
                <CardHeader>
                  <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                    <Bell size={18} />
                    الإشعارات
                  </h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-gray-700 dark:text-gray-300">تذكير: موعدك غداً الساعة 10 صباحاً</p>
                      <p className="text-xs text-gray-500 mt-1">منذ ساعة</p>
                    </div>
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-gray-700 dark:text-gray-300">نتائج تحاليلك جاهزة للمراجعة</p>
                      <p className="text-xs text-gray-500 mt-1">منذ 3 ساعات</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                      <Settings size={18} className="text-gray-500" />
                      <span className="text-gray-700 dark:text-gray-300">إعدادات الحساب</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
                      <Lock size={18} className="text-gray-500" />
                      <span className="text-gray-700 dark:text-gray-300">تغيير كلمة المرور</span>
                    </a>
                    <button 
                      onClick={() => setIsLoggedIn(false)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-500"
                    >
                      <LogIn size={18} />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
