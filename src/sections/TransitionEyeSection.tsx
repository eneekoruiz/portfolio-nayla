import { useRef } from "react";
import { motion, transform, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./TransitionEyeSection.module.css";

import ilustracionOjo from "../assets/Ilustración_sin_título.webp";

/**
 * Plano de transición: el ojo llega enmarcado, crece hasta ocupar la pantalla
 * y la cámara entra por la pupila hasta fundir a negro, donde empieza el
 * índice. Va con position: sticky (sin JavaScript de anclaje), que en iOS no
 * se queda atrás con el scroll por inercia.
 */
export default function TransitionEyeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const frameScale = useTransform(scrollYProgress, [0, 0.42], [0.62, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.42], [28, 0]);
  const imageScale = useTransform(scrollYProgress, [0.38, 1], [1, 2.8]);
  // Opacities go through a function: framer-motion would otherwise hand them
  // to a ViewTimeline animation, which in Chromium stays stuck at 0 for a
  // subject taller than the screen.
  const toBlack = transform([0.72, 0.98], [0, 1]);
  const toCaption = transform([0.18, 0.32, 0.5, 0.62], [0, 1, 1, 0]);
  const blackout = useTransform(scrollYProgress, (v) => toBlack(v));
  const captionOpacity = useTransform(scrollYProgress, (v) => toCaption(v));

  if (reduce) {
    return (
      <div className={styles.staticSection}>
        <div className={styles.staticFrame}>
          <img loading="lazy" decoding="async" src={ilustracionOjo} alt="Ilustración de un ojo azul de Nayla Aguado" className={styles.eyeImage} />
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={styles.transitionSection}>
      <div className={styles.sticky}>
        <motion.div className={styles.frame} style={{ scale: frameScale, borderRadius: radius }}>
          <motion.img
            loading="lazy"
            decoding="async"
            src={ilustracionOjo}
            alt="Ilustración de un ojo azul de Nayla Aguado"
            className={styles.eyeImage}
            style={{ scale: imageScale }}
          />
          <div className={styles.vignetteOverlay} />
          <motion.div className={styles.blackout} style={{ opacity: blackout }} />
        </motion.div>
        <motion.p className={`${styles.caption} text-caption-mono`} style={{ opacity: captionOpacity }} aria-hidden="true">
          Ilustración digital · Nayla Aguado
        </motion.p>
      </div>
    </div>
  );
}
