'use client';

import { useState } from 'react';

interface ElevatorPitchProps {
  onBack: () => void;
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

export function ElevatorPitch({ onBack, userCredits, setUserCredits }: ElevatorPitchProps) {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'completed'>('ready');
  const [product, setProduct] = useState('');
  const [pitch, setPitch] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [creditsEarned, setCreditsEarned] = useState(0);

  const products = [
    'AI-powered note-taking app',
    'Cloud storage for teams',
    'Cybersecurity monitoring tool',
    'Project management software',
  ];

  const keywords = ['ROI', 'scalability', 'automation', 'efficiency', 'growth', 'revenue', 'market', 'solution'];

  const startGame = () => {
    setGameState('playing');
    setProduct(products[Math.floor(Math.random() * products.length)]);
    setPitch('');
    setFeedback('');
    setScore(0);
  };

  const evaluatePitch = () => {
    let points = 0;
    let foundKeywords: string[] = [];

    const pitchLower = pitch.toLowerCase();

    keywords.forEach((keyword) => {
      if (pitchLower.includes(keyword.toLowerCase())) {
        points += 5;
        foundKeywords.push(keyword);
      }
    });

    // Bonus for length
    if (pitch.split(' ').length >= 15) points += 5;
    if (pitch.split(' ').length >= 25) points += 5;

    // Bonus for creativity
    if (pitch.includes('unique') || pitch.includes('innovative')) points += 5;

    const totalCredits = Math.min(60, 30 + points);
    setScore(points);
    setCreditsEarned(totalCredits);
    setFeedback(
      `Great pitch! Found ${foundKeywords.length} power keywords: ${foundKeywords.join(', ')}. Earned ${totalCredits} credits!`
    );

    setTimeout(() => {
      setGameState('completed');
      setUserCredits(userCredits + totalCredits);
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <div className="max-w-3xl mx-auto p-6">
        {/* Header */}
        <button onClick={onBack} className="mb-6 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors font-semibold flex items-center gap-2">
          ← Back
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Elevator Pitch AI Battle</h1>
          <p className="text-muted-foreground">Create a winning pitch using power keywords for bonus credits!</p>
        </div>

        {gameState === 'ready' && (
          <div className="bg-card border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🎤</div>
            <h2 className="text-3xl font-bold mb-4">Ready for the Pitch?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Create a compelling 30-second pitch for a random product. Use power keywords like ROI, scalability, and automation to earn more credits!
            </p>
            <button onClick={startGame} className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-lg hover:scale-105 transition-transform active:scale-95">
              Start Game
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="space-y-6">
            {/* Product Challenge */}
            <div className="bg-card border border-primary/30 rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-2">Product to Pitch:</p>
              <p className="text-3xl font-bold gradient-text">{product}</p>
            </div>

            {/* Power Keywords */}
            <div className="bg-card border border-secondary/30 rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-3">Power Keywords (use these for bonus points):</p>
              <div className="flex flex-wrap gap-2">
                {keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className={`px-3 py-1 rounded-full text-sm font-semibold transition-all ${
                      pitch.toLowerCase().includes(keyword.toLowerCase())
                        ? 'bg-green-500/20 border border-green-500 text-green-400'
                        : 'bg-muted/50 border border-border text-muted-foreground'
                    }`}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* Pitch Input */}
            <div className="space-y-3">
              <label className="text-sm text-muted-foreground">Your Pitch (aim for 15+ words):</label>
              <textarea
                value={pitch}
                onChange={(e) => setPitch(e.target.value)}
                placeholder="Write your compelling pitch here..."
                className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none font-medium resize-none"
                rows={4}
              />
              <p className="text-xs text-muted-foreground">Words: {pitch.split(' ').filter((w) => w).length}</p>
            </div>

            {/* Submit Button */}
            <button
              onClick={evaluatePitch}
              disabled={!pitch.trim() || pitch.split(' ').length < 10}
              className="w-full px-6 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Pitch
            </button>
          </div>
        )}

        {gameState === 'completed' && (
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-4">Pitch Evaluated!</h2>

            {feedback && (
              <div className="bg-card border border-secondary/30 rounded-lg p-4 mb-6 text-left">
                <p className="font-semibold text-secondary mb-2">AI Feedback:</p>
                <p>{feedback}</p>
              </div>
            )}

            <div className="mb-6">
              <p className="text-muted-foreground mb-2">Keywords Found</p>
              <p className="text-4xl font-bold text-secondary mb-4">{score} points</p>
              <div className="text-center mb-4">
                <p className="text-muted-foreground mb-1">Credits Earned</p>
                <p className="text-4xl font-bold gradient-text">{creditsEarned}</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button onClick={startGame} className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:scale-105 transition-transform">
                Try Again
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
