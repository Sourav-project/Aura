'use client';

import { ArrowLeft, Send } from 'lucide-react';
import { useState } from 'react';

interface RequestMentorshipPageProps {
  onBack: () => void;
}

export function RequestMentorshipPage({ onBack }: RequestMentorshipPageProps) {
  const [mentorSelected, setMentorSelected] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mentors = [
    { id: 1, name: 'Sarah Chen', specialty: 'System Design', rating: 4.9, students: 285 },
    { id: 2, name: 'Alex Kumar', specialty: 'Full Stack Development', rating: 4.8, students: 412 },
    { id: 3, name: 'Emma Rodriguez', specialty: 'Data Structures', rating: 4.95, students: 198 },
  ];

  const handleSubmit = () => {
    if (mentorSelected && message) {
      setSubmitted(true);
      setTimeout(() => {
        onBack();
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 p-6">
      <button onClick={onBack} className="flex items-center gap-2 text-secondary mb-8 hover:text-primary transition-colors">
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 gradient-text-pink-cyan">Request Mentorship</h1>
        <p className="text-muted-foreground mb-8">Connect with an expert mentor for personalized guidance</p>

        {submitted ? (
          <div className="bg-card border border-secondary/50 rounded-xl p-12 text-center neon-border-cyan">
            <p className="text-4xl mb-4">✅</p>
            <h2 className="text-2xl font-bold mb-2 text-secondary">Request Sent!</h2>
            <p className="text-muted-foreground">Your mentorship request has been submitted. The mentor will review and respond within 24 hours.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Select Mentor */}
            <div className="bg-card border border-primary/30 rounded-xl p-6 neon-border-pink">
              <h2 className="text-2xl font-bold mb-6">Select a Mentor</h2>
              <div className="space-y-4">
                {mentors.map((mentor) => (
                  <div
                    key={mentor.id}
                    onClick={() => setMentorSelected(mentor.id.toString())}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      mentorSelected === mentor.id.toString()
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{mentor.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{mentor.specialty}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span>⭐ {mentor.rating} rating</span>
                          <span>👥 {mentor.students} students</span>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 ${mentorSelected === mentor.id.toString() ? 'bg-primary border-primary' : 'border-border'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="bg-card border border-secondary/30 rounded-xl p-6 neon-border-cyan">
              <h2 className="text-2xl font-bold mb-6">Your Message</h2>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell the mentor about your goals, interests, and what you'd like to achieve together..."
                className="w-full h-32 bg-background border border-border rounded-lg p-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!mentorSelected || !message}
              className="w-full px-6 py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all glow-pink"
            >
              <Send size={20} />
              Send Mentorship Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
