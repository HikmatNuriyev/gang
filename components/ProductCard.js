import { store } from "@/data/store";
import styles from "./ProductCard.module.scss";

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.bothBranches && <span className={styles.tag}>hər iki filialda</span>}
      </div>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.colors}>{product.colors.join(" / ")}</p>
      <a href={store.direct} target="_blank" rel="noopener noreferrer" className={styles.ask}>
        Qiyməti direktdən soruş
      </a>
    </article>
  );
}
