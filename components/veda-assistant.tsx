'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Send, X, Minimize2, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function VedaAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: '🌟 Hello! I\'m VEDA (Virtual Entity for Digital Assistance). I\'m here to help you navigate AURA, answer your questions, guide you through career interviews, explain security concepts, and much more. Whether you need interview tips, want to learn about our skill marketplace, understand network security, or organize your digital files - I\'m here to assist! Ask me anything and I\'ll provide detailed, helpful responses. How can I help you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    const responses: { [key: string]: string } = {
      'interview': '🎯 **Career Forge Interview Guide**\n\nMock interviews are designed to prepare you for real-world scenarios. Here\'s what you need to know:\n\n📌 **Types of Interviews:**\n- Technical interviews: Focus on coding, algorithms, system design\n- Behavioral interviews: Assess soft skills, teamwork, problem-solving\n- HR interviews: Discuss background, expectations, salary\n\n🎓 **Preparation Tips:**\n1. Research the company thoroughly (mission, values, recent news)\n2. Practice common coding problems on platforms like LeetCode\n3. Prepare STAR method answers (Situation, Task, Action, Result)\n4. Mock interview with mentors to get real feedback\n5. Maintain eye contact and clear communication\n\n💡 **Common Questions:**\n- Tell me about yourself\n- Why do you want to work here?\n- Describe a challenging project you handled\n- What are your strengths and weaknesses?\n- Where do you see yourself in 5 years?\n\n✨ **Pro Tips:**\n- Practice 2-3 hours daily before interviews\n- Record yourself to identify areas for improvement\n- Get feedback from mentors in our network\n- Use the Career Forge to simulate real interviews\n- Track your progress and celebrate improvements!\n\nWould you like specific help with any interview type?',

      'credits': '💎 **AURA Credits System**\n\nAURA Credits are the heart of our digital economy. Here\'s everything you need to know:\n\n🏆 **Earning Credits:**\n- Teach skills to others: 100-500 credits per session\n- Complete security challenges: 50-200 credits\n- Achieve milestones: 25-100 bonus credits\n- Refer friends: 150 credits per successful referral\n- Participate in community events: 75-300 credits\n\n💰 **Spending Credits:**\n- Career Forge interviews: 50-200 credits per session\n- Skill courses: 100-800 credits depending on duration\n- Premium mentorship: 300-1000 credits per month\n- Security tools upgrade: 150-500 credits\n- File storage expansion: 50 credits per GB\n\n📊 **Credit Tiers:**\n- Bronze (0-500): Basic access to all features\n- Silver (500-2000): 10% discount on purchases\n- Gold (2000-5000): 25% discount + priority support\n- Platinum (5000+): 40% discount + exclusive features\n\n🎁 **Special Bonuses:**\n- First interview: +50 bonus credits\n- First teaching session: +100 bonus credits\n- Daily login: +5 credits\n- Weekly challenges: +50-100 credits\n\nYou currently have 1,250 credits! Start earning more by teaching or completing challenges.',

      'skill': '🎯 **Skill-Barter Economy Guide**\n\nOur marketplace connects students and professionals to exchange knowledge. Here\'s how it works:\n\n📚 **How to Find Skills:**\n1. Browse by category (Programming, Data Science, Web Dev, etc.)\n2. Filter by duration (1-2 hours, 1 week, 1 month)\n3. Check mentor ratings and student reviews\n4. Schedule sessions at convenient times\n\n👨‍🏫 **Becoming a Teacher:**\n1. List skills you excel at (e.g., Python, React, DSA)\n2. Set your credit rate per hour\n3. Create course modules or session plans\n4. Start with 1-on-1 sessions to build reputation\n5. Graduate to group courses as you gain experience\n\n💡 **Top Categories:**\n- Programming Languages (Python, Java, C++): 100-200 credits/hr\n- Web Development (React, Node, Full-Stack): 150-300 credits/hr\n- Data Science & ML: 200-400 credits/hr\n- Interview Prep: 80-150 credits/hr\n- Competitive Programming: 120-250 credits/hr\n\n⭐ **Teacher Benefits:**\n- High earning potential (average $20-50/hr equivalent)\n- Build your professional portfolio\n- Network with talented individuals\n- Gain teaching experience for resume\n- Join our elite mentor network\n\n🏆 **Student Benefits:**\n- Learn from experienced professionals\n- Affordable compared to paid courses\n- Flexible scheduling\n- Direct interaction with teachers\n- Earn credits while learning by teaching others\n\nWould you like help finding a specific skill or starting your teaching journey?',

      'security': '🛡️ **Security Shield & Network Protection**\n\nYour digital security is our top priority. Here\'s what our Security Shield provides:\n\n🔒 **Features:**\n- Real-time network monitoring\n- Phishing & malware detection\n- Device vulnerability scanning\n- Suspicious activity alerts\n- VPN integration\n- File encryption\n\n📊 **Your Security Score:**\nOur AI analyzes multiple factors:\n- Firewall status and strength\n- Password security and updates\n- Device patches and updates\n- Network encryption level\n- Phishing detection history\n\n🚨 **Threat Levels:**\n- Critical (0-20 score): Immediate action needed\n- High (21-40): Significant vulnerabilities exist\n- Medium (41-70): Good protection, room for improvement\n- Safe (71-100): Strong security posture\n\n💡 **Protection Tips:**\n1. Enable two-factor authentication on all accounts\n2. Use strong, unique passwords (16+ characters)\n3. Keep software and OS updated regularly\n4. Never share personal info in public WiFi\n5. Use VPN for public network connections\n6. Be cautious of phishing emails\n7. Enable firewall on all devices\n8. Regular security audits\n\n🎓 **Learning Resources:**\n- Cybersecurity basics course: 200 credits\n- Advanced network security: 500 credits\n- Ethical hacking introduction: 600 credits\n- Security certifications prep: 800 credits\n\nYour current security score needs attention. Consider running a vulnerability scan!',

      'files': '📁 **Intelligence Hub File Management**\n\nOrganize and secure your digital life efficiently:\n\n🗂️ **File Organization:**\n- Auto-categorization by type and content\n- Smart tagging system\n- Custom folder structures\n- Search with AI-powered suggestions\n- Version history and recovery\n\n🔐 **Security & Privacy:**\n- AES-256 encryption for sensitive files\n- Steganography for confidential documents\n- Secure deletion (unrecoverable)\n- Access control and sharing permissions\n- Activity logs for all file access\n\n📊 **Storage Management:**\n- Free: 5 GB storage\n- Basic: 50 GB for 100 credits/month\n- Professional: 500 GB for 300 credits/month\n- Enterprise: Unlimited for 1000 credits/month\n\n💾 **Backup Features:**\n- Auto-backup to secure cloud\n- Recovery point every 6 hours\n- 30-day backup retention\n- Cross-device synchronization\n\n🎨 **Organization Tips:**\n1. Create category folders (Career, Learning, Projects, Personal)\n2. Use consistent naming conventions\n3. Tag files with keywords\n4. Archive old projects\n5. Use encryption for sensitive data\n\n📈 **Digital Hygiene Score:**\nMeasures organization and security:\n- 85/100: Excellent! Keep up the good work\n- 70-84: Good, some improvements needed\n- 50-69: Fair, significant improvements needed\n- Below 50: Critical, urgent action needed\n\nWant help organizing a specific folder or learning encryption techniques?',

      'mentors': '👨‍🏫 **Meet Your Mentors**\n\nOur community of expert mentors includes:\n\n🌟 **Top Mentors:**\n- Rajesh Kumar: Full-Stack Developer (450+ students)\n- Priya Sharma: Data Science Expert (380+ students)\n- Amar Singh: Interview Preparation Coach (520+ students)\n- Neha Patel: UI/UX Designer (290+ students)\n- Vikram Das: DevOps & Cloud Specialist (310+ students)\n\n📍 **How to Connect:**\n1. Browse mentor profiles\n2. Check their expertise and ratings\n3. Schedule a free 15-minute consultation\n4. Discuss your goals and learning plan\n5. Book sessions and start learning\n\n⭐ **What Mentors Offer:**\n- One-on-one guidance\n- Resume review\n- Interview mock sessions\n- Project feedback\n- Career growth strategies\n- Technical mentorship\n\n💎 **Mentor Benefits:**\n- Share your expertise\n- Earn credits while helping\n- Build professional network\n- Gain teaching experience\n- Make a real impact\n\nWould you like to connect with a mentor in a specific field?',

      'career': '🚀 **Career Development Path**\n\nAURA provides a comprehensive career growth framework:\n\n📊 **Career Stages:**\n1. Beginner (0-6 months): Fundamentals and basics\n2. Intermediate (6-18 months): Projects and depth\n3. Advanced (18-36 months): Leadership and specialization\n4. Expert (36+ months): Mastery and mentoring\n\n🎓 **Learning Roadmap:**\n- Month 1-2: Core concepts and fundamentals\n- Month 3-4: Practical projects\n- Month 5-6: Interview preparation\n- Month 7+: Advanced topics and specialization\n\n💼 **Job Preparation:**\n- Resume optimization: 50 credits\n- LinkedIn profile boost: 30 credits\n- Mock interviews: 100-200 credits\n- Portfolio review: 75 credits\n- Negotiation coaching: 150 credits\n\n🏆 **Success Metrics:**\n- Interviews completed: Track progress\n- Skills acquired: Certifications earned\n- Projects built: Portfolio growth\n- Mentors consulted: Guidance received\n- Placement achieved: Your goal!\n\n📈 **Placement Statistics:**\n- Average salary: 25 LPA (Domestic)\n- International offers: 10+\n- Average hike: 141%\n- Placement timeline: 3-6 months\n\nLet\'s build your career success story together! What field interests you?',

      'default': '👋 Welcome to AURA! I\'m VEDA, your AI assistant. I can help you with:\n\n🎯 **Career Forge** - Interview preparation, mock sessions, mentor matching\n💎 **Skill-Barter Economy** - Find courses, earn credits, connect with learners\n🛡️ **Security Shield** - Protect your digital life, monitor threats\n📁 **Intelligence Hub** - Organize files, secure sensitive data\n\nYou can ask me about:\n- Interview preparation and tips\n- How the credits system works\n- Skill marketplace and courses\n- Network security and protection\n- File organization and encryption\n- Mentor connections\n- Career development paths\n- Placement statistics\n\nJust type your question and I\'ll provide detailed guidance! What would you like to know?',
    };

    const lowerMessage = userMessage.toLowerCase();
    let response = responses.default;

    if (lowerMessage.includes('interview')) response = responses.interview;
    else if (lowerMessage.includes('credit')) response = responses.credits;
    else if (lowerMessage.includes('skill') || lowerMessage.includes('course')) response = responses.skill;
    else if (lowerMessage.includes('security') || lowerMessage.includes('protect') || lowerMessage.includes('threat')) response = responses.security;
    else if (lowerMessage.includes('file') || lowerMessage.includes('storage') || lowerMessage.includes('organize')) response = responses.files;
    else if (lowerMessage.includes('mentor')) response = responses.mentors;
    else if (lowerMessage.includes('career') || lowerMessage.includes('placement') || lowerMessage.includes('job')) response = responses.career;

    // If no match, provide a contextual response
    if (response === responses.default && !lowerMessage.includes('help') && !lowerMessage.includes('hi')) {
      response = `📚 **Regarding: "${userMessage}"**\n\nI can provide detailed guidance on this topic! Here are some related resources:\n\n✨ **Key Points:**\n- This is an important aspect of AURA\n- We have specialized tools and mentors for this\n- Combined with other features, this creates a powerful ecosystem\n\n🎯 **Recommended Next Steps:**\n1. Explore the relevant module in the sidebar\n2. Connect with a mentor for personalized guidance\n3. Check our learning resources and courses\n4. Practice with our interactive tools\n\n💡 **Pro Tip:** Use our integrated approach - combine learning, mentorship, and practical experience for maximum growth.\n\nWould you like specific information about any AURA feature?`;
    }

    return response;
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(async () => {
      const response = await generateAIResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Floating Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl glow-pink hover:scale-110 transition-transform shadow-lg hover:shadow-xl"
        >
          ✨
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`transition-all duration-300 ${isMinimized ? 'w-64 h-16' : 'w-96 h-96'} max-w-[90vw] max-h-[80vh] rounded-2xl bg-card border border-primary/30 shadow-2xl flex flex-col overflow-hidden`}>
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🤖</span>
              <div>
                <h3 className="font-bold text-white">VEDA</h3>
                <p className="text-xs text-primary-foreground/70">Virtual Entity for Digital Assistance</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 hover:bg-white/20 rounded transition-colors"
              >
                {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.type === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 text-sm glow-cyan">
                        🤖
                      </div>
                    )}
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-br-none'
                          : 'bg-muted/50 border border-primary/20 text-foreground rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm glow-cyan">
                      🤖
                    </div>
                    <div className="bg-muted/50 px-4 py-3 rounded-lg rounded-bl-none flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                      <div className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-primary/20 bg-muted/20 p-4 flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask VEDA anything..."
                  className="flex-1 bg-muted/50 border border-primary/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                  className="p-2 bg-gradient-to-r from-primary to-secondary rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed glow-pink"
                >
                  <Send size={20} className="text-white" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
