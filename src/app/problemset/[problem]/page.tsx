"use client";
import React, { useState, useEffect, useCallback } from "react";
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  Play,
  Upload,
  Settings,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  BookOpen,
  MessageSquare,
  Clock,
  TrendingUp,
  CheckCircle,
  Circle,
  ChevronDown,
  Code,
  Database,
  Terminal,
} from "lucide-react";

// Dynamically import Monaco Editor to avoid SSR issues
const MonacoEditor = dynamic(() => import('../../components/MonacoEditor'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
      <div className="text-gray-400">Loading editor...</div>
    </div>
  ),
});

const ProblemPage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(`/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`);
  const [activeTab, setActiveTab] = useState("description");

  const handleCodeChange = useCallback((newCode: string) => {
    setCode(newCode);
  }, []);

  const handleLanguageChange = (newLanguage: string) => {
    const languageTemplates: { [key: string]: string } = {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`,
      python3: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        `,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        
    }
};`,
      c: `/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
int* twoSum(int* nums, int numsSize, int target, int* returnSize){
    
}`,
      golang: `func twoSum(nums []int, target int) []int {
    
}`,
      rust: `impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        
    }
}`
    };
    
    setSelectedLanguage(newLanguage);
    setCode(languageTemplates[newLanguage] || '');
  };
  type TestCase = {
    input: string;
    output: string;
    expected: string;
    passed: boolean;
  };

  type TestResults = {
    passed: number;
    total: number;
    cases: TestCase[];
    runtime?: string;
    memory?: string;
    beats?: string;
  };

  const [testResults, setTestResults] = useState<TestResults | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const languages = [
    { value: "c", label: "C" },
    { value: "cpp", label: "C++" },
    { value: "java", label: "Java" },
    { value: "python3", label: "Python" },
    { value: "javascript", label: "JavaScript" },
    { value: "golang", label: "Go" },
    { value: "rust", label: "Rust" },
  ];

  const problemData = {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    acceptance: "56.2%",
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
        explanation: "",
      },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists.",
    ],
  };

  const handleRunCode = () => {
    setIsRunning(true);
    // Simulate code execution
    setTimeout(() => {
      setTestResults({
        passed: 2,
        total: 3,
        cases: [
          {
            input: "[2,7,11,15], 9",
            output: "[0,1]",
            expected: "[0,1]",
            passed: true,
          },
          {
            input: "[3,2,4], 6",
            output: "[1,2]",
            expected: "[1,2]",
            passed: true,
          },
          {
            input: "[3,3], 6",
            output: "[0,1]",
            expected: "[0,1]",
            passed: false,
          },
        ],
      });
      setIsRunning(false);
    }, 2000);
  };

  const handleSubmit = () => {
    setIsRunning(true);
    setTimeout(() => {
      setTestResults({
        passed: 3,
        total: 3,
        cases: [
          {
            input: "[2,7,11,15], 9",
            output: "[0,1]",
            expected: "[0,1]",
            passed: true,
          },
          {
            input: "[3,2,4], 6",
            output: "[1,2]",
            expected: "[1,2]",
            passed: true,
          },
          {
            input: "[3,3], 6",
            output: "[0,1]",
            expected: "[0,1]",
            passed: true,
          },
        ],
        runtime: "68 ms",
        memory: "42.1 MB",
        beats: "85.2% of JavaScript online submissions",
      });
      setIsRunning(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/problemset">
              <button className="p-1 hover:bg-gray-700 rounded transition-colors cursor-pointer flex items-center space-x-1 group">
                <ChevronLeft className="h-5 w-5" />
                <span className="text-sm text-gray-400 group-hover:text-white transition-colors hidden sm:block">
                  Back to Problems
                </span>
              </button>
            </Link>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">{problemData.id}.</span>
              <h1 className="text-lg font-medium">{problemData.title}</h1>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${problemData.difficulty === "Easy"
                    ? "bg-green-900 text-green-300"
                    : problemData.difficulty === "Medium"
                      ? "bg-yellow-900 text-yellow-300"
                      : "bg-red-900 text-red-300"
                  }`}
              >
                {problemData.difficulty}
              </span>
            </div>
            <button className="p-1 hover:bg-gray-700 rounded">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-700 rounded">
              <Heart className="h-4 w-4" />
            </button>
            <button className="p-2 hover:bg-gray-700 rounded">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-60px)]">
        {/* Left Panel - Problem Description */}
        <div className="w-1/2 border-r border-gray-700 flex flex-col">
          <div className="border-b border-gray-700 px-4 py-2">
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab("description")}
                className={`px-3 py-2 text-sm font-medium ${activeTab === "description"
                    ? "text-white border-b-2 border-green-500"
                    : "text-gray-400 hover:text-white"
                  }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab("editorial")}
                className={`px-3 py-2 text-sm font-medium ${activeTab === "editorial"
                    ? "text-white border-b-2 border-green-500"
                    : "text-gray-400 hover:text-white"
                  }`}
              >
                Editorial
              </button>
              <button
                onClick={() => setActiveTab("solutions")}
                className={`px-3 py-2 text-sm font-medium ${activeTab === "solutions"
                    ? "text-white border-b-2 border-green-500"
                    : "text-gray-400 hover:text-white"
                  }`}
              >
                Solutions
              </button>
              <button
                onClick={() => setActiveTab("submissions")}
                className={`px-3 py-2 text-sm font-medium ${activeTab === "submissions"
                    ? "text-white border-b-2 border-green-500"
                    : "text-gray-400 hover:text-white"
                  }`}
              >
                Submissions
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === "description" && (
              <div className="space-y-6">
                <div>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {problemData.description}
                  </p>
                </div>

                {problemData.examples.map((example, index) => (
                  <div key={index} className="bg-gray-800 p-4 rounded-lg">
                    <div className="font-semibold mb-2">
                      Example {index + 1}:
                    </div>
                    <div className="space-y-1 text-sm">
                      <div>
                        <strong>Input:</strong>{" "}
                        <code className="bg-gray-700 px-1 py-0.5 rounded">
                          {example.input}
                        </code>
                      </div>
                      <div>
                        <strong>Output:</strong>{" "}
                        <code className="bg-gray-700 px-1 py-0.5 rounded">
                          {example.output}
                        </code>
                      </div>
                      {example.explanation && (
                        <div>
                          <strong>Explanation:</strong> {example.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <div>
                  <div className="font-semibold mb-2">Constraints:</div>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {problemData.constraints.map((constraint, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <code className="bg-gray-800 px-1 py-0.5 rounded">
                          {constraint}
                        </code>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-400 pt-4 border-t border-gray-700">
                  <span>Accepted: 3.5M</span>
                  <span>Submissions: 6.2M</span>
                  <span>Acceptance Rate: {problemData.acceptance}</span>
                </div>
              </div>
            )}

            {activeTab === "editorial" && (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">Editorial coming soon...</p>
              </div>
            )}

            {activeTab === "solutions" && (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">Community solutions...</p>
              </div>
            )}

            {activeTab === "submissions" && (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">
                  Your submissions will appear here...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="w-1/2 flex flex-col">
          {/* Editor Header */}
          <div className="border-b border-gray-700 px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => handleLanguageChange(e.target.value)}
                    className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-sm appearance-none cursor-pointer"
                  >
                    {languages.map((lang) => (
                      <option key={lang.value} value={lang.value}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 pointer-events-none" />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1 hover:bg-gray-700 rounded">
                  <Settings className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 relative">
            <MonacoEditor
              value={code}
              onChange={handleCodeChange}
              language={selectedLanguage}
              height="100%"
            />
          </div>

          {/* Console/Results Panel */}
          <div className="h-40 border-t border-gray-700 bg-gray-800">
            <div className="px-4 py-2 border-b border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Terminal className="h-4 w-4" />
                  <span className="text-sm font-medium">Console</span>
                </div>
                {testResults && (
                  <div className="flex items-center space-x-2 text-sm">
                    {testResults.passed === testResults.total ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <Circle className="h-4 w-4 text-red-400" />
                    )}
                    <span
                      className={
                        testResults.passed === testResults.total
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      {testResults.passed}/{testResults.total} test cases passed
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 h-full overflow-y-auto">
              {isRunning ? (
                <div className="text-yellow-400">Running code...</div>
              ) : testResults ? (
                <div className="space-y-2">
                  {testResults.cases.map((testCase, index) => (
                    <div key={index} className="text-sm">
                      <div
                        className={`flex items-center space-x-2 ${testCase.passed ? "text-green-400" : "text-red-400"
                          }`}
                      >
                        {testCase.passed ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <Circle className="h-4 w-4" />
                        )}
                        <span>Test Case {index + 1}</span>
                      </div>
                      <div className="ml-6 text-gray-300">
                        <div>Input: {testCase.input}</div>
                        <div>Output: {testCase.output}</div>
                        <div>Expected: {testCase.expected}</div>
                      </div>
                    </div>
                  ))}
                  {testResults.runtime && (
                    <div className="mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded">
                      <div className="text-green-400 font-medium">Accepted</div>
                      <div className="text-sm text-gray-300 mt-1">
                        <div>Runtime: {testResults.runtime}</div>
                        <div>Memory: {testResults.memory}</div>
                        <div>{testResults.beats}</div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-gray-500">
                  Run your code to see results...
                </div>
              )}
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="border-t border-gray-700 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm font-medium disabled:opacity-50"
                >
                  <Play className="h-4 w-4" />
                  <span>Run</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSubmit}
                  disabled={isRunning}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-600 hover:bg-green-500 rounded text-sm font-medium disabled:opacity-50"
                >
                  <Upload className="h-4 w-4" />
                  <span>Submit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemPage;
