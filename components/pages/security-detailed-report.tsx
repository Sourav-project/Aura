'use client';

import { ArrowLeft, Download, Share2 } from 'lucide-react';

interface SecurityDetailedReportProps {
  onBack: () => void;
}

export function SecurityDetailedReport({ onBack }: SecurityDetailedReportProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors">
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Security Detailed Report</h1>
        <p className="text-muted-foreground mb-8">Generated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-colors font-semibold">
            <Download size={18} />
            Download PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:opacity-90 transition-colors font-semibold">
            <Share2 size={18} />
            Share Report
          </button>
        </div>

        {/* Overall Score */}
        <div className="bg-card border border-primary/30 rounded-xl p-8 mb-8 neon-border-pink">
          <h2 className="text-2xl font-bold mb-4">Overall Security Score</h2>
          <div className="flex items-center gap-8">
            <div className="text-7xl font-bold text-primary">92</div>
            <div className="flex-1">
              <p className="text-muted-foreground mb-4">Excellent Security Posture</p>
              <div className="w-full h-4 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '92%' }} />
              </div>
              <p className="text-sm text-muted-foreground mt-3">Only 8% improvement needed</p>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-6">
          {[
            {
              title: 'Firewall & Network',
              items: [
                { check: true, text: 'Firewall enabled and active' },
                { check: true, text: 'Intrusion detection running' },
                { check: true, text: 'Network encryption enabled' },
                { check: false, text: 'VPN always-on recommended' },
              ],
            },
            {
              title: 'Device Security',
              items: [
                { check: true, text: 'OS fully patched and updated' },
                { check: true, text: 'Antivirus/Malware protection active' },
                { check: true, text: 'Password manager installed' },
                { check: true, text: 'Full disk encryption enabled' },
              ],
            },
            {
              title: 'Account Protection',
              items: [
                { check: true, text: 'Two-factor authentication enabled' },
                { check: true, text: 'Strong password policy enforced' },
                { check: false, text: 'Recovery codes backed up' },
                { check: true, text: 'Session timeouts configured' },
              ],
            },
            {
              title: 'Threat Detection',
              items: [
                { check: true, text: '0 critical threats detected' },
                { check: true, text: '3 low-risk warnings' },
                { check: true, text: '142 phishing attempts blocked' },
                { check: true, text: 'Real-time threat scanning active' },
              ],
            },
          ].map((section, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
              <h3 className="text-xl font-bold mb-4">{section.title}</h3>
              <div className="space-y-3">
                {section.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center text-sm ${item.check ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                      {item.check ? '✓' : '!'}
                    </div>
                    <p className={item.check ? 'text-foreground' : 'text-yellow-400'}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <div className="bg-card border border-secondary/30 rounded-xl p-8 mt-8 neon-border-cyan">
          <h2 className="text-2xl font-bold mb-6">Recommendations for Improvement</h2>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <span className="text-xl">1️⃣</span>
              <div>
                <p className="font-semibold">Enable VPN on all connections</p>
                <p className="text-sm text-muted-foreground">Especially when using public WiFi networks</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-xl">2️⃣</span>
              <div>
                <p className="font-semibold">Back up recovery codes</p>
                <p className="text-sm text-muted-foreground">Store in a secure location for account recovery</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-xl">3️⃣</span>
              <div>
                <p className="font-semibold">Monitor account activity regularly</p>
                <p className="text-sm text-muted-foreground">Check login history weekly</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
