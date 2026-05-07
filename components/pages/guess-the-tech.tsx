'use client';

import { useState, useEffect } from 'react';

interface GuessTheTechProps {
  onBack: () => void;
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

export function GuessTheTech({ onBack, userCredits, setUserCredits }: GuessTheTechProps) {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'completed'>('ready');
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [creditsEarned, setCreditsEarned] = useState(0);
  const [blurAmount, setBlurAmount] = useState(20);
  const [revealed, setRevealed] = useState(false);
  const [userGuess, setUserGuess] = useState('');

  const logos = [
    { name: 'React', icon: '⚛️', hint: 'Popular UI library' },
    { name: 'Node.js', icon: '🟢', hint: 'JavaScript runtime' },
    { name: 'Docker', icon: '🐳', hint: 'Container platform' },
    { name: 'AWS', icon: '☁️', hint: 'Cloud services' },
    { name: 'Python', icon: '🐍', hint: 'Programming language' },
  ];

  const totalRounds = logos.length;

  const startGame = () => {
    setGameState('playing');
    setCurrentRound(0);
    setScore(0);
    setBlurAmount(20);
    setRevealed(false);
    setUserGuess('');
  };

  const handleGuess = (guess: string) => {
    setRevealed(true);
    setBlurAmount(0);

    if (guess.toLowerCase() === logos[currentRound].name.toLowerCase()) {
      const creditsForThisRound = Math.max(15, 40 - blurAmount);
      setScore((prev) => prev + 1);
      setCreditsEarned((prev) => prev + creditsForThisRound);
    }

    setTimeout(() => {
      if (currentRound < totalRounds - 1) {
        setCurrentRound((prev) => prev + 1);
        setBlurAmount(20);
        setRevealed(false);
        setUserGuess('');
      } else {
        setGameState('completed');
        setUserCredits(userCredits + creditsEarned);
      }
    }, 2000);
  };

  const unblur = () => {
    setBlurAmount(Math.max(0, blurAmount - 5));
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <div className="max-w-3xl mx-auto p-6">
        {/* Header */}
        <button onClick={onBack} className="mb-6 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors font-semibold flex items-center gap-2">
          ← Back
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Guess the Tech</h1>
          <p className="text-muted-foreground">Unblur logos to identify tech companies. Guess early for more credits!</p>
        </div>

        {gameState === 'ready' && (
          <div className="bg-card border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-3xl font-bold mb-4">Unblur Challenge</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Identify 5 tech company logos. Each unblur costs clarity = less credits. Guess accurately for maximum rewards!
            </p>
            <button onClick={startGame} className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-lg hover:scale-105 transition-transform active:scale-95">
              Start Game
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="space-y-6">
            {/* Progress */}
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">
                Question {currentRound + 1} of {totalRounds}
              </div>
              <div className="text-lg font-semibold">Score: {score}</div>
            </div>

            {/* Logo Display */}
            <div className="bg-card border border-border rounded-lg p-12 flex items-center justify-center min-h-64">
              <div
                className="text-8xl transition-all duration-300"
                style={{ filter: `blur(${blurAmount}px)` }}
              >
                {logos[currentRound].icon}
              </div>
            </div>

            {/* Hint */}
            <p className="text-center text-muted-foreground">💡 {logos[currentRound].hint}</p>

            {/* Blur Control */}
            <div className="space-y-3">
              <button
                onClick={unblur}
                disabled={blurAmount === 0 || revealed}
                className="w-full px-4 py-2 bg-primary/20 border border-primary/50 rounded-lg font-semibold hover:bg-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Unblur (-5 Clarity) - Current: {blurAmount}%
              </button>
            </div>

            {/* Input & Answer */}
            <div className="space-y-3">
              <input
                type="text"
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !revealed && handleGuess(userGuess)}
                placeholder="Type your guess..."
                className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none font-semibold"
                disabled={revealed}
              />
              <button
                onClick={() => handleGuess(userGuess)}
                disabled={revealed || !userGuess.trim()}
                className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {revealed ? 'Next...' : 'Submit Guess'}
              </button>
            </div>

            {/* Result Feedback */}
            {revealed && (
              <div className={`p-4 rounded-lg text-center font-bold ${
                userGuess.toLowerCase() === logos[currentRound].name.toLowerCase()
                  ? 'bg-green-500/20 border border-green-500 text-green-400'
                  : 'bg-red-500/20 border border-red-500 text-red-400'
              }`}>
                {userGuess.toLowerCase() === logos[currentRound].name.toLowerCase()
                  ? `✓ Correct! It was ${logos[currentRound].name}`
                  : `✗ Wrong! It was ${logos[currentRound].name}`}
              </div>
            )}
          </div>
        )}

        {gameState === 'completed' && (
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-2">Game Over!</h2>
            <div className="mb-6">
              <p className="text-muted-foreground mb-3">Final Score</p>
              <p className="text-5xl font-bold gradient-text mb-4">{score} / {totalRounds}</p>
              <div className="text-center mb-4">
                <p className="text-muted-foreground mb-1">Credits Earned</p>
                <p className="text-4xl font-bold text-secondary">{creditsEarned}</p>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <button onClick={startGame} className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:scale-105 transition-transform">
                Play Again
              </button>
              <button onClick={onBack} className="px-6 py-3 bg-muted hover:bg-muted/80 font-semibold rounded-lg transition-all">
                Back to Games
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
