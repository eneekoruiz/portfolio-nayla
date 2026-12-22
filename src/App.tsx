import { MotionConfig } from "framer-motion";
import useSmoothScroll from "./hooks/useSmoothScroll";
import Navigation from "./components/Navigation";
import Ambient from "./components/Ambient";

// Import Sections
import HeroSection from "./sections/HeroSection";
import TransitionEyeSection from "./sections/TransitionEyeSection";
import WorkIndexSection from "./sections/WorkIndexSection";
import TarotSection from "./sections/TarotSection";
import BrandingSection from "./sections/BrandingSection";
import PhotographySection from "./sections/PhotographySection";
import PackagingSection from "./sections/PackagingSection";
import MerchSection from "./sections/MerchSection";
import EditorialSection from "./sections/EditorialSection";
import ContactCvSection from "./sections/ContactCvSection";

export default function App() {
  // Initialize Lenis smooth scroll
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      {/* Luz de fondo por capítulos y grano de película */}
      <Ambient />
      <div className="noise-overlay" />

      {/* Persistent Navigation Bar */}
      <Navigation />

      {/* Main Sections Layout */}
      <main className="main-stage">
        <HeroSection />
        <TransitionEyeSection />
        <WorkIndexSection />
        <TarotSection />
        <BrandingSection />
        <PhotographySection />
        <PackagingSection />
        <MerchSection />
        <EditorialSection />
        <ContactCvSection />
      </main>
    </MotionConfig>
  );
}
