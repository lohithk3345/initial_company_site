import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FocusAreas from '@/components/FocusAreas';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FocusAreas />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}