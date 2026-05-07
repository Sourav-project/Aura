'use client';

import { ArrowLeft, Lock } from 'lucide-react';
import { useState } from 'react';

interface EncryptSensitivePageProps {
  onBack: () => void;
}

export function EncryptSensitivePage({ onBack }: EncryptSensitivePageProps) {
  const [encrypting, setEncrypting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleEncrypt = () => {
    setEncrypting(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 25;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setEncrypting(false);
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
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Encrypt Sensitive Data</h1>
        <p className="text-muted-foreground mb-8">Protect your confidential files with military-grade encryption</p>

        {completed ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">🔒</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Encryption Complete!</h2>
            <p className="text-muted-foreground mb-6">24 sensitive files encrypted with AES-256. Only you can access these files.</p>
            <p className="text-sm text-yellow-400">💡 Encrypted files are marked with a 🔒 icon</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-card border border-primary/30 rounded-xl p-8 neon-border-pink">
              <div className="mb-8">
                <p className="text-muted-foreground mb-2">Files Ready for Encryption</p>
                <p className="text-4xl font-bold text-primary">24 files</p>
                <p className="text-sm text-muted-foreground mt-1">Resumes, financial records, personal documents</p>
              </div>

              <div className="bg-background border border-border rounded-lg p-4 mb-8 space-y-3">
                <p className="font-semibold text-sm">🔐 Encryption Details:</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Algorithm: AES-256 (Military Grade)</li>
                  <li>✓ Password Protected: Yes</li>
                  <li>✓ Zero Knowledge: Only you have access</li>
                  <li>✓ Backup: Encrypted copies stored safely</li>
                </ul>
              </div>

              {!encrypting && (
                <button
                  onClick={handleEncrypt}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold hover:opacity-90 transition-all glow-pink flex items-center justify-center gap-2"
                >
                  <Lock size={20} />
                  Encrypt All Sensitive Files
                </button>
              )}
            </div>

            {encrypting && (
              <div className="bg-card border border-secondary/30 rounded-xl p-8 neon-border-cyan">
                <div className="flex items-center gap-4 mb-6">
                  <div className="animate-spin text-2xl">🔐</div>
                  <div>
                    <p className="font-bold">Encrypting sensitive files...</p>
                    <p className="text-sm text-muted-foreground">This is secure and cannot be interrupted</p>
                  </div>
                </div>

                <div className="w-full h-3 rounded-full bg-muted overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>

                <p className="text-center text-sm text-muted-foreground">{Math.round(progress)}% Complete - Do not close</p>
              </div>
            )}

            {/* Benefits */}
            <div className="bg-card border border-accent/30 rounded-xl p-8 neon-border-purple">
              <h2 className="text-xl font-bold mb-6">Why Encrypt?</h2>
              <div className="space-y-4">
                {[
                  { icon: '🛡️', title: 'Privacy Protected', desc: 'Your data remains only yours' },
                  { icon: '🔑', title: 'You Control Access', desc: 'Only you can decrypt your files' },
                  { icon: '📊', title: 'Compliance', desc: 'Meet GDPR and data protection laws' },
                  { icon: '⚡', title: 'Peace of Mind', desc: 'Sleep soundly with secure data' },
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
