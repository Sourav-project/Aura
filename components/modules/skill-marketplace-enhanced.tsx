'use client';

import { useState } from 'react';
import { ShoppingCart, Star, Users, Clock, TrendingUp, Filter, Search, BookOpen, MessageSquare } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  mentor: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  rating: number;
  students: number;
  duration: string;
  description: string;
  skills: string[];
  icon: string;
  badge: string;
}

const COURSES: Course[] = [
  {
    id: 1,
    title: 'Master Python in 30 Days',
    mentor: 'Rajesh Kumar',
    category: 'Programming',
    level: 'beginner',
    price: 150,
    rating: 4.9,
    students: 1250,
    duration: '30 hours',
    description: 'Complete Python course from basics to advanced, including DSA and real projects',
    skills: ['Python', 'OOP', 'Algorithms', 'Data Structures'],
    icon: '🐍',
    badge: '⭐ Bestseller',
  },
  {
    id: 2,
    title: 'React & Next.js Full Stack',
    mentor: 'Priya Sharma',
    category: 'Web Development',
    level: 'intermediate',
    price: 250,
    rating: 4.8,
    students: 890,
    duration: '40 hours',
    description: 'Build production-ready full-stack applications with React, Next.js and backend',
    skills: ['React', 'Next.js', 'TypeScript', 'Full Stack'],
    icon: '⚛️',
    badge: '🔥 Hot Course',
  },
  {
    id: 3,
    title: 'Data Science & ML Masterclass',
    mentor: 'Amar Singh',
    category: 'Data Science',
    level: 'advanced',
    price: 400,
    rating: 4.7,
    students: 520,
    duration: '50 hours',
    description: 'From statistics to deep learning - comprehensive ML journey with real datasets',
    skills: ['Python', 'ML', 'Deep Learning', 'TensorFlow'],
    icon: '🤖',
    badge: '🎓 Certified',
  },
  {
    id: 4,
    title: 'System Design Bootcamp',
    mentor: 'Neha Patel',
    category: 'Backend',
    level: 'advanced',
    price: 350,
    rating: 4.9,
    students: 720,
    duration: '35 hours',
    description: 'Design scalable systems like senior engineers at FAANG companies',
    skills: ['System Design', 'Architecture', 'Scalability'],
    icon: '🏗️',
    badge: '⭐ Bestseller',
  },
  {
    id: 5,
    title: 'Interview Preparation Pro',
    mentor: 'Vikram Das',
    category: 'Interviews',
    level: 'intermediate',
    price: 180,
    rating: 4.8,
    students: 1520,
    duration: '20 hours',
    description: 'Crack technical and behavioral interviews with proven strategies',
    skills: ['DSA', 'Interviews', 'Communication'],
    icon: '🎯',
    badge: '🔥 Most Popular',
  },
  {
    id: 6,
    title: 'Cloud & DevOps Essentials',
    mentor: 'Ravi Kumar',
    category: 'DevOps',
    level: 'intermediate',
    price: 200,
    rating: 4.7,
    students: 610,
    duration: '25 hours',
    description: 'Master AWS, Docker, Kubernetes and modern CI/CD practices',
    skills: ['AWS', 'Docker', 'Kubernetes', 'DevOps'],
    icon: '☁️',
    badge: '📈 Trending',
  },
];

const CATEGORIES = ['All', 'Programming', 'Web Development', 'Data Science', 'Backend', 'Interviews', 'DevOps'];

export function SkillMarketplaceEnhanced() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [cart, setCart] = useState<number[]>([]);
  const [enrolled, setEnrolled] = useState<number[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const filteredCourses = COURSES.filter((course) => {
    const matchCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       course.mentor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleAddToCart = (id: number) => {
    if (!cart.includes(id)) {
      setCart([...cart, id]);
    }
  };

  const handleEnroll = (id: number) => {
    if (!enrolled.includes(id)) {
      setEnrolled([...enrolled, id]);
      setCart(cart.filter(c => c !== id));
    }
  };

  const totalPrice = cart.reduce((sum, id) => {
    const course = COURSES.find(c => c.id === id);
    return sum + (course?.price || 0);
  }, 0);

  if (selectedCourse) {
    const course = COURSES.find(c => c.id === selectedCourse);
    if (!course) return null;

    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        {/* Back Button */}
        <button
          onClick={() => setSelectedCourse(null)}
          className="mb-8 text-secondary hover:text-primary transition-colors flex items-center gap-2"
        >
          ← Back to Marketplace
        </button>

        {/* Course Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-12 flex items-center justify-center min-h-80 neon-border-gradient">
            <div className="text-9xl">{course.icon}</div>
          </div>

          <div>
            <div className="mb-4">
              <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold">
                {course.badge}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold gradient-text-pink-cyan mb-4">{course.title}</h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(course.rating) ? 'fill-secondary text-secondary' : 'text-muted'}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold text-secondary">{course.rating}</span>
              <span className="text-muted-foreground">({course.students.toLocaleString()} students)</span>
            </div>

            <p className="text-xl text-muted-foreground mb-8">{course.description}</p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Clock className="text-primary" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold text-foreground">{course.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen className="text-secondary" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Level</p>
                  <p className="font-semibold text-foreground capitalize">{course.level}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-accent" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">Mentor</p>
                  <p className="font-semibold text-foreground">{course.mentor}</p>
                </div>
              </div>
            </div>

            {/* Price and Action */}
            <div className="bg-muted/30 border border-primary/20 rounded-2xl p-6 mb-8">
              <div className="text-5xl font-bold text-secondary mb-6">{course.price} 💎</div>
              <button
                onClick={() => {
                  if (enrolled.includes(course.id)) {
                    alert('Already enrolled!');
                  } else {
                    handleEnroll(course.id);
                    setSelectedCourse(null);
                  }
                }}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:scale-105 transition-transform font-bold text-lg glow-pink"
              >
                {enrolled.includes(course.id) ? '✅ Already Enrolled' : '🎓 Enroll Now'}
              </button>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-lg font-bold gradient-text-pink-cyan mb-4">🎯 Skills You'll Learn</h3>
              <div className="flex flex-wrap gap-2">
                {course.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-muted/30 border border-secondary/30 text-foreground rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Curriculum */}
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-8">📚 What You'll Learn</h2>
          <div className="space-y-4 bg-muted/20 border border-primary/20 rounded-2xl p-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4 pb-4 border-b border-primary/10 last:border-0">
                <span className="text-2xl">{i === 1 ? '🎯' : i === 2 ? '💡' : i === 3 ? '🚀' : '🏆'}</span>
                <div>
                  <h4 className="font-bold text-lg text-foreground mb-1">Section {i}: Core Concepts & Best Practices</h4>
                  <p className="text-muted-foreground">Comprehensive coverage with real-world examples and projects</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl md:text-6xl font-bold gradient-text-pink-cyan mb-6">💎 Skill-Barter Marketplace</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Access 50+ expert-led courses. Learn from professionals, teach your skills, and earn credits in our thriving community.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-muted/20 border border-primary/20 rounded-xl p-6 neon-border-pink">
          <p className="text-sm text-muted-foreground">Total Courses</p>
          <p className="text-3xl font-bold text-primary">50+</p>
        </div>
        <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6 neon-border-cyan">
          <p className="text-sm text-muted-foreground">Expert Mentors</p>
          <p className="text-3xl font-bold text-secondary">25+</p>
        </div>
        <div className="bg-muted/20 border border-accent/20 rounded-xl p-6 neon-border-purple">
          <p className="text-sm text-muted-foreground">Students Enrolled</p>
          <p className="text-3xl font-bold text-accent">10K+</p>
        </div>
        <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Avg Rating</p>
          <p className="text-3xl font-bold text-secondary">4.8⭐</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="🔍 Search courses or mentors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-muted/50 border border-primary/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-white glow-pink'
                  : 'bg-muted/30 border border-primary/20 text-foreground hover:border-primary/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="group bg-muted/20 border border-primary/20 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:scale-105 neon-border-gradient flex flex-col"
          >
            {/* Icon Header */}
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 px-6 py-8 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
              {course.icon}
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <div className="mb-3">
                <span className="inline-block px-2 py-1 bg-secondary/20 text-secondary rounded text-xs font-semibold">
                  {course.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {course.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 flex-1">{course.mentor}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(course.rating) ? 'fill-secondary text-secondary' : 'text-muted'}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-secondary">{course.rating}</span>
                <span className="text-xs text-muted-foreground">({course.students})</span>
              </div>

              {/* Meta */}
              <div className="space-y-2 border-t border-primary/10 pt-4 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">📚 {course.duration}</span>
                  <span className="font-semibold text-secondary capitalize">{course.level}</span>
                </div>
              </div>

              {/* Price and Button */}
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-secondary">{course.price}💎</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCourse(course.id)}
                    className="px-4 py-2 bg-muted/50 border border-secondary/30 text-secondary rounded-lg hover:bg-muted/70 transition-all text-sm font-semibold"
                  >
                    📖 Preview
                  </button>
                  <button
                    onClick={() => handleEnroll(course.id)}
                    className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:scale-105 transition-transform text-sm font-semibold glow-pink"
                  >
                    {enrolled.includes(course.id) ? '✅' : '🎓'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      {enrolled.length > 0 && (
        <div className="bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 border border-primary/30 rounded-3xl p-8 text-center neon-border-gradient">
          <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-4">🎓 Enrolled Courses</h2>
          <p className="text-lg text-muted-foreground mb-6">You have {enrolled.length} active courses!</p>
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:scale-105 transition-transform font-bold glow-pink">
            Continue Learning
          </button>
        </div>
      )}
    </div>
  );
}
