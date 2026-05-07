'use client';

import { useState, useEffect } from 'react';

interface Threat {
  id: number;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  timestamp: string;
  status: 'blocked' | 'detected' | 'resolved';
}

interface SecurityMetric {
  label: string;
  value: number;
  max: number;
  color: string;
}

interface SecurityShieldProps {
  onRunScan?: () => void;
  onViewDetailedReport?: () => void;
  onUpdateThreatDatabase?: () => void;
}

export function SecurityShield({ onRunScan, onViewDetailedReport, onUpdateThreatDatabase }: SecurityShieldProps) {
  const [threats, setThreats] = useState<Threat[]>([
    {
      id: 1,
      type: 'Phishing Email',
      severity: 'high',
      description: 'Suspicious login attempt from unknown location',
      timestamp: '2024-01-22 14:32',
      status: 'blocked',
    },
    {
      id: 2,
      type: 'Malware Detection',
      severity: 'critical',
      description: 'Potentially harmful file detected in downloads',
      timestamp: '2024-01-22 12:15',
      status: 'blocked',
    },
    {
      id: 3,
      type: 'Network Intrusion',
      severity: 'medium',
      description: 'Unusual traffic pattern on home network',
      timestamp: '2024-01-22 10:45',
      status: 'detected',
    },
  ]);

  const [securityScore, setSecurityScore] = useState(78);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-300';
      case 'high':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-300';
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-300';
      case 'low':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return '⚠️';
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '❓';
    }
  };

  const metrics: SecurityMetric[] = [
    { label: 'Firewall Protection', value: 95, max: 100, color: 'from-green-500 to-emerald-500' },
    { label: 'Encryption Level', value: 98, max: 100, color: 'from-blue-500 to-cyan-500' },
    { label: 'Network Security', value: 78, max: 100, color: 'from-purple-500 to-pink-500' },
    { label: 'Device Safety', value: 88, max: 100, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pulse-shield {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-4xl glow-primary animate-pulse">
              🛡️
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Security Shield</h1>
              <p className="text-lg text-muted-foreground">
                Real-time network threat detection and phishing prevention powered by AI
              </p>
            </div>
          </div>

          {/* Security Score */}
          <div
            className={`p-8 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/50 glow-accent mb-8 ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.1s both' : 'none',
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Overall Security Health</p>
                <p className="text-5xl font-bold text-green-600">{securityScore}%</p>
              </div>
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="text-border"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray={`${(securityScore / 100) * 339.29} 339.29`}
                    className="text-green-500 transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl">✓</span>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Threats Blocked</p>
                <p className="text-2xl font-bold">142</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Last 24 Hours</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Devices Protected</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Uptime</p>
                <p className="text-2xl font-bold">99.9%</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button onClick={onRunScan} className="p-4 rounded-lg bg-card border border-border hover:border-primary transition-smooth font-semibold flex items-center justify-center gap-3">
              🔄 Run Security Scan
            </button>
            <button onClick={onViewDetailedReport} className="p-4 rounded-lg bg-card border border-border hover:border-primary transition-smooth font-semibold flex items-center justify-center gap-3">
              📊 View Detailed Report
            </button>
          </div>
        </div>

        {/* Security Metrics */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Security Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl bg-card border border-border ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.3 + index * 0.1}s both` : 'none',
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold">{metric.label}</p>
                  <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {metric.value}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${metric.color} transition-all duration-500`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{100 - metric.value}% remaining capacity</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Threats */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Recent Threats & Activities</h2>
          <div className="space-y-4">
            {threats.map((threat, index) => (
              <div
                key={threat.id}
                className={`p-6 rounded-xl bg-card border ${getSeverityColor(threat.severity)} border-l-4 hover:shadow-lg transition-smooth ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.7 + index * 0.1}s both` : 'none',
                }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{getSeverityIcon(threat.severity)}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-lg font-bold">{threat.type}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-white/20`}>
                        {threat.status.charAt(0).toUpperCase() + threat.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-sm mb-3">{threat.description}</p>
                    <p className="text-xs opacity-70">{threat.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Network Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-xl font-bold mb-6">Network Monitoring</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">WiFi Network</span>
                  <span className="text-xs text-green-600 font-bold">●</span>
                </div>
                <p className="text-xs text-muted-foreground">SSID: HomeNetwork-5G | Encryption: WPA3</p>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">Connected Devices</span>
                  <span className="text-xs text-green-600 font-bold">●</span>
                </div>
                <p className="text-xs text-muted-foreground">3 devices actively monitored</p>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">DNS Protection</span>
                  <span className="text-xs text-green-600 font-bold">●</span>
                </div>
                <p className="text-xs text-muted-foreground">Blocking malicious domains in real-time</p>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">Firewall Status</span>
                  <span className="text-xs text-green-600 font-bold">●</span>
                </div>
                <p className="text-xs text-muted-foreground">Advanced packet filtering enabled</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-xl font-bold mb-6">Phishing Prevention</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/30 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">Email Verification</p>
                  <span className="text-2xl">📧</span>
                </div>
                <p className="text-xs text-muted-foreground">12 suspicious emails filtered today</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/30 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">Link Analysis</p>
                  <span className="text-2xl">🔗</span>
                </div>
                <p className="text-xs text-muted-foreground">All outgoing links verified against threat database</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/30 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold">Browser Extension</p>
                  <span className="text-2xl">🧩</span>
                </div>
                <p className="text-xs text-muted-foreground">Real-time protection while browsing</p>
              </div>
              <button onClick={onUpdateThreatDatabase} className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth text-sm glow-primary">
                Update Threat Database
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
