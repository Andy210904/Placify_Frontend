"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  Star,
  Calendar,
  MapPin,
  Users,
  Briefcase,
  TrendingUp,
  Plus,
  Eye,
  MessageCircle,
  ThumbsUp,
  Clock,
  Building,
  BookOpen,
  Target,
  Award,
  Zap,
} from "lucide-react";
import Navigation from "../components/Navigation";
import PixelBlast from "@/components/PixelBlast.jsx";
import Link from "next/link";

const InterviewExperiencePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedOutcome, setSelectedOutcome] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [showShareModal, setShowShareModal] = useState(false);
  const itemsPerPage = 10;

  // Popular companies data
  const popularCompanies = [
    {
      id: 1,
      name: "Google",
      logo: "🔍",
      experiences: 245,
      avgRating: 4.2,
      trending: true,
    },
    {
      id: 2,
      name: "Microsoft",
      logo: "🪟",
      experiences: 189,
      avgRating: 4.5,
      trending: false,
    },
    {
      id: 3,
      name: "Amazon",
      logo: "📦",
      experiences: 312,
      avgRating: 3.8,
      trending: true,
    },
    {
      id: 4,
      name: "Meta",
      logo: "📘",
      experiences: 156,
      avgRating: 4.1,
      trending: false,
    },
    {
      id: 5,
      name: "Apple",
      logo: "🍎",
      experiences: 134,
      avgRating: 4.3,
      trending: false,
    },
    {
      id: 6,
      name: "Netflix",
      logo: "🎬",
      experiences: 87,
      avgRating: 4.0,
      trending: true,
    },
    {
      id: 7,
      name: "Tesla",
      logo: "🚗",
      experiences: 92,
      avgRating: 3.9,
      trending: true,
    },
    {
      id: 8,
      name: "Spotify",
      logo: "🎵",
      experiences: 64,
      avgRating: 4.2,
      trending: false,
    },
  ];

  // Interview experiences data
  const experiences = [
    {
      id: 1,
      title: "Software Engineer - L4",
      company: "Google",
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
    },
    {
      id: 2,
      title: "Frontend Developer - Senior",
      company: "Meta",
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
    },
    {
      id: 3,
      title: "DevOps Engineer - L3",
      company: "Amazon",
      location: "Seattle, WA",
      role: "DevOps Engineer",
      outcome: "Selected",
      difficulty: "Medium",
      rating: 4,
      author: "cloud_master",
      date: "2024-08-05",
      views: 567,
      likes: 67,
      comments: 18,
      tags: ["AWS", "Docker", "Kubernetes"],
      summary:
        "AWS-focused interview with practical scenarios. Leadership principles were heavily emphasized throughout the process.",
      duration: "5 weeks",
    },
    {
      id: 4,
      title: "Machine Learning Engineer",
      company: "Tesla",
      location: "Palo Alto, CA",
      role: "ML Engineer",
      outcome: "Selected",
      difficulty: "Hard",
      rating: 5,
      author: "ml_enthusiast",
      date: "2024-07-28",
      views: 2103,
      likes: 156,
      comments: 34,
      tags: ["Python", "TensorFlow", "Computer Vision"],
      summary:
        "Intense technical deep-dive into ML algorithms and practical applications in autonomous driving. Extremely rewarding process.",
      duration: "7 weeks",
    },
    {
      id: 5,
      title: "Product Manager - L5",
      company: "Microsoft",
      location: "Redmond, WA",
      role: "Product Manager",
      outcome: "Selected",
      difficulty: "Medium",
      rating: 4,
      author: "pm_strategist",
      date: "2024-07-20",
      views: 789,
      likes: 78,
      comments: 15,
      tags: ["Strategy", "Analytics", "Leadership"],
      summary:
        "Case studies and product sense questions. Great focus on customer empathy and data-driven decision making.",
      duration: "3 weeks",
    },
    {
      id: 6,
      title: "Data Scientist - L4",
      company: "Netflix",
      location: "Los Gatos, CA",
      role: "Data Scientist",
      outcome: "Rejected",
      difficulty: "Hard",
      rating: 3,
      author: "data_wizard",
      date: "2024-07-15",
      views: 645,
      likes: 34,
      comments: 8,
      tags: ["SQL", "Python", "Statistics"],
      summary:
        "Heavy focus on A/B testing and recommendation systems. Questions were very specific to Netflix's business model.",
      duration: "4 weeks",
    },
  ];

  const roles = [
    "All",
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "DevOps Engineer",
    "ML Engineer",
    "Product Manager",
    "Data Scientist",
  ];
  const companies = [
    "All",
    ...Array.from(new Set(experiences.map((exp) => exp.company))),
  ];
  const outcomes = ["All", "Selected", "Rejected", "In Progress"];
  const difficulties = ["All", "Easy", "Medium", "Hard"];

  // Filter experiences
  const filteredExperiences = experiences.filter((experience) => {
    const matchesSearch =
      experience.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      experience.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      experience.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      experience.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCompany =
      selectedCompany === "All" || experience.company === selectedCompany;
    const matchesRole =
      selectedRole === "All" || experience.role === selectedRole;
    const matchesOutcome =
      selectedOutcome === "All" || experience.outcome === selectedOutcome;
    const matchesDifficulty =
      selectedDifficulty === "All" ||
      experience.difficulty === selectedDifficulty;

    return (
      matchesSearch &&
      matchesCompany &&
      matchesRole &&
      matchesOutcome &&
      matchesDifficulty
    );
  });

  const totalPages = Math.ceil(filteredExperiences.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedExperiences = filteredExperiences.slice(
    startIndex,
    startIndex + itemsPerPage
  );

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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-600"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen relative bg-black">
      {/* PixelBlast background */}
      <div className="fixed inset-0 z-20 overflo    w-hidden will-change-transform">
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
          <div className="max-w-7xl mx-auto mt-12">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-4">
                  Interview Experiences
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl">
                  Learn from real interview experiences shared by the community.
                  Get insights into company-specific questions and processes.
                </p>
              </div>
              <button
                onClick={() => setShowShareModal(true)}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Share Your Experience</span>
              </button>
            </div>
          </div>
        </div>

        {/* Popular Companies */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-green-400 flex items-center">
                <TrendingUp className="h-6 w-6 mr-2" />
                Popular Companies
              </h2>
              <button className="text-sm text-green-400 hover:text-green-300 bg-green-500/10 backdrop-blur-sm px-3 py-1 rounded-lg border border-green-500/20">
                View All Companies
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {popularCompanies.map((company) => (
                <div
                  key={company.id}
                  className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-xl p-4 hover:bg-black/60 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-2xl">{company.logo}</div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-green-400">
                        {company.name}
                      </h3>
                      {company.trending && (
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                          Trending
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-300">
                    <div className="flex justify-between">
                      <span>Experiences:</span>
                      <span className="text-green-400 font-semibold">
                        {company.experiences}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Avg Rating:</span>
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-400 font-semibold">
                          {company.avgRating}
                        </span>
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="relative flex-1 min-w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-400" />
                <input
                  type="text"
                  placeholder="Search experiences by company, role, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg focus:border-green-400 focus:outline-none text-white placeholder-gray-400"
                />
              </div>

              <div className="flex items-center space-x-2">
                <select
                  value={selectedCompany}
                  onChange={(e) => setSelectedCompany(e.target.value)}
                  className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg px-3 py-2 text-sm text-white"
                >
                  {companies.map((company) => (
                    <option key={company} value={company} className="bg-black">
                      {company} Company
                    </option>
                  ))}
                </select>

                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg px-3 py-2 text-sm text-white"
                >
                  {roles.map((role) => (
                    <option key={role} value={role} className="bg-black">
                      {role === "All" ? "All Roles" : role}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedOutcome}
                  onChange={(e) => setSelectedOutcome(e.target.value)}
                  className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg px-3 py-2 text-sm text-white"
                >
                  {outcomes.map((outcome) => (
                    <option key={outcome} value={outcome} className="bg-black">
                      {outcome === "All" ? "All Outcomes" : outcome}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg px-3 py-2 text-sm text-white"
                >
                  {difficulties.map((difficulty) => (
                    <option
                      key={difficulty}
                      value={difficulty}
                      className="bg-black"
                    >
                      {difficulty === "All" ? "All Difficulties" : difficulty}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm text-gray-300">
              <div>
                Showing {startIndex + 1}-
                {Math.min(
                  startIndex + itemsPerPage,
                  filteredExperiences.length
                )}{" "}
                of {filteredExperiences.length} experiences
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-green-400">
                  {experiences.filter((e) => e.outcome === "Selected").length}{" "}
                  Success Stories
                </span>
                <span className="text-yellow-400">
                  {
                    experiences.filter((e) => e.outcome === "In Progress")
                      .length
                  }{" "}
                  Ongoing
                </span>
              </div>
            </div>
          </div>

          {/* Experience Cards */}
          <div className="space-y-4">
            {displayedExperiences.map((experience) => (
              <div
                key={experience.id}
                className="bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-xl p-6 hover:bg-black/60 transition-all duration-300"
              >
                <Link
                  href={`/interview/${experience.id}`}
                  className="flex items-start justify-between mb-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-semibold text-white hover:text-green-400 cursor-pointer">
                        {experience.title}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getOutcomeColor(
                          experience.outcome
                        )} bg-current/10`}
                      >
                        {experience.outcome}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <Building className="h-4 w-4" />
                        <span className="text-green-400 font-medium">
                          {experience.company}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(experience.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{experience.duration}</span>
                      </div>
                      <span
                        className={`font-medium ${getDifficultyColor(
                          experience.difficulty
                        )}`}
                      >
                        {experience.difficulty}
                      </span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {experience.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {experience.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded-lg border border-green-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(experience.rating)}
                    </div>
                    <span className="text-xs text-gray-400">
                      by {experience.author}
                    </span>
                  </div>
                </Link>

                <div className="flex items-center justify-between pt-4 border-t border-green-500/10">
                  <div className="flex items-center space-x-6 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{experience.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{experience.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{experience.comments}</span>
                    </div>
                  </div>

                  <Link
                    href={`/interview/${experience.id}`}
                    className="text-green-400 hover:text-green-300 text-sm font-medium bg-green-500/10 px-3 py-1 rounded-lg border border-green-500/20 hover:bg-green-500/20 transition-colors"
                  >
                    Read Full Experience
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center mt-8 space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg disabled:opacity-50 hover:bg-green-500/10 text-white transition-colors"
              >
                Previous
              </button>

              {[...Array(Math.min(5, totalPages))].map((_, index) => {
                const pageNum =
                  Math.max(1, Math.min(totalPages - 4, currentPage - 2)) +
                  index;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-4 py-2 border border-green-500/20 rounded-lg transition-colors ${
                      currentPage === pageNum
                        ? "bg-green-600 text-white"
                        : "bg-black/40 backdrop-blur-sm hover:bg-green-500/10 text-white"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-black/40 backdrop-blur-sm border border-green-500/20 rounded-lg disabled:opacity-50 hover:bg-green-500/10 text-white transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Share Experience Modal - You can expand this */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-60 flex items-center justify-center p-4">
          <div className="bg-black/80 backdrop-blur-sm border border-green-500/20 rounded-xl p-6 max-w-2xl w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-green-400">
                Share Your Interview Experience
              </h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="text-gray-300 mb-4">
              Help others by sharing your interview experience. Your insights
              could make a difference!
            </p>
            <div className="flex justify-end">
              <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                Start Sharing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewExperiencePage;
