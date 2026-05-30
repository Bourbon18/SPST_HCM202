import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import YNghiaSection from './components/YNghiaSection';
import StorytellingSection from './components/StorytellingSection';
import QuoteSection from './components/QuoteSection';
import TrachNhiemSection from './components/TrachNhiemSection';
import PhuongChamSection from './components/PhuongChamSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import LoadingScreen from './components/LoadingScreen';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <HeroSection />
        <YNghiaSection />
        <StorytellingSection />
        <QuoteSection />
        <TrachNhiemSection />
        <PhuongChamSection />
        <CTASection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
