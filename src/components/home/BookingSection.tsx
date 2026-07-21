'use client';

import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Phone, User, Mail, MessageSquare, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';

interface BookingSectionProps {
  locale?: 'ar' | 'en';
}

export function BookingSection({ locale = 'ar' }: BookingSectionProps) {
  const isRTL = locale === 'ar';
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const branches = isRTL ? [
    { value: 'dokki', label: 'فرع الدقي - القاهرة' },
    { value: 'maadi', label: 'فرع المعادي - القاهرة' },
    { value: 'alex', label: 'فرع الإسكندرية' },
  ] : [
    { value: 'dokki', label: 'Dokki Branch - Cairo' },
    { value: 'maadi', label: 'Maadi Branch - Cairo' },
    { value: 'alex', label: 'Alexandria Branch' },
  ];

  const services = isRTL ? [
    { value: 'consultation', label: 'كشف طبي' },
    { value: 'followup', label: 'متابعة' },
    { value: 'pregnancy', label: 'متابعة حمل' },
    { value: 'ivf', label: 'استشارة حقن مجهري' },
    { value: 'surgery', label: 'استشارة جراحية' },
  ] : [
    { value: 'consultation', label: 'Medical Consultation' },
    { value: 'followup', label: 'Follow-up' },
    { value: 'pregnancy', label: 'Pregnancy Follow-up' },
    { value: 'ivf', label: 'IVF Consultation' },
    { value: 'surgery', label: 'Surgical Consultation' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <section className="section-padding" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="container-custom">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="py-16">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                {isRTL ? 'تم استلام طلب الحجز بنجاح!' : 'Booking Request Received!'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                {isRTL
                  ? 'سيتواصل معك فريقنا خلال ساعات العمل لتأكيد موعدك.'
                  : 'Our team will contact you during working hours to confirm your appointment.'}
              </p>
              <Button variant="primary" onClick={() => setIsSuccess(false)}>
                {isRTL ? 'حجز موعد آخر' : 'Book Another Appointment'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info Section */}
          <div>
            <span className="inline-block text-medical-blue dark:text-light-gold font-semibold mb-4">
              {isRTL ? 'احجز موعدك' : 'Book Your Appointment'}
            </span>
            <h2 className="heading-primary mb-6">
              {isRTL ? 'نحن هنا لمساعدتك' : 'We Are Here to Help You'}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              {isRTL
                ? 'احجزي موعدك الآن واستمتعي برعاية طبية متميزة. فريقنا جاهز للرد على استفساراتك ومساعدتك في اختيار الموعد المناسب.'
                : 'Book your appointment now and enjoy exceptional medical care. Our team is ready to answer your questions and help you choose the right time.'}
            </p>

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-medical-blue/10 flex items-center justify-center">
                  <Phone size={24} className="text-medical-blue" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {isRTL ? 'اتصل بنا' : 'Call Us'}
                  </p>
                  <a href="tel:+201234567890" className="text-medical-blue">+20 123 456 7890</a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <MessageSquare size={24} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {isRTL ? 'واتساب' : 'WhatsApp'}
                  </p>
                  <a href="https://wa.me/201234567890" className="text-green-600">+20 123 456 7890</a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-light-gold/10 flex items-center justify-center">
                  <Clock size={24} className="text-light-gold" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {isRTL ? 'ساعات العمل' : 'Working Hours'}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {isRTL ? 'السبت - الخميس: 9 ص - 9 م' : 'Sat - Thu: 9 AM - 9 PM'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
                  <MapPin size={24} className="text-pink-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white">
                    {isRTL ? 'الموقع' : 'Location'}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {isRTL ? 'شارع التحرير، الدقي، الجيزة' : 'Tahrir St, Dokki, Giza'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <Card className="shadow-xl">
            <CardHeader>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                {isRTL ? 'نموذج الحجز السريع' : 'Quick Booking Form'}
              </h3>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label={isRTL ? 'الاسم الكامل' : 'Full Name'}
                  name="name"
                  placeholder={isRTL ? 'أدخلي اسمك الكامل' : 'Enter your full name'}
                  required
                  leftIcon={<User size={18} />}
                />

                <Input
                  label={isRTL ? 'رقم الهاتف' : 'Phone Number'}
                  name="phone"
                  type="tel"
                  placeholder={isRTL ? '01xxxxxxxxx' : '01xxxxxxxxx'}
                  required
                  leftIcon={<Phone size={18} />}
                />

                <Input
                  label={isRTL ? 'البريد الإلكتروني' : 'Email'}
                  name="email"
                  type="email"
                  placeholder={isRTL ? 'example@email.com' : 'example@email.com'}
                  leftIcon={<Mail size={18} />}
                />

                <Select
                  label={isRTL ? 'الفرع' : 'Branch'}
                  name="branch"
                  options={branches}
                  placeholder={isRTL ? 'اختاري الفرع' : 'Select branch'}
                  required
                />

                <Select
                  label={isRTL ? 'نوع الخدمة' : 'Service Type'}
                  name="service"
                  options={services}
                  placeholder={isRTL ? 'اختاري الخدمة' : 'Select service'}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label={isRTL ? 'التاريخ المفضل' : 'Preferred Date'}
                    name="date"
                    type="date"
                    required
                  />
                  <Input
                    label={isRTL ? 'الوقت المفضل' : 'Preferred Time'}
                    name="time"
                    type="time"
                  />
                </div>

                <Textarea
                  label={isRTL ? 'ملاحظات إضافية' : 'Additional Notes'}
                  name="notes"
                  rows={3}
                  placeholder={isRTL ? 'أي ملاحظات أو استفسارات...' : 'Any notes or questions...'}
                />

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  className="w-full"
                  isLoading={isSubmitting}
                  leftIcon={<Calendar size={20} />}
                >
                  {isRTL ? 'تأكيد الحجز' : 'Confirm Booking'}
                </Button>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  {isRTL
                    ? 'سيتم التواصل معك لتأكيد الموعد'
                    : 'We will contact you to confirm the appointment'}
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
