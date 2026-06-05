"use client";

import React, { useState, useEffect } from 'react';
import { wordsData, GRID_ROWS, GRID_COLS } from '../data';
import BinaryDisplay from './BinaryDisplay';
import EndGameScreen from './EndGameScreen';
import styles from './PuzzleBoard.module.css';

export default function PuzzleBoard() {
  const [discoveredWords, setDiscoveredWords] = useState<number[]>([]);
  const [revealedExtraHints, setRevealedExtraHints] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedWord, setSelectedWord] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    const savedProgress = localStorage.getItem('scrabblePuzzleProgress');
    const savedHints = localStorage.getItem('scrabblePuzzleHints');
    if (savedProgress) {
      try { setDiscoveredWords(JSON.parse(savedProgress)); } catch (e) { }
    }
    if (savedHints) {
      try { setRevealedExtraHints(JSON.parse(savedHints)); } catch (e) { }
    }
    setIsLoaded(true);
  }, []);

  const handleDiscover = (wordId: number) => {
    if (!discoveredWords.includes(wordId)) {
      const newProgress = [...discoveredWords, wordId];
      setDiscoveredWords(newProgress);
      localStorage.setItem('scrabblePuzzleProgress', JSON.stringify(newProgress));
    }
  };

  const revealExtraHint = (wordId: number) => {
    if (!revealedExtraHints.includes(wordId)) {
      const newHints = [...revealedExtraHints, wordId];
      setRevealedExtraHints(newHints);
      localStorage.setItem('scrabblePuzzleHints', JSON.stringify(newHints));
    }
  };

  const resetProgress = () => {
    if (confirm('¿Estás seguro de que quieres reiniciar todo el progreso?')) {
      setDiscoveredWords([]);
      setRevealedExtraHints([]);
      localStorage.removeItem('scrabblePuzzleProgress');
      localStorage.removeItem('scrabblePuzzleHints');
      window.location.reload();
    }
  };

  const onCellClick = (wordId: number) => {
    if (!discoveredWords.includes(wordId)) {
      setSelectedWord(wordId);
      setInputValue('');
    }
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedWord === null) return;
    
    const wordData = wordsData.find(w => w.id === selectedWord);
    if (!wordData) return;

    if (inputValue.toLowerCase().replace(/\s/g, '') === wordData.word.toLowerCase()) {
      handleDiscover(selectedWord);
      setSelectedWord(null);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  if (!isLoaded) return null;

  const isGameComplete = discoveredWords.length === wordsData.length;
  
  let revealedFragments: string[] = [];
  wordsData.forEach(word => {
    if (discoveredWords.includes(word.id)) {
      revealedFragments = [...revealedFragments, ...word.binaryFragments];
    }
  });

  const allFragments = wordsData.flatMap(w => w.binaryFragments);

  // Build grid data
  const gridCells = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null));
  
  wordsData.forEach(word => {
    for (let i = 0; i < word.length; i++) {
      const r = word.dir === 'H' ? word.row : word.row + i;
      const c = word.dir === 'H' ? word.col + i : word.col;
      
      if (!gridCells[r][c]) {
        gridCells[r][c] = { isActive: true, words: [word.id], char: '', startWordId: null };
      } else {
        gridCells[r][c].words.push(word.id);
      }
      
      if (i === 0) {
        gridCells[r][c].startWordId = word.id;
      }

      if (discoveredWords.includes(word.id)) {
        gridCells[r][c].char = word.word[i];
      }
    }
  });

  const selectedWordData = selectedWord !== null ? wordsData.find(w => w.id === selectedWord) : null;

  return (
    <>
      <div className={`${styles.layoutContainer} ${isGameComplete ? styles.hidden : ''}`}>
        <div className={styles.header}>
          <h1 className={styles.title}>Misterio de las Palabras</h1>
          <p className={styles.subtitle}>Resuelve el crucigrama para revelar el código</p>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.boardArea}>
            <div 
              className={styles.grid}
              style={{
                gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
                gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`
              }}
            >
              {gridCells.map((row, rIdx) => 
                row.map((cell, cIdx) => {
                  if (!cell) {
                    return <div key={`${rIdx}-${cIdx}`} className={styles.cell} />;
                  }

                  // Determine colors based on state
                  let cellClass = styles.cell + ' ' + styles.active;
                  if (cell.char) cellClass += ' ' + styles.discovered;
                  if (selectedWord && cell.words.includes(selectedWord)) cellClass += ' ' + styles.highlighted;

                  return (
                    <div 
                      key={`${rIdx}-${cIdx}`} 
                      className={cellClass}
                      onClick={() => {
                        // Priority to undiscovered words when clicking intersections
                        const undiscovered = cell.words.filter((id: number) => !discoveredWords.includes(id));
                        if (undiscovered.length > 0) {
                          onCellClick(undiscovered[0]);
                        }
                      }}
                    >
                      {cell.startWordId && (
                        <div 
                          className={styles.cellNumber}
                          onClick={(e) => {
                            e.stopPropagation();
                            onCellClick(cell.startWordId);
                          }}
                        >
                          {cell.startWordId}
                        </div>
                      )}
                      {cell.char}
                    </div>
                  );
                })
              )}
            </div>

            <BinaryDisplay fragments={revealedFragments} />
            <button className={styles.resetBtn} onClick={resetProgress}>
              Reiniciar Progreso
            </button>
          </div>

          <div className={styles.sidePanel}>
            <h3 className={styles.sidePanelTitle}>Pistas Extra</h3>
            {revealedExtraHints.length === 0 ? (
              <p style={{color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '14px', textAlign: 'center'}}>
                Aquí aparecerán las pistas extra que solicites.
              </p>
            ) : (
              revealedExtraHints.map(id => {
                const w = wordsData.find(w => w.id === id);
                if (!w || !w.extraHint) return null;
                return (
                  <div key={id} className={styles.extraHintItem}>
                    <strong>Palabra #{id}:</strong> {w.extraHint}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {selectedWordData && (
        <div className={styles.modalOverlay} onClick={() => setSelectedWord(null)}>
          <div 
            className={`${styles.modalContent} ${isShaking ? 'animate-shake' : ''}`}
            onClick={e => e.stopPropagation()}
          >
            <h2 className={styles.modalTitle}>Palabra #{selectedWordData.id}</h2>
            <p className={styles.modalHint}>"{selectedWordData.hint}"</p>
            
            <form onSubmit={handleModalSubmit}>
              <input 
                type="text" 
                className={styles.modalInput} 
                placeholder="Escribe la palabra..." 
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                autoFocus
              />
              <div className={styles.modalActions}>
                <button type="button" className={styles.btnSecondary} onClick={() => setSelectedWord(null)}>
                  Cerrar
                </button>
                {selectedWordData.extraHint && !revealedExtraHints.includes(selectedWordData.id) && (
                  <button type="button" className={styles.btnExtra} onClick={() => revealExtraHint(selectedWordData.id)}>
                    Pista Extra
                  </button>
                )}
                <button type="submit" className={styles.btnPrimary}>
                  Adivinar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <EndGameScreen isVisible={isGameComplete} fullBinaryCode={allFragments} />
    </>
  );
}
