'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  MessageCircle,
  Send,
  CheckCircle
} from 'lucide-react';

const branches = [
  {
    name: 'فرع الدقي - القاهرة',
    address: 'شارع التحرير، الدقي، الجيزة',
    phone: '+20 123 456 7890',
    whatsapp: '+20 123 456 7890',
    email: 'dokki@dr-awad.com',
    hours: 'السبت - الخميس: 9 ص - 9 م',
    mapUrl: 'https://maps.google.com/?q=30.0444,31.2357',
  },
  {
    name: 'فرع المعادي - القاهرة',
    address: 'شارع 9، المعادي، القاهرة',
    phone: '+20 123 456 7891',
    whatsapp: '+20 123 456 7891',
    email: 'maadi@dr-awad.com',
    hours: 'السبت - الخميس: 10 ص - 8 م',
    mapUrl: 'https://maps.google.com/?q=29.9626,31.2497',
  },
  {
    name: 'فرع الإسكندرية',
    address: 'سان ستيفانو، الإسكندرية',
    phone: '+20 123 456 7892',
    whatsapp: '+20 123 456 7892',
    email: 'alex@dr-awad.com',
    hours: 'السبت - الأربعاء: 10 ص - 6 م',
    mapUrl: 'https://maps.google.com/?q=31.2435,29.9619',
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <main className="min-h-screen" dir="rtl">
      <Header locale="ar" />
      
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-medical">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">تواصل معنا</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتك ومساعدتك. تواصلي معنا عبر أي من الطرق التالية
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="shadow-xl">
              <CardContent className="p-8">
                {isSuccess ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle size={48} className="text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                      تم إرسال رسالتك بنجاح!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      شكراً لتواصلك معنا. سيقوم فريقنا بالرد عليك في أقرب وقت ممكن.
                    </p>
                    <Button variant="primary" onClick={() => setIsSuccess(false)}>
                      إرسال رسالة أخرى
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      أرسلي لنا رسالة
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <Input
                        label="الاسم الكامل"
                        name="name"
                        placeholder="أدخلي اسمك الكامل"
                        required
                      />
                      <div className="grid md:grid-cols-2 gap-5">
                        <Input
                          label="رقم الهاتف"
                          name="phone"
                          type="tel"
                          placeholder="01xxxxxxxxx"
                          required
                        />
                        <Input
                          label="البريد الإلكتروني"
                          name="email"
                          type="email"
                          placeholder="example@email.com"
                        />
                      </div>
                      <Input
                        label="الموضوع"
                        name="subject"
                        placeholder="موضوع الرسالة"
                        required
                      />
                      <Textarea
                        label="الرسالة"
                        name="message"
                        rows={5}
                        placeholder="اكتبي رسالتك هنا..."
                        required
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full"
                        isLoading={isSubmitting}
                        leftIcon={<Send size={18} />}
                      >
                        إرسال الرسالة
                      </Button>
                    </form>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                طرق التواصل السريع
              </h2>

              <div className="grid gap-4">
                <a
                  href="tel:+201234567890"
                  className="flex items-center gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-full bg-medical-blue/10 flex items-center justify-center">
                    <Phone size={24} className="text-medical-blue" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">اتصل بنا</p>
                    <p className="text-medical-blue">+20 123 456 7890</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/201234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                    <MessageCircle size={24} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">واتساب</p>
                    <p className="text-green-600">+20 123 456 7890</p>
                  </div>
                </a>

                <a
                  href="mailto:info@dr-awad.com"
                  className="flex items-center gap-4 p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-full bg-light-gold/10 flex items-center justify-center">
                    <Mail size={24} className="text-light-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">البريد الإلكتروني</p>
                    <p className="text-light-gold">info@dr-awad.com</p>
                  </div>
                </a>
              </div>

              <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Clock size={20} className="text-medical-blue" />
                  <h3 className="font-semibold text-gray-800 dark:text-white">ساعات العمل</h3>
                </div>
                <div className="space-y-2 text-gray-600 dark:text-gray-400">
                  <p>السبت - الخميس: 9 صباحاً - 9 مساءً</p>
                  <p>الجمعة: مغلق</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-12">
            فروعنا
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    {branch.name}
                  </h3>
                  <div className="space-y-3 text-gray-600 dark:text-gray-400">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-medical-blue flex-shrink-0 mt-1" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={18} className="text-medical-blue" />
                      <a href={`tel:${branch.phone}`} className="hover:text-medical-blue">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail size={18} className="text-medical-blue" />
                      <a href={`mailto:${branch.email}`} className="hover:text-medical-blue">
                        {branch.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={18} className="text-medical-blue" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 bg-medical-blue text-white rounded-lg hover:bg-medical-blue-dark transition-colors"
                    >
                      الخريطة
                    </a>
                    <a
                      href={`https://wa.me/${branch.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                    >
                      واتساب
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
