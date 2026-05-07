'use client';

import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface HideSensitiveDataPageProps {
  onBack: () => void;
}

export function HideSensitiveDataPage({ onBack }: HideSensitiveDataPageProps) {
  const [hiding, setHiding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleHide = () => {
    setHiding(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 25;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setHiding(false);
          setCompleted(true);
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
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Hide Sensitive Data</h1>
        <p className="text-muted-foreground mb-8">Use steganography to hide files inside images</p>

        {completed ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">🔐</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Data Hidden Successfully!</h2>
            <p className="text-muted-foreground mb-6">18 sensitive files hidden in 5 cover images using advanced steganography.</p>
            <p className="text-sm text-yellow-400">💡 Only you know which images contain hidden data</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-card border border-primary/30 rounded-xl p-8 neon-border-pink">
              <div className="mb-8">
                <p className="text-muted-foreground mb-2">Files Ready for Hiding</p>
                <p className="text-4xl font-bold text-primary">18 files</p>
                <p className="text-sm text-muted-foreground mt-1">Using 5 cover images</p>
              </div>

              <div className="bg-background border border-border rounded-lg p-4 mb-8 space-y-3">
                <p className="font-semibold text-sm">🎨 Steganography Features:</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Advanced LSB (Least Significant Bit) encoding</li>
                  <li>✓ Lossless data preservation</li>
                  <li>✓ Cover images appear completely normal</li>
                  <li>✓ Password protected extraction</li>
                </ul>
              </div>

              {!hiding && (
                <button
                  onClick={handleHide}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold hover:opacity-90 transition-all glow-pink flex items-center justify-center gap-2"
                >
                  <EyeOff size={20} />
                  Hide Sensitive Data
                </button>
              )}
            </div>

            {hiding && (
              <div className="bg-card border border-secondary/30 rounded-xl p-8 neon-border-cyan">
                <div className="flex items-center gap-4 mb-6">
                  <div className="animate-spin text-2xl">🎨</div>
                  <div>
                    <p className="font-bold">Hiding data in images...</p>
                    <p className="text-sm text-muted-foreground">This is a secure one-way process</p>
                  </div>
                </div>

                <div className="w-full h-3 rounded-full bg-muted overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>

                <p className="text-center text-sm text-muted-foreground">{Math.round(progress)}% Complete</p>
              </div>
            )}

            {/* Benefits */}
            <div className="bg-card border border-accent/30 rounded-xl p-8 neon-border-purple">
              <h2 className="text-xl font-bold mb-6">Why Use Steganography?</h2>
              <div className="space-y-4">
                {[
                  { icon: '🕵️', title: 'True Invisibility', desc: 'Files hidden in plain sight' },
                  { icon: '🔐', title: 'Double Security', desc: 'Hidden + encrypted files' },
                  { icon: '📸', title: 'Natural Looking', desc: 'Cover images appear normal' },
                  { icon: '🤐', title: 'Deniability', desc: 'No one knows what you\'re protecting' },
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-2xl flex-shrink-0">{benefit.icon}</div>
                    <div>
                      <p className="font-semibold">{benefit.title}</p>
                      <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                    </div>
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
