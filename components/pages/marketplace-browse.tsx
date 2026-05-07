'use client';

import { useState } from 'react';
import { ArrowLeft, Star, Users, ShoppingCart } from 'lucide-react';

interface MarketplaceBrowseProps {
  onBack: () => void;
  userCredits?: number;
  setUserCredits?: (credits: number) => void;
}

const COURSES = [
  {
    id: 1,
    title: 'Full Stack Development Mastery',
    instructor: 'Alex Kumar',
    category: 'Development',
    price: 450,
    rating: 4.8,
    students: 2540,
    level: 'Advanced',
    image: '🚀',
  },
  {
    id: 2,
    title: 'Data Structures & Algorithms',
    instructor: 'Emma Rodriguez',
    category: 'DSA',
    price: 380,
    rating: 4.95,
    students: 3120,
    level: 'Intermediate',
    image: '📊',
  },
  {
    id: 3,
    title: 'System Design Patterns',
    instructor: 'Sarah Chen',
    category: 'Architecture',
    price: 520,
    rating: 4.9,
    students: 1890,
    level: 'Advanced',
    image: '🏗️',
  },
  {
    id: 4,
    title: 'React Advanced Patterns',
    instructor: 'James Wilson',
    category: 'Frontend',
    price: 320,
    rating: 4.7,
    students: 4500,
    level: 'Intermediate',
    image: '⚛️',
  },
  {
    id: 5,
    title: 'Machine Learning Basics',
    instructor: 'Dr. Rajesh Patel',
    category: 'AI/ML',
    price: 580,
    rating: 4.85,
    students: 2100,
    level: 'Beginner',
    image: '🤖',
  },
  {
    id: 6,
    title: 'Cloud Infrastructure with AWS',
    instructor: 'Michael Brown',
    category: 'Cloud',
    price: 450,
    rating: 4.75,
    students: 3500,
    level: 'Intermediate',
    image: '☁️',
  },
];

const CATEGORIES = ['All', 'Development', 'DSA', 'Architecture', 'Frontend', 'AI/ML', 'Cloud'];

export function MarketplaceBrowse({ onBack, userCredits = 1250, setUserCredits }: MarketplaceBrowseProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([]);

  const filteredCourses = COURSES.filter((course) => {
    const categoryMatch = selectedCategory === 'All' || course.category === selectedCategory;
    const searchMatch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const handleEnroll = (courseId: number) => {
    if (!enrolledCourses.includes(courseId)) {
      const course = COURSES.find((c) => c.id === courseId);
      if (!course) return;

      if (userCredits >= course.price) {
        setEnrolledCourses([...enrolledCourses, courseId]);
        if (setUserCredits) {
          setUserCredits(userCredits - course.price);
        }
        alert(
          `✅ Successfully enrolled in ${course.title}!\n\n-${course.price} credits deducted\nNew balance: ${userCredits - course.price} credits`,
        );
      } else {
        const creditsNeeded = course.price - userCredits;
        alert(
          `❌ Insufficient credits!\n\nYou need ${creditsNeeded} more credits to enroll.\nCurrent balance: ${userCredits} credits\nCourse cost: ${course.price} credits`,
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 text-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Skill-Barter Economy
      </button>

      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-4">
            Explore Skill Marketplace
          </h1>
          <p className="text-muted-foreground text-lg">
            Browse and enroll in expert-led courses using AURA Credits
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 mb-8 neon-border-cyan">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:border-secondary transition-colors"
          />
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-black glow-pink'
                  : 'bg-muted/30 text-foreground hover:bg-muted border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolledCourses.includes(course.id);
              return (
                <div
                  key={course.id}
                  className="bg-card border border-border rounded-2xl overflow-hidden hover:scale-105 transition-transform neon-border-pink"
                >
                  <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-8 text-center text-5xl">
                    {course.image}
                  </div>

                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-xs px-2 py-1 bg-secondary/20 text-secondary rounded-full">
                        {course.level}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-muted-foreground text-sm mb-4">{course.instructor}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-semibold text-foreground">{course.rating}</span>
                      <span className="text-muted-foreground text-sm flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {course.students.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold gradient-text-pink-cyan">
                        {course.price}
                      </span>
                      <span className="text-xs text-muted-foreground">AURA Credits</span>
                    </div>

                    <button
                      onClick={() => handleEnroll(course.id)}
                      disabled={isEnrolled}
                      className={`w-full font-semibold py-2 rounded-lg transition-all flex items-center justify-center gap-2 ${
                        isEnrolled
                          ? 'bg-green-500/30 text-green-400 cursor-default'
                          : userCredits >= course.price
                            ? 'bg-primary text-black hover:bg-primary/90 glow-pink hover:scale-105'
                            : 'bg-red-500/50 text-red-200 cursor-not-allowed'
                      }`}
                    >
                      {isEnrolled ? (
                        <>
                          <span>✓</span> Enrolled
                        </>
                      ) : userCredits >= course.price ? (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          Enroll Now
                        </>
                      ) : (
                        <>
                          <span>🚫</span> Need {course.price - userCredits} more
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No courses found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
