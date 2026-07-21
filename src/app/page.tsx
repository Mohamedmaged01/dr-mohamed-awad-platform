import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { AboutSection } from '@/components/home/AboutSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { BookingSection } from '@/components/home/BookingSection';
import { FAQSection } from '@/components/home/FAQSection';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header locale="ar" />
      <HeroSection locale="ar" />
      <ServicesSection locale="ar" />
      <AboutSection locale="ar" />
      <TestimonialsSection locale="ar" />
      <BookingSection locale="ar" />
      <FAQSection locale="ar" />
      <Footer locale="ar" />
      <WhatsAppButton />
    </main>
  );
}
