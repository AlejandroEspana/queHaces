const fs = require('fs');

const words = [
  "KNOTTING", "FLUFF", "ONANISMO", "FEMBOY", "EKKO", "CATEGORIA", "OMEGAVERSE", 
  "FANFIC", "VELOCISTA", "ROLEPLAY", "AUTISMO", "REDGUY", "HEIMERDINGER", 
  "BUBBLE", "YOUARETHERIGHTONE", "HAIKYUU", "LIMONADADECOCO"
].map((w, i) => ({ id: i + 1, text: w }));

words.sort((a, b) => b.text.length - a.text.length);

const grid = {};
const placedWords = [];

function canPlace(word, r, c, dir) {
  let intersects = false;
  const len = word.length;
  // Check bounds and collisions
  for (let i = 0; i < len; i++) {
    const cr = dir === 'H' ? r : r + i;
    const cc = dir === 'H' ? c + i : c;
    
    // If there is already a letter
    if (grid[`${cr},${cc}`]) {
      if (grid[`${cr},${cc}`] !== word[i]) return false;
      intersects = true;
    }
    
    // Check adjacent cells to avoid words touching side-by-side
    // For H word: check top and bottom cells
    // For V word: check left and right cells
    // Also check the cell before the start and after the end
    if (dir === 'H') {
      if (!grid[`${cr},${cc}`] && (grid[`${cr-1},${cc}`] || grid[`${cr+1},${cc}`])) return false;
    } else {
      if (!grid[`${cr},${cc}`] && (grid[`${cr},${cc-1}`] || grid[`${cr},${cc+1}`])) return false;
    }
  }
  
  // Check before and after word
  if (dir === 'H') {
    if (grid[`${r},${c-1}`] || grid[`${r},${c+len}`]) return false;
  } else {
    if (grid[`${r-1},${c}`] || grid[`${r+len},${c}`]) return false;
  }

  return intersects || placedWords.length === 0;
}

function placeWord(wordObj, r, c, dir) {
  const word = wordObj.text;
  for (let i = 0; i < word.length; i++) {
    const cr = dir === 'H' ? r : r + i;
    const cc = dir === 'H' ? c + i : c;
    grid[`${cr},${cc}`] = word[i];
  }
  placedWords.push({ ...wordObj, r, c, dir });
}

// Greedy placement
placeWord(words[0], 0, 0, 'H');

let maxRetries = 1000;
let remaining = words.slice(1);

while(remaining.length > 0 && maxRetries > 0) {
  maxRetries--;
  let placedThisRound = false;
  
  for (let i = 0; i < remaining.length; i++) {
    const current = remaining[i];
    const wordText = current.text;
    let placed = false;
    
    // Try to attach to existing letters
    const positions = Object.keys(grid);
    for (let pos of positions) {
      if (placed) break;
      const [gr, gc] = pos.split(',').map(Number);
      const gLetter = grid[pos];
      
      for (let j = 0; j < wordText.length; j++) {
        if (wordText[j] === gLetter) {
          // Try Horizontal (if intersecting vertical)
          if (canPlace(wordText, gr, gc - j, 'H')) {
            placeWord(current, gr, gc - j, 'H');
            placed = true;
            break;
          }
          // Try Vertical (if intersecting horizontal)
          if (canPlace(wordText, gr - j, gc, 'V')) {
            placeWord(current, gr - j, gc, 'V');
            placed = true;
            break;
          }
        }
      }
    }
    
    if (placed) {
      remaining.splice(i, 1);
      placedThisRound = true;
      break;
    }
  }
  
  if (!placedThisRound) {
    // If we can't place a word by intersecting, we might have to place it disconnected, but crossword needs connection.
    console.log("Could not place:", remaining.map(r => r.text));
    break;
  }
}

console.log(JSON.stringify(placedWords, null, 2));
