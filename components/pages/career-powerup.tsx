'use client';

import { useState } from 'react';

interface CareerPowerUpProps {
  onBack: () => void;
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

interface Island {
  id: number;
  name: string;
  description: string;
  icon: string;
  credits: number;
  completed: boolean;
  type: 'milestone' | 'achievement' | 'bonus';
}

export function CareerPowerUp({ onBack, userCredits, setUserCredits }: CareerPowerUpProps) {
  const [islands, setIslands] = useState<Island[]>([
    {
      id: 1,
      name: 'Profile Island',
      description: 'Complete your profile information',
      icon: '📋',
      credits: 10,
      completed: false,
      type: 'milestone',
    },
    {
      id: 2,
      name: 'Skills Island',
      description: 'Add at least 3 skills',
      icon: '🎯',
      credits: 15,
      completed: false,
      type: 'milestone',
    },
    {
      id: 3,
      name: 'Portfolio Island',
      description: 'Upload a project or portfolio',
      icon: '🎨',
      credits: 20,
      completed: false,
      type: 'achievement',
    },
    {
      id: 4,
      name: 'Interview Island',
      description: 'Complete your first interview',
      icon: '🎤',
      credits: 25,
      completed: false,
      type: 'achievement',
    },
    {
      id: 5,
      name: 'Teaching Island',
      description: 'Teach your first skill',
      icon: '👨‍🏫',
      credits: 30,
      completed: false,
      type: 'achievement',
    },
    {
      id: 6,
      name: 'Community Island',
      description: 'Help 5 community members',
      icon: '🤝',
      credits: 20,
      completed: false,
      type: 'bonus',
    },
  ]);

  const [totalEarned, setTotalEarned] = useState(0);
  const [animation, setAnimation] = useState<number | null>(null);

  const landOnIsland = (id: number) => {
    const island = islands.find((i) => i.id === id);
    if (!island || island.completed) return;

    setAnimation(id);

    // Simulate treasure chest opening
    setTimeout(() => {
      setIslands((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, completed: true }
            : i
        )
      );

      const newTotal = totalEarned + island.credits;
      setTotalEarned(newTotal);
      setUserCredits(userCredits + island.credits);
      setAnimation(null);
    }, 600);
  };

  const completedCount = islands.filter((i) => i.completed).length;
  const totalPossible = islands.reduce((sum, i) => sum + i.credits, 0);
  const currentEarned = islands
    .filter((i) => i.completed)
    .reduce((sum, i) => sum + i.credits, 0);

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <div className="max-w-5xl mx-auto p-6">
        {/* Header */}
        <button onClick={onBack} className="mb-6 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors font-semibold flex items-center gap-2">
          ← Back
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Career Power-Up Map</h1>
          <p className="text-muted-foreground">Navigate islands and unlock treasure chests with credits!</p>
        </div>

        {/* Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-primary/30 rounded-lg p-4 glow-pink">
            <p className="text-sm text-muted-foreground mb-1">Islands Conquered</p>
            <p className="text-3xl font-bold gradient-text">
              {completedCount} / {islands.length}
            </p>
          </div>
          <div className="bg-card border border-secondary/30 rounded-lg p-4 glow-cyan">
            <p className="text-sm text-muted-foreground mb-1">Total Credits Earned</p>
            <p className="text-3xl font-bold text-secondary">{currentEarned}</p>
          </div>
          <div className="bg-card border border-accent/30 rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-1">Possible Remaining</p>
            <p className="text-3xl font-bold text-accent">{totalPossible - currentEarned}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="w-full h-4 rounded-full bg-muted/50 overflow-hidden border border-border">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{ width: `${(completedCount / islands.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Islands Map */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {islands.map((island, index) => (
            <div key={island.id} className="relative">
              {/* Island Card */}
              <button
                onClick={() => landOnIsland(island.id)}
                disabled={island.completed}
                className={`w-full h-full rounded-xl p-6 text-center transition-all duration-300 transform ${
                  island.completed
                    ? 'bg-muted/30 border border-border opacity-60 cursor-default'
                    : 'bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/50 hover:scale-105 hover:shadow-lg cursor-pointer active:scale-95'
                } ${
                  animation === island.id ? 'animate-bounce' : ''
                }`}
              >
                <div className="text-6xl mb-3">{island.icon}</div>
                <h3 className="font-bold mb-1">{island.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{island.description}</p>

                {island.completed ? (
                  <div className="text-green-400 font-bold text-sm">✓ Conquered</div>
                ) : (
                  <div className="bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm py-2 rounded-lg">
                    +{island.credits} Credits
                  </div>
                )}
              </button>

              {/* Treasure Chest Animation */}
              {island.completed && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="text-4xl animate-bounce">💎</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Completion Message */}
        {completedCount === islands.length && (
          <div className="mt-12 bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-3xl font-bold mb-2">Amazing Achievement!</h2>
            <p className="text-muted-foreground mb-4">You've conquered all islands and unlocked {totalPossible} credits!</p>
            <button
              onClick={() => {
                setIslands((prev) => prev.map((i) => ({ ...i, completed: false })));
                setTotalEarned(0);
              }}
              className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:scale-105 transition-transform"
            >
              Reset Map
            </button>
          </div>
        )}

        {/* Tips */}
        <div className="mt-12 bg-card border border-border rounded-lg p-6">
          <p className="font-semibold mb-3">💡 Tips for Success:</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Complete all islands to maximize your credit earnings</li>
            <li>• Islands represent key professional milestones</li>
            <li>• Each completed island unlocks a treasure chest of credits</li>
            <li>• Build your profile gradually for sustainable growth</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
