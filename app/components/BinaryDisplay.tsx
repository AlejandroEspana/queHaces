"use client";

import React, { useEffect, useState, useRef } from 'react';
import styles from './BinaryDisplay.module.css';

interface BinaryDisplayProps {
  fragments: string[];
}

export default function BinaryDisplay({ fragments }: BinaryDisplayProps) {
  const [prevCount, setPrevCount] = useState(fragments.length);

  useEffect(() => {
    setPrevCount(fragments.length);
  }, [fragments]);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Fragmentos de Código Desbloqueados</h2>
      <div className={styles.codeBox}>
        {fragments.length === 0 ? (
          <span className={styles.emptyState}>El código aparecerá aquí conforme descubras las palabras...</span>
        ) : (
          fragments.map((fragment, index) => {
            const isNew = index >= prevCount && index < fragments.length;
            return (
              <span key={index} className={`${styles.fragment} ${isNew ? styles.new : ''}`}>
                {fragment}
              </span>
            );
          })
        )}
      </div>
    </div>
  );
}
