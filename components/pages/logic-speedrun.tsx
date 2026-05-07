'use client';

import { useState, useEffect } from 'react';

interface LogicSpeedrunProps {
  onBack: () => void;
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

export function LogicSpeedrun({ onBack, userCredits, setUserCredits }: LogicSpeedrunProps) {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'completed'>('ready');
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [creditsEarned, setCreditsEarned] = useState(0);

  const codeSnippets = [
    {
      code: `function sum(a, b) {\n  return a + b\n}`,
      error: 'Missing semicolon on line 2',
      correct: true,
    },
    {
      code: `const arr = [1, 2, 3]\narr.map(x => x * 2)`,
      error: 'Using const for immutable array',
      correct: false,
    },
    {
      code: `if (x > 5) {\n  console.log("big")\n}\nelse {`,
      error: 'Missing closing brace',
      correct: true,
    },
  ];

  const [currentSnippet, setCurrentSnippet] = useState(0);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState('completed');
          const earned = Math.max(20, Math.min(50, score * 5));
          setCreditsEarned(earned);
          setUserCredits(userCredits + earned);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, score, userCredits, setUserCredits]);

  const startGame = () => {
    setGameState('playing');
    setTimeLeft(15);
    setScore(0);
    setCurrentSnippet(0);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (codeSnippets[currentSnippet].correct === isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentSnippet < codeSnippets.length - 1) {
      setCurrentSnippet((prev) => prev + 1);
    } else {
      setGameState('completed');
      const earned = Math.max(20, Math.min(50, (score + 1) * 5));
      setCreditsEarned(earned);
      setUserCredits(userCredits + earned);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <div className="max-w-3xl mx-auto p-6">
        {/* Header */}
        <button onClick={onBack} className="mb-6 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors font-semibold flex items-center gap-2">
          ← Back
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Logic Speedrun</h1>
          <p className="text-muted-foreground">Identify code errors under pressure. 15 seconds per snippet.</p>
        </div>

        {gameState === 'ready' && (
          <div className="bg-card border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">⚡</div>
            <h2 className="text-3xl font-bold mb-4">Ready for the Challenge?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Review 3 code snippets in 15 seconds. Identify if there's an error or not. Earn up to 50 credits!
            </p>
            <button onClick={startGame} className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-lg hover:scale-105 transition-transform active:scale-95">
              Start Game
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="space-y-6">
            {/* Timer */}
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">
                Question {currentSnippet + 1} of {codeSnippets.length}
              </div>
              <div className={`text-4xl font-bold ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-primary'}`}>
                {timeLeft}s
              </div>
            </div>

            {/* Code Display */}
            <div className="bg-muted/20 border border-border rounded-lg p-6 font-mono text-sm overflow-auto">
              <pre className="text-foreground whitespace-pre-wrap break-words">{codeSnippets[currentSnippet].code}</pre>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleAnswer(false)}
                className="px-6 py-4 bg-green-500/20 border-2 border-green-500 text-green-400 rounded-lg font-bold hover:bg-green-500/30 transition-all active:scale-95"
              >
                ✓ No Error
              </button>
              <button
                onClick={() => handleAnswer(true)}
                className="px-6 py-4 bg-red-500/20 border-2 border-red-500 text-red-400 rounded-lg font-bold hover:bg-red-500/30 transition-all active:scale-95"
              >
                ✗ Has Error
              </button>
            </div>
          </div>
        )}

        {gameState === 'completed' && (
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-2">Game Over!</h2>
            <div className="mb-6">
              <p className="text-muted-foreground mb-3">Final Score</p>
              <p className="text-5xl font-bold gradient-text mb-4">{score} / {codeSnippets.length}</p>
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
