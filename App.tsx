
import React, { useState, useCallback } from 'react';
import GameMenu from './components/GameMenu';
import SudokuSolver from './components/SudokuSolver';
import MathQuiz from './components/MathQuiz';
import Header from './components/Header';
import { Game } from './types';
import { GAMES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(0);

  const totalPages = GAMES.length + 1; // +1 for the menu

  const handleSelectGame = useCallback((gameId: string) => {
    const gameIndex = GAMES.findIndex(g => g.id === gameId);
    if (gameIndex !== -1) {
      setCurrentPage(gameIndex + 1);
    }
  }, []);

  const handleGoHome = useCallback(() => {
    setCurrentPage(0);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const handlePrev = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  const renderPage = () => {
    if (currentPage === 0) {
      return <GameMenu games={GAMES} onSelectGame={handleSelectGame} />;
    }
    const game = GAMES[currentPage - 1];
    if (!game) return <GameMenu games={GAMES} onSelectGame={handleSelectGame} />;

    switch (game.id) {
      case 'sudoku':
        return <SudokuSolver />;
      case 'math-quiz':
        return <MathQuiz />;
      default:
        return <GameMenu games={GAMES} onSelectGame={handleSelectGame} />;
    }
  };

  const pageTitle = currentPage === 0 ? "Game Hub" : GAMES[currentPage - 1]?.title;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center p-4 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <Header 
          title={pageTitle}
          onPrev={handlePrev}
          onNext={handleNext}
          onHome={handleGoHome}
          isHome={currentPage === 0}
        />
        <main className="mt-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
