"use client";

import React, { useEffect, useState } from 'react';
import styles from './EndGameScreen.module.css';

interface EndGameScreenProps {
  isVisible: boolean;
  fullBinaryCode: string[];
}

export default function EndGameScreen({ isVisible, fullBinaryCode }: EndGameScreenProps) {
  const [render, setRender] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setRender(true);
      document.body.classList.add('end-game');
    }
  }, [isVisible]);

  if (!render) return null;

  return (
    <div className={`${styles.overlay} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.content}>
        <div className={styles.solemnText}>
          <p>Primero escucha a los ocho reyes.</p>
          <p>Después visita las sesenta y cuatro cámaras.</p>
          <p>Luego busca al ARCHIVIST y descubre qué palabras no le pertenecen.</p>
          <p>Cuando su voz desaparezca, camina hacia atrás por los pasillos.</p>
          <p>Finalmente vuelve a las cámaras donde comenzó todo.</p>
          <p>La salida siempre estuvo allí.</p>
        </div>
        
        <div className={styles.binaryCode}>
          {fullBinaryCode.join(' ')}
        </div>
      </div>
    </div>
  );
}
