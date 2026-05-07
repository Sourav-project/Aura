'use client';

import { ArrowLeft, BookOpen, Users, Trophy } from 'lucide-react';
import { useState } from 'react';

interface StartTeachingPageProps {
  onBack: () => void;
}

export function StartTeachingPage({ onBack }: StartTeachingPageProps) {
  const [skillName, setSkillName] = useState('');
  const [creditRate, setCreditRate] = useState(100);
  const [description, setDescription] = useState('');
  const [created, setCreated] = useState(false);

  const handleCreate = () => {
    if (skillName && description) {
      setCreated(true);
      setTimeout(() => onBack(), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors">
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Start Teaching & Earn Credits</h1>
        <p className="text-muted-foreground mb-8">Share your expertise and build your teaching portfolio</p>

        {created ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">🎓</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Skill Created!</h2>
            <p className="text-muted-foreground">Your skill "{skillName}" is now live. Students can enroll and start learning from you!</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: <Trophy />, title: 'Earn Credits', desc: 'Get 100-500 credits per hour taught' },
                { icon: <Users />, title: 'Build Network', desc: 'Connect with aspiring students' },
                { icon: <BookOpen />, title: 'Portfolio', desc: 'Strengthen your professional profile' },
              ].map((benefit, idx) => (
                <div key={idx} className="bg-card border border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                  <div className="text-4xl text-primary mb-3 flex justify-center">{benefit.icon}</div>
                  <h3 className="font-bold mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-card border border-primary/30 rounded-xl p-8 neon-border-pink space-y-6">
              {/* Skill Name */}
              <div>
                <label className="block text-sm font-semibold mb-2">Skill Name *</label>
                <input
                  type="text"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  placeholder="e.g., Advanced React Patterns, Python for Beginners"
                  className="w-full bg-background border border-border rounded-lg p-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              {/* Credit Rate */}
              <div>
                <label className="block text-sm font-semibold mb-2">Credit Rate (per hour) *</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="50"
                    max="500"
                    value={creditRate}
                    onChange={(e) => setCreditRate(Number(e.target.value))}
                    className="flex-1"
                  />
                  <div className="text-2xl font-bold text-primary min-w-24">{creditRate}💎</div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Industry average: 150-300 credits/hour</p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold mb-2">Skill Description *</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what students will learn, your experience, teaching style..."
                  className="w-full h-32 bg-background border border-border rounded-lg p-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              {/* Submit */}
              <button
                onClick={handleCreate}
                disabled={!skillName || !description}
                className="w-full px-6 py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all glow-pink"
              >
                Launch Your Skill Course
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
