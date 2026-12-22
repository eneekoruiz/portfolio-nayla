import { useRef } from "react";
import { motion, transform, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import styles from "./HeroSection.module.css";

import ilustracionOjo from "../assets/Ilustración_sin_título.webp";
import fotoPortfolio from "../assets/foto de portfolio.webp";
import imgProfile from "../assets/IMG_4559.webp";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Apertura de película: las bandas negras se retiran, el nombre sube desde
 * detrás de una máscara y el ojo de fondo se acerca despacio. Al bajar, la
 * cámara se aleja del título y deja paso al ojo de la sección siguiente.
 */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  // A function keeps the opacity on the main thread (see TransitionEyeSection).
  const fade = transform([0, 0.12, 0.7], [1, 1, reduce ? 1 : 0]);
  const titleOpacity = useTransform(scrollYProgress, (v) => fade(v));
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);
  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const collageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);

  // Mouse inertia for the photographs only, on precise pointers.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { damping: 40, stiffness: 180, mass: 1 };
  const smoothX = useSpring(mouseX, spring);
  const smoothY = useSpring(mouseY, spring);
  const frontX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const frontY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const backX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const backY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const handlePointerMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { y: "112%" },
    animate: reduce ? { opacity: 1 } : { y: "0%" },
    transition: { delay, duration: reduce ? 0.4 : 1.25, ease: EASE },
  });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className={styles.heroSection}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div className={styles.backdrop} style={{ y: backdropY }} aria-hidden="true">
        <motion.img
          src={ilustracionOjo}
          alt=""
          fetchPriority="high"
          decoding="async"
          initial={reduce ? false : { scale: 1.16, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 2.8, ease: EASE }}
        />
      </motion.div>
      <div className={styles.shade} aria-hidden="true" />

      {!reduce && (
        <>
          <motion.div
            className={`${styles.letterbox} ${styles.letterboxTop}`}
            aria-hidden="true"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: 0.35, duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className={`${styles.letterbox} ${styles.letterboxBottom}`}
            aria-hidden="true"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: 0.35, duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          />
        </>
      )}

      <motion.div className={styles.stage} style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}>
        <motion.div
          className={styles.metaRow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.9 }}
        >
          <span className="text-caption-mono">Portfolio visual</span>
          <span className={styles.divider} />
          <span className="text-caption-mono">España · 2025</span>
        </motion.div>

        <h1 className={styles.title} aria-label="Nayla Aguado">
          <span className={styles.line} aria-hidden="true">
            <motion.span className={styles.firstName} {...rise(0.55)}>Nayla</motion.span>
          </span>
          <span className={styles.line} aria-hidden="true">
            <motion.span className={styles.surname} {...rise(0.72)}>Aguado</motion.span>
          </span>
        </h1>

        <motion.p
          className={`${styles.introText} text-body-clean`}
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.9, ease: EASE }}
        >
          Creadora visual e ilustradora digital enfocada en identidades filosas, editorial con ritmo y empaques con historia. Bienvenidos a un espacio donde la línea y el alma se encuentran sin pedir permiso.
        </motion.p>
      </motion.div>

      <motion.div className={styles.collage} style={{ y: collageY }}>
        <motion.figure
          className={styles.collageFrame}
          style={{ x: backX, y: backY }}
          initial={{ opacity: 0, rotate: reduce ? -5 : -12, y: reduce ? 0 : 60 }}
          animate={{ opacity: 1, rotate: -5, y: 0 }}
          transition={{ delay: 0.9, duration: 1.3, ease: EASE }}
        >
          <img src={fotoPortfolio} alt="Collage de trabajos de Nayla Aguado" className={styles.collageImg} />
        </motion.figure>
        <motion.figure
          className={styles.profileFrame}
          style={{ x: frontX, y: frontY }}
          initial={{ opacity: 0, rotate: reduce ? 4 : 12, y: reduce ? 0 : 80 }}
          animate={{ opacity: 1, rotate: 4, y: 0 }}
          transition={{ delay: 1.05, duration: 1.3, ease: EASE }}
        >
          <img src={imgProfile} alt="Retrato de Nayla Aguado" className={styles.profileImg} />
        </motion.figure>
      </motion.div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="text-caption-mono">Desliza para entrar</span>
        <span className={styles.scrollLine} />
      </motion.div>
    </section>
  );
}
