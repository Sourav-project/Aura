'use client';

import { useState, useEffect } from 'react';

interface Interview {
  id: number;
  title: string;
  role: string;
  date: string;
  score: number;
  status: 'completed' | 'in-progress' | 'scheduled';
}

interface CareerForgeProps {
  onStartInterview?: () => void;
  onRequestMentorship?: () => void;
}

export function CareerForge({ onStartInterview, onRequestMentorship }: CareerForgeProps) {
  const [interviews, setInterviews] = useState<Interview[]>([
    {
      id: 1,
      title: 'Full Stack Developer Interview',
      role: 'React & Node.js',
      date: '2024-01-20',
      score: 82,
      status: 'completed',
    },
    {
      id: 2,
      title: 'System Design Interview',
      role: 'Scalability & Architecture',
      date: '2024-01-22',
      score: 0,
      status: 'scheduled',
    },
  ]);

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'in-progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'scheduled':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30';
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
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-4xl glow-primary">
              🎯
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Career Forge</h1>
              <p className="text-lg text-muted-foreground">
                AI-powered mock interviews with personalized feedback and mentor recommendations
              </p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className={`p-6 rounded-xl bg-card border border-border ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? 'slideUp 0.6s ease-out 0.1s both' : 'none',
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Interviews Completed</p>
              <p className="text-3xl font-bold text-primary">12</p>
            </div>
            <div
              className={`p-6 rounded-xl bg-card border border-border ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? 'slideUp 0.6s ease-out 0.2s both' : 'none',
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Average Score</p>
              <p className="text-3xl font-bold text-secondary">78%</p>
            </div>
            <div
              className={`p-6 rounded-xl bg-card border border-border ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? 'slideUp 0.6s ease-out 0.3s both' : 'none',
              }}
            >
              <p className="text-sm text-muted-foreground mb-2">Mentors Recommended</p>
              <p className="text-3xl font-bold text-accent">3</p>
            </div>
          </div>
        </div>

        {/* Start New Interview */}
        <div className="mb-12 p-8 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 glow-accent">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready for Your Next Challenge?</h3>
              <p className="text-muted-foreground">Practice with AI and get detailed feedback</p>
            </div>
            <button onClick={onStartInterview} className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth glow-primary">
              Start Interview
            </button>
          </div>
        </div>

        {/* Interviews List */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Your Interview History</h2>
          <div className="space-y-4">
            {interviews.map((interview, index) => (
              <div
                key={interview.id}
                className={`p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth hover:shadow-lg transform hover:scale-102 ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.4 + index * 0.1}s both` : 'none',
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-bold mb-1">{interview.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{interview.role}</p>
                    <p className="text-xs text-muted-foreground">Scheduled: {interview.date}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    {interview.status === 'completed' && (
                      <div className="text-center">
                        <div className="relative w-24 h-24">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle
                              cx="50"
                              cy="50"
                              r="45"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              className="text-border"
                            />
                            <circle
                              cx="50"
                              cy="50"
                              r="45"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeDasharray={`${(interview.score / 100) * 282.7} 282.7`}
                              className="text-primary transition-all duration-500"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-2xl font-bold text-primary">{interview.score}%</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                          interview.status,
                        )}`}
                      >
                        {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                      </span>
                      <button className="p-2 rounded-lg hover:bg-muted/50 transition-smooth">
                        →
                      </button>
                    </div>
                  </div>
                </div>

                {interview.status === 'completed' && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-semibold mb-3">Recommended Focus Areas:</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-semibold">
                        System Design
                      </span>
                      <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                        Data Structures
                      </span>
                      <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-semibold">
                        Communication Skills
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mentors Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Recommended Mentors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Sarah Chen', expertise: 'System Design', rating: 4.9, students: 285 },
              { name: 'Alex Kumar', expertise: 'Full Stack Development', rating: 4.8, students: 412 },
              { name: 'Emma Rodriguez', expertise: 'Data Structures', rating: 4.95, students: 198 },
            ].map((mentor, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth transform hover:scale-105 cursor-pointer ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.7 + index * 0.1}s both` : 'none',
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                    {mentor.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{mentor.name}</p>
                    <p className="text-xs text-muted-foreground">{mentor.expertise}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="font-semibold text-foreground">{mentor.rating}</span>
                  </div>
                  <span>{mentor.students} students</span>
                </div>
                <button onClick={onRequestMentorship} className="w-full px-3 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth text-sm glow-primary">
                  Request Mentorship
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
