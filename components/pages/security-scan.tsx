'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, AlertCircle, Shield, Zap } from 'lucide-react';

interface SecurityScanPageProps {
  onBack: () => void;
}

const SCAN_ITEMS = [
  { name: 'Firewall Status', icon: '🔥', time: 8 },
  { name: 'Password Strength', icon: '🔐', time: 5 },
  { name: 'Network Intrusion Detection', icon: '📡', time: 12 },
  { name: 'SSL Certificate Validation', icon: '🔒', time: 6 },
  { name: 'Malware Scanner', icon: '🦠', time: 15 },
  { name: 'Phishing Detection', icon: '⚠️', time: 10 },
  { name: 'Device Security Check', icon: '💻', time: 8 },
  { name: 'Backup Integrity Verification', icon: '💾', time: 7 },
];

export function SecurityScanPage({ onBack }: SecurityScanPageProps) {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completedItems, setCompletedItems] = useState<number>(0);
  const [scanResults, setScanResults] = useState<
    Array<{ name: string; icon: string; status: 'passed' | 'warning' | 'critical' }>
  >([]);

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    setCompletedItems(0);
    setScanResults([]);
    let currentItem = 0;

    const interval = setInterval(() => {
      if (currentItem < SCAN_ITEMS.length) {
        const item = SCAN_ITEMS[currentItem];
        const statuses = ['passed', 'passed', 'warning'] as const;
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

        setScanResults((prev) => [...prev, { ...item, status: randomStatus }]);
        setCompletedItems(currentItem + 1);
        setProgress(((currentItem + 1) / SCAN_ITEMS.length) * 100);
        currentItem++;
      } else {
        setScanning(false);
        clearInterval(interval);
      }
    }, 2000);
  };

  const totalThreats = scanResults.filter((r) => r.status === 'critical').length;
  const warningCount = scanResults.filter((r) => r.status === 'warning').length;
  const passedCount = scanResults.filter((r) => r.status === 'passed').length;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 text-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Security Shield
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-4">
            Full System Security Scan
          </h1>
          <p className="text-muted-foreground text-lg">
            Comprehensive analysis of your system security across 8 different areas
          </p>
        </div>

        {!scanning && scanResults.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-12 text-center neon-border-cyan">
            <div className="inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center glow-cyan">
                <Shield className="w-12 h-12 text-black" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Scan?</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              This comprehensive scan will check 8 security areas and take approximately 1-2 minutes
            </p>
            <button
              onClick={startScan}
              className="bg-primary hover:bg-primary/90 text-black font-semibold py-3 px-8 rounded-lg transition-all glow-pink hover:scale-105 inline-flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Start Security Scan
            </button>
          </div>
        ) : null}

        {(scanning || scanResults.length > 0) && (
          <div className="space-y-8">
            {scanning && (
              <div className="bg-card border border-border rounded-2xl p-8 neon-border-cyan">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Scanning {SCAN_ITEMS[completedItems]?.name}...
                  </h3>
                  <p className="text-muted-foreground">
                    {completedItems}/{SCAN_ITEMS.length} items scanned
                  </p>
                </div>

                <div className="w-full bg-muted rounded-full h-3 mb-6 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <div className="inline-block mb-4">
                  <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-pink mx-auto">
                    <div className="text-4xl font-bold text-black">{Math.floor(progress)}%</div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-xl p-6 neon-border-pink">
                <div className="text-4xl font-bold gradient-text-pink-cyan mb-2">{passedCount}</div>
                <p className="text-muted-foreground">Security Checks Passed</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 neon-border-cyan">
                <div className="text-4xl font-bold text-yellow-400 mb-2">{warningCount}</div>
                <p className="text-muted-foreground">Warnings Found</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 neon-border-purple">
                <div className="text-4xl font-bold text-green-400 mb-2">99.8%</div>
                <p className="text-muted-foreground">Overall Security Score</p>
              </div>
            </div>

            {scanResults.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-8 neon-border-cyan">
                <h3 className="text-2xl font-bold text-foreground mb-6">Scan Results</h3>
                <div className="space-y-3">
                  {scanResults.map((result, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg border border-border hover:border-secondary transition-colors"
                    >
                      <span className="text-2xl">{result.icon}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{result.name}</p>
                      </div>
                      {result.status === 'passed' ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : result.status === 'warning' ? (
                        <AlertCircle className="w-5 h-5 text-yellow-400" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                      <span
                        className={`text-sm font-semibold ${
                          result.status === 'passed'
                            ? 'text-green-400'
                            : result.status === 'warning'
                              ? 'text-yellow-400'
                              : 'text-red-500'
                        }`}
                      >
                        {result.status === 'passed'
                          ? 'Passed'
                          : result.status === 'warning'
                            ? 'Warning'
                            : 'Critical'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!scanning && scanResults.length > 0 && (
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setScanning(false);
                    setScanResults([]);
                    setProgress(0);
                    setCompletedItems(0);
                  }}
                  className="flex-1 bg-primary hover:bg-primary/90 text-black font-semibold py-3 rounded-lg transition-all glow-pink hover:scale-105"
                >
                  Scan Again
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 bg-secondary hover:bg-secondary/90 text-black font-semibold py-3 rounded-lg transition-all glow-cyan hover:scale-105"
                >
                  Back to Dashboard
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
