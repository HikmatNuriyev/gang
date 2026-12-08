"use client";

import { useEffect, useState } from "react";
import { store } from "@/data/store";
import styles from "./Header.module.scss";

export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ""}`}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#" className={styles.logo}>
          gang
        </a>
        <nav className={styles.nav}>
          <a href="#yeni" className={styles.hideSm}>
            yeni gələnlər
          </a>
          <a href="#filiallar">filiallar</a>
          <a href={store.telegram} target="_blank" rel="noopener noreferrer" className={styles.tg}>
            <span className={styles.full}>telegram</span>
            <span className={styles.short}>tg</span>
          </a>
          <a href={store.direct} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            direktə yaz
          </a>
        </nav>
      </div>
    </header>
  );
}
