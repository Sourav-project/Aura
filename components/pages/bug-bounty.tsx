'use client';

import { useState } from 'react';

interface BugBountyProps {
  onBack: () => void;
  userCredits: number;
  setUserCredits: (credits: number) => void;
}

interface Bug {
  id: number;
  type: 'typo' | 'broken-link' | 'grammar' | 'feature';
  description: string;
  location: string;
  severity: 'low' | 'medium' | 'high';
  reported: boolean;
  reward: number;
}

export function BugBounty({ onBack, userCredits, setUserCredits }: BugBountyProps) {
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'completed'>('ready');
  const [bugs, setBugs] = useState<Bug[]>([
    {
      id: 1,
      type: 'typo',
      description: 'Typo in dashboard header',
      location: 'Dashboard page',
      severity: 'low',
      reported: false,
      reward: 5,
    },
    {
      id: 2,
      type: 'broken-link',
      description: 'Broken link in navigation',
      location: 'Career Forge section',
      severity: 'medium',
      reward: 10,
    },
    {
      id: 3,
      type: 'grammar',
      description: 'Grammar error in help text',
      location: 'Security Shield page',
      severity: 'low',
      reward: 5,
    },
    {
      id: 4,
      type: 'feature',
      description: 'Missing success message after upload',
      location: 'Intelligence Hub',
      severity: 'high',
      reward: 25,
    },
    {
      id: 5,
      type: 'typo',
      description: 'Inconsistent capitalization',
      location: 'Profile page',
      severity: 'low',
      reward: 5,
    },
  ]);

  const [totalEarned, setTotalEarned] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);

  const startGame = () => {
    setGameState('playing');
    setTotalEarned(0);
    setBadges([]);
    setBugs((prev) => prev.map((b) => ({ ...b, reported: false })));
  };

  const reportBug = (id: number) => {
    const bug = bugs.find((b) => b.id === id);
    if (!bug || bug.reported) return;

    setBugs((prev) => prev.map((b) => (b.id === id ? { ...b, reported: true } : b)));

    setTotalEarned((prev) => prev + bug.reward);

    // Award badges
    if (bug.severity === 'high' && !badges.includes('Critical Hunter')) {
      setBadges((prev) => [...prev, 'Critical Hunter']);
    }
  };

  const completedCount = bugs.filter((b) => b.reported).length;
  const totalReward = bugs.reduce((sum, b) => sum + (b.reported ? b.reward : 0), 0);

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <button onClick={onBack} className="mb-6 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors font-semibold flex items-center gap-2">
          ← Back
        </button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Social Bug Bounty</h1>
          <p className="text-muted-foreground">Hunt for bugs across the platform and earn rewards!</p>
        </div>

        {gameState === 'ready' && (
          <div className="bg-card border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🐛</div>
            <h2 className="text-3xl font-bold mb-4">Help Us Improve</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Find typos, broken links, and feature issues. Report them and earn credits plus exclusive Hunter badges!
            </p>
            <button onClick={startGame} className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-lg hover:scale-105 transition-transform active:scale-95">
              Start Hunting
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card border border-primary/30 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Bugs Found</p>
                <p className="text-3xl font-bold gradient-text">
                  {completedCount} / {bugs.length}
                </p>
              </div>
              <div className="bg-card border border-secondary/30 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Credits Earned</p>
                <p className="text-3xl font-bold text-secondary">{totalReward}</p>
              </div>
              <div className="bg-card border border-accent/30 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Badges Earned</p>
                <p className="text-3xl font-bold text-accent">{badges.length}</p>
              </div>
            </div>

            {/* Bugs List */}
            <div className="space-y-3">
              {bugs.map((bug) => (
                <div
                  key={bug.id}
                  className={`p-4 rounded-lg border transition-all ${
                    bug.reported
                      ? 'bg-green-500/10 border-green-500/50'
                      : 'bg-card border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-2xl flex-shrink-0">
                          {bug.type === 'typo' && '✏️'}
                          {bug.type === 'broken-link' && '🔗'}
                          {bug.type === 'grammar' && '📝'}
                          {bug.type === 'feature' && '⚙️'}
                        </span>
                        <h3 className="font-bold break-words">{bug.description}</h3>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded flex-shrink-0 ${
                            bug.severity === 'high'
                              ? 'bg-red-500/20 text-red-400'
                              : bug.severity === 'medium'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {bug.severity.charAt(0).toUpperCase() + bug.severity.slice(1)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">📍 {bug.location}</p>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-2">Reward</p>
                        <p className="text-lg font-bold text-secondary">{bug.reward} Cr</p>
                      </div>
                      <button
                        onClick={() => reportBug(bug.id)}
                        disabled={bug.reported}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all whitespace-nowrap flex-shrink-0 ${
                          bug.reported
                            ? 'bg-green-500/20 text-green-400 border border-green-500'
                            : 'bg-primary hover:bg-primary/90 text-white hover:scale-105 active:scale-95'
                        }`}
                      >
                        {bug.reported ? '✓ Reported' : 'Report Bug'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Complete Button */}
            {completedCount > 0 && (
              <button
                onClick={() => {
                  setGameState('completed');
                  setUserCredits(userCredits + totalReward);
                }}
                className="w-full px-6 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:scale-105 transition-transform"
              >
                Submit All Reports & Claim Rewards
              </button>
            )}
          </div>
        )}

        {gameState === 'completed' && (
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-8 text-center glow-pink">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold mb-2">Thank You, Bug Hunter!</h2>

            <div className="mb-6">
              <p className="text-muted-foreground mb-3">Total Bugs Found</p>
              <p className="text-5xl font-bold gradient-text mb-4">{completedCount}</p>
              <div className="text-center mb-4">
                <p className="text-muted-foreground mb-1">Credits Awarded</p>
                <p className="text-4xl font-bold text-secondary">{totalReward}</p>
              </div>
            </div>

            {badges.length > 0 && (
              <div className="mb-6 bg-card border border-border rounded-lg p-4">
                <p className="font-semibold mb-3">Badges Earned:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {badges.map((badge) => (
                    <span key={badge} className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full font-semibold text-sm">
                      🏆 {badge}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <button onClick={startGame} className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:scale-105 transition-transform">
                Hunt Again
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
