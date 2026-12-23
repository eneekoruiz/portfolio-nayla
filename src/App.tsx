import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import useSmoothScroll, { scrollToId } from "./hooks/useSmoothScroll";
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

  // Un enlace como /#editorial abre la página directamente en esa sección
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => scrollToId(id), 400);
    return () => window.clearTimeout(t);
  }, []);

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
