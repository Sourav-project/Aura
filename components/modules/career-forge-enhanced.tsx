'use client';

import { useState } from 'react';
import { Play, Clock, Target, TrendingUp, Award, MessageSquare, BookOpen, Briefcase } from 'lucide-react';

interface InterviewSession {
  id: number;
  title: string;
  type: 'technical' | 'behavioral' | 'hr';
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
  credits: number;
  icon: string;
  description: string;
}

const INTERVIEW_TYPES: InterviewSession[] = [
  {
    id: 1,
    title: '🚀 Startup Quick Round',
    type: 'technical',
    difficulty: 'easy',
    duration: 30,
    credits: 50,
    icon: '⚡',
    description: 'Basic coding and problem-solving questions perfect for beginners',
  },
  {
    id: 2,
    title: '💻 Full Stack Developer Interview',
    type: 'technical',
    difficulty: 'hard',
    duration: 90,
    credits: 200,
    icon: '🔧',
    description: 'Comprehensive technical interview covering frontend, backend, and system design',
  },
  {
    id: 3,
    title: '🎯 Behavioral Excellence',
    type: 'behavioral',
    difficulty: 'medium',
    duration: 45,
    credits: 100,
    icon: '💬',
    description: 'Master STAR method and interpersonal skills with expert feedback',
  },
  {
    id: 4,
    title: '🏢 HR & Culture Fit',
    type: 'hr',
    difficulty: 'easy',
    duration: 30,
    credits: 60,
    icon: '🤝',
    description: 'Learn to impress HR with confidence and cultural alignment',
  },
  {
    id: 5,
    title: '📊 Data Science Deep Dive',
    type: 'technical',
    difficulty: 'hard',
    duration: 75,
    credits: 180,
    icon: '📈',
    description: 'Advanced ML concepts, statistics, and real-world data challenges',
  },
  {
    id: 6,
    title: '🔐 System Design Master',
    type: 'technical',
    difficulty: 'hard',
    duration: 60,
    credits: 150,
    icon: '🏗️',
    description: 'Design scalable systems like experienced architects',
  },
];

export function CareerForgeEnhanced() {
  const [selectedInterview, setSelectedInterview] = useState<number | null>(null);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<string[]>([]);
  const [sessionScore, setSessionScore] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  const INTERVIEW_QUESTIONS = {
    1: [
      { question: '🔹 Tell me about yourself in 1 minute', timeLimit: 60 },
      { question: '🔹 What is the output of this code?', timeLimit: 30 },
      { question: '🔹 How would you optimize a slow database query?', timeLimit: 45 },
    ],
    2: [
      { question: '🎯 Design Twitter/X architecture', timeLimit: 1200 },
      { question: '💾 What are the differences between SQL and NoSQL?', timeLimit: 120 },
      { question: '🔄 Explain REST vs GraphQL', timeLimit: 90 },
      { question: '⚙️ How do you handle authentication securely?', timeLimit: 120 },
    ],
    3: [
      { question: '📝 Describe a challenging project you completed (STAR method)', timeLimit: 180 },
      { question: '🤝 How do you handle team conflicts?', timeLimit: 120 },
      { question: '🎯 Give an example of your leadership', timeLimit: 120 },
    ],
    4: [
      { question: '🏢 Why do you want to work for us?', timeLimit: 90 },
      { question: '📈 Where do you see yourself in 5 years?', timeLimit: 120 },
      { question: '💡 What are your strengths and weaknesses?', timeLimit: 120 },
    ],
    5: [
      { question: '📊 Explain gradient descent and optimization', timeLimit: 180 },
      { question: '🤖 How would you approach an imbalanced classification problem?', timeLimit: 150 },
      { question: '🧠 Design a recommendation system for e-commerce', timeLimit: 200 },
    ],
    6: [
      { question: '🏗️ Design a real-time messaging system', timeLimit: 240 },
      { question: '📡 How would you handle 1 million concurrent users?', timeLimit: 180 },
      { question: '💾 Design a distributed cache system', timeLimit: 200 },
    ],
  };

  const handleStartInterview = (id: number) => {
    setSelectedInterview(id);
    setInterviewStarted(true);
    setCurrentQuestion(0);
    setResponses([]);
    setSessionScore(null);
    setShowResults(false);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < INTERVIEW_QUESTIONS[selectedInterview as keyof typeof INTERVIEW_QUESTIONS]?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Interview finished
      const score = Math.floor(Math.random() * 40 + 60); // Simulated score 60-100
      setSessionScore(score);
      setShowResults(true);
    }
  };

  const handleSkipQuestion = () => {
    setResponses([...responses, 'SKIPPED']);
    handleNextQuestion();
  };

  const currentQuestions = selectedInterview ? INTERVIEW_QUESTIONS[selectedInterview as keyof typeof INTERVIEW_QUESTIONS] : [];
  const currentQ = currentQuestions[currentQuestion];
  const interview = INTERVIEW_TYPES.find(i => i.id === selectedInterview);

  if (interviewStarted && interview && currentQ) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        {!showResults ? (
          <>
            {/* Interview Header */}
            <div className="mb-8 pb-8 border-b border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-2">{interview.title}</h1>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <span className="text-xl">{interview.icon}</span>
                    Question {currentQuestion + 1} of {currentQuestions.length}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-secondary">
                    {currentQ.timeLimit / 60 >= 1
                      ? `${Math.floor(currentQ.timeLimit / 60)}:${String(currentQ.timeLimit % 60).padStart(2, '0')}`
                      : `${currentQ.timeLimit}s`}
                  </div>
                  <p className="text-sm text-muted-foreground">Time per question</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-muted/30 rounded-full h-2 neon-border-cyan">
                <div
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / currentQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Display */}
            <div className="max-w-3xl mx-auto mb-12">
              <div className="bg-muted/20 border border-secondary/30 rounded-2xl p-8 neon-border-cyan">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 leading-relaxed">{currentQ.question}</h2>

                {/* Response Input */}
                <textarea
                  placeholder="💭 Share your thoughts here... Take your time to provide a comprehensive answer."
                  className="w-full h-64 bg-muted/50 border border-primary/20 rounded-xl p-6 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                  defaultValue={responses[currentQuestion] || ''}
                  onChange={(e) => {
                    const newResponses = [...responses];
                    newResponses[currentQuestion] = e.target.value;
                    setResponses(newResponses);
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="max-w-3xl mx-auto flex gap-4 justify-center mb-8">
              <button
                onClick={handleSkipQuestion}
                className="px-8 py-3 bg-muted/50 border border-secondary/30 text-secondary rounded-xl hover:bg-muted/70 transition-all duration-300 font-semibold flex items-center gap-2"
              >
                ⏭️ Skip Question
              </button>
              <button
                onClick={handleNextQuestion}
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:scale-105 transition-transform duration-300 font-semibold flex items-center gap-2 glow-pink"
              >
                ✅ {currentQuestion === currentQuestions.length - 1 ? 'Finish Interview' : 'Next Question'}
              </button>
            </div>

            {/* Stats */}
            <div className="max-w-3xl mx-auto grid grid-cols-3 gap-4">
              <div className="bg-muted/20 border border-primary/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-primary">⏱️</div>
                <p className="text-sm text-muted-foreground mt-2">Time Spent</p>
                <p className="font-semibold">{(currentQuestion * 5 + 3)} min</p>
              </div>
              <div className="bg-muted/20 border border-secondary/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-secondary">📝</div>
                <p className="text-sm text-muted-foreground mt-2">Answered</p>
                <p className="font-semibold">{responses.filter(r => r !== 'SKIPPED' && r !== '').length}/{currentQuestion}</p>
              </div>
              <div className="bg-muted/20 border border-accent/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-accent">🎯</div>
                <p className="text-sm text-muted-foreground mt-2">Score Est.</p>
                <p className="font-semibold">Pending...</p>
              </div>
            </div>
          </>
        ) : (
          // Results Screen
          <div className="min-h-full flex flex-col items-center justify-center">
            <div className="text-center mb-12">
              <div className="text-7xl mb-6">🎉</div>
              <h1 className="text-5xl font-bold gradient-text-pink-cyan mb-4">Interview Complete!</h1>
              <p className="text-xl text-muted-foreground mb-8">Great effort! Here's your detailed feedback</p>
            </div>

            {/* Score Card */}
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30 rounded-3xl p-12 max-w-2xl w-full mb-12 neon-border-gradient">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-br from-primary to-secondary rounded-full w-32 h-32 flex items-center justify-center mb-8 text-7xl glow-pink shadow-2xl">
                  {sessionScore}%
                </div>
                <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-2">Excellent Performance!</h2>
                <p className="text-muted-foreground">You earned 150 AURA Credits</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-muted/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Communication</p>
                  <p className="text-2xl font-bold text-secondary">92%</p>
                </div>
                <div className="bg-muted/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Technical Depth</p>
                  <p className="text-2xl font-bold text-primary">85%</p>
                </div>
                <div className="bg-muted/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Problem Solving</p>
                  <p className="text-2xl font-bold text-accent">88%</p>
                </div>
                <div className="bg-muted/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Time Management</p>
                  <p className="text-2xl font-bold text-secondary">90%</p>
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  💡 <span className="gradient-text-pink-cyan">Key Feedback</span>
                </h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span className="text-foreground">Excellent explanation of complex concepts with clear examples</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary">✓</span>
                    <span className="text-foreground">Good problem-solving approach with multiple solutions considered</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent">→</span>
                    <span className="text-foreground">Work on optimizing solutions faster - time management crucial</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary">✓</span>
                    <span className="text-foreground">Strong communication and confidence throughout the session</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
              <button
                onClick={() => {
                  setInterviewStarted(false);
                  setSelectedInterview(null);
                  setShowResults(false);
                }}
                className="flex-1 px-8 py-4 bg-muted/50 border border-secondary/30 text-secondary rounded-xl hover:bg-muted/70 transition-all duration-300 font-semibold"
              >
                🏠 Back to Interviews
              </button>
              <button className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:scale-105 transition-transform duration-300 font-semibold glow-pink">
                📊 View Detailed Report
              </button>
            </div>

            {/* Recommended Next Steps */}
            <div className="mt-16 max-w-3xl w-full">
              <h3 className="text-2xl font-bold gradient-text-pink-cyan mb-6">📚 Recommended Next Steps</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-muted/20 border border-primary/20 rounded-xl p-6 hover:border-primary/50 transition-all cursor-pointer group">
                  <p className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">🎯 Practice Similar Questions</p>
                  <p className="text-sm text-muted-foreground mt-2">Strengthen weak areas with targeted practice</p>
                </div>
                <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6 hover:border-secondary/50 transition-all cursor-pointer group">
                  <p className="text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">👨‍🏫 Get Mentor Feedback</p>
                  <p className="text-sm text-muted-foreground mt-2">Connect with expert mentors for personalized guidance</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Hero Section */}
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-bold gradient-text-pink-cyan mb-6">🎯 Career Forge</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Master interviews with AI-powered mock sessions. Get real-time feedback from our advanced system and mentors.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16">
        <div className="bg-muted/20 border border-primary/20 rounded-xl p-6 neon-border-pink">
          <div className="text-3xl mb-2">📚</div>
          <p className="text-sm text-muted-foreground">Interview Types</p>
          <p className="text-3xl font-bold text-primary">6+</p>
        </div>
        <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6 neon-border-cyan">
          <div className="text-3xl mb-2">👥</div>
          <p className="text-sm text-muted-foreground">Success Rate</p>
          <p className="text-3xl font-bold text-secondary">94%</p>
        </div>
        <div className="bg-muted/20 border border-accent/20 rounded-xl p-6 neon-border-purple">
          <div className="text-3xl mb-2">⏱️</div>
          <p className="text-sm text-muted-foreground">Avg. Score</p>
          <p className="text-3xl font-bold text-accent">82%</p>
        </div>
        <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6">
          <div className="text-3xl mb-2">🎓</div>
          <p className="text-sm text-muted-foreground">Users Trained</p>
          <p className="text-3xl font-bold text-secondary">2,500+</p>
        </div>
      </div>

      {/* Interview Types Grid */}
      <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-8">🚀 Start Your Interview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INTERVIEW_TYPES.map((interview) => (
          <div
            key={interview.id}
            className="group bg-muted/20 border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer neon-border-gradient"
            onClick={() => handleStartInterview(interview.id)}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="text-5xl">{interview.icon}</div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                interview.difficulty === 'easy' ? 'bg-green-900/30 text-green-300' :
                interview.difficulty === 'medium' ? 'bg-yellow-900/30 text-yellow-300' :
                'bg-red-900/30 text-red-300'
              }`}>
                {interview.difficulty.toUpperCase()}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              {interview.title}
            </h3>
            <p className="text-muted-foreground mb-6 h-12">{interview.description}</p>

            <div className="space-y-2 border-t border-primary/20 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Clock size={16} /> Duration
                </span>
                <span className="font-semibold text-foreground">{interview.duration} min</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  💎 Credits
                </span>
                <span className="font-semibold text-secondary">{interview.credits} CR</span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleStartInterview(interview.id);
              }}
              className="w-full mt-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:scale-105 transition-transform font-semibold flex items-center justify-center gap-2 glow-pink"
            >
              <Play size={18} /> Start Interview
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
