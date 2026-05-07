'use client';

import { useState } from 'react';

interface GamesHubProps {
  userCredits: number;
  setUserCredits: (credits: number) => void;
  onGameSelect?: (game: string) => void;
}

export function GamesHub({ userCredits, setUserCredits, onGameSelect }: GamesHubProps) {
  const [animate, setAnimate] = useState(true);

  const games = [
    {
      id: 'logic-speedrun',
      name: 'Logic Speedrun',
      icon: '⚡',
      description: 'Identify syntax errors in code within 15 seconds',
      credits: '20-50',
      color: 'from-blue-500 to-cyan-500',
      difficulty: 'Medium',
      rating: 4.7,
      plays: '2.3K',
    },
    {
      id: 'guess-the-tech',
      name: 'Guess the Tech',
      icon: '🔍',
      description: 'Unblur tech logos to identify companies',
      credits: '15-40',
      color: 'from-purple-500 to-pink-500',
      difficulty: 'Easy',
      rating: 4.9,
      plays: '5.1K',
    },
    {
      id: 'elevator-pitch',
      name: 'Elevator Pitch AI',
      icon: '🎤',
      description: 'Create winning sales pitches against AI',
      credits: '30-60',
      color: 'from-orange-500 to-red-500',
      difficulty: 'Hard',
      rating: 4.5,
      plays: '1.8K',
    },
    {
      id: 'career-powerup',
      name: 'Career Power-Up Map',
      icon: '🗺️',
      description: 'Complete milestones and unlock treasure chests',
      credits: '10-30',
      color: 'from-green-500 to-emerald-500',
      difficulty: 'Easy',
      rating: 4.8,
      plays: '3.2K',
    },
    {
      id: 'bug-bounty',
      name: 'Bug Bounty Hunter',
      icon: '🐛',
      description: 'Find typos and broken links for rewards',
      credits: '5-25',
      color: 'from-amber-500 to-yellow-500',
      difficulty: 'Easy',
      rating: 4.6,
      plays: '1.5K',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 20, 147, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(255, 20, 147, 0.6)); }
        }
      `}</style>

      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div
          className={`mb-12 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ animation: animate ? 'slideUp 0.6s ease-out 0.1s both' : 'none' }}
        >
          <h1 className="text-5xl font-bold gradient-text mb-3">Game VEDA</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Earn AURA Credits through engaging micro-challenges and professional development games
          </p>
          <div className="flex items-center gap-4 bg-card border border-primary/30 rounded-lg p-4 glow-pink">
            <div className="text-4xl">💎</div>
            <div>
              <p className="text-sm text-muted-foreground">Current Balance</p>
              <p className="text-3xl font-bold gradient-text-pink-cyan">{userCredits} AURA Credits</p>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, index) => (
            <div
              key={game.id}
              className={`group cursor-pointer transition-all duration-300 ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? `slideUp 0.6s ease-out ${0.2 + index * 0.1}s both` : 'none',
              }}
              onClick={() => onGameSelect?.(game.id)}
            >
              <div className={`relative h-full rounded-xl bg-gradient-to-br ${game.color} p-6 text-white transform group-hover:scale-105 group-hover:shadow-2xl transition-all duration-300 overflow-hidden`}>
                {/* Background effect */}
                <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ animation: 'pulse-glow 2s ease-in-out infinite' }} />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{game.icon}</div>
                    <div className="text-right">
                      <div className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        {game.difficulty}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-2">{game.name}</h3>
                  <p className="text-sm text-white/80 mb-4 flex-1">{game.description}</p>

                  <div className="space-y-3 border-t border-white/20 pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/80">Reward</span>
                      <span className="font-bold text-lg">{game.credits} Cr</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white/70">
                      <span>⭐ {game.rating}</span>
                      <span>👥 {game.plays} plays</span>
                    </div>
                    <button className="w-full mt-3 bg-white text-black font-semibold py-2 rounded-lg hover:bg-white/90 transition-all active:scale-95">
                      Play Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div
          className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 ${
            animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ animation: animate ? 'slideUp 0.6s ease-out 0.7s both' : 'none' }}
        >
          <div className="bg-card border border-primary/30 rounded-lg p-6 glow-pink">
            <div className="text-3xl mb-3">🏆</div>
            <h3 className="font-bold mb-2">How It Works</h3>
            <p className="text-sm text-muted-foreground">
              Play mini-games, earn credits instantly, and unlock achievements to level up your professional profile.
            </p>
          </div>
          <div className="bg-card border border-secondary/30 rounded-lg p-6 glow-cyan">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="font-bold mb-2">Redeem Credits</h3>
            <p className="text-sm text-muted-foreground">
              Use earned credits for courses, marketplace items, or convert to real rewards.
            </p>
          </div>
          <div className="bg-card border border-accent/30 rounded-lg p-6">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="font-bold mb-2">Track Progress</h3>
            <p className="text-sm text-muted-foreground">
              Monitor your earning streak, achievements, and climb the global leaderboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
