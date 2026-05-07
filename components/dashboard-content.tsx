'use client';

import { Zap, BookOpen, Shield, Brain, ArrowRight, TrendingUp } from 'lucide-react';

const MODULES = [
  {
    id: 'career',
    title: 'Career Forge',
    description: 'AI-powered mock interviews with personalized feedback based on your weaknesses',
    icon: Zap,
    stats: 'Next Interview',
    statValue: 'In 2 days',
    colorClass: 'from-pink-500/20 to-pink-600/20',
    borderColor: 'neon-border-pink',
    accentColor: 'text-pink-400',
  },
  {
    id: 'economy',
    title: 'Skill-Barter',
    description: 'Earn AURA Credits by teaching skills, spend them on courses and coaching',
    icon: BookOpen,
    stats: 'Credits Earned',
    statValue: '1,250',
    colorClass: 'from-purple-500/20 to-purple-600/20',
    borderColor: 'neon-border-purple',
    accentColor: 'text-purple-400',
  },
  {
    id: 'security',
    title: 'Security Shield',
    description: 'Real-time threat detection, phishing prevention, and security health monitoring',
    icon: Shield,
    stats: 'Security Score',
    statValue: '92%',
    colorClass: 'from-orange-500/20 to-orange-600/20',
    borderColor: 'neon-border-cyan',
    accentColor: 'text-orange-400',
  },
  {
    id: 'intelligence',
    title: 'Intelligence Hub',
    description: 'Smart file organization, steganography, and digital hygiene management',
    icon: Brain,
    stats: 'Files Organized',
    statValue: '847',
    colorClass: 'from-green-500/20 to-green-600/20',
    borderColor: 'neon-border-cyan',
    accentColor: 'text-green-400',
  },
];

const STATS = [
  {
    label: '10+',
    description: 'International Offers',
    icon: '✈️',
  },
  {
    label: '25 LPA',
    description: 'Avg. CTC (Domestic)',
    icon: '💰',
  },
  {
    label: '141%',
    description: 'Avg. % Hike',
    icon: '📈',
  },
];

export default function DashboardContent() {
  return (
    <div className="w-full min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-8 md:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Hero */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Master Your{' '}
              <span className="gradient-text-pink-cyan">Dream Job</span> of
              <br />
              <span className="text-pink-400">8-20 LPA</span> in just{' '}
              <span className="text-cyan-400">6 months</span>
            </h1>

            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              The Complete Digital Empowerment Ecosystem. Learn, Earn, Teach, and Protect Your Future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-3 bg-gradient-btn-pink-cyan text-white rounded-full font-semibold hover:scale-105 transition-transform glow-pink">
                Fill Registration Form
              </button>
              <button className="px-8 py-3 border border-cyan-500/50 text-cyan-400 rounded-full font-semibold hover:bg-cyan-500/10 transition-colors neon-border-cyan">
                Learn More
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-card border border-border hover:scale-105 transition-transform"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text-pink-cyan mb-2">
                  {stat.label}
                </div>
                <p className="text-muted-foreground text-sm">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-12 md:py-16 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 gradient-text-pink-cyan">
            Four Pillars of Growth
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Integrated modules designed to transform your career and secure your digital life
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MODULES.map((module) => {
              const Icon = module.icon;
              return (
                <div
                  key={module.id}
                  className={`
                    group relative p-6 rounded-xl
                    bg-gradient-to-br ${module.colorClass}
                    border border-transparent
                    hover:scale-105 transition-all duration-300
                    cursor-pointer overflow-hidden
                  `}
                >
                  {/* Neon border effect */}
                  <div
                    className={`absolute inset-0 rounded-xl ${module.borderColor}`}
                    style={{
                      opacity: 0.5,
                    }}
                  ></div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`p-3 rounded-lg bg-background/50 ${module.accentColor}`}
                      >
                        <Icon size={24} />
                      </div>
                      <ArrowRight
                        size={20}
                        className="text-muted-foreground group-hover:translate-x-1 group-hover:text-secondary transition-all"
                      />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {module.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      {module.description}
                    </p>

                    <div className="flex items-end justify-between pt-4 border-t border-border/50">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {module.stats}
                        </p>
                        <p className="text-lg font-bold text-secondary">
                          {module.statValue}
                        </p>
                      </div>
                      <TrendingUp
                        size={16}
                        className="text-secondary opacity-50"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Growth Loop Section */}
      <section className="px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 gradient-text-pink-cyan">
            The Growth Loop
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: 'Learn', desc: 'Master new skills through courses', icon: '📚' },
              { step: 'Master', desc: 'Perfect your craft with practice', icon: '⚡' },
              { step: 'Teach', desc: 'Earn AURA Credits by teaching', icon: '🎓' },
              { step: 'Secure', desc: 'Protect your digital life', icon: '🛡️' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-lg text-secondary mb-2">
                  {item.step}
                </h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block text-2xl text-pink-500/50 mt-4">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-12 md:py-16 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of students and professionals building their dream careers with AURA.
          </p>
          <button className="px-8 py-4 bg-gradient-btn-pink-cyan text-white rounded-full font-semibold hover:scale-105 transition-transform glow-pink text-lg">
            Apply Now & Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
}
