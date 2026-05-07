'use client';

import { ArrowLeft, BarChart3 } from 'lucide-react';
import { useState } from 'react';

interface GenerateReportPageProps {
  onBack: () => void;
}

export function GenerateReportPage({ onBack }: GenerateReportPageProps) {
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 20;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setGenerating(false);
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
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Generate Organization Report</h1>
        <p className="text-muted-foreground mb-8">Analyze and visualize your file organization metrics</p>

        {completed ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">📊</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Report Generated!</h2>
            <p className="text-muted-foreground mb-8">Your comprehensive organization report is ready for download</p>

            <div className="space-y-4 text-left">
              <div className="bg-background border border-border rounded-lg p-4">
                <p className="font-semibold text-sm mb-2">📈 Organization Score</p>
                <p className="text-3xl font-bold text-primary mb-2">87/100</p>
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '87%' }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Total Files</p>
                  <p className="text-2xl font-bold">1,247</p>
                </div>
                <div className="bg-background border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Storage Used</p>
                  <p className="text-2xl font-bold">142 GB</p>
                </div>
              </div>

              <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-colors">
                📥 Download Report (PDF)
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-card border border-primary/30 rounded-xl p-8 neon-border-pink">
              <div className="mb-8">
                <p className="text-muted-foreground mb-2">Report Scope</p>
                <p className="text-2xl font-bold text-primary">Full File System Analysis</p>
              </div>

              <div className="bg-background border border-border rounded-lg p-4 mb-8 space-y-3">
                <p className="font-semibold text-sm">📋 Report Includes:</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Organization score and grade</li>
                  <li>✓ File type distribution breakdown</li>
                  <li>✓ Storage usage patterns</li>
                  <li>✓ Duplicate file analysis</li>
                  <li>✓ Encryption coverage metrics</li>
                  <li>✓ Recommendations for improvement</li>
                </ul>
              </div>

              {!generating && (
                <button
                  onClick={handleGenerate}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold hover:opacity-90 transition-all glow-pink flex items-center justify-center gap-2"
                >
                  <BarChart3 size={20} />
                  Generate Report
                </button>
              )}
            </div>

            {generating && (
              <div className="bg-card border border-secondary/30 rounded-xl p-8 neon-border-cyan">
                <div className="flex items-center gap-4 mb-6">
                  <div className="animate-spin text-2xl">📊</div>
                  <div>
                    <p className="font-bold">Analyzing your file system...</p>
                    <p className="text-sm text-muted-foreground">Processing 1,247 files</p>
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
