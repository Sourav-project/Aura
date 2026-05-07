'use client';

import { ArrowLeft } from 'lucide-react';

interface MembershipPageProps {
  onBack: () => void;
}

export function MembershipPage({ onBack }: MembershipPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Your Membership</h1>
        <p className="text-muted-foreground mb-8">Member since January 2024 • 45 days active</p>

        {/* Current Membership */}
        <div className="bg-card border border-primary/30 rounded-xl p-8 mb-8 neon-border-pink">
          <h2 className="text-2xl font-bold mb-6">Current Tier: Mentor</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <p className="text-muted-foreground mb-2">XP Points</p>
              <p className="text-4xl font-bold text-primary">6,250</p>
              <p className="text-sm text-muted-foreground mt-2">1,250 XP to next level</p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Credits Balance</p>
              <p className="text-4xl font-bold text-secondary">1,250</p>
              <p className="text-sm text-muted-foreground mt-2">Active credits</p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Member Days</p>
              <p className="text-4xl font-bold text-accent">45</p>
              <p className="text-sm text-muted-foreground mt-2">Consecutive days</p>
            </div>
          </div>

          <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '65%' }} />
          </div>
          <p className="text-sm text-muted-foreground mt-4">65% progress to Expert tier</p>
        </div>

        {/* Membership Benefits */}
        <div className="bg-card border border-cyan/30 rounded-xl p-8 mb-8 neon-border-cyan">
          <h2 className="text-2xl font-bold mb-6">Your Benefits</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: '🎯', title: 'Interview Preparation', desc: 'Unlimited mock interviews' },
              { icon: '💎', title: 'Course Access', desc: 'Premium skill courses unlocked' },
              { icon: '👨‍🏫', title: 'Mentor Network', desc: 'Connect with top mentors' },
              { icon: '🛡️', title: 'Security Tools', desc: 'Advanced threat detection' },
              { icon: '📁', title: 'File Storage', desc: '500 GB encrypted storage' },
              { icon: '⚡', title: 'Priority Support', desc: '24/7 customer support' },
            ].map((benefit, idx) => (
              <div key={idx} className="p-4 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{benefit.icon}</span>
                  <div>
                    <h3 className="font-semibold">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Membership Tiers */}
        <div className="bg-card border border-accent/30 rounded-xl p-8 neon-border-purple">
          <h2 className="text-2xl font-bold mb-6">Other Membership Tiers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Silver', xp: '500-2000', discount: '10%', price: '0 credits' },
              { name: 'Gold', xp: '2000-5000', discount: '25%', price: '0 credits', current: false },
              { name: 'Platinum', xp: '5000+', discount: '40%', price: '0 credits' },
            ].map((tier, idx) => (
              <div key={idx} className="p-6 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors">
                <h3 className="text-xl font-bold mb-2 text-primary">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tier.xp} XP</p>
                <div className="space-y-2 mb-4">
                  <p className="text-sm">💰 {tier.discount} discount on credits</p>
                  <p className="text-sm">⭐ Exclusive features</p>
                  <p className="text-sm">🚀 Priority matchmaking</p>
                </div>
                <button className="w-full px-4 py-2 rounded-lg bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30 transition-colors font-semibold text-sm">
                  Upgrade Path
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
