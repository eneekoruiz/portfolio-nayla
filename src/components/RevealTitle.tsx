import { motion, useReducedMotion } from "framer-motion";
import { Fragment, type CSSProperties } from "react";

const MASK: CSSProperties = {
  display: "inline-block",
  overflow: "hidden",
  verticalAlign: "top",
  // Room for accents and descenders inside the mask.
  paddingBottom: "0.08em",
  marginBottom: "-0.08em",
};

type Props = {
  text: string;
  className?: string;
  style?: CSSProperties;
  as?: "h1" | "h2" | "p";
  delay?: number;
};

/**
 * Título que sube palabra a palabra desde detrás de una máscara, como los
 * créditos de una película. El texto completo queda en el nombre accesible
 * del encabezado; las palabras animadas se ocultan a los lectores de pantalla.
 */
export default function RevealTitle({ text, className, style, as = "h2", delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag
      className={className}
      style={style}
      aria-label={text}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ staggerChildren: reduce ? 0 : 0.055, delayChildren: delay }}
    >
      {words.map((word, index) => (
        <Fragment key={index}>
          <span aria-hidden="true" style={MASK}>
            <motion.span
              style={{ display: "inline-block", willChange: "transform" }}
              variants={{
                hidden: reduce ? { opacity: 0 } : { y: "108%", rotate: 4 },
                shown: reduce ? { opacity: 1 } : { y: "0%", rotate: 0 },
              }}
              transition={{ duration: reduce ? 0.3 : 1.05, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          </span>
          {/* A normal space between masks: lines break there and centred quotes stay centred. */}
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
