import { store } from "@/data/store";
import styles from "./Branches.module.scss";

export default function Branches() {
  return (
    <section id="filiallar" className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        {store.branches.map((b) => (
          <article key={b.id} className={styles.branch}>
            <h2 className={styles.city}>{b.city}</h2>
            <div className={styles.info}>
              <p>{b.address}</p>
              <p className={styles.hours}>{b.hours}</p>
            </div>
            <a href={b.map} target="_blank" rel="noopener noreferrer" className={styles.map}>
              Xəritədə aç
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
