export interface WordData {
  id: number;
  word: string; // The normalized word for grid
  originalText: string;
  hint: string;
  extraHint?: string;
  binaryFragments: string[];
  row: number;
  col: number;
  dir: 'H' | 'V';
  length: number;
}

const allBinary = [
  "01100011", "01111010", "01101011", "00110101", "01000010", "01101110", "00110000", "00110001",
  "01001000", "01010010", "01111000", "01101100", "01001010", "01101001", "01100111", "01010000",
  "01001101", "01101010", "00110000", "00110111", "01001011", "01101001", "01010101", "01110111",
  "01100011", "01101000", "00110100", "01110100", "01000001", "01101110", "01101111", "00110000",
  "01010000", "01000111", "01100100", "01101101", "01001010", "01010011", "01010001", "01001010",
  "01000101", "01000011", "00110000", "01100111", "01000101", "00110010", "01000101", "00110010",
  "01001100", "01010001", "01100111", "01100010", "01001011", "01010011", "01011001", "01011001",
  "01001010", "01000100", "01000001", "00111000", "01100101", "01000011", "01110011", "01010000",
  "01100110", "01100111", "01010001", "01100101", "01001011", "01101101", "01001101", "01000111",
  "01000011", "01010100", "01001101", "00111101"
];

export const fullBinaryCode = allBinary;

const wordDefinitions = [
  { id: 1, word: "KNOTTING", originalText: "Knotting", hint: "Tu categoría favorita jeje", r: 2, c: 20, dir: 'V' as const },
  { id: 2, word: "FLUFF", originalText: "Fluff", hint: "Ahora sí tu categoría favorita", r: 17, c: 0, dir: 'H' as const },
  { id: 3, word: "ONANISMO", originalText: "Onanismo", hint: "Varus lo hace diariamente", extraHint: "Esta muy solo", r: 4, c: 22, dir: 'V' as const },
  { id: 4, word: "FEMBOY", originalText: "Femboy", hint: "Un nombre: Ezreal", r: 15, c: 4, dir: 'H' as const },
  { id: 5, word: "EKKO", originalText: "Ekko", hint: "El papasito del TFT", r: 12, c: 15, dir: 'H' as const },
  { id: 6, word: "CATEGORIA", originalText: "Categoria", hint: "☝️", r: 3, c: 13, dir: 'V' as const },
  { id: 7, word: "OMEGAVERSE", originalText: "Omegaverse", hint: "Experta en el tema", r: 3, c: 15, dir: 'V' as const },
  { id: 8, word: "FANFIC", originalText: "Fanfic", hint: "Lectora profesional", r: 3, c: 4, dir: 'H' as const },
  { id: 9, word: "VELOCISTA", originalText: "Velocista", hint: "Impulse", r: 0, c: 17, dir: 'V' as const },
  { id: 10, word: "ROLEPLAY", originalText: "Roleplay", hint: "Soy experto en eso", extraHint: "Me persigue", r: 7, c: 2, dir: 'H' as const },
  { id: 11, word: "AUTISMO", originalText: "Autismo", hint: "Padecemos de esto", r: 13, c: 2, dir: 'H' as const },
  { id: 12, word: "REDGUY", originalText: "Red Guy", hint: "Llegó papá rojo", extraHint: "DHMIS", r: 1, c: 10, dir: 'H' as const },
  { id: 13, word: "HEIMERDINGER", originalText: "Heimerdinger", hint: "Viejo borracho y putero", extraHint: "Arcane", r: 0, c: 11, dir: 'V' as const },
  { id: 14, word: "BUBBLE", originalText: "Bubble", hint: "Terrorista, criminal, acosador, embarazado", extraHint: "The Amazing Digital Circus", r: 11, c: 3, dir: 'H' as const },
  { id: 15, word: "YOUARETHERIGHTONE", originalText: "You Are The Right One", hint: "Mi canción favorita", extraHint: "Sports", r: 5, c: 7, dir: 'H' as const },
  { id: 16, word: "HAIKYUU", originalText: "Haikyuu", hint: "Tu anime favorito", r: 12, c: 2, dir: 'V' as const },
  { id: 17, word: "LIMONADADECOCO", originalText: "Limonada de Coco", hint: "Nuestra bebida icónica", extraHint: "Caffeto", r: 2, c: 8, dir: 'V' as const }
];

// Sort definitions by ID just to be consistent with the earlier logic
wordDefinitions.sort((a, b) => a.id - b.id);

let binaryIndex = 0;
export const wordsData: WordData[] = wordDefinitions.map((def, index) => {
  // First 6 words get 5 blocks, the rest get 4
  const blocksCount = index < 6 ? 5 : 4;
  const fragments = allBinary.slice(binaryIndex, binaryIndex + blocksCount);
  binaryIndex += blocksCount;
  
  return {
    id: def.id,
    word: def.word,
    originalText: def.originalText,
    hint: def.hint,
    extraHint: def.extraHint,
    row: def.r,
    col: def.c,
    dir: def.dir,
    length: def.word.length,
    binaryFragments: fragments
  };
});

export const GRID_ROWS = 19;
export const GRID_COLS = 24;
