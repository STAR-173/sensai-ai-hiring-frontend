"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Save, 
  Link, 
  Eye, 
  Plus, 
  X, 
  GripVertical,
  Filter,
  ChevronDown
} from "lucide-react";

// Mock data for available questions
const availableQuestions = [
  {
    id: "1",
    text: "What is the primary purpose of the 'final' keyword in Java?",
    skill: "Java",
    difficulty: "Medium",
    marks: 2,
    options: [
      "To prevent method overriding",
      "To create immutable objects", 
      "To optimize performance",
      "To enable garbage collection"
    ],
    correctAnswer: 0
  },
  {
    id: "2", 
    text: "Which SQL command is used to modify existing data in a table?",
    skill: "SQL",
    difficulty: "Easy",
    marks: 1,
    options: [
      "INSERT",
      "UPDATE", 
      "DELETE",
      "CREATE"
    ],
    correctAnswer: 1
  },
  {
    id: "3",
    text: "What is the time complexity of binary search?",
    skill: "Algorithms",
    difficulty: "Hard", 
    marks: 3,
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    correctAnswer: 1
  },
  {
    id: "4",
    text: "Which design pattern is used to ensure only one instance of a class exists?",
    skill: "Design Patterns",
    difficulty: "Medium",
    marks: 2,
    options: [
      "Factory Pattern",
      "Singleton Pattern",
      "Observer Pattern", 
      "Strategy Pattern"
    ],
    correctAnswer: 1
  },
  {
    id: "5",
    text: "What is the purpose of the 'volatile' keyword in Java?",
    skill: "Java",
    difficulty: "Hard",
    marks: 3,
    options: [
      "To prevent thread interference",
      "To ensure visibility across threads",
      "To optimize memory usage",
      "To enable garbage collection"
    ],
    correctAnswer: 1
  },
  {
    id: "6",
    text: "Which HTTP method is idempotent?",
    skill: "Web Development",
    difficulty: "Medium",
    marks: 2,
    options: [
      "POST",
      "PUT",
      "DELETE",
      "PATCH"
    ],
    correctAnswer: 1
  }
];

// Mock data for job requisitions
const jobRequisitions = [
  { id: "1", title: "Senior Java Developer" },
  { id: "2", title: "Full Stack Engineer" },
  { id: "3", title: "Data Scientist" },
  { id: "4", title: "DevOps Engineer" }
];

// Mock data for skills
const availableSkills = [
  "Java", "SQL", "Python", "JavaScript", "React", "Node.js", 
  "Spring Boot", "Docker", "AWS", "Algorithms", "Data Structures",
  "Design Patterns", "Web Development", "Database Design"
];

const difficulties = ["All Difficulties", "Easy", "Medium", "Hard"];

export default function CreateAssessmentPage() {
  const [assessmentTitle, setAssessmentTitle] = useState("Senior Java Developer - Technical Screening");
  const [selectedJob, setSelectedJob] = useState("");
  const [duration, setDuration] = useState(45);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Difficulties");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuestions, setSelectedQuestions] = useState<typeof availableQuestions[0][]>([]);
  const [showSkillFilter, setShowSkillFilter] = useState(false);
  const [showDifficultyFilter, setShowDifficultyFilter] = useState(false);
  
  // Proctoring settings
  const [webcamProctoring, setWebcamProctoring] = useState(true);
  const [detectTabSwitching, setDetectTabSwitching] = useState(true);
  const [disableCopyPaste, setDisableCopyPaste] = useState(false);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  
  // Welcome message
  const [welcomeTitle, setWelcomeTitle] = useState("Welcome to Your Technical Assessment");
  const [instructions, setInstructions] = useState(`Please read the following instructions carefully before starting your assessment:

• You have ${duration} minutes to complete this test
• Each question has only one correct answer
• You cannot go back to previous questions once answered
• Ensure your webcam is enabled for proctoring
• Do not switch tabs or leave the browser window

Good luck!`);

  // Filter questions based on selected criteria
  const filteredQuestions = availableQuestions.filter(question => {
    const matchesSkill = selectedSkills.length === 0 || selectedSkills.includes(question.skill);
    const matchesDifficulty = selectedDifficulty === "All Difficulties" || question.difficulty === selectedDifficulty;
    const matchesSearch = searchQuery === "" || 
      question.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      question.skill.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSkill && matchesDifficulty && matchesSearch;
  });

  // Calculate summary statistics
  const totalMarks = selectedQuestions.reduce((sum, q) => sum + q.marks, 0);
  const skillBreakdown = selectedQuestions.reduce((acc, q) => {
    acc[q.skill] = (acc[q.skill] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const difficultyBreakdown = selectedQuestions.reduce((acc, q) => {
    acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const addQuestion = (question: typeof availableQuestions[0]) => {
    if (!selectedQuestions.find(q => q.id === question.id)) {
      setSelectedQuestions([...selectedQuestions, { ...question, marks: question.marks }]);
    }
  };

  const removeQuestion = (questionId: string) => {
    setSelectedQuestions(selectedQuestions.filter(q => q.id !== questionId));
  };

  const updateQuestionMarks = (questionId: string, marks: number) => {
    setSelectedQuestions(selectedQuestions.map(q => 
      q.id === questionId ? { ...q, marks } : q
    ));
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Global Topbar (Sticky) */}
      <div className="sticky top-0 z-50 bg-[#1A1A1A] border-b border-[#333333] px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          {/* Left Side - Page Context */}
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-white">
              {assessmentTitle || "Untitled Assessment"}
            </h1>
          </div>

          {/* Center - Content Filters */}
          <div className="flex items-center space-x-4">
            {/* Skill Filter */}
            <div className="relative">
              <Button 
                variant="outline" 
                onClick={() => setShowSkillFilter(!showSkillFilter)}
                className="flex items-center space-x-2 bg-[#333333] border-[#444444] text-white hover:bg-[#444444]"
              >
                <Filter className="w-4 h-4" />
                <span>
                  Skills {selectedSkills.length > 0 && `(${selectedSkills.length})`}
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              
              {showSkillFilter && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#1A1A1A] border border-[#333333] rounded-lg shadow-lg p-4 z-50">
                  <h3 className="font-medium text-white mb-3">Select Skills</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {availableSkills.map(skill => (
                      <label key={skill} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={selectedSkills.includes(skill)}
                          onChange={() => toggleSkill(skill)}
                          className="rounded bg-[#333333] border-[#444444]"
                        />
                        <span className="text-sm text-gray-300">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Difficulty Filter */}
            <div className="relative">
              <Button 
                variant="outline" 
                onClick={() => setShowDifficultyFilter(!showDifficultyFilter)}
                className="flex items-center space-x-2 bg-[#333333] border-[#444444] text-white hover:bg-[#444444]"
              >
                <Filter className="w-4 h-4" />
                <span>{selectedDifficulty}</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              
              {showDifficultyFilter && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-[#1A1A1A] border border-[#333333] rounded-lg shadow-lg p-2 z-50">
                  {difficulties.map(difficulty => (
                    <button
                      key={difficulty}
                      onClick={() => {
                        setSelectedDifficulty(difficulty);
                        setShowDifficultyFilter(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-[#333333] rounded text-gray-300"
                    >
                      {difficulty}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Search & Actions */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64 bg-[#333333] border-[#444444] text-white placeholder-gray-400"
              />
            </div>
            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
              <Save className="w-4 h-4 mr-2" />
              Save as Draft
            </Button>
            <Button size="sm" className="bg-white text-black hover:bg-gray-100">
              <Link className="w-4 h-4 mr-2" />
              Finalize & Get Link
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main Configuration Area */}
        <div className="flex-1 p-6 space-y-8">
          {/* Section 1: Assessment Details */}
          <Card className="bg-[#1A1A1A] border-[#333333]">
            <CardHeader>
              <CardTitle className="text-lg text-white">1. Assessment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Assessment Title
                </label>
                <Input
                  value={assessmentTitle}
                  onChange={(e) => setAssessmentTitle(e.target.value)}
                  placeholder="Enter assessment title..."
                  className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Associated Job Requisition
                </label>
                <select 
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  className="w-full px-3 py-2 border border-[#444444] rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-[#333333] text-white"
                >
                  <option value="">Select a job requisition...</option>
                  {jobRequisitions.map(job => (
                    <option key={job.id} value={job.id}>{job.title}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Total Duration (minutes)
                </label>
                <Input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                  min="1"
                  max="480"
                  className="bg-[#333333] border-[#444444] text-white"
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Build Your Assessment */}
          <Card className="bg-[#1A1A1A] border-[#333333]">
            <CardHeader>
              <CardTitle className="text-lg text-white">2. Build Your Assessment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Available Questions */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Question Bank (Showing {filteredQuestions.length} of {availableQuestions.length} questions)
                    </h3>
                  </div>
                  
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {filteredQuestions.map(question => (
                      <div key={question.id} className="border border-[#333333] rounded-lg p-4 bg-[#222222]">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm text-white mb-2">{question.text}</p>
                            <div className="flex items-center space-x-2">
                              <Badge variant="secondary" className="bg-[#444444] text-white">{question.skill}</Badge>
                              <Badge variant="outline" className="border-[#555555] text-gray-300">{question.difficulty}</Badge>
                              <Badge variant="outline" className="border-[#555555] text-gray-300">{question.marks} marks</Badge>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => addQuestion(question)}
                              className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Questions */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Your Test: {selectedQuestions.length} Questions | {totalMarks} Marks
                    </h3>
                  </div>
                  
                  {selectedQuestions.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      Use the filters above and click &apos;Add&apos; to build your assessment.
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {selectedQuestions.map((question, index) => (
                        <div key={question.id} className="border border-blue-500 bg-blue-900/20 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <GripVertical className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-medium text-white">Q{index + 1}</span>
                              </div>
                              <p className="text-sm text-white mb-2">{question.text}</p>
                              <div className="flex items-center space-x-2 mb-3">
                                <Badge variant="secondary" className="bg-[#444444] text-white">{question.skill}</Badge>
                                <Badge variant="outline" className="border-[#555555] text-gray-300">{question.difficulty}</Badge>
                              </div>
                              <div className="flex items-center space-x-2">
                                <label className="text-sm text-gray-300">Marks:</label>
                                <Input
                                  type="number"
                                  value={question.marks}
                                  onChange={(e) => updateQuestionMarks(question.id, parseInt(e.target.value) || 0)}
                                  className="w-20 bg-[#333333] border-[#444444] text-white"
                                  min="1"
                                />
                              </div>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeQuestion(question.id)}
                              className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Settings & Candidate Experience */}
          <Card className="bg-[#1A1A1A] border-[#333333]">
            <CardHeader>
              <CardTitle className="text-lg text-white">3. Test Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Proctoring & Security */}
              <div>
                <h4 className="text-md font-semibold text-white mb-4">Proctoring & Security</h4>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={webcamProctoring}
                      onChange={(e) => setWebcamProctoring(e.target.checked)}
                      className="rounded bg-[#333333] border-[#444444]"
                    />
                    <span className="text-sm text-gray-300">Enable Webcam Proctoring</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={detectTabSwitching}
                      onChange={(e) => setDetectTabSwitching(e.target.checked)}
                      className="rounded bg-[#333333] border-[#444444]"
                    />
                    <span className="text-sm text-gray-300">Detect Tab Switching / Leaving Browser</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={disableCopyPaste}
                      onChange={(e) => setDisableCopyPaste(e.target.checked)}
                      className="rounded bg-[#333333] border-[#444444]"
                    />
                    <span className="text-sm text-gray-300">Disable Copy/Paste</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={shuffleQuestions}
                      onChange={(e) => setShuffleQuestions(e.target.checked)}
                      className="rounded bg-[#333333] border-[#444444]"
                    />
                    <span className="text-sm text-gray-300">Shuffle Question Order for Each Candidate</span>
                  </label>
                </div>
              </div>

              {/* Candidate Experience */}
              <div>
                <h4 className="text-md font-semibold text-white mb-4">Candidate Experience</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Welcome Message Title
                    </label>
                    <Input
                      value={welcomeTitle}
                      onChange={(e) => setWelcomeTitle(e.target.value)}
                      placeholder="Enter welcome message title..."
                      className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Instructions for Candidate
                    </label>
                    <textarea
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      rows={8}
                      className="w-full px-3 py-2 border border-[#444444] rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-[#333333] text-white placeholder-gray-400"
                      placeholder="Enter instructions for candidates..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Floating Live Summary Panel */}
        <div className="w-80 p-6">
          <div className="sticky top-24">
            <Card className="bg-[#1A1A1A] border-[#333333]">
              <CardHeader>
                <CardTitle className="text-lg text-white">Assessment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Basic Stats */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Duration:</span>
                    <span className="text-sm font-medium text-white">{duration} Minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Total Questions:</span>
                    <span className="text-sm font-medium text-white">{selectedQuestions.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Total Marks:</span>
                    <span className="text-sm font-medium text-white">{totalMarks}</span>
                  </div>
                </div>

                {/* Skill Breakdown */}
                {Object.keys(skillBreakdown).length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-white mb-2">Skill Breakdown</h4>
                    <div className="space-y-1">
                      {Object.entries(skillBreakdown).map(([skill, count]) => (
                        <div key={skill} className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">{skill}:</span>
                          <span className="font-medium text-white">{count} questions</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Difficulty Breakdown */}
                {Object.keys(difficultyBreakdown).length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-white mb-2">Difficulty Breakdown</h4>
                    <div className="space-y-1">
                      {Object.entries(difficultyBreakdown).map(([difficulty, count]) => (
                        <div key={difficulty} className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">{difficulty}:</span>
                          <span className="font-medium text-white">{count} questions</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Security Checklist */}
                <div>
                  <h4 className="text-sm font-medium text-white mb-2">Security Checklist</h4>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Webcam Proctoring:</span>
                      <span className={webcamProctoring ? "text-green-400" : "text-gray-500"}>
                        {webcamProctoring ? "✓" : "✗"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Tab Switching:</span>
                      <span className={detectTabSwitching ? "text-green-400" : "text-gray-500"}>
                        {detectTabSwitching ? "✓" : "✗"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Copy/Paste Disabled:</span>
                      <span className={disableCopyPaste ? "text-green-400" : "text-gray-500"}>
                        {disableCopyPaste ? "✓" : "✗"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Question Shuffling:</span>
                      <span className={shuffleQuestions ? "text-green-400" : "text-gray-500"}>
                        {shuffleQuestions ? "✓" : "✗"}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
} 