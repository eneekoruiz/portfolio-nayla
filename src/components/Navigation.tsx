import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { scrollToId, useScrollLock } from "../hooks/useSmoothScroll";
import styles from "./Navigation.module.css";

const sections = [
  { id: "hero", label: "Inicio" },
  { id: "index", label: "Índice" },
  { id: "tarot", label: "Tarot" },
  { id: "branding", label: "Branding" },
  { id: "photography", label: "Fotografía" },
  { id: "packaging", label: "Packaging" },
  { id: "merch", label: "Merch" },
  { id: "editorial", label: "Editorial" },
  { id: "contact-cv", label: "CV & Contacto" }
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useScrollLock(isOpen);

  useEffect(() => {
    // La sección que ocupa el tercio superior de la pantalla es la activa. Con
    // un observador no se leen posiciones del DOM en cada evento de scroll.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    // Espera a que se libere el bloqueo del menú móvil antes de desplazar
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <button type="button" className={styles.logo} onClick={() => scrollToSection("hero")} aria-label="Nayla Aguado, volver al inicio">
            <span className={styles.logoText}>NAYLA AGUADO</span>
            <span className={styles.logoYear}>· 2025</span>
          </button>
          
          <div className={styles.desktopLinks}>
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                aria-current={activeSection === sec.id ? "true" : undefined}
                className={`${styles.navLink} ${activeSection === sec.id ? styles.active : ""}`}
              >
                {sec.label}
                {activeSection === sec.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className={styles.indicator}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <button type="button" className={styles.menuButton} onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={isOpen}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={styles.mobileOverlay}
          >
            <div className={styles.mobileContainer}>
              <div className={styles.mobileNavHeader}>
                <span className={styles.logoText}>NAYLA AGUADO</span>
                <button type="button" className={styles.closeButton} onClick={() => setIsOpen(false)} aria-label="Cerrar menú">
                  <X size={28} />
                </button>
              </div>
              
              <div className={styles.mobileLinks}>
                {sections.map((sec, index) => (
                  <motion.button
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.025 + 0.08, duration: 0.3 }}
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`${styles.mobileLink} ${activeSection === sec.id ? styles.activeMobile : ""}`}
                  >
                    <span className={styles.mobileIndex}>0{index + 1}</span>
                    <span className={styles.mobileLabel}>{sec.label}</span>
                  </motion.button>
                ))}
              </div>
              
              <div className={styles.mobileFooter}>
                <p>Nayla Aguado · Portfolio Visual 2025</p>
                <p>aura_niux@gmail.com</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
