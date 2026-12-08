"use client";

import { useMemo, useState } from "react";
import { categories, products } from "@/data/products";
import ProductCard from "./ProductCard";
import styles from "./ProductGrid.module.scss";

export default function ProductGrid() {
  const [active, setActive] = useState("all");

  const counts = useMemo(() => {
    const result = { all: products.length };
    products.forEach((p) => {
      result[p.category] = (result[p.category] || 0) + 1;
    });
    return result;
  }, []);

  const visible = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section id="yeni" className={`wrap ${styles.section}`}>
      <h2 className={styles.title}>yeni gələnlər</h2>

      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            aria-pressed={active === cat.id}
            className={active === cat.id ? styles.active : ""}
            onClick={() => setActive(cat.id)}
          >
            {cat.label}
            <span>{counts[cat.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
