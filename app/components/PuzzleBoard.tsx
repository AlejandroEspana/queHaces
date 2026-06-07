"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  wordsData,
  GRID_ROWS,
  GRID_COLS,
  fullBinaryCode,
} from "../data";

import BinaryDisplay from "./BinaryDisplay";
import EndGameScreen from "./EndGameScreen";
import styles from "./PuzzleBoard.module.css";

export default function PuzzleBoard() {
  const [discoveredWords, setDiscoveredWords] = useState<number[]>([]);
  const [revealedExtraHints, setRevealedExtraHints] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedWord, setSelectedWord] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const [newlyDiscovered, setNewlyDiscovered] = useState<number | null>(null);

  useEffect(() => {
    const savedProgress =
      localStorage.getItem("scrabblePuzzleProgress");

    const savedHints =
      localStorage.getItem("scrabblePuzzleHints");

    if (savedProgress) {
      try {
        setDiscoveredWords(JSON.parse(savedProgress));
      } catch {}
    }

    if (savedHints) {
      try {
        setRevealedExtraHints(JSON.parse(savedHints));
      } catch {}
    }

    setIsLoaded(true);
  }, []);

  const handleDiscover = (wordId: number) => {
    if (discoveredWords.includes(wordId)) return;

    const updated = [...discoveredWords, wordId];

    setDiscoveredWords(updated);

    localStorage.setItem(
      "scrabblePuzzleProgress",
      JSON.stringify(updated)
    );

    setNewlyDiscovered(wordId);

    setTimeout(() => {
      setNewlyDiscovered(null);
    }, 2000);
  };

  const revealExtraHint = (wordId: number) => {
    if (revealedExtraHints.includes(wordId)) return;

    const updated = [...revealedExtraHints, wordId];

    setRevealedExtraHints(updated);

    localStorage.setItem(
      "scrabblePuzzleHints",
      JSON.stringify(updated)
    );
  };

  const resetProgress = () => {
    if (
      confirm(
        "¿Estás seguro de que quieres reiniciar todo el progreso?"
      )
    ) {
      localStorage.removeItem(
        "scrabblePuzzleProgress"
      );

      localStorage.removeItem(
        "scrabblePuzzleHints"
      );

      window.location.reload();
    }
  };

  const onCellClick = (wordId: number) => {
    if (discoveredWords.includes(wordId)) return;

    setSelectedWord(wordId);
    setInputValue("");
  };

  const handleModalSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (selectedWord === null) return;

    const wordData = wordsData.find(
      (w) => w.id === selectedWord
    );

    if (!wordData) return;

    const normalizedInput =
      inputValue
        .toLowerCase()
        .replace(/\s/g, "");

    const normalizedWord =
      wordData.word.toLowerCase();

    if (
      normalizedInput === normalizedWord
    ) {
      handleDiscover(selectedWord);
      setSelectedWord(null);
    } else {
      setIsShaking(true);

      setTimeout(() => {
        setIsShaking(false);
      }, 500);
    }
  };

  const gridCells = useMemo(() => {
    const cells = Array.from(
      { length: GRID_ROWS },
      () => Array(GRID_COLS).fill(null)
    );

    wordsData.forEach((word) => {
      for (let i = 0; i < word.length; i++) {
        const row =
          word.dir === "H"
            ? word.row
            : word.row + i;

        const col =
          word.dir === "H"
            ? word.col + i
            : word.col;

        if (!cells[row][col]) {
          cells[row][col] = {
            words: [word.id],
            char: "",
            startWordId: null,
            charIndex: i,
          };
        } else {
          cells[row][col].words.push(word.id);
        }

        if (i === 0) {
          cells[row][col].startWordId =
            word.id;
        }

        if (
          discoveredWords.includes(word.id)
        ) {
          cells[row][col].char =
            word.word[i];
        }
      }
    });

    return cells;
  }, [discoveredWords]);

  if (!isLoaded) return null;

  const isGameComplete =
    discoveredWords.length ===
    wordsData.length;

  const revealedFragments =
    wordsData
      .filter((w) =>
        discoveredWords.includes(w.id)
      )
      .flatMap(
        (w) => w.binaryFragments
      );

  const selectedWordData =
    selectedWord !== null
      ? wordsData.find(
          (w) =>
            w.id === selectedWord
        )
      : null;

  return (
    <>
      <div
        className={`${styles.layoutContainer} ${
          isGameComplete
            ? styles.hidden
            : ""
        }`}
      >
        <div className={styles.header}>
          <h1 className={styles.title}>
            Misterio de las Palabras
          </h1>

          <p className={styles.subtitle}>
            Resuelve el crucigrama para
            revelar el código
          </p>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.boardWrapper}>
            <div className={styles.boardArea}>
              <div
                className={
                  styles.gridContainer
                }
              >
                <div
                  className={styles.grid}
                  style={{
                    gridTemplateRows:
                      `repeat(${GRID_ROWS}, 1fr)`,

                    gridTemplateColumns:
                      `repeat(${GRID_COLS}, 1fr)`,
                  }}
                >
                  {gridCells.map(
                    (row, rIdx) =>
                      row.map(
                        (
                          cell,
                          cIdx
                        ) => {
                          if (!cell) {
                            return (
                              <div
                                key={`${rIdx}-${cIdx}`}
                                className={
                                  styles.cell
                                }
                              />
                            );
                          }

                          let cellClass =
                            `${styles.cell} ${styles.active}`;

                          if (
                            cell.char
                          ) {
                            cellClass +=
                              ` ${styles.discovered}`;
                          }

                          if (
                            selectedWord &&
                            cell.words.includes(
                              selectedWord
                            )
                          ) {
                            cellClass +=
                              ` ${styles.highlighted}`;
                          }

                          return (
                            <button
                              key={`${rIdx}-${cIdx}`}
                              type="button"
                              className={
                                cellClass
                              }
                              onClick={() => {
                                const target =
                                  cell.words.find(
                                    (
                                      id: number
                                    ) =>
                                      !discoveredWords.includes(
                                        id
                                      )
                                  );

                                if (
                                  target
                                ) {
                                  onCellClick(
                                    target
                                  );
                                }
                              }}
                            >
                              {cell.startWordId && (
                                <div
                                  className={
                                    styles.cellNumber
                                  }
                                >
                                  {
                                    cell.startWordId
                                  }
                                </div>
                              )}

                              {cell.char}
                            </button>
                          );
                        }
                      )
                  )}
                </div>
              </div>

              <BinaryDisplay
                fragments={
                  revealedFragments
                }
              />

              <button
                className={
                  styles.resetBtn
                }
                onClick={
                  resetProgress
                }
              >
                Reiniciar progreso
              </button>
            </div>
          </div>

          <aside
            className={
              styles.sidePanel
            }
          >
            <h3
              className={
                styles.sidePanelTitle
              }
            >
              Pistas Extra
            </h3>

            {revealedExtraHints.map(
              (id) => {
                const word =
                  wordsData.find(
                    (w) =>
                      w.id === id
                  );

                if (
                  !word?.extraHint
                )
                  return null;

                return (
                  <div
                    key={id}
                    className={
                      styles.extraHintItem
                    }
                  >
                    <strong>
                      Pista #{id}:
                    </strong>{" "}
                    {
                      word.extraHint
                    }
                  </div>
                );
              }
            )}
          </aside>
        </div>
      </div>

      {selectedWordData && (
        <div
          className={
            styles.modalOverlay
          }
          onClick={() =>
            setSelectedWord(null)
          }
        >
          <div
            className={
              styles.modalContent
            }
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <h2
              className={
                styles.modalTitle
              }
            >
              Palabra #
              {
                selectedWordData.id
              }
            </h2>

            <p
              className={
                styles.modalHint
              }
            >
              "
              {
                selectedWordData.hint
              }
              "
            </p>

            <form
              onSubmit={
                handleModalSubmit
              }
            >
              <input
                className={
                  styles.modalInput
                }
                value={
                  inputValue
                }
                onChange={(
                  e
                ) =>
                  setInputValue(
                    e.target.value
                  )
                }
              />

              <div
                className={
                  styles.modalActions
                }
              >
                <button
                  type="submit"
                  className={
                    styles.btnPrimary
                  }
                >
                  Adivinar
                </button>

                {selectedWordData.extraHint &&
                  !revealedExtraHints.includes(
                    selectedWordData.id
                  ) && (
                    <button
                      type="button"
                      className={
                        styles.btnExtra
                      }
                      onClick={() =>
                        revealExtraHint(
                          selectedWordData.id
                        )
                      }
                    >
                      Pista extra
                    </button>
                  )}
              </div>
            </form>
          </div>
        </div>
      )}

      <EndGameScreen
        isVisible={
          isGameComplete
        }
        fullBinaryCode={
          fullBinaryCode
        }
      />
    </>
  );
}