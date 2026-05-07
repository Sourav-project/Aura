'use client';

import { ArrowLeft, Lightbulb } from 'lucide-react';

interface ViewRecommendationsPageProps {
  onBack: () => void;
}

export function ViewRecommendationsPage({ onBack }: ViewRecommendationsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors">
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Intelligence Hub Recommendations</h1>
        <p className="text-muted-foreground mb-8">AI-powered suggestions to optimize your digital environment</p>

        {/* Overview */}
        <div className="bg-card border border-primary/30 rounded-xl p-8 mb-8 neon-border-pink">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Digital Hygiene Score</h2>
              <p className="text-muted-foreground">Based on organization, encryption, and security</p>
            </div>
            <div className="text-6xl font-bold text-primary">87</div>
          </div>
          <div className="w-full h-4 rounded-full bg-muted overflow-hidden mt-6">
            <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '87%' }} />
          </div>
          <p className="text-sm text-muted-foreground mt-3">Excellent - Keep up the great work!</p>
        </div>

        {/* Priority Recommendations */}
        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Lightbulb size={28} className="text-secondary" />
            Personalized Recommendations
          </h2>

          {[
            {
              priority: 'High',
              icon: '🚨',
              title: 'Archive Old Projects',
              desc: 'You have 45 GB of files not accessed in 6+ months. Archive them to optimize storage and improve organization.',
              action: 'Archive Now',
              savings: 'Free up 45 GB',
            },
            {
              priority: 'High',
              icon: '🔐',
              title: 'Encrypt Financial Documents',
              desc: '12 financial and banking documents are not encrypted. Encrypt them immediately for maximum security.',
              action: 'Encrypt Now',
              savings: 'Secure 8 files',
            },
            {
              priority: 'Medium',
              icon: '🧹',
              title: 'Remove Duplicate Files',
              desc: 'Found 234 duplicate files taking up 3.2 GB. Auto-merge similar files to save space and reduce clutter.',
              action: 'Remove Duplicates',
              savings: 'Free up 3.2 GB',
            },
            {
              priority: 'Medium',
              icon: '📊',
              title: 'Complete Missing File Tags',
              desc: '312 files are missing category tags. Adding tags improves searchability and organization by 40%.',
              action: 'Add Tags',
              savings: '+40% discoverability',
            },
            {
              priority: 'Low',
              icon: '🎨',
              title: 'Organize Media by Project',
              desc: 'Group similar photos and videos by project for easier management and faster retrieval.',
              action: 'Organize Media',
              savings: 'Improve workflows',
            },
            {
              priority: 'Low',
              icon: '📅',
              title: 'Enable Auto-Backup',
              desc: 'Set up automatic daily backups to prevent data loss from device failures or accidental deletion.',
              action: 'Enable Backup',
              savings: 'Protect 1.2 TB',
            },
          ].map((rec, idx) => (
            <div key={idx} className={`p-6 rounded-xl border-2 transition-all hover:border-primary/50 ${
              rec.priority === 'High' 
                ? 'bg-card border-red-500/50' 
                : rec.priority === 'Medium'
                ? 'bg-card border-yellow-500/50'
                : 'bg-card border-border'
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <span className="text-3xl">{rec.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{rec.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        rec.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                        rec.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {rec.priority}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{rec.desc}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className="text-sm font-semibold text-secondary">{rec.savings}</p>
                </div>
              </div>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-colors">
                {rec.action}
              </button>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 bg-card border border-secondary/30 rounded-xl p-8 neon-border-cyan">
          {[
            { label: 'Storage Optimized', value: '87%', color: 'text-primary' },
            { label: 'Files Encrypted', value: '92%', color: 'text-secondary' },
            { label: 'Organization Score', value: '87/100', color: 'text-accent' },
            { label: 'Vulnerabilities', value: '0 Critical', color: 'text-green-400' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
