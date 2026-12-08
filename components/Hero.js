"use client";

import { useRef, useState } from "react";
import styles from "./Hero.module.scss";

const looks = ["/images/look-1.jpg", "/images/look-2.jpg", "/images/look-3.jpg"];

export default function Hero() {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <section className={styles.hero}>
      <div className={styles.track} ref={track} onScroll={onScroll}>
        {looks.map((src, i) => (
          <figure key={src} className={styles.frame} style={{ "--i": i }}>
            <img src={src} alt="GANG Fall / Winter ’26" />
          </figure>
        ))}
      </div>

      <div className={`wrap ${styles.overlay}`}>
        <h1 className={styles.title}>
          fall / winter
          <span>’26</span>
        </h1>
        <div className={styles.row}>
          <p>Yeni kolleksiya Bakı və Sumqayıt filiallarında.</p>
          <a href="#yeni" className={styles.cta}>
            kolleksiyaya bax
          </a>
        </div>
        <div className={styles.dots} aria-hidden="true">
          {looks.map((src, i) => (
            <span key={src} className={i === active ? styles.on : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
