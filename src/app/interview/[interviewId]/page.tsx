"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Star,
  Calendar,
  MapPin,
  Clock,
  Building,
  Eye,
  ThumbsUp,
  MessageCircle,
  Share2,
  BookOpen,
  Award,
  TrendingUp,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Plus,
  Reply,
} from "lucide-react";
import Navigation from "../../components/Navigation";
import PixelBlast from "@/components/PixelBlast.jsx";
import Link from "next/link";

// Mock data - In a real app, this would come from an API or database
const getInterviewExperience = (id: string) => {
  const experiences = {
    "1": {
      id: "1",
      title: "Software Engineer - L4",
      company: "Google",
      logo: "🔍",
      location: "Mountain View, CA",
      role: "Software Engineer",
      outcome: "Selected",
      difficulty: "Hard",
      rating: 5,
      author: "anonymous_dev",
      date: "2024-08-15",
      views: 1234,
      likes: 89,
      comments: 23,
      tags: ["System Design", "Coding", "Behavioral"],
      summary:
        "Challenging but fair interview process with 5 rounds including system design and coding rounds. The interviewers were very collaborative and helpful.",
      duration: "6 weeks",
      applicationDate: "2024-07-01",
      salary: "$180,000 - $220,000",
      experience: "5 years",
      education: "MS Computer Science",
      detailedExperience: `
## Application Process

I applied through the Google careers website after getting a referral from a friend working at Google. The response time was quite quick - I received a call from the recruiter within a week.

## Interview Rounds

### Round 1: Recruiter Screen (30 mins)
- Basic background discussion
- Explanation of the role and team
- Availability and timeline discussion
- Salary expectations

### Round 2: Technical Phone Screen (45 mins)
**Question:** Implement a function to find the longest palindromic substring.

**Approach:** Used dynamic programming with O(n²) time complexity. The interviewer was looking for optimization and edge cases handling.

**Outcome:** Passed with positive feedback

### Round 3: Virtual Onsite - 4 rounds

#### Round 3a: Coding (45 mins)
**Question:** Design and implement a LRU Cache with get() and put() operations in O(1) time.

**Approach:** Used HashMap + Doubly Linked List combination. Discussed trade-offs and implementation details thoroughly.

#### Round 3b: System Design (45 mins)
**Question:** Design a URL shortener like bit.ly

**Discussion Points:**
- Database schema design
- Scaling considerations
- Cache strategy
- Analytics and monitoring
- Security considerations

#### Round 3c: Behavioral (45 mins)
**Questions Asked:**
- Tell me about a time you had to work with a difficult team member
- Describe a project where you had to learn a new technology quickly
- How do you handle tight deadlines and pressure?

#### Round 3d: Googleyness & Leadership (45 mins)
Focus on Google's culture and values, problem-solving approach, and leadership examples.

## Preparation Strategy

I spent about 8 weeks preparing:
- **Data Structures & Algorithms:** LeetCode daily (150+ problems)
- **System Design:** Grokking the System Design Interview
- **Behavioral:** STAR method practice with real examples
- **Mock Interviews:** 10+ mock interviews with peers

## Key Takeaways

1. **Collaboration is key** - Google values collaborative problem-solving
2. **Think out loud** - Communicate your thought process clearly
3. **Ask clarifying questions** - Don't jump to solutions immediately
4. **Handle feedback well** - Be open to hints and suggestions
5. **Know your complexity** - Always discuss time/space complexity

## Tips for Success

- Practice coding on a whiteboard or Google Doc
- Focus on clean, readable code
- Prepare multiple examples for behavioral questions
- Research the team and role thoroughly
- Be genuine and show enthusiasm for the role

## Final Thoughts

The interview process was challenging but fair. The interviewers were professional and gave helpful hints when I was stuck. The system design round was particularly engaging - it felt more like a collaborative design session than an interrogation.

The waiting period after interviews was about 1 week, which was reasonable. The offer negotiation was smooth, and the recruiter was transparent about the compensation structure.

Overall rating: 5/5 - Would definitely recommend applying to Google!
      `,
    },
    "2": {
      id: "2",
      title: "Frontend Developer - Senior",
      company: "Meta",
      logo: "📘",
      location: "Menlo Park, CA",
      role: "Frontend Developer",
      outcome: "Rejected",
      difficulty: "Medium",
      rating: 3,
      author: "react_ninja",
      date: "2024-08-10",
      views: 892,
      likes: 45,
      comments: 12,
      tags: ["React", "JavaScript", "CSS"],
      summary:
        "Good technical questions but the system design round was unexpectedly difficult for a frontend role. Overall experience was positive despite the outcome.",
      duration: "4 weeks",
      applicationDate: "2024-07-15",
      salary: "$150,000 - $180,000",
      experience: "4 years",
      education: "BS Computer Science",
      detailedExperience: `
## Application Process

Applied directly through Meta's career portal. The process was well-organized with clear communication at each step.

## Interview Rounds

### Round 1: Recruiter Screen (30 mins)
Standard recruiter call covering background, role expectations, and timeline.

### Round 2: Technical Screen (45 mins)
**Question:** Build a simple React component for a todo list with add/remove functionality.

**Focus Areas:**
- Component structure and state management
- Event handling
- Basic styling

### Round 3: Virtual Onsite - 3 rounds

#### Round 3a: Frontend Coding (60 mins)
**Question:** Implement a complex React component with real-time data updates

**Challenges:**
- Performance optimization
- Memory leak prevention
- Accessibility considerations

#### Round 3b: System Design (45 mins)
**Question:** Design the frontend architecture for a social media feed

This was surprisingly difficult for a frontend role. Expected more component-focused design questions.

#### Round 3c: Behavioral (30 mins)
Standard behavioral questions about teamwork, challenges, and growth.

## What Went Wrong

The system design round was my weak point. I was expecting more frontend-specific design questions but got a full-scale system architecture question. I should have prepared more for distributed systems concepts even as a frontend developer.

## Lessons Learned

1. Prepare for system design even for frontend roles
2. Don't underestimate the technical depth expected
3. Practice explaining complex frontend concepts clearly
4. Be ready for performance optimization questions

## Tips for Future Candidates

- Practice both component design and system architecture
- Understand React internals deeply
- Prepare for questions about browser performance
- Know modern frontend tooling and build processes
      `,
    },
  };

  return experiences[id as keyof typeof experiences] || null;
};

const getComments = () => [
  {
    id: 1,
    author: "coding_enthusiast",
    date: "2024-08-16",
    content:
      "Great detailed breakdown! The preparation strategy section is super helpful. How long did you spend on LeetCode daily?",
    likes: 12,
    replies: [
      {
        id: 11,
        author: "anonymous_dev",
        date: "2024-08-16",
        content:
          "I spent about 1-2 hours daily, focusing on medium and hard problems. The key was consistency rather than cramming.",
        likes: 8,
      },
    ],
  },
  {
    id: 2,
    author: "system_designer",
    date: "2024-08-17",
    content:
      "The system design approach sounds solid. Did they ask about specific technologies or keep it technology-agnostic?",
    likes: 7,
    replies: [],
  },
  {
    id: 3,
    author: "new_grad_2024",
    date: "2024-08-18",
    content:
      "This gives me confidence for my upcoming Google interview. Thanks for sharing the behavioral questions!",
    likes: 15,
    replies: [],
  },
];

export default function InterviewDetailPage({
  params,
}: {
  params: { interviewId: string };
}) {
  const [showAllContent, setShowAllContent] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [expandedComments, setExpandedComments] = useState<Set<number>>(
    new Set()
  );

  const experience = getInterviewExperience(params.interviewId);
  const comments = getComments();

  React.useEffect(() => {
    if (experience) {
      setLikeCount(experience.likes);
    }
  }, [experience]);

  if (!experience) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Experience Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The interview experience you're looking for doesn't exist.
          </p>
          <Link
            href="/interview"
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105"
          >
            Back to Interviews
          </Link>
        </div>
      </div>
    );
  }

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const toggleCommentExpansion = (commentId: number) => {
    const newExpanded = new Set(expandedComments);
    if (newExpanded.has(commentId)) {
      newExpanded.delete(commentId);
    } else {
      newExpanded.add(commentId);
    }
    setExpandedComments(newExpanded);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-400";
      case "Medium":
        return "text-yellow-400";
      case "Hard":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case "Selected":
        return "text-green-400";
      case "Rejected":
        return "text-red-400";
      case "In Progress":
        return "text-yellow-400";
      default:
        return "text-gray-400";
    }
  };

  const getOutcomeIcon = (outcome: string) => {
    switch (outcome) {
      case "Selected":
        return <CheckCircle className="h-5 w-5" />;
      case "Rejected":
        return <XCircle className="h-5 w-5" />;
      case "In Progress":
        return <AlertCircle className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-600"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen relative bg-black">
      {/* PixelBlast background */}
      <div className="fixed inset-0 z-20 overflow-hidden will-change-transform">
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            height: "140vh",
            top: "-30vh",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            backgroundPosition: "center",
          }}
        >
          <PixelBlast
            variant="circle"
            pixelSize={5}
            color="#00BF00"
            patternScale={5}
            patternDensity={1.2}
            pixelSizeJitter={0.5}
            enableRipples
            liquid
            liquidRadius={0.5}
            liquidStrength={0.2}
            liquidWobbleSpeed={0.1}
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            speed={0.5}
            edgeFade={0.1}
            transparent
            className="w-full h-full opacity-60"
            style={{}}
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="relative z-50">
        <Navigation />
      </div>

      {/* Content */}
      <div className="relative z-40 pointer-events-auto">
        {/* Header */}
        <div className="bg-black/20 backdrop-blur-sm border-b border-green-500/20 px-6 py-8">
          <div className="max-w-4xl mx-auto mt-12">
            <Link
              href="/interview"
              className="inline-flex items-center text-green-400 hover:text-green-300 mb-6 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Interview Experiences
            </Link>

            <div className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{experience.logo}</div>
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                      {experience.title}
                    </h1>
                    <div className="flex items-center space-x-4 text-lg">
                      <div className="flex items-center space-x-2">
                        <Building className="h-5 w-5 text-green-400" />
                        <span className="text-white font-medium">
                          {experience.company}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-300">
                          {experience.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-2">
                    {renderStars(experience.rating)}
                  </div>
                  <div className="text-sm text-gray-400">
                    by {experience.author}
                  </div>
                </div>
              </div>

              {/* Key Information Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div
                    className={`flex items-center justify-center space-x-1 mb-1 ${getOutcomeColor(
                      experience.outcome
                    )}`}
                  >
                    {getOutcomeIcon(experience.outcome)}
                    <span className="font-semibold">{experience.outcome}</span>
                  </div>
                  <div className="text-xs text-gray-400">Outcome</div>
                </div>

                <div className="text-center">
                  <div
                    className={`font-semibold mb-1 ${getDifficultyColor(
                      experience.difficulty
                    )}`}
                  >
                    {experience.difficulty}
                  </div>
                  <div className="text-xs text-gray-400">Difficulty</div>
                </div>

                <div className="text-center">
                  <div className="font-semibold text-white mb-1">
                    {experience.duration}
                  </div>
                  <div className="text-xs text-gray-400">Duration</div>
                </div>

                <div className="text-center">
                  <div className="font-semibold text-white mb-1">
                    {experience.experience}
                  </div>
                  <div className="text-xs text-gray-400">Experience</div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {experience.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm border border-green-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats and Actions */}
              <div className="flex items-center justify-between pt-6 border-t border-green-500/10">
                <div className="flex items-center space-x-6 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(experience.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{experience.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{experience.comments}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={toggleLike}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      liked
                        ? "bg-green-600 text-white"
                        : "bg-green-500/10 text-green-400 hover:bg-green-500/20"
                    }`}
                  >
                    <ThumbsUp className="h-4 w-4" />
                    <span>{likeCount}</span>
                  </button>

                  <button className="flex items-center space-x-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg hover:bg-blue-500/20 font-medium transition-colors">
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Experience */}
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-green-400 flex items-center">
                <BookOpen className="h-6 w-6 mr-3" />
                Detailed Experience
              </h2>
              <button
                onClick={() => setShowAllContent(!showAllContent)}
                className="flex items-center space-x-2 text-green-400 hover:text-green-300 text-sm"
              >
                <span>{showAllContent ? "Show Less" : "Show More"}</span>
                {showAllContent ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            <div
              className={`prose prose-invert max-w-none ${
                !showAllContent ? "line-clamp-6" : ""
              }`}
            >
              <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                {showAllContent
                  ? experience.detailedExperience
                  : experience.summary}
              </div>
            </div>

            {!showAllContent && (
              <button
                onClick={() => setShowAllContent(true)}
                className="mt-6 text-green-400 hover:text-green-300 font-medium"
              >
                Read Full Experience →
              </button>
            )}
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Quick Facts
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Application Date:</span>
                  <span className="text-white">
                    {new Date(experience.applicationDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Education:</span>
                  <span className="text-white">{experience.education}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Salary Range:</span>
                  <span className="text-white">{experience.salary}</span>
                </div>
              </div>
            </div>

            <div className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Related Experiences
              </h3>
              <div className="space-y-3">
                <Link
                  href="/interview/2"
                  className="block p-3 bg-green-500/5 rounded-lg hover:bg-green-500/10 border border-green-500/20 transition-colors"
                >
                  <div className="font-medium text-white text-sm">
                    Frontend Developer - Meta
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Similar role • Rejected
                  </div>
                </Link>
                <Link
                  href="/interview"
                  className="block p-3 bg-green-500/5 rounded-lg hover:bg-green-500/10 border border-green-500/20 transition-colors"
                >
                  <div className="font-medium text-white text-sm">
                    View More Google Experiences
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Browse all experiences →
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="mt-12">
            <div className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-green-400 flex items-center">
                  <MessageCircle className="h-6 w-6 mr-3" />
                  Discussion ({comments.length})
                </h3>
                <button
                  onClick={() => setShowCommentForm(!showCommentForm)}
                  className="flex items-center space-x-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-lg hover:bg-green-500/20 font-medium transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Comment</span>
                </button>
              </div>

              {/* Comment Form */}
              {showCommentForm && (
                <div className="bg-black/60 backdrop-blur-sm border border-green-500/10 rounded-xl p-6 mb-8">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts or ask a question..."
                    className="w-full h-32 bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg p-4 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-green-500/50"
                  />
                  <div className="flex justify-end mt-4 space-x-3">
                    <button
                      onClick={() => setShowCommentForm(false)}
                      className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                      Post Comment
                    </button>
                  </div>
                </div>
              )}

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="border-l-2 border-green-500/20 pl-6"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-green-400">
                          {comment.author}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(comment.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 text-gray-400 hover:text-green-400 text-sm transition-colors">
                          <ThumbsUp className="h-3 w-3" />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-400 hover:text-green-400 text-sm transition-colors">
                          <Reply className="h-3 w-3" />
                          <span>Reply</span>
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed mb-4">
                      {comment.content}
                    </p>

                    {/* Replies */}
                    {comment.replies.length > 0 && (
                      <div className="ml-6 space-y-4">
                        {comment.replies.map((reply) => (
                          <div
                            key={reply.id}
                            className="border-l border-green-500/10 pl-4"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <span className="font-medium text-green-300">
                                  {reply.author}
                                </span>
                                <span className="text-xs text-gray-400">
                                  {new Date(reply.date).toLocaleDateString()}
                                </span>
                              </div>
                              <button className="flex items-center space-x-1 text-gray-400 hover:text-green-400 text-sm transition-colors">
                                <ThumbsUp className="h-3 w-3" />
                                <span>{reply.likes}</span>
                              </button>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              {reply.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
