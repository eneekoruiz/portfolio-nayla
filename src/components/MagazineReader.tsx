import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import styles from "./MagazineReader.module.css";

import portada from "../assets/revista/0-portada.webp";
import kabasaki from "../assets/revista/1-kabasaki.webp";
import moda from "../assets/revista/2-moda.webp";
import fluir from "../assets/revista/3-fluir.webp";
import poemario from "../assets/revista/4-poemario.webp";

const spreads = [
  { src: portada, title: "Portada", text: "Un cómic en portada que ya habla como el lector: directo y sin pedir permiso." },
  { src: kabasaki, title: "Entrevista a Kabasaki", text: "Música sin filtros: la carrera del artista contada en sus palabras." },
  { src: moda, title: "Moda: influencias y tendencias", text: "De Vivienne Westwood a Alessandro Michele: la moda como declaración." },
  { src: fluir, title: "Déjate fluir", text: "Páginas en blanco para escribir, pintar o intervenir. La revista se completa con quien la lee." },
  { src: poemario, title: "Poemario", text: "Juan Ramón Jiménez, Machado y Benedetti dialogando con el espacio vacío." },
];

type Flip = { from: number; to: number; dir: 1 | -1 };
const EASE = [0.645, 0.045, 0.355, 1] as const;

function Half({ src, side }: { src: string; side: "left" | "right" }) {
  return (
    <div className={styles.half}>
      <img loading="lazy" decoding="async" src={src} alt="" draggable={false} className={side === "left" ? styles.imgLeft : styles.imgRight} />
    </div>
  );
}

export default function MagazineReader() {
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const [zoom, setZoom] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const dragX = useRef<number | null>(null);

  useEffect(() => {
    spreads.forEach((s) => { new Image().src = s.src; });
  }, []);

  const goTo = useCallback(
    (to: number) => {
      if (flip || to === index || to < 0 || to >= spreads.length) return;
      if (reduce) { setIndex(to); return; }
      setFlip({ from: index, to, dir: to > index ? 1 : -1 });
    },
    [flip, index, reduce],
  );

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const shown = flip ? flip.to : index;
  const current = spreads[shown];

  return (
    <div className={styles.reader}>
      <div className={styles.head}>
        <div>
          <span className="text-caption-mono">LA REVISTA · “NADIE COMO YO”</span>
          <p className={styles.title}>{current.title}</p>
          <p className={styles.text}>{current.text}</p>
        </div>
        <div className={styles.controls}>
          <button className={styles.btn} onClick={prev} disabled={shown === 0} aria-label="Página anterior">
            <ChevronLeft size={20} />
          </button>
          <span className={styles.counter}>{String(shown + 1).padStart(2, "0")} / {String(spreads.length).padStart(2, "0")}</span>
          <button className={styles.btn} onClick={next} disabled={shown === spreads.length - 1} aria-label="Página siguiente">
            <ChevronRight size={20} />
          </button>
          <button className={styles.btn} onClick={() => setZoom(true)} aria-label="Ver a pantalla completa">
            <Maximize2 size={16} />
          </button>
        </div>
      </div>

      <motion.div
        ref={ref}
        className={styles.stage}
        initial={{ opacity: 0, y: 80, rotateX: 24, scale: 0.92 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : undefined}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        tabIndex={0}
        role="group"
        aria-roledescription="revista"
        aria-label={`${current.title}. Página ${shown + 1} de ${spreads.length}. Usa las flechas para pasar página.`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        onPointerDown={(e) => { dragX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          dragX.current = null;
          if (Math.abs(dx) > 40) { if (dx < 0) next(); else prev(); return; }
          const rect = e.currentTarget.getBoundingClientRect();
          if (e.clientX - rect.left > rect.width / 2) next(); else prev();
        }}
      >
        <motion.div
          className={styles.book}
          initial={false}
          animate={{ x: shown === 0 ? "-25%" : "0%" }}
          transition={{ duration: reduce ? 0 : 1.05, ease: EASE }}
        >
          {!flip && <img loading="lazy" decoding="async" src={spreads[index].src} alt={spreads[index].title} className={styles.full} draggable={false} />}

          {flip && (
            <>
              {/* Lo que queda debajo mientras la hoja gira */}
              <div className={styles.halves}>
                <Half src={spreads[flip.dir === 1 ? flip.from : flip.to].src} side="left" />
                <Half src={spreads[flip.dir === 1 ? flip.to : flip.from].src} side="right" />
              </div>
              {/* La hoja que gira sobre el lomo */}
              <motion.div
                className={`${styles.leaf} ${flip.dir === 1 ? styles.leafRight : styles.leafLeft}`}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: flip.dir === 1 ? -180 : 180 }}
                transition={{ duration: 1.05, ease: EASE }}
                onAnimationComplete={() => { setIndex(flip.to); setFlip(null); }}
              >
                <div className={styles.face}>
                  <Half src={spreads[flip.from].src} side={flip.dir === 1 ? "right" : "left"} />
                  <motion.div className={styles.shade} style={{ background: `linear-gradient(${flip.dir === 1 ? 90 : 270}deg, rgba(0,0,0,.45), transparent 60%)` }} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1] }} transition={{ duration: 1.05, times: [0, 0.5, 1] }} />
                </div>
                <div className={`${styles.face} ${styles.back}`}>
                  <Half src={spreads[flip.to].src} side={flip.dir === 1 ? "left" : "right"} />
                  <motion.div className={styles.shade} style={{ background: `linear-gradient(${flip.dir === 1 ? 270 : 90}deg, rgba(0,0,0,.45), transparent 60%)` }} initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 1.05, times: [0, 0.5, 1] }} />
                </div>
              </motion.div>
              {/* Sombra que la hoja proyecta sobre la página de debajo */}
              <motion.div
                className={`${styles.cast} ${flip.dir === 1 ? styles.castRight : styles.castLeft}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0] }}
                transition={{ duration: 1.05, times: [0, 0.45, 1] }}
              />
            </>
          )}
        </motion.div>
      </motion.div>

      <ol className={styles.chapters}>
        {spreads.map((s, i) => (
          <li key={s.title}>
            <button className={i === shown ? styles.chapterActive : styles.chapter} onClick={() => goTo(i)} aria-current={i === shown ? "page" : undefined}>
              <span className={styles.chapterNum}>{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </button>
          </li>
        ))}
      </ol>

      {zoom && (
        <div className={styles.zoom} role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setZoom(false)}>
          <button className={styles.zoomClose} aria-label="Cerrar" onClick={() => setZoom(false)}><X size={22} /></button>
          <div className={styles.zoomScroll} onClick={(e) => e.stopPropagation()}>
            <img loading="lazy" decoding="async" src={current.src} alt={current.title} />
          </div>
        </div>
      )}
    </div>
  );
}
