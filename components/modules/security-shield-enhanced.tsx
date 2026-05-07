'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, Shield, Lock, Wifi, Zap, Activity, TrendingUp, Settings } from 'lucide-react';

interface Threat {
  id: number;
  type: 'malware' | 'phishing' | 'intrusion' | 'unusual-activity';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  timestamp: Date;
  action: string;
  icon: string;
}

export function SecurityShieldEnhanced() {
  const [securityScore, setSecurityScore] = useState(75);
  const [threats, setThreats] = useState<Threat[]>([
    {
      id: 1,
      type: 'phishing',
      severity: 'high',
      description: 'Suspicious login attempt from unknown location',
      timestamp: new Date(Date.now() - 3600000),
      action: 'Blocked automatically',
      icon: '🚨',
    },
    {
      id: 2,
      type: 'malware',
      severity: 'medium',
      description: 'Outdated software detected - System update needed',
      timestamp: new Date(Date.now() - 7200000),
      action: 'Update recommended',
      icon: '⚠️',
    },
    {
      id: 3,
      type: 'intrusion',
      severity: 'low',
      description: 'New device detected on network',
      timestamp: new Date(Date.now() - 10800000),
      action: 'Monitored',
      icon: 'ℹ️',
    },
  ]);

  const [metrics, setMetrics] = useState({
    firewall: 95,
    encryption: 88,
    deviceSecurity: 82,
    networkDefense: 91,
    passwordStrength: 92,
    backupStatus: 85,
  });

  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (isScanning) {
      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            setIsScanning(false);
            return 100;
          }
          return prev + Math.random() * 20;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isScanning]);

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { text: 'Excellent', color: 'text-green-400', bg: 'bg-green-900/20' };
    if (score >= 60) return { text: 'Good', color: 'text-blue-400', bg: 'bg-blue-900/20' };
    if (score >= 40) return { text: 'Fair', color: 'text-yellow-400', bg: 'bg-yellow-900/20' };
    return { text: 'Poor', color: 'text-red-400', bg: 'bg-red-900/20' };
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-900/30 text-red-300 border-red-500/50';
      case 'high':
        return 'bg-orange-900/30 text-orange-300 border-orange-500/50';
      case 'medium':
        return 'bg-yellow-900/30 text-yellow-300 border-yellow-500/50';
      case 'low':
        return 'bg-blue-900/30 text-blue-300 border-blue-500/50';
      default:
        return '';
    }
  };

  const badge = getScoreBadge(securityScore);
  const blockedThreats = threats.filter(t => t.action.includes('Blocked')).length;
  const totalThreatsDetected = threats.length;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl md:text-6xl font-bold gradient-text-pink-cyan mb-6">🛡️ Security Shield</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Real-time threat detection and network protection. Keep your digital life secure with advanced AI monitoring.
        </p>
      </div>

      {/* Main Security Score */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30 rounded-3xl p-12 mb-12 neon-border-gradient">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Circular Score */}
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64">
              {/* Background circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-muted/20 to-muted/10 border border-primary/20"></div>

              {/* Progress circle */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="120"
                  stroke="url(#grad)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${(securityScore / 100) * 754} 754`}
                  className="transition-all duration-1000"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(255, 20, 147, 0.5))' }}
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff1493" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-7xl font-bold gradient-text-pink-cyan">{securityScore}</div>
                <div className="text-sm text-muted-foreground mt-2">Security Score</div>
                <span className={`px-4 py-1 rounded-full text-sm font-semibold mt-4 ${badge.bg} ${badge.color}`}>
                  {badge.text}
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-6">
            <div className="bg-muted/20 border border-primary/20 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  🚨 <span>Threats Blocked</span>
                </p>
                <span className="text-2xl font-bold text-primary">{blockedThreats}</span>
              </div>
              <p className="text-xs text-muted-foreground">in the last 24 hours</p>
            </div>

            <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  ⚠️ <span>Active Threats</span>
                </p>
                <span className="text-2xl font-bold text-secondary">{totalThreatsDetected}</span>
              </div>
              <p className="text-xs text-muted-foreground">Detected on your network</p>
            </div>

            <div className="bg-muted/20 border border-accent/20 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  🛡️ <span>Last Scan</span>
                </p>
                <span className="text-2xl font-bold text-accent">Today</span>
              </div>
              <p className="text-xs text-muted-foreground">2 hours ago - 3 min duration</p>
            </div>

            <button
              onClick={() => {
                setScanProgress(0);
                setIsScanning(true);
              }}
              disabled={isScanning}
              className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:scale-105 transition-transform disabled:opacity-50 font-bold glow-pink"
            >
              {isScanning ? `🔍 Scanning... ${Math.round(scanProgress)}%` : '🔍 Run Full Scan'}
            </button>
          </div>
        </div>
      </div>

      {/* Security Metrics */}
      <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-6">📊 Security Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-muted/20 border border-primary/20 rounded-2xl p-6 neon-border-pink">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🔥</span>
            <span className="text-3xl font-bold text-primary">{metrics.firewall}%</span>
          </div>
          <p className="font-semibold text-foreground mb-3">Firewall Protection</p>
          <div className="w-full bg-muted/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
              style={{ width: `${metrics.firewall}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-muted/20 border border-secondary/20 rounded-2xl p-6 neon-border-cyan">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🔐</span>
            <span className="text-3xl font-bold text-secondary">{metrics.encryption}%</span>
          </div>
          <p className="font-semibold text-foreground mb-3">Data Encryption</p>
          <div className="w-full bg-muted/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-secondary to-primary h-2 rounded-full transition-all"
              style={{ width: `${metrics.encryption}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-muted/20 border border-accent/20 rounded-2xl p-6 neon-border-purple">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🖥️</span>
            <span className="text-3xl font-bold text-accent">{metrics.deviceSecurity}%</span>
          </div>
          <p className="font-semibold text-foreground mb-3">Device Security</p>
          <div className="w-full bg-muted/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-accent to-secondary h-2 rounded-full transition-all"
              style={{ width: `${metrics.deviceSecurity}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-muted/20 border border-primary/20 rounded-2xl p-6 neon-border-pink">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🌐</span>
            <span className="text-3xl font-bold text-primary">{metrics.networkDefense}%</span>
          </div>
          <p className="font-semibold text-foreground mb-3">Network Defense</p>
          <div className="w-full bg-muted/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
              style={{ width: `${metrics.networkDefense}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-muted/20 border border-secondary/20 rounded-2xl p-6 neon-border-cyan">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🔑</span>
            <span className="text-3xl font-bold text-secondary">{metrics.passwordStrength}%</span>
          </div>
          <p className="font-semibold text-foreground mb-3">Password Strength</p>
          <div className="w-full bg-muted/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-secondary to-primary h-2 rounded-full transition-all"
              style={{ width: `${metrics.passwordStrength}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-muted/20 border border-accent/20 rounded-2xl p-6 neon-border-purple">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">💾</span>
            <span className="text-3xl font-bold text-accent">{metrics.backupStatus}%</span>
          </div>
          <p className="font-semibold text-foreground mb-3">Backup Status</p>
          <div className="w-full bg-muted/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-accent to-secondary h-2 rounded-full transition-all"
              style={{ width: `${metrics.backupStatus}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Threat Activity */}
      <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-6">🚨 Recent Threat Activity</h2>
      <div className="space-y-4">
        {threats.map((threat) => (
          <div
            key={threat.id}
            className={`border rounded-xl p-6 transition-all hover:scale-102 ${getSeverityColor(threat.severity)}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <span className="text-3xl">{threat.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg capitalize">{threat.type.replace('-', ' ')}</h3>
                    <span className="px-3 py-1 bg-current bg-opacity-20 rounded-full text-xs font-semibold capitalize">
                      {threat.severity}
                    </span>
                  </div>
                  <p className="text-foreground mb-2">{threat.description}</p>
                  <p className="text-sm opacity-75">
                    {threat.timestamp.toLocaleString()} • {threat.action}
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 bg-current bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all font-semibold whitespace-nowrap">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Security Tips */}
      <div className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 rounded-3xl p-8">
        <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-8">💡 Security Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: '🔐', title: 'Use Strong Passwords', desc: '16+ characters with mixed case, numbers, and symbols' },
            { icon: '🔑', title: 'Enable 2FA', desc: 'Add an extra layer of protection to all accounts' },
            { icon: '⚠️', title: 'Avoid Phishing', desc: 'Never click suspicious links or share personal info' },
            { icon: '🔄', title: 'Regular Updates', desc: 'Keep software, OS, and apps updated immediately' },
          ].map((tip, i) => (
            <div key={i} className="bg-muted/20 border border-primary/20 rounded-xl p-6">
              <div className="text-4xl mb-3">{tip.icon}</div>
              <h4 className="font-bold text-lg text-foreground mb-2">{tip.title}</h4>
              <p className="text-muted-foreground text-sm">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
