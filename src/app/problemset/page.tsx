"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  CheckCircle,
  Clock,
  Star,
  TrendingUp,
  BookOpen,
  Users,
  Code,
  Zap,
  Target,
  Award,
  Play,
  Lock,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import Navigation from "../components/Navigation";

const ProblemsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLanguages, setSelectedLanguages] = useState<{[key: number]: string}>({});
  const itemsPerPage = 50;

  const programmingLanguages = ["C", "C++", "Java", "Python", "JavaScript", "Go", "Rust"];

  const handleLanguageChange = (problemId: number, language: string) => {
    setSelectedLanguages(prev => ({
      ...prev,
      [problemId]: language
    }));
  };

  const dsaSheets = [
    {
      id: 1,
      title: "Top Interview Questions",
      description: "Must-do problems for coding interviews",
      problems: 75,
      completed: 23,
      difficulty: "Mixed",
      color: "from-blue-500 to-blue-600",
      icon: <Star className="h-6 w-6" />,
      popular: true,
    },
    {
      id: 2,
      title: "Blind 75",
      description: "Curated list of important LeetCode problems",
      problems: 75,
      completed: 45,
      difficulty: "Mixed",
      color: "from-purple-500 to-purple-600",
      icon: <Target className="h-6 w-6" />,
      popular: true,
    },
    {
      id: 3,
      title: "Neetcode 150",
      description: "Comprehensive DSA practice questions",
      problems: 150,
      completed: 67,
      difficulty: "Mixed",
      color: "from-green-500 to-green-600",
      icon: <BookOpen className="h-6 w-6" />,
    },
    {
      id: 4,
      title: "Grind 75",
      description: "Structured 8-week study plan",
      problems: 75,
      completed: 12,
      difficulty: "Mixed",
      color: "from-orange-500 to-orange-600",
      icon: <TrendingUp className="h-6 w-6" />,
    },
    {
      id: 5,
      title: "Dynamic Programming",
      description: "Master DP patterns and techniques",
      problems: 62,
      completed: 18,
      difficulty: "Hard",
      color: "from-red-500 to-red-600",
      icon: <Zap className="h-6 w-6" />,
    },
    {
      id: 6,
      title: "System Design",
      description: "Prepare for system design interviews",
      problems: 30,
      completed: 5,
      difficulty: "Hard",
      color: "from-indigo-500 to-indigo-600",
      icon: <Code className="h-6 w-6" />,
    },
  ];

  const problems = [
    {
      id: 1,
      title: "Two Sum",
      difficulty: "Easy",
      acceptance: 56.2,
      status: "solved",
      topics: ["Array", "Hash Table"],
      likes: 28453,
      premium: false,
    },
    {
      id: 2,
      title: "Add Two Numbers",
      difficulty: "Medium",
      acceptance: 41.1,
      status: "attempted",
      topics: ["Linked List", "Math"],
      likes: 21847,
      premium: false,
    },
    {
      id: 3,
      title: "Longest Substring Without Repeating Characters",
      difficulty: "Medium",
      acceptance: 37.5,
      status: "solved",
      topics: ["Hash Table", "String", "Sliding Window"],
      likes: 28394,
      premium: false,
    },
    {
      id: 4,
      title: "Median of Two Sorted Arrays",
      difficulty: "Hard",
      acceptance: 44.6,
      status: "todo",
      topics: ["Array", "Binary Search", "Divide and Conquer"],
      likes: 18372,
      premium: false,
    },
    {
      id: 5,
      title: "Longest Palindromic Substring",
      difficulty: "Medium",
      acceptance: 36.3,
      status: "todo",
      topics: ["String", "Dynamic Programming"],
      likes: 22847,
      premium: false,
    },
    {
      id: 6,
      title: "Zigzag Conversion",
      difficulty: "Medium",
      acceptance: 51.8,
      status: "todo",
      topics: ["String"],
      likes: 5394,
      premium: false,
    },
    {
      id: 7,
      title: "Reverse Integer",
      difficulty: "Medium",
      acceptance: 28.4,
      status: "attempted",
      topics: ["Math"],
      likes: 8372,
      premium: false,
    },
    {
      id: 8,
      title: "String to Integer (atoi)",
      difficulty: "Medium",
      acceptance: 17.8,
      status: "todo",
      topics: ["String"],
      likes: 4928,
      premium: false,
    },
    {
      id: 9,
      title: "Palindrome Number",
      difficulty: "Easy",
      acceptance: 58.3,
      status: "solved",
      topics: ["Math"],
      likes: 7829,
      premium: false,
    },
    {
      id: 10,
      title: "Regular Expression Matching",
      difficulty: "Hard",
      acceptance: 29.2,
      status: "todo",
      topics: ["String", "Dynamic Programming", "Recursion"],
      likes: 9847,
      premium: false,
    },
    {
      id: 11,
      title: "Container With Most Water",
      difficulty: "Medium",
      acceptance: 62.1,
      status: "solved",
      topics: ["Array", "Two Pointers"],
      likes: 19384,
      premium: false,
    },
    {
      id: 12,
      title: "Integer to Roman",
      difficulty: "Medium",
      acceptance: 64.8,
      status: "todo",
      topics: ["Hash Table", "Math", "String"],
      likes: 4729,
      premium: false,
    },
    {
      id: 13,
      title: "Roman to Integer",
      difficulty: "Easy",
      acceptance: 61.4,
      status: "solved",
      topics: ["Hash Table", "Math", "String"],
      likes: 8472,
      premium: false,
    },
    {
      id: 14,
      title: "Longest Common Prefix",
      difficulty: "Easy",
      acceptance: 43.2,
      status: "attempted",
      topics: ["String", "Trie"],
      likes: 12847,
      premium: false,
    },
    {
      id: 15,
      title: "3Sum",
      difficulty: "Medium",
      acceptance: 35.8,
      status: "todo",
      topics: ["Array", "Two Pointers", "Sorting"],
      likes: 24738,
      premium: false,
    },
    {
      id: 16,
      title: "3Sum Closest",
      difficulty: "Medium",
      acceptance: 46.2,
      status: "todo",
      topics: ["Array", "Two Pointers", "Sorting"],
      likes: 8394,
      premium: false,
    },
    {
      id: 17,
      title: "Letter Combinations of a Phone Number",
      difficulty: "Medium",
      acceptance: 65.4,
      status: "solved",
      topics: ["Hash Table", "String", "Backtracking"],
      likes: 14728,
      premium: false,
    },
    {
      id: 18,
      title: "4Sum",
      difficulty: "Medium",
      acceptance: 37.9,
      status: "todo",
      topics: ["Array", "Two Pointers", "Sorting"],
      likes: 8472,
      premium: false,
    },
    {
      id: 19,
      title: "Remove Nth Node From End of List",
      difficulty: "Medium",
      acceptance: 45.7,
      status: "attempted",
      topics: ["Linked List", "Two Pointers"],
      likes: 15394,
      premium: false,
    },
    {
      id: 20,
      title: "Valid Parentheses",
      difficulty: "Easy",
      acceptance: 42.8,
      status: "solved",
      topics: ["String", "Stack"],
      likes: 18472,
      premium: false,
    },
    {
      id: 158,
      title: "Read N Characters Given Read4 II - Call multiple times",
      difficulty: "Hard",
      acceptance: 38.9,
      status: "todo",
      topics: ["String", "Simulation"],
      likes: 1847,
      premium: true,
    },
    {
      id: 159,
      title: "Longest Substring with At Most Two Distinct Characters",
      difficulty: "Medium",
      acceptance: 54.2,
      status: "todo",
      topics: ["Hash Table", "String", "Sliding Window"],
      likes: 2384,
      premium: true,
    },
    {
      id: 161,
      title: "One Edit Distance",
      difficulty: "Medium",
      acceptance: 34.8,
      status: "todo",
      topics: ["String", "Two Pointers"],
      likes: 1928,
      premium: true,
    },
  ];

  const topics = [
    "Array",
    "String",
    "Hash Table",
    "Dynamic Programming",
    "Math",
    "Sorting",
    "Greedy",
    "Depth-First Search",
    "Binary Search",
    "Database",
    "Breadth-First Search",
    "Tree",
    "Matrix",
    "Two Pointers",
    "Binary Tree",
    "Bit Manipulation",
    "Heap",
    "Stack",
    "Graph",
    "Design",
    "Simulation",
    "Backtracking",
    "Prefix Sum",
    "Linked List",
    "Sliding Window",
    "Union Find",
    "Counting",
    "Trie",
    "Recursion",
  ];

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch =
      problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.id.toString().includes(searchQuery);
    const matchesDifficulty =
      selectedDifficulty === "All" || problem.difficulty === selectedDifficulty;
    const matchesStatus =
      selectedStatus === "All" || problem.status === selectedStatus;
    const matchesTopic =
      selectedTopic === "All" || problem.topics.includes(selectedTopic);

    return matchesSearch && matchesDifficulty && matchesStatus && matchesTopic;
  });

  const sortedProblems = [...filteredProblems].sort((a, b) => {
    type ProblemSortableKeys =
      | "id"
      | "title"
      | "difficulty"
      | "acceptance"
      | "likes";
    const sortableKeys: ProblemSortableKeys[] = [
      "id",
      "title",
      "difficulty",
      "acceptance",
      "likes",
    ];

    let aValue: string | number = "";
    let bValue: string | number = "";

    if (sortBy === "difficulty") {
      const difficultyOrder = { Easy: 1, Medium: 2, Hard: 3 };
      aValue = difficultyOrder[a.difficulty as keyof typeof difficultyOrder];
      bValue = difficultyOrder[b.difficulty as keyof typeof difficultyOrder];
    } else if (sortableKeys.includes(sortBy as ProblemSortableKeys)) {
      aValue = a[sortBy as ProblemSortableKeys];
      bValue = b[sortBy as ProblemSortableKeys];
    }

    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const totalPages = Math.ceil(sortedProblems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedProblems = sortedProblems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "solved":
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case "attempted":
        return <Clock className="h-4 w-4 text-yellow-400" />;
      default:
        return <div className="h-4 w-4" />;
    }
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

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      {/* Header */}
      <div className="border-b border-gray-700 px-6 py-4 pt-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold mb-4">Problems</h1>

          {/* DSA Sheets */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-300">
                Study Plans
              </h2>
              <button className="text-sm text-blue-400 hover:text-blue-300">
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dsaSheets.map((sheet) => (
                <div key={sheet.id} className="relative group cursor-pointer">
                  <div
                    className={`bg-gradient-to-br ${sheet.color} p-1 rounded-lg`}
                  >
                    <div className="bg-gray-800 p-4 rounded-lg h-full hover:bg-gray-750 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {sheet.icon}
                          {sheet.popular && (
                            <span className="bg-yellow-500 text-black px-2 py-0.5 rounded text-xs font-bold">
                              POPULAR
                            </span>
                          )}
                        </div>
                        <Lock className="h-4 w-4 text-gray-500" />
                      </div>

                      <h3 className="font-semibold mb-1">{sheet.title}</h3>
                      <p className="text-sm text-gray-400 mb-3">
                        {sheet.description}
                      </p>

                      <div className="flex items-center justify-between text-sm">
                        <div className="space-y-1">
                          <div className="text-gray-300">
                            {sheet.completed}/{sheet.problems} solved
                          </div>
                          <div className="text-xs text-gray-500">
                            {sheet.difficulty}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="w-16 bg-gray-700 rounded-full h-2 mb-1">
                            <div
                              className={`bg-gradient-to-r ${sheet.color} h-2 rounded-full`}
                              style={{
                                width: `${
                                  (sheet.completed / sheet.problems) * 100
                                }%`,
                              }}
                            />
                          </div>
                          <div className="text-xs text-gray-400">
                            {Math.round(
                              (sheet.completed / sheet.problems) * 100
                            )}
                            %
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm"
              >
                <option value="All">All Status</option>
                <option value="todo">Todo</option>
                <option value="solved">Solved</option>
                <option value="attempted">Attempted</option>
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm"
              >
                <option value="All">All Difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>

              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm"
              >
                <option value="All">All Topics</option>
                {topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>

              <button className="p-2 bg-gray-800 border border-gray-600 rounded-lg hover:bg-gray-700">
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
            <div>
              Showing {startIndex + 1}-
              {Math.min(startIndex + itemsPerPage, sortedProblems.length)} of{" "}
              {sortedProblems.length} problems
            </div>
            <div className="flex items-center space-x-4">
              <span>617/3671 Solved</span>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded"></div>
                <span>Easy 185/756</span>
                <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                <span>Medium 345/1567</span>
                <div className="w-3 h-3 bg-red-400 rounded"></div>
                <span>Hard 87/648</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problems Table */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="bg-gray-750 border-b border-gray-700 px-4 py-3">
            <div className="grid grid-cols-12 gap-4 items-center text-sm font-medium text-gray-300">
              <div className="col-span-1 text-center">Status</div>
              <div
                className="col-span-3 flex items-center cursor-pointer hover:text-white"
                onClick={() => {
                  if (sortBy === "title") {
                    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                  } else {
                    setSortBy("title");
                    setSortOrder("asc");
                  }
                }}
              >
                Title
                <ArrowUpDown className="h-3 w-3 ml-1" />
              </div>
              <div className="col-span-2 text-center">Acceptance</div>
              <div
                className="col-span-2 text-center flex items-center justify-center cursor-pointer hover:text-white"
                onClick={() => {
                  if (sortBy === "difficulty") {
                    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                  } else {
                    setSortBy("difficulty");
                    setSortOrder("asc");
                  }
                }}
              >
                Difficulty
                <ArrowUpDown className="h-3 w-3 ml-1" />
              </div>
              <div className="col-span-1 text-center">Language</div>
              <div className="col-span-2 text-center">Frequency</div>
              <div className="col-span-1 text-center">Tags</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-700 ">
            {displayedProblems.map((problem) => (
              <div
                key={problem.id}
                className="grid grid-cols-12 gap-4 items-center px-4 py-3 hover:bg-gray-750 transition-colors"
              >
                <div className="col-span-1 flex justify-center">
                  {getStatusIcon(problem.status)}
                </div>

                <div className="col-span-3">
                  <Link
                    href={`/problemset/${problem.id}`}
                    className="flex items-center space-x-2 cursor-pointer hover:text-blue-400"
                  >
                    <span className="text-gray-400 text-sm">{problem.id}.</span>
                    <span className="text-white">
                      {problem.title}
                    </span>
                    {problem.premium && (
                      <Lock className="h-3 w-3 text-orange-400" />
                    )}
                  </Link>
                </div>

                <div className="col-span-2 text-center text-gray-300">
                  {problem.acceptance}%
                </div>

                <div className="col-span-2 text-center">
                  <span
                    className={`font-medium ${getDifficultyColor(
                      problem.difficulty
                    )}`}
                  >
                    {problem.difficulty}
                  </span>
                </div>

                <div className="col-span-1 text-center">
                  <select
                    value={selectedLanguages[problem.id] || "Python"}
                    onChange={(e) => handleLanguageChange(problem.id, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    autoComplete="off"
                    className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-white focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    {programmingLanguages.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <TrendingUp className="h-3 w-3 text-gray-400" />
                    <span className="text-sm text-gray-400">
                      {problem.likes}
                    </span>
                  </div>
                </div>

                <div className="col-span-1 text-center">
                  <div className="flex flex-wrap gap-1 justify-center">
                    {problem.topics.slice(0, 2).map((topic, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-700 text-xs rounded text-gray-300"
                      >
                        {topic}
                      </span>
                    ))}
                    {problem.topics.length > 2 && (
                      <span className="text-xs text-gray-400">
                        +{problem.topics.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center mt-6 space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 bg-gray-800 border border-gray-600 rounded disabled:opacity-50 hover:bg-gray-700"
            >
              Previous
            </button>

            {[...Array(Math.min(5, totalPages))].map((_, index) => {
              const pageNum =
                Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + index;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-2 border border-gray-600 rounded ${
                    currentPage === pageNum
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 hover:bg-gray-700"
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
              className="px-3 py-2 bg-gray-800 border border-gray-600 rounded disabled:opacity-50 hover:bg-gray-700"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemsPage;
