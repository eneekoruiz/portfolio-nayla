import MagazineReader from "../components/MagazineReader";
import styles from "./EditorialSection.module.css";
import RevealTitle from "../components/RevealTitle";

export default function EditorialSection() {
  return (
    <section id="editorial" className={styles.editorialSection}>
      <div className={styles.container}>
        {/* Quote Block Page 14 */}
        <div className={styles.quoteBlock}>
          <span className="text-caption-mono">DISEÑO EDITORIAL</span>
          <RevealTitle className="text-display" style={{ marginTop: "0.5rem" }} text="“Parecía simple, entro a jugar y pesaba más de lo que creías, diseñada para quedarse.”" />
        </div>

        {/* Narrative & Layout Grid */}
        <div className={styles.contentGrid}>
          <div className={styles.narrativeCol}>
            <p className="text-body-clean">
              Este proyecto editorial nace como base de revista joven, pero se transforma: cambia el tono, el contenido y el público. Aquí el lector ya no busca entretenerse: busca algo que le hable directo.
            </p>
            <p className="text-body-clean" style={{ marginTop: "1rem" }}>
              Y en el fondo, también funciona como un reflejo de mi manera de ver el diseño editorial: como un terreno donde todo puede mezclarse, sin pedir permiso. La manera de susurrar historias en lenguaje de imágenes y palabras.
            </p>
            
            <div className={styles.highlightBlock}>
              <span className="text-caption-mono">LA FILOSOFÍA</span>
              <p className="text-heading-md" style={{ color: "var(--accent-blue)", marginTop: "0.2rem" }}>
                “La revista no informa: conecta.”
              </p>
            </div>
          </div>

          <div className={styles.detailsCol}>
            <h3 className="text-heading-md">Estructura & Secciones</h3>
            <ul className={styles.sectionsList}>
              <li>
                <span className={styles.bullet}></span>
                <p className="text-body-clean">
                  <strong>Entrevista musical sin filtros:</strong> Conversaciones crudas de calle.
                </p>
              </li>
              <li>
                <span className={styles.bullet}></span>
                <p className="text-body-clean">
                  <strong>Moda urbana real:</strong> Fotografía de calle, alejada de pasarelas.
                </p>
              </li>
              <li>
                <span className={styles.bullet}></span>
                <p className="text-body-clean">
                  <strong>Espacios de intervención:</strong> Páginas para pintar, escribir o intervenir.
                </p>
              </li>
              <li>
                <span className={styles.bullet}></span>
                <p className="text-body-clean">
                  <strong>Poesía temporal:</strong> Poemas que dialogan con el espacio en blanco.
                </p>
              </li>
              <li>
                <span className={styles.bullet}></span>
                <p className="text-body-clean">
                  <strong>Playlist híbrida:</strong> Una mezcla de clásicos y sonidos recientes.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <MagazineReader />
      </div>
    </section>
  );
}
