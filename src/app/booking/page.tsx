'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone,
  User,
  Mail,
  CheckCircle,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

const branches = [
  { value: 'dokki', label: 'فرع الدقي - القاهرة', address: 'شارع التحرير، الدقي، الجيزة' },
  { value: 'maadi', label: 'فرع المعادي - القاهرة', address: 'شارع 9، المعادي، القاهرة' },
  { value: 'alex', label: 'فرع الإسكندرية', address: 'سان ستيفانو، الإسكندرية' },
];

const services = [
  { value: 'consultation', label: 'كشف طبي عام', price: 500 },
  { value: 'followup', label: 'متابعة', price: 300 },
  { value: 'pregnancy', label: 'متابعة حمل', price: 400 },
  { value: 'pregnancy-4d', label: 'متابعة حمل + سونار رباعي الأبعاد', price: 600 },
  { value: 'ivf-consultation', label: 'استشارة حقن مجهري', price: 700 },
  { value: 'surgery-consultation', label: 'استشارة جراحية', price: 600 },
  { value: 'online', label: 'استشارة أونلاين', price: 400 },
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30',
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    branch: '',
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const selectedService = services.find(s => s.value === formData.service);

  if (isSuccess) {
    return (
      <main className="min-h-screen" dir="rtl">
        <Header locale="ar" />
        <section className="pt-32 pb-16 min-h-[80vh] flex items-center">
          <div className="container-custom">
            <Card className="max-w-2xl mx-auto text-center">
              <CardContent className="py-16">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle size={56} className="text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  تم استلام طلب الحجز بنجاح!
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                  شكراً لك، سيتواصل معك فريقنا خلال ساعات العمل لتأكيد موعدك.
                </p>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 mb-8 text-start">
                  <h3 className="font-bold text-gray-800 dark:text-white mb-4">تفاصيل الحجز:</h3>
                  <div className="space-y-2 text-gray-600 dark:text-gray-400">
                    <p><strong>الفرع:</strong> {branches.find(b => b.value === formData.branch)?.label}</p>
                    <p><strong>الخدمة:</strong> {selectedService?.label}</p>
                    <p><strong>التاريخ:</strong> {formData.date}</p>
                    <p><strong>الوقت:</strong> {formData.time}</p>
                    <p><strong>الاسم:</strong> {formData.name}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    variant="primary" 
                    onClick={() => {
                      setIsSuccess(false);
                      setStep(1);
                      setFormData({
                        branch: '',
                        service: '',
                        date: '',
                        time: '',
                        name: '',
                        phone: '',
                        email: '',
                        notes: '',
                      });
                    }}
                  >
                    حجز موعد آخر
                  </Button>
                  <a href="/">
                    <Button variant="outline">
                      العودة للرئيسية
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <Footer locale="ar" />
        <WhatsAppButton />
      </main>
    );
  }

  return (
    <main className="min-h-screen" dir="rtl">
      <Header locale="ar" />
      
      {/* Hero */}
      <section className="pt-32 pb-8 gradient-medical">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">احجز موعدك</h1>
          <p className="text-xl text-white/80">
            احجزي موعدك بسهولة في خطوات بسيطة
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-white dark:bg-gray-800 shadow-sm sticky top-20 z-30">
        <div className="container-custom">
          <div className="flex justify-center items-center gap-4">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div 
                  className={`flex items-center gap-2 ${step >= s ? 'text-medical-blue' : 'text-gray-400'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= s ? 'bg-medical-blue text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > s ? <CheckCircle size={20} /> : s}
                  </div>
                  <span className="hidden sm:inline font-medium">
                    {s === 1 && 'الخدمة والموعد'}
                    {s === 2 && 'البيانات'}
                    {s === 3 && 'التأكيد'}
                  </span>
                </div>
                {s < 3 && (
                  <div className={`w-16 h-1 rounded ${step > s ? 'bg-medical-blue' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="container-custom">
          <Card className="max-w-3xl mx-auto shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Service & Time */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      اختاري الخدمة والموعد
                    </h2>

                    <Select
                      label="الفرع"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                      options={branches.map(b => ({ value: b.value, label: b.label }))}
                      placeholder="اختاري الفرع"
                      required
                    />

                    <Select
                      label="نوع الخدمة"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      options={services.map(s => ({ value: s.value, label: `${s.label} - ${s.price} جنيه` }))}
                      placeholder="اختاري الخدمة"
                      required
                    />

                    <Input
                      label="التاريخ"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />

                    {formData.date && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                          اختاري الوقت المناسب
                        </label>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setFormData({ ...formData, time })}
                              className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                                formData.time === time
                                  ? 'bg-medical-blue text-white'
                                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-medical-blue/10'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end pt-6">
                      <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        disabled={!formData.branch || !formData.service || !formData.date || !formData.time}
                        onClick={() => setStep(2)}
                        rightIcon={<ArrowLeft size={18} />}
                      >
                        التالي
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Personal Info */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      بياناتك الشخصية
                    </h2>

                    <Input
                      label="الاسم الكامل"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="أدخلي اسمك الكامل"
                      required
                      leftIcon={<User size={18} />}
                    />

                    <Input
                      label="رقم الهاتف"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="01xxxxxxxxx"
                      required
                      leftIcon={<Phone size={18} />}
                    />

                    <Input
                      label="البريد الإلكتروني (اختياري)"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      leftIcon={<Mail size={18} />}
                    />

                    <Textarea
                      label="ملاحظات إضافية (اختياري)"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="أي ملاحظات أو استفسارات تودين إضافتها..."
                    />

                    <div className="flex justify-between pt-6">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => setStep(1)}
                        leftIcon={<ArrowRight size={18} />}
                      >
                        السابق
                      </Button>
                      <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        disabled={!formData.name || !formData.phone}
                        onClick={() => setStep(3)}
                        rightIcon={<ArrowLeft size={18} />}
                      >
                        مراجعة الحجز
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Confirmation */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      تأكيد الحجز
                    </h2>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 space-y-4">
                      <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                        <MapPin size={20} className="text-medical-blue" />
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">
                            {branches.find(b => b.value === formData.branch)?.label}
                          </p>
                          <p className="text-sm text-gray-500">
                            {branches.find(b => b.value === formData.branch)?.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                        <Calendar size={20} className="text-medical-blue" />
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">
                            {formData.date}
                          </p>
                          <p className="text-sm text-gray-500">التاريخ المحدد</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                        <Clock size={20} className="text-medical-blue" />
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">
                            {formData.time}
                          </p>
                          <p className="text-sm text-gray-500">الوقت المحدد</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                        <User size={20} className="text-medical-blue" />
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">
                            {formData.name}
                          </p>
                          <p className="text-sm text-gray-500">{formData.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">
                            {selectedService?.label}
                          </p>
                          <p className="text-sm text-gray-500">الخدمة المطلوبة</p>
                        </div>
                        <div className="text-2xl font-bold text-medical-blue">
                          {selectedService?.price} جنيه
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-500 text-center">
                      بالضغط على &quot;تأكيد الحجز&quot; سيتم إرسال طلبك وسيتواصل معك فريقنا للتأكيد
                    </p>

                    <div className="flex justify-between pt-6">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => setStep(2)}
                        leftIcon={<ArrowRight size={18} />}
                      >
                        السابق
                      </Button>
                      <Button
                        type="submit"
                        variant="gold"
                        size="lg"
                        isLoading={isSubmitting}
                        leftIcon={<CheckCircle size={18} />}
                      >
                        تأكيد الحجز
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
