"use client";

import React, { useEffect, useState } from "react";
import styles from "./BinaryDisplay.module.css";

interface BinaryDisplayProps {
  fragments: string[];
}

export default function BinaryDisplay({
  fragments,
}: BinaryDisplayProps) {
  const [prevCount, setPrevCount] = useState(0);

  useEffect(() => {
    setPrevCount(fragments.length);
  }, [fragments]);

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>
        Código Recuperado
      </h2>

      <div className={styles.codeBox}>
        {fragments.length === 0 ? (
          <div className={styles.emptyState}>
            Los fragmentos aparecerán aquí conforme avances en el crucigrama...
          </div>
        ) : (
          fragments.map((fragment, index) => {
            const isNew = index >= prevCount - 1;

            return (
              <span
                key={`${fragment}-${index}`}
                className={`${styles.fragment} ${
                  isNew ? styles.new : ""
                }`}
              >
                {fragment}
              </span>
            );
          })
        )}
      </div>

      <div className={styles.counter}>
        {fragments.length} fragmentos recuperados
      </div>
    </section>
  );
}