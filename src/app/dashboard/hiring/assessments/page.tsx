"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart3, 
  MessageSquare, 
  Brain, 
  Code, 
  Users, 
  TrendingUp,
  Star,
  Clock
} from "lucide-react";
import { useRouter } from "next/navigation";

interface Assessment {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  isFeatured?: boolean;
}

const assessments: Assessment[] = [
  {
    id: "verbal-reasoning",
    title: "Verbal Reasoning",
    description: "Measures language comprehension and logical thinking",
    duration: "20 minutes",
    icon: MessageSquare,
    color: "#3B82F6",
    isFeatured: true
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description: "Tests analytical and problem-solving skills",
    duration: "25 minutes",
    icon: BarChart3,
    color: "#10B981"
  },
  {
    id: "cognitive-ability",
    title: "Cognitive Ability",
    description: "Evaluates critical thinking and reasoning",
    duration: "30 minutes",
    icon: Brain,
    color: "#8B5CF6"
  },
  {
    id: "technical-skills",
    title: "Technical Skills",
    description: "Assesses programming and technical knowledge",
    duration: "35 minutes",
    icon: Code,
    color: "#F59E0B"
  },
  {
    id: "leadership",
    title: "Leadership",
    description: "Measures management and team collaboration",
    duration: "25 minutes",
    icon: Users,
    color: "#EF4444"
  },
  {
    id: "business-acumen",
    title: "Business Acumen",
    description: "Tests strategic thinking and market understanding",
    duration: "20 minutes",
    icon: TrendingUp,
    color: "#06B6D4"
  }
];

const partnerLogos = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix"
];

export default function AssessmentSelectionPage() {
  const router = useRouter();

  const handleAssessmentSelect = () => {
    // Navigate to the SQL quiz page
    router.push("/dashboard/quiz/sql");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header with Social Proof */}
      <div className="border-b border-[#333333]">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h2 className="text-lg font-medium text-gray-400 mb-4">
              Assessments trusted by leading companies
            </h2>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              {partnerLogos.map((logo, index) => (
                <div key={index} className="text-sm font-medium text-gray-400">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Main Headline */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Choose your assessment
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Select the assessment that best matches the skills you want to evaluate. 
            Each assessment is designed to provide comprehensive insights into specific competencies.
          </p>
        </div>

        {/* Assessment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {assessments.map((assessment) => {
            const IconComponent = assessment.icon;
            return (
              <Card
                key={assessment.id}
                className={`relative cursor-pointer transition-all duration-200 hover:shadow-lg bg-[#1A1A1A] border-[#333333] ${
                  assessment.isFeatured 
                    ? 'bg-gradient-to-br from-red-500 to-red-600 text-white border-0' 
                    : 'hover:shadow-md hover:bg-[#222222]'
                }`}
                onClick={() => handleAssessmentSelect()}
              >
                {/* Featured Badge */}
                {assessment.isFeatured && (
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold flex items-center">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </div>
                )}

                {/* Decorative Pattern for Featured */}
                {assessment.isFeatured && (
                  <div className="absolute top-4 right-4 opacity-20">
                    <div className="w-8 h-8 border-2 border-white border-dashed rounded-full"></div>
                  </div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div 
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        assessment.isFeatured 
                          ? 'bg-white/20' 
                          : 'bg-[#333333]'
                      }`}
                      style={{ 
                        backgroundColor: assessment.isFeatured 
                          ? 'rgba(255, 255, 255, 0.2)' 
                          : assessment.color + '20' 
                      }}
                    >
                      <IconComponent 
                        className={`w-6 h-6 ${
                          assessment.isFeatured 
                            ? 'text-white' 
                            : ''
                        }`}
                        style={{ 
                          color: assessment.isFeatured 
                            ? 'white' 
                            : assessment.color 
                        }}
                      />
                    </div>
                    <div className="flex items-center text-sm opacity-70">
                      <Clock className="w-4 h-4 mr-1" />
                      {assessment.duration}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <CardTitle className={`text-xl mb-2 ${
                    assessment.isFeatured ? 'text-white' : 'text-white'
                  }`}>
                    {assessment.title}
                  </CardTitle>
                  <CardDescription className={`${
                    assessment.isFeatured ? 'text-white/80' : 'text-gray-400'
                  }`}>
                    {assessment.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Decorative Elements */}
        <div className="relative mt-16">
          <div className="absolute top-0 left-1/4 w-32 h-32 border border-dashed border-[#333333] rounded-full opacity-30"></div>
          <div className="absolute top-8 right-1/4 w-16 h-16 border border-dashed border-[#333333] rounded-full opacity-30"></div>
          <div className="absolute bottom-0 left-1/3 w-24 h-24 border border-dashed border-[#333333] rounded-full opacity-30"></div>
        </div>
      </div>
    </div>
  );
} 