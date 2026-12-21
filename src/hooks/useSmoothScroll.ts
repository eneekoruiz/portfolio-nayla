import Lenis from 'lenis';
import { useEffect } from 'react';

let active: Lenis | null = null;

/** Desplaza a una sección usando Lenis, para no competir con el scroll nativo. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (active) active.scrollTo(el, { force: true });
  else el.scrollIntoView({ behavior: 'smooth' });
}

/** Congela el fondo mientras hay un menú o un modal abierto. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    active?.stop();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      active?.start();
      document.documentElement.style.overflow = '';
    };
  }, [locked]);
}

export default function useSmoothScroll() {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    active = lenis;

    // Setup RequestAnimationFrame
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }

    let frame = requestAnimationFrame(raf);

    // Clean up
    return () => {
      cancelAnimationFrame(frame);
      active = null;
      lenis.destroy();
    };
  }, []);
}
