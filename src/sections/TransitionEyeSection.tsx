import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./TransitionEyeSection.module.css";

// Import converted JPG asset
import ilustracionOjo from "../assets/Ilustración_sin_título.webp";

export default function TransitionEyeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Transform scroll progress to scale the eye image and apply a clip path
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.35, 1, 1, 0.35]);
  
  return (
    <div ref={containerRef} className={styles.transitionSection}>
      <div className={styles.stickyWrapper}>
        <motion.div 
          style={{ scale, opacity }}
          className={styles.imageFrame}
        >
          {/* Main Illustration */}
          <img loading="lazy" decoding="async" src={ilustracionOjo} alt="Ilustración ojo azul" className={styles.eyeImage} />
          
          {/* Subtle Dark Vignette overlay */}
          <div className={styles.vignetteOverlay} />
        </motion.div>
      </div>
    </div>
  );
}
