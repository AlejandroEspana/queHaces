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
          <p>La biblioteca guarda sus secretos en sesenta y cuatro cámaras.</p>
          <p>Quien desee entrar deberá recorrer sus pasillos en sentido contrario.</p>
          <p>Mas cuidado: los registros no hablan con su propia voz.</p>
          <p>El Archivista presta la suya a cada palabra.</p>
          <p>Cuando la voz sea retirada, los ocho monarcas despertarán uno por uno.</p>
          <p>Solo entonces el sendero olvidado volverá a mostrarse.</p>
        </div>
        
        <div className={styles.binaryCode}>
          {fullBinaryCode.join(' ')}
        </div>
      </div>
    </div>
  );
}
