import { store } from "@/data/store";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <span className={styles.logo}>gang</span>
        <div className={styles.links}>
          <a href={store.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={store.telegram} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href={store.direct} target="_blank" rel="noopener noreferrer">
            Direktə yaz
          </a>
        </div>
        <span className={styles.copy}>© {new Date().getFullYear()} {store.name}</span>
      </div>
    </footer>
  );
}
