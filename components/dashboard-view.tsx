'use client';

import { useEffect, useState } from 'react';

interface DashboardViewProps {
  userCredits: number;
  onModuleSelect: (module: string) => void;
  onStartInterview?: () => void;
  onBrowseMarketplace?: () => void;
  onRunSecurityCheck?: () => void;
  onOrganizeFiles?: () => void;
}

export function DashboardView({ userCredits, onModuleSelect, onStartInterview, onBrowseMarketplace, onRunSecurityCheck, onOrganizeFiles }: DashboardViewProps) {
  const [stats, setStats] = useState({
    interviews: 12,
    skillsTaught: 4,
    threatsBlocked: 8,
    filesSecured: 156,
  });

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const StatCard = ({
    icon,
    label,
    value,
    color,
    index,
  }: {
    icon: string;
    label: string;
    value: string | number;
    color: string;
    index: number;
  }) => (
    <div
      className={`p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth transform hover:scale-105 ${
        animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{
        transitionDelay: animate ? `${index * 100}ms` : '0ms',
        animation: animate ? `slideUp 0.5s ease-out ${index * 0.1}s both` : 'none',
      }}
    >
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${color}`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-sm text-muted-foreground mb-2">{label}</p>
      <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        {value}
      </p>
    </div>
  );

  const ModuleCard = ({
    id,
    title,
    description,
    icon,
    color,
    index,
  }: {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    index: number;
  }) => (
    <button
      onClick={() => onModuleSelect(id)}
      className={`p-6 rounded-xl bg-gradient-to-br border border-border hover:border-primary/70 transition-smooth transform hover:scale-105 hover:shadow-lg group ${color} ${
        animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{
        transitionDelay: animate ? `${index * 100}ms` : '0ms',
        animation: animate ? `slideUp 0.5s ease-out ${index * 0.1}s both` : 'none',
      }}
    >
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-smooth">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground mt-2">{description}</p>
      <div className="mt-4 flex items-center text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-smooth">
        Explore →
      </div>
    </button>
  );

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .gradient-text {
          background: linear-gradient(135deg, #ff1493 0%, #00d4ff 50%, #ff1493 100%);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient-shift 3s ease infinite;
          filter: drop-shadow(0 0 20px rgba(255, 20, 147, 0.6)) drop-shadow(0 0 40px rgba(0, 212, 255, 0.3));
        }
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>

      {/* Hero Section */}
      <div className="relative overflow-hidden px-6 py-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-secondary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-secondary/20 to-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              <span className="gradient-text">Welcome to AURA</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Your unified digital empowerment ecosystem. Learn, earn, teach, and secure your future all in one place.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <StatCard icon="🎯" label="Mock Interviews" value={stats.interviews} color="bg-blue-100 dark:bg-blue-900/30" index={0} />
            <StatCard icon="👥" label="Skills Taught" value={stats.skillsTaught} color="bg-purple-100 dark:bg-purple-900/30" index={1} />
            <StatCard icon="🔒" label="Threats Blocked" value={stats.threatsBlocked} color="bg-green-100 dark:bg-green-900/30" index={2} />
            <StatCard icon="📁" label="Files Secured" value={stats.filesSecured} color="bg-orange-100 dark:bg-orange-900/30" index={3} />
          </div>

          {/* Credits Banner */}
          <div className="mb-12 p-6 rounded-xl bg-gradient-to-r from-primary/30 to-secondary/30 border border-primary/50 backdrop-blur-sm glow-accent">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Your AURA Credits Balance</p>
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {userCredits}
                </p>
              </div>
              <div className="text-6xl">💳</div>
            </div>
          </div>

          {/* Modules Grid */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6">Explore All Modules</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ModuleCard
                id="career"
                title="Career Forge"
                description="AI-powered mock interviews and interview feedback based on your resume"
                icon="🎯"
                color="from-blue-500/10 to-blue-600/10"
                index={0}
              />
              <ModuleCard
                id="economy"
                title="Skill-Barter"
                description="Earn credits by teaching skills, spend on AI coaching"
                icon="💎"
                color="from-purple-500/10 to-purple-600/10"
                index={1}
              />
              <ModuleCard
                id="security"
                title="Security Shield"
                description="Real-time threat detection and phishing prevention"
                icon="🛡️"
                color="from-green-500/10 to-green-600/10"
                index={2}
              />
              <ModuleCard
                id="intelligence"
                title="Intelligence Hub"
                description="Smart file organization and secure steganography"
                icon="🧠"
                color="from-orange-500/10 to-orange-600/10"
                index={3}
              />
            </div>
          </div>

          {/* Growth Loop Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <div className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg">
              <h4 className="text-2xl font-bold mb-6 gradient-text">The Growth Loop</h4>
              <div className="space-y-4">
                <div className="flex gap-4 p-3 rounded-lg hover:bg-primary/10 transition-all cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-bold flex-shrink-0 glow-pink shadow-lg group-hover:scale-110 transition-transform">
                    1
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-primary transition-colors">Learn</p>
                    <p className="text-sm text-muted-foreground">Master new skills through AI-guided tutorials</p>
                  </div>
                </div>
                <div className="flex gap-4 p-3 rounded-lg hover:bg-secondary/10 transition-all cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary to-accent text-white flex items-center justify-center font-bold flex-shrink-0 glow-cyan shadow-lg group-hover:scale-110 transition-transform">
                    2
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-secondary transition-colors">Master</p>
                    <p className="text-sm text-muted-foreground">Practice with mock interviews and challenges</p>
                  </div>
                </div>
                <div className="flex gap-4 p-3 rounded-lg hover:bg-accent/10 transition-all cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary text-white flex items-center justify-center font-bold flex-shrink-0 glow-pink shadow-lg group-hover:scale-110 transition-transform">
                    3
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-accent transition-colors">Teach</p>
                    <p className="text-sm text-muted-foreground">Share your knowledge and earn AURA Credits</p>
                  </div>
                </div>
                <div className="flex gap-4 p-3 rounded-lg hover:bg-primary/10 transition-all cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent text-white flex items-center justify-center font-bold flex-shrink-0 glow-pink shadow-lg group-hover:scale-110 transition-transform">
                    4
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-primary transition-colors">Secure</p>
                    <p className="text-sm text-muted-foreground">Protect your digital life with AI-powered security</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30 hover:border-secondary/50 transition-all hover:shadow-lg glow-pink">
              <h4 className="text-2xl font-bold mb-6 gradient-text">Next Steps</h4>
              <div className="space-y-3">
                <button onClick={onStartInterview} className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:scale-105 active:scale-95 transition-all glow-pink shadow-lg hover:shadow-xl">
                  🎯 Start Your First Interview
                </button>
                <button onClick={onBrowseMarketplace} className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-secondary to-accent text-white font-semibold hover:scale-105 active:scale-95 transition-all glow-cyan shadow-lg hover:shadow-xl">
                  💎 Browse Skill Marketplace
                </button>
                <button onClick={onRunSecurityCheck} className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-primary/50 to-accent/50 border border-primary/30 hover:border-primary/70 font-semibold hover:scale-105 active:scale-95 transition-all hover:shadow-lg">
                  🛡️ Run Security Check
                </button>
                <button onClick={onOrganizeFiles} className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-secondary/50 to-primary/50 border border-secondary/30 hover:border-secondary/70 font-semibold hover:scale-105 active:scale-95 transition-all hover:shadow-lg">
                  📁 Organize My Files
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
