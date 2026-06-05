import PuzzleBoard from './components/PuzzleBoard';

export const metadata = {
  title: 'Misterio de las Palabras',
  description: 'Un puzzle interactivo inspirado en Scrabble',
};

export default function Home() {
  return (
    <main>
      <PuzzleBoard />
    </main>
  );
}
