'use client';

import { ArrowLeft, Zap } from 'lucide-react';
import { useState } from 'react';

interface AutoOrganizePageProps {
  onBack: () => void;
}

export function AutoOrganizePage({ onBack }: AutoOrganizePageProps) {
  const [organizing, setOrganizing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleOrganize = () => {
    setOrganizing(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 20;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setOrganizing(false);
          setCompleted(true);
        }, 500);
      } else {
        setProgress(currentProgress);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors">
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Auto-Organize Files</h1>
        <p className="text-muted-foreground mb-8">AI will intelligently categorize and organize all your files</p>

        {completed ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">✅</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Organization Complete!</h2>
            <p className="text-muted-foreground mb-6">127 files organized into 8 categories. Your file structure is now optimized.</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-background p-3 rounded-lg">
                <p className="font-bold">📄 Documents</p>
                <p className="text-muted-foreground">45 files</p>
              </div>
              <div className="bg-background p-3 rounded-lg">
                <p className="font-bold">🖼️ Images</p>
                <p className="text-muted-foreground">32 files</p>
              </div>
              <div className="bg-background p-3 rounded-lg">
                <p className="font-bold">📹 Videos</p>
                <p className="text-muted-foreground">18 files</p>
              </div>
              <div className="bg-background p-3 rounded-lg">
                <p className="font-bold">📊 Archives</p>
                <p className="text-muted-foreground">32 files</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-card border border-primary/30 rounded-xl p-8 neon-border-pink">
              <div className="mb-8">
                <p className="text-muted-foreground mb-2">Files Ready for Organization</p>
                <p className="text-4xl font-bold text-primary">127 files</p>
                <p className="text-sm text-muted-foreground mt-1">Across your entire storage</p>
              </div>

              <div className="bg-background border border-border rounded-lg p-4 mb-8 space-y-3">
                <p className="font-semibold text-sm">Organization Rules:</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Files grouped by type (Documents, Images, Videos, etc.)</li>
                  <li>✓ Subfolders created by date and project</li>
                  <li>✓ Duplicates detected and merged</li>
                  <li>✓ Sensitive files flagged for encryption</li>
                </ul>
              </div>

              {!organizing && (
                <button
                  onClick={handleOrganize}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold hover:opacity-90 transition-all glow-pink flex items-center justify-center gap-2"
                >
                  <Zap size={20} />
                  Start Auto-Organize
                </button>
              )}
            </div>

            {organizing && (
              <div className="bg-card border border-secondary/30 rounded-xl p-8 neon-border-cyan">
                <div className="flex items-center gap-4 mb-6">
                  <div className="animate-spin text-2xl">⚙️</div>
                  <div>
                    <p className="font-bold">Analyzing and organizing files...</p>
                    <p className="text-sm text-muted-foreground">Please do not close this window</p>
                  </div>
                </div>

                <div className="w-full h-3 rounded-full bg-muted overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-secondary to-accent transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>

                <p className="text-center text-sm text-muted-foreground">{Math.round(progress)}% Complete</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
