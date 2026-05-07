'use client';

import { useState, useEffect } from 'react';

interface Skill {
  id: number;
  name: string;
  provider: string;
  category: string;
  creditCost: number;
  duration: string;
  rating: number;
  students: number;
}

interface Transaction {
  id: number;
  type: 'earned' | 'spent';
  amount: number;
  description: string;
  date: string;
}

interface SkillBarterEconomyProps {
  userCredits: number;
  setUserCredits: (credits: number) => void;
  onBrowseMarketplace?: () => void;
  onStartTeaching?: () => void;
}

export function SkillBarterEconomy({ userCredits, setUserCredits, onBrowseMarketplace, onStartTeaching }: SkillBarterEconomyProps) {
  const [skills, setSkills] = useState<Skill[]>([
    {
      id: 1,
      name: 'Advanced React Patterns',
      provider: 'Dev Mentor Network',
      category: 'Web Development',
      creditCost: 150,
      duration: '4 weeks',
      rating: 4.8,
      students: 234,
    },
    {
      id: 2,
      name: 'System Design Fundamentals',
      provider: 'Tech Academy',
      category: 'Software Architecture',
      creditCost: 200,
      duration: '6 weeks',
      rating: 4.9,
      students: 412,
    },
    {
      id: 3,
      name: 'UI/UX Design Masterclass',
      provider: 'Design Institute',
      category: 'Design',
      creditCost: 120,
      duration: '5 weeks',
      rating: 4.7,
      students: 189,
    },
    {
      id: 4,
      name: 'Machine Learning Basics',
      provider: 'AI Lab',
      category: 'AI & ML',
      creditCost: 250,
      duration: '8 weeks',
      rating: 4.6,
      students: 567,
    },
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, type: 'earned', amount: 100, description: 'Taught JavaScript Basics', date: '2024-01-20' },
    { id: 2, type: 'spent', amount: 150, description: 'Enrolled in React Course', date: '2024-01-18' },
    { id: 3, type: 'earned', amount: 75, description: 'Mentored Student - Session 1', date: '2024-01-15' },
  ]);

  const [animate, setAnimate] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleEnroll = (skill: Skill) => {
    if (userCredits >= skill.creditCost) {
      setUserCredits(userCredits - skill.creditCost);
      setTransactions([
        {
          id: transactions.length + 1,
          type: 'spent',
          amount: skill.creditCost,
          description: `Enrolled in ${skill.name}`,
          date: new Date().toISOString().split('T')[0],
        },
        ...transactions,
      ]);
      alert(`✅ Successfully enrolled in ${skill.name}!\n\n-${skill.creditCost} credits deducted\nNew balance: ${userCredits - skill.creditCost} credits`);
    } else {
      const creditsNeeded = skill.creditCost - userCredits;
      alert(`❌ Insufficient credits!\n\nYou need ${creditsNeeded} more credits to enroll.\nCurrent balance: ${userCredits} credits\nRequired: ${skill.creditCost} credits`);
    }
  };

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
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(245, 158, 11, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(245, 158, 11, 0.8);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-4xl glow-primary">
              💎
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Skill-Barter Economy</h1>
              <p className="text-lg text-muted-foreground">
                Earn AURA Credits by teaching skills, spend them on premium courses and mentorship
              </p>
            </div>
          </div>

          {/* Credits Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div
              className={`p-6 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/50 glow-accent ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? 'slideUp 0.6s ease-out 0.1s both' : 'none',
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Your Balance</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {userCredits}
              </p>
              <p className="text-xs text-muted-foreground mt-2">Credits available</p>
            </div>

            <div
              className={`p-6 rounded-xl bg-card border border-border ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? 'slideUp 0.6s ease-out 0.2s both' : 'none',
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Total Earned</p>
              <p className="text-3xl font-bold text-primary">850</p>
              <p className="text-xs text-muted-foreground mt-2">All time</p>
            </div>

            <div
              className={`p-6 rounded-xl bg-card border border-border ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? 'slideUp 0.6s ease-out 0.3s both' : 'none',
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Active Courses</p>
              <p className="text-3xl font-bold text-secondary">2</p>
              <p className="text-xs text-muted-foreground mt-2">In progress</p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="p-6 rounded-xl bg-gradient-to-r from-secondary/20 to-accent/20 border border-secondary/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Ready to Teach & Earn?</h3>
                <p className="text-muted-foreground">Share your expertise with the AURA community</p>
              </div>
              <button onClick={onStartTeaching} className="px-6 py-2 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-smooth glow-secondary">
                Start Teaching
              </button>
            </div>
          </div>
        </div>

        {/* Available Skills */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Available Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.id}
                className={`p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth hover:shadow-lg transform hover:scale-105 cursor-pointer group ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.4 + index * 0.1}s both` : 'none',
                }}
                onClick={() => setSelectedSkill(skill)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold mb-3">
                      {skill.category}
                    </span>
                    <h3 className="text-lg font-bold group-hover:text-primary transition-smooth">{skill.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{skill.provider}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-1 text-sm">
                    <span className="text-yellow-500">★</span>
                    <span className="font-semibold">{skill.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <span>👥</span>
                    <span>{skill.students} students</span>
                  </div>
                  <div className="text-sm text-muted-foreground">{skill.duration}</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">{skill.creditCost}</span>
                    <span className="text-sm text-muted-foreground">credits</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnroll(skill);
                    }}
                    disabled={userCredits < skill.creditCost}
                    className={`px-4 py-2 rounded-lg font-semibold transition-smooth ${
                      userCredits >= skill.creditCost
                        ? 'bg-primary text-primary-foreground hover:opacity-90 glow-primary'
                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                  >
                    {userCredits >= skill.creditCost ? '✅ Enroll' : `Need ${skill.creditCost - userCredits} more`}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Transaction History</h2>
            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className={`p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-smooth ${
                    animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{
                    animation: animate ? `slideUp 0.6s ease-out ${1.1 + index * 0.1}s both` : 'none',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                          transaction.type === 'earned'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                            : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600'
                        }`}
                      >
                        {transaction.type === 'earned' ? '+' : '−'}
                      </div>
                      <div>
                        <p className="font-semibold">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <span
                      className={`text-lg font-bold ${
                        transaction.type === 'earned' ? 'text-green-600' : 'text-orange-600'
                      }`}
                    >
                      {transaction.type === 'earned' ? '+' : '−'}
                      {transaction.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Top Teachers</h2>
            <div className="space-y-3">
              {[
                { name: 'Alex Kumar', credits: 2500, skills: 4 },
                { name: 'Sarah Chen', credits: 2200, skills: 3 },
                { name: 'Emma Wilson', credits: 1890, skills: 3 },
                { name: 'Raj Patel', credits: 1650, skills: 2 },
                { name: 'Lisa Zhang', credits: 1420, skills: 2 },
              ].map((teacher, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-smooth ${
                    animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{
                    animation: animate ? `slideUp 0.6s ease-out ${1.1 + index * 0.08}s both` : 'none',
                  }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl font-bold text-primary">#{index + 1}</span>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">
                      {teacher.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{teacher.name}</p>
                      <p className="text-xs text-muted-foreground">{teacher.skills} skills</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-secondary ml-11">{teacher.credits} credits</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal/Overlay for selected skill */}
      {selectedSkill && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-2xl animate-in scale-in-95 fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSkill(null)}
              className="float-right text-muted-foreground hover:text-foreground transition-smooth"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold mb-2">{selectedSkill.name}</h3>
            <p className="text-muted-foreground mb-4">{selectedSkill.provider}</p>

            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-semibold">{selectedSkill.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rating</span>
                <span className="font-semibold flex items-center gap-1">
                  <span className="text-yellow-500">★</span> {selectedSkill.rating}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Students</span>
                <span className="font-semibold">{selectedSkill.students}</span>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">Cost</p>
              <p className="text-3xl font-bold text-primary">{selectedSkill.creditCost} Credits</p>
            </div>

            <button
              onClick={() => {
                handleEnroll(selectedSkill);
                setSelectedSkill(null);
              }}
              disabled={userCredits < selectedSkill.creditCost}
              className={`w-full px-6 py-3 rounded-lg font-semibold transition-smooth ${
                userCredits >= selectedSkill.creditCost
                  ? 'bg-primary text-primary-foreground hover:opacity-90 glow-primary'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {userCredits >= selectedSkill.creditCost ? 'Enroll Now' : 'Insufficient Credits'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
