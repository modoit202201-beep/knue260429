import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SelfDiagnosis from './components/SelfDiagnosis';
import Professionalism from './components/Professionalism';
import IntegrityVows from './components/IntegrityVows';
import StorySection from './components/StorySection';
import Guestbook from './components/Guestbook';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: 'linear-gradient(135deg, #05070A 0%, #080B18 40%, #0F051A 100%)',
        fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <SelfDiagnosis />
        <Professionalism />
        <IntegrityVows />
        <StorySection />
        <Guestbook />
      </main>
      <Footer />
    </div>
  );
}
