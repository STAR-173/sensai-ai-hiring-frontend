"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Circle, User, Lock } from "lucide-react";
import { QuizData, MCQQuestion } from "@/types/quiz";
import { QuizService } from "@/lib/quiz-service";
import { useRouter } from "next/navigation";

// Component for question status icon
const QuestionStatusIcon = ({ status }: { status: 'correct' | 'incorrect' | 'current' | 'unanswered' }) => {
  switch (status) {
    case 'correct':
      return <CheckCircle className="w-4 h-4 text-green-400" />;
    case 'incorrect':
      return <XCircle className="w-4 h-4 text-red-400" />;
    case 'current':
      return <Circle className="w-4 h-4 text-blue-400" />;
    default:
      return <Circle className="w-4 h-4 text-gray-400" />;
  }
};

// Component for progress bar
const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="w-full bg-[#333333] rounded-full h-2">
    <div 
      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);

// Component for answer options
const AnswerOptions = ({ 
  options, 
  selectedAnswer, 
  onSelect, 
  isQuestionAnswered, 
  isDisabled 
}: { 
  options: { id: string; text: string }[];
  selectedAnswer?: string;
  onSelect: (optionId: string) => void;
  isQuestionAnswered: boolean;
  isDisabled: boolean;
}) => (
  <div className="space-y-3">
    {options.map((option) => (
      <button
        key={option.id}
        onClick={() => onSelect(option.id)}
        disabled={isDisabled || isQuestionAnswered}
        className={`w-full p-4 text-left rounded-lg border transition-all ${
          selectedAnswer === option.id
            ? 'border-blue-500 bg-blue-900/20 text-white'
            : 'border-[#444444] bg-[#222222] text-gray-300 hover:bg-[#333333]'
        } ${isDisabled || isQuestionAnswered ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {option.text}
      </button>
    ))}
  </div>
);

// Component for question navigation
const QuestionNavigation = ({ 
  questions, 
  currentQuestionIndex, 
  onQuestionSelect 
}: { 
  questions: MCQQuestion[];
  currentQuestionIndex: number;
  onQuestionSelect: (questionId: string) => void;
}) => (
  <div className="space-y-2">
    {questions.map((question, index) => {
      const isAccessible = index === currentQuestionIndex;
      return (
        <button
          key={question.id}
          onClick={() => onQuestionSelect(question.id)}
          disabled={!isAccessible}
          className={`w-full p-3 rounded-lg text-left transition-all ${
            isAccessible
              ? 'bg-white border-2 border-blue-500 text-black'
              : 'bg-[#333333] border border-[#444444] text-gray-400 cursor-not-allowed opacity-50'
          }`}
        >
          <div className="flex items-center space-x-2">
            <QuestionStatusIcon status={question.status} />
            <span>Question {question.questionNumber}</span>
          </div>
        </button>
      );
    })}
  </div>
);

export default function QuizPage({ params }: { params: { topic: string } }) {
  const router = useRouter();
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const loadQuizData = async () => {
      try {
        // Use the topic parameter to load the appropriate quiz
        const data = await QuizService.getQuizData(`${params.topic}-quiz-001`);
        setQuizData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load quiz data');
      } finally {
        setLoading(false);
      }
    };

    loadQuizData();
  }, [params.topic]);

  // Check for quiz completion
  useEffect(() => {
    if (quizData && quizData.progress >= 100) {
      setIsCompleted(true);
      // Redirect to homepage after a short delay
      setTimeout(() => {
        router.push("/");
      }, 2000);
    }
  }, [quizData, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-t-2 border-b-2 border-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (error || !quizData) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Error: {error}</p>
          <Button onClick={() => window.location.reload()} className="bg-white text-black hover:bg-gray-100">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  // Show completion message
  if (isCompleted) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Quiz Completed!</h2>
          <p className="text-gray-400 mb-4">Your score: {Math.round(quizData.score)}%</p>
          <p className="text-gray-400">Redirecting to homepage...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = quizData.questions[quizData.currentQuestionIndex];
  const isQuestionAnswered = QuizService.isQuestionAnswered(currentQuestion);
  const displayOptions = QuizService.getQuestionOptionsForDisplay(currentQuestion);

  const handleAnswerSelect = async (optionId: string) => {
    if (isQuestionAnswered) return;
    
    setSelectedAnswer(optionId);
    try {
      await QuizService.submitAnswer({
        quizId: quizData.id,
        questionId: currentQuestion.id,
        selectedAnswer: optionId,
        timestamp: new Date()
      });
    } catch (err) {
      console.error('Failed to submit answer:', err);
    }
  };

  const handleQuestionSelect = (questionId: string) => {
    const questionIndex = quizData.questions.findIndex(q => q.id === questionId);
    if (questionIndex !== -1 && questionIndex === quizData.currentQuestionIndex) {
      setSelectedAnswer(undefined);
    }
  };

  const handlePrevious = () => {
    return; // Disabled functionality
  };

  const handleSubmit = async () => {
    if (!selectedAnswer || isQuestionAnswered || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await QuizService.submitAnswer({
        quizId: quizData.id,
        questionId: currentQuestion.id,
        selectedAnswer,
        timestamp: new Date()
      });
      await QuizService.updateQuestionStatus(quizData.id, currentQuestion.id, true); // Mock - would be determined by backend
      
      // Update local state
      const updatedQuestions = quizData.questions.map(q => 
        q.id === currentQuestion.id 
          ? { ...q, selectedAnswer, status: 'correct' as const }
          : q
      );
      
      const newCorrectAnswers = quizData.correctAnswers + 1;
      const newScore = (newCorrectAnswers / quizData.totalQuestions) * 100;
      const newProgress = ((quizData.currentQuestionIndex + 1) / quizData.totalQuestions) * 100;
      
      setQuizData({
        ...quizData,
        questions: updatedQuestions,
        currentQuestionIndex: Math.min(quizData.currentQuestionIndex + 1, quizData.totalQuestions - 1),
        correctAnswers: newCorrectAnswers,
        score: newScore,
        progress: newProgress
      });
      
      setSelectedAnswer(undefined);
    } catch (err) {
      console.error('Failed to submit answer:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get topic display name
  const getTopicDisplayName = (topic: string) => {
    const topicMap: Record<string, string> = {
      'sql': 'SQL',
      'javascript': 'JavaScript',
      'python': 'Python',
      'java': 'Java',
      'react': 'React',
      'nodejs': 'Node.js'
    };
    return topicMap[topic] || topic.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Global Header */}
      <div className="bg-[#1A1A1A] border-b border-[#333333] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-white">TechQuiz</h1>
          </div>
          <div className="flex items-center space-x-6">
            <button className="text-gray-400 hover:text-white transition-colors">Home</button>
            <button className="text-gray-400 hover:text-white transition-colors">About</button>
            <button className="text-gray-400 hover:text-white transition-colors">Quiz</button>
            <button className="text-gray-400 hover:text-white transition-colors">Contact us</button>
          </div>
          <div className="w-8 h-8 bg-[#333333] rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Column - Main Content */}
        <div className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Title */}
            <h2 className="text-3xl font-bold text-white mb-6">{getTopicDisplayName(params.topic)} Quiz</h2>
            
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-medium">{Math.round(quizData.progress)}%</span>
              </div>
              <ProgressBar progress={quizData.progress} />
            </div>

            {/* Question Card */}
            <Card className="bg-[#1A1A1A] border-[#333333] mb-8">
              <CardHeader>
                <CardTitle className="text-white">
                  Question {currentQuestion.questionNumber}/{quizData.totalQuestions}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  {currentQuestion.text}
                </p>
                
                <AnswerOptions
                  options={displayOptions}
                  selectedAnswer={selectedAnswer}
                  onSelect={handleAnswerSelect}
                  isQuestionAnswered={isQuestionAnswered}
                  isDisabled={isSubmitting}
                />

                {isQuestionAnswered && (
                  <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-500 rounded-lg flex items-center space-x-2">
                    <Lock className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-400 text-sm">This question has been answered and cannot be changed.</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={true}
                className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer || isQuestionAnswered || isSubmitting}
                className="bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="w-80 bg-[#1A1A1A] border-l border-[#333333] p-6">
          <div className="sticky top-6">
            {/* Score Summary */}
            <Card className="bg-[#222222] border-[#333333] mb-6">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">{Math.round(quizData.score)}%</div>
                  <div className="text-gray-400 text-sm">
                    You got {quizData.correctAnswers} answers correct
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Question Navigation */}
            <Card className="bg-[#222222] border-[#333333]">
              <CardHeader>
                <CardTitle className="text-white text-lg">Question Navigation</CardTitle>
              </CardHeader>
              <CardContent>
                <QuestionNavigation
                  questions={quizData.questions}
                  currentQuestionIndex={quizData.currentQuestionIndex}
                  onQuestionSelect={handleQuestionSelect}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
} 