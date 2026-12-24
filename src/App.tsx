import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InterestsSection } from './components/InterestsSection';
import { TickerRibbon } from './components/TickerRibbon';

const PRIMARY_TICKER_ITEMS = [
  { text: 'YUME', jp: false },
  { text: '夢', jp: true },
  { text: 'A journey of becoming', italic: true },
  { text: 'Living in Japan' },
  { text: '私の物語', jp: true },
  { text: 'First-year college student', italic: true },
  { text: 'Learning & discovering' },
];

const SECONDARY_TICKER_ITEMS = [
  { text: '記憶を綴る', jp: true },
  { text: 'Quiet streets & morning light', italic: true },
  { text: 'Personal growth' },
  { text: '四季', jp: true },
  { text: 'Finding my own way', italic: true },
  { text: 'Meaningful experiences' },
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#171719] text-[#F4EFE5]">
        <CustomCursor />
        <Header />
        <main>
          <HeroSection />
          <TickerRibbon items={PRIMARY_TICKER_ITEMS} variant="vermilion" />
          <AboutSection />
          <EducationSection />
          <InterestsSection />
          <GallerySection />
          <TickerRibbon items={SECONDARY_TICKER_ITEMS} variant="ivory" reverse />
          <ContactFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
