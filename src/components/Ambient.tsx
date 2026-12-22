import { useEffect, useState } from "react";
import styles from "./Ambient.module.css";

/**
 * Etalonaje por capítulos: cada sección tiñe la luz de fondo con la paleta de
 * su obra (el azul del ojo, el oro de Tres Estrellas, el Egeo del packaging,
 * el rojo del merch…). Las capas se funden por opacidad, que el compositor
 * anima sin repintar, también en iOS.
 */
const TONES: Record<string, [string, string]> = {
  hero: ["hsla(234, 72%, 34%, 0.55)", "hsla(268, 60%, 22%, 0.45)"],
  index: ["hsla(32, 22%, 22%, 0.42)", "hsla(234, 40%, 20%, 0.32)"],
  tarot: ["hsla(222, 78%, 30%, 0.5)", "hsla(44, 70%, 28%, 0.26)"],
  branding: ["hsla(46, 85%, 34%, 0.34)", "hsla(206, 80%, 30%, 0.42)"],
  photography: ["hsla(24, 60%, 26%, 0.42)", "hsla(200, 30%, 22%, 0.3)"],
  packaging: ["hsla(198, 80%, 32%, 0.46)", "hsla(40, 40%, 30%, 0.24)"],
  merch: ["hsla(0, 78%, 30%, 0.46)", "hsla(330, 40%, 18%, 0.3)"],
  editorial: ["hsla(350, 62%, 30%, 0.38)", "hsla(210, 70%, 28%, 0.3)"],
  "contact-cv": ["hsla(214, 50%, 24%, 0.36)", "hsla(240, 10%, 12%, 0.3)"],
};
const IDS = Object.keys(TONES);

export default function Ambient() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    // A band in the middle of the screen decides the chapter: the tone
    // changes when a section takes over the centre, not at its first pixel.
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.ambient} aria-hidden="true">
      {IDS.map((id) => (
        <div
          key={id}
          className={styles.tone}
          data-active={id === active || undefined}
          style={{
            backgroundImage: `radial-gradient(110% 75% at 12% 8%, ${TONES[id][0]}, transparent 62%), radial-gradient(95% 70% at 92% 96%, ${TONES[id][1]}, transparent 58%)`,
          }}
        />
      ))}
      <div className={styles.vignette} />
    </div>
  );
}
