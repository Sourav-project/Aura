'use client';

import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface ThreatDatabaseUpdateProps {
  onBack: () => void;
}

export function ThreatDatabaseUpdate({ onBack }: ThreatDatabaseUpdateProps) {
  const [updating, setUpdating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleUpdate = () => {
    setUpdating(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 25;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setUpdating(false);
          setCompleted(true);
          setTimeout(() => onBack(), 2000);
        }, 500);
      } else {
        setProgress(currentProgress);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors">
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Update Threat Database</h1>
        <p className="text-muted-foreground mb-8">Keep your security definitions current</p>

        {completed ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">✅</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Database Updated!</h2>
            <p className="text-muted-foreground">Threat definitions have been updated to latest version. Your system is protected against 45,000+ known threats.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Database Info */}
            <div className="bg-card border border-primary/30 rounded-xl p-8 neon-border-pink">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Current Version</p>
                  <p className="text-3xl font-bold">v4.8.2</p>
                  <p className="text-xs text-muted-foreground mt-1">Updated 2 hours ago</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Latest Version</p>
                  <p className="text-3xl font-bold text-secondary">v4.8.5</p>
                  <p className="text-xs text-green-400 mt-1">Update available</p>
                </div>
              </div>

              <div className="bg-background border border-border rounded-lg p-4 mb-6">
                <p className="font-semibold mb-2">📊 What's New in v4.8.5:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>✓ 2,500+ new threat signatures added</li>
                  <li>✓ Improved ransomware detection</li>
                  <li>✓ Enhanced phishing pattern recognition</li>
                  <li>✓ Performance improvements</li>
                </ul>
              </div>

              {!updating && (
                <button
                  onClick={handleUpdate}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold hover:opacity-90 transition-all glow-pink flex items-center justify-center gap-2"
                >
                  <RefreshCw size={20} />
                  Start Update
                </button>
              )}
            </div>

            {/* Progress */}
            {updating && (
              <div className="bg-card border border-secondary/30 rounded-xl p-8 neon-border-cyan">
                <div className="flex items-center gap-4 mb-6">
                  <div className="animate-spin">⚙️</div>
                  <div>
                    <p className="font-bold">Downloading threat definitions...</p>
                    <p className="text-sm text-muted-foreground">This may take a few minutes</p>
                  </div>
                </div>

                <div className="w-full h-3 rounded-full bg-muted overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-secondary to-accent transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>

                <p className="text-center text-sm text-muted-foreground">{Math.round(progress)}% Complete</p>
              </div>
            )}

            {/* Features */}
            <div className="bg-card border border-accent/30 rounded-xl p-8 neon-border-purple">
              <h2 className="text-xl font-bold mb-6">Protection Features</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { icon: '🛡️', title: 'Malware Signatures', desc: '45,000+ malware variants' },
                  { icon: '🚨', title: 'Ransomware Detection', desc: 'Real-time encrypted file detection' },
                  { icon: '🎣', title: 'Phishing Protection', desc: '12,000+ phishing sites blocked' },
                  { icon: '⚡', title: 'Zero-Day Defense', desc: 'Behavioral analysis enabled' },
                  { icon: '🔗', title: 'URL Filtering', desc: '5M+ malicious URLs' },
                  { icon: '📧', title: 'Email Protection', desc: 'Advanced email scanning' },
                ].map((feature, idx) => (
                  <div key={idx} className="p-4 bg-background border border-border rounded-lg">
                    <div className="text-2xl mb-2">{feature.icon}</div>
                    <p className="font-semibold text-sm">{feature.title}</p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
