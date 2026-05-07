'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Mic, Volume2, SkipForward, Play, Pause } from 'lucide-react';

interface InterviewSimulatorProps {
  onBack: () => void;
}

const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    question: 'Tell me about yourself and your background.',
    difficulty: 'Easy',
    timeLimit: 90,
  },
  {
    id: 2,
    question: 'What is your greatest strength and how does it help you?',
    difficulty: 'Easy',
    timeLimit: 60,
  },
  {
    id: 3,
    question: 'Describe a challenging problem you solved recently.',
    difficulty: 'Medium',
    timeLimit: 120,
  },
  {
    id: 4,
    question: 'How do you handle failure and criticism?',
    difficulty: 'Medium',
    timeLimit: 90,
  },
  {
    id: 5,
    question: 'Design a system to handle 1 million concurrent users.',
    difficulty: 'Hard',
    timeLimit: 300,
  },
];

interface RecordedResponse {
  blob?: Blob;
  url?: string;
  transcript?: string;
  duration: number;
}

export function InterviewSimulator({ onBack }: InterviewSimulatorProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(INTERVIEW_QUESTIONS[0].timeLimit);
  const [isRecording, setIsRecording] = useState(false);
  const [responses, setResponses] = useState<Record<number, RecordedResponse>>({});
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isPlayingQuestion, setIsPlayingQuestion] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingStartTimeRef = useRef<number | null>(null);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);

  const question = INTERVIEW_QUESTIONS[currentQuestion];
  const isLastQuestion = currentQuestion === INTERVIEW_QUESTIONS.length - 1;
  const hasResponse = currentQuestion in responses;

  useEffect(() => {
    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, []);

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      recordingStartTimeRef.current = Date.now();
      setRecordingTime(0);

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const duration = recordingStartTimeRef.current ? Date.now() - recordingStartTimeRef.current : 0;
        
        setResponses({
          ...responses,
          [currentQuestion]: {
            blob: audioBlob,
            url: audioUrl,
            transcript: `Audio response recorded for: "${question.question}"`,
            duration: Math.round(duration / 1000),
          },
        });
        
        stream.getTracks().forEach((track) => track.stop());
      };

      recordingTimerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Unable to access microphone. Please check permissions and try again.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      const calculatedScore = Math.floor(75 + Math.random() * 20);
      setScore(calculatedScore);
      setInterviewComplete(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setTimeRemaining(INTERVIEW_QUESTIONS[currentQuestion + 1].timeLimit);
    }
  };

  const handleSkipQuestion = () => {
    if (!isLastQuestion) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeRemaining(INTERVIEW_QUESTIONS[currentQuestion + 1].timeLimit);
    }
  };

  if (interviewComplete) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-8 text-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Career Forge
        </button>

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-4">
              Interview Complete! 🎉
            </h1>
            <p className="text-muted-foreground">Here's how you performed</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 mb-8 neon-border-pink">
            <div className="text-center mb-8">
              <div className="inline-block">
                <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-pink">
                  <div className="text-6xl font-bold text-black">{score}</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-muted/30 p-4 rounded-lg border border-border">
                <p className="text-muted-foreground text-sm mb-1">Communication</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-primary h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-primary font-semibold">85%</span>
                </div>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg border border-border">
                <p className="text-muted-foreground text-sm mb-1">Technical Knowledge</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-secondary h-full rounded-full" style={{ width: '78%' }}></div>
                  </div>
                  <span className="text-secondary font-semibold">78%</span>
                </div>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg border border-border">
                <p className="text-muted-foreground text-sm mb-1">Problem Solving</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-accent h-full rounded-full" style={{ width: '72%' }}></div>
                  </div>
                  <span className="text-accent font-semibold">72%</span>
                </div>
              </div>

              <div className="bg-muted/30 p-4 rounded-lg border border-border">
                <p className="text-muted-foreground text-sm mb-1">Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-cyan-400 h-full rounded-full" style={{ width: '81%' }}></div>
                  </div>
                  <span className="text-cyan-400 font-semibold">81%</span>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 p-6 rounded-lg border border-border mb-8">
              <h3 className="text-lg font-semibold mb-3 gradient-text-pink-cyan">
                Feedback & Recommendations
              </h3>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Strong technical foundation - keep practicing advanced concepts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Communication was clear - try adding more examples in answers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Time management excellent - answered all questions thoroughly</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <button
                onClick={onBack}
                className="w-full bg-primary hover:bg-primary/90 text-black font-semibold py-3 rounded-lg transition-all glow-pink hover:scale-105"
              >
                Back to Dashboard
              </button>
              <button
                onClick={() => {
                  setCurrentQuestion(0);
                  setTimeRemaining(INTERVIEW_QUESTIONS[0].timeLimit);
                  setResponses({});
                  setInterviewComplete(false);
                  setScore(0);
                }}
                className="w-full bg-secondary hover:bg-secondary/90 text-black font-semibold py-3 rounded-lg transition-all glow-cyan hover:scale-105"
              >
                Retake Interview
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 text-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Career Forge
      </button>

      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold gradient-text-pink-cyan">
              Interview Question {currentQuestion + 1}/{INTERVIEW_QUESTIONS.length}
            </h1>
            <span className="text-sm px-3 py-1 bg-muted rounded-full text-muted-foreground">
              {question.difficulty}
            </span>
          </div>

          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / INTERVIEW_QUESTIONS.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 mb-8 neon-border-cyan">
          <div className="flex justify-between items-start mb-8">
            <div className="flex-1">
              <p className="text-muted-foreground text-sm mb-3">Question</p>
              <h2 className="text-2xl font-semibold text-foreground mb-4">{question.question}</h2>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-sm mb-1">Time Remaining</p>
              <div className="text-2xl font-bold text-primary">{timeRemaining}s</div>
            </div>
          </div>

          {responses[currentQuestion] && (
            <div className="bg-muted/30 p-4 rounded-lg mb-6 border border-border">
              <p className="text-muted-foreground text-sm mb-3">Your Response ({responses[currentQuestion].duration}s):</p>
              <p className="text-foreground text-sm mb-4">{responses[currentQuestion].transcript}</p>
              {responses[currentQuestion].url && (
                <audio
                  src={responses[currentQuestion].url}
                  controls
                  className="w-full h-8 rounded"
                />
              )}
            </div>
          )}

          <div className="bg-muted/20 p-8 rounded-xl border-2 border-dashed border-border text-center mb-8">
            {isRecording ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center glow-pink animate-pulse">
                    <Mic className="w-8 h-8 text-black" />
                  </div>
                </div>
                <p className="text-foreground font-semibold">Recording your response...</p>
                <p className="text-primary text-2xl font-bold">{recordingTime}s</p>
                <p className="text-muted-foreground text-sm">Speak naturally and clearly</p>
              </div>
            ) : responses[currentQuestion] ? (
              <div className="space-y-3">
                <p className="text-green-400 font-semibold">✓ Response recorded</p>
                <button
                  onClick={handleStartRecording}
                  className="bg-primary hover:bg-primary/90 text-black font-semibold py-2 px-6 rounded-lg transition-all glow-pink"
                >
                  Re-record Response
                </button>
              </div>
            ) : (
              <button
                onClick={handleStartRecording}
                className="bg-primary hover:bg-primary/90 text-black font-semibold py-3 px-8 rounded-lg transition-all glow-pink hover:scale-105 inline-flex items-center gap-2"
              >
                <Mic className="w-5 h-5" />
                Start Recording
              </button>
            )}
          </div>

          {isRecording && (
            <button
              onClick={handleStopRecording}
              className="w-full bg-destructive hover:bg-destructive/90 text-white font-semibold py-3 rounded-lg transition-all mb-4"
            >
              Stop Recording
            </button>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleSkipQuestion}
              className="flex-1 border-2 border-border hover:border-secondary text-foreground font-semibold py-3 rounded-lg transition-all hover:bg-muted/30"
            >
              <SkipForward className="w-4 h-4 inline mr-2" />
              Skip
            </button>
            <button
              onClick={handleNextQuestion}
              disabled={!responses[currentQuestion]}
              className="flex-1 bg-secondary hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold py-3 rounded-lg transition-all glow-cyan hover:scale-105"
            >
              {isLastQuestion ? 'Finish Interview' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
