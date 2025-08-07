"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Settings, 
  Edit, 
  Download, 
  Share2, 
  Mail, 
  Phone, 
  Linkedin, 
  Plus,
  Trash2,
  Eye,
  Calendar,
  MapPin,
  Lock,
  Star,
  Code,
  Users
} from "lucide-react";

// Mock data for candidate profile
const candidateData = {
  profilePicture: "/placeholder-avatar.jpg",
  fullName: "Sarah Johnson",
  headline: "Senior Full Stack Developer",
  profileCompleteness: 85,
  jobSeekingStatus: "actively-seeking",
  contactInfo: {
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    linkedin: "linkedin.com/in/sarahjohnson"
  },
  professionalSummary: "Experienced full-stack developer with 8+ years of expertise in React, Node.js, and cloud technologies. Passionate about creating scalable web applications and leading development teams. Proven track record of delivering high-quality software solutions and mentoring junior developers.",
  resume: {
    fileName: "Sarah_Johnson_Resume.pdf",
    lastUpdated: "2024-01-15",
    size: "2.3 MB"
  },
  workExperience: [
    {
      id: "1",
      company: "TechCorp Inc.",
      position: "Senior Full Stack Developer",
      duration: "2021 - Present",
      location: "San Francisco, CA",
      description: "Led development of enterprise web applications using React, Node.js, and AWS. Managed team of 5 developers and improved application performance by 40%."
    },
    {
      id: "2",
      company: "StartupXYZ",
      position: "Full Stack Developer",
      duration: "2019 - 2021",
      location: "Austin, TX",
      description: "Built and maintained multiple web applications. Implemented CI/CD pipelines and automated testing processes."
    }
  ],
  education: [
    {
      id: "1",
      institution: "Stanford University",
      degree: "Master of Science in Computer Science",
      duration: "2017 - 2019",
      gpa: "3.8/4.0"
    },
    {
      id: "2",
      institution: "University of Texas",
      degree: "Bachelor of Science in Computer Science",
      duration: "2013 - 2017",
      gpa: "3.9/4.0"
    }
  ],
  skills: {
    "Programming Languages": ["JavaScript", "TypeScript", "Python", "Java"],
    "Frontend": ["React", "Vue.js", "Angular", "HTML/CSS"],
    "Backend": ["Node.js", "Express", "Django", "Spring Boot"],
    "Database": ["PostgreSQL", "MongoDB", "Redis", "MySQL"],
    "Cloud & DevOps": ["AWS", "Docker", "Kubernetes", "CI/CD"]
  },
  projects: [
    {
      id: "1",
      title: "E-commerce Platform",
      description: "Built a full-stack e-commerce platform with React frontend and Node.js backend",
      technologies: ["React", "Node.js", "MongoDB"],
      image: "/project1.jpg"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "Developed a collaborative task management application with real-time updates",
      technologies: ["Vue.js", "Express", "Socket.io"],
      image: "/project2.jpg"
    }
  ],
  certifications: [
    {
      id: "1",
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023-06-15",
      expiry: "2026-06-15"
    },
    {
      id: "2",
      name: "Google Cloud Professional Developer",
      issuer: "Google",
      date: "2022-12-10",
      expiry: "2025-12-10"
    }
  ],
  jobPreferences: {
    desiredTitles: ["Senior Full Stack Developer", "Lead Developer", "Technical Lead"],
    jobType: "Full-time",
    salaryRange: {
      min: 120000,
      max: 180000,
      currency: "USD"
    },
    locationPreferences: ["San Francisco, CA", "Austin, TX", "Remote"],
    industries: ["Technology", "Fintech", "Healthcare"]
  }
};

export default function CandidateProfilePage() {
  const [activeTab, setActiveTab] = useState("summary");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "actively-seeking":
        return "bg-green-500 text-white";
      case "open-to-opportunities":
        return "bg-yellow-500 text-black";
      case "not-looking":
        return "bg-gray-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "actively-seeking":
        return "Actively Seeking";
      case "open-to-opportunities":
        return "Open to Opportunities";
      case "not-looking":
        return "Not Looking";
      default:
        return "Unknown";
    }
  };

  const getProficiencyColor = (skill: string) => {
    // Mock proficiency levels - in real app this would come from data
    const proficientSkills = ["JavaScript", "React", "Node.js", "Python"];
    return proficientSkills.includes(skill) ? "bg-green-500" : "bg-blue-500";
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Bar */}
      <div className="bg-[#1A1A1A] border-b border-[#333333] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Candidates
            </Button>
            <h1 className="text-2xl font-bold text-white">Candidate Profile</h1>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button size="sm" className="bg-white text-black hover:bg-gray-100">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-80 bg-[#1A1A1A] border-r border-[#333333] p-6">
          {/* Profile Info */}
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-[#333333] rounded-full mx-auto mb-4 flex items-center justify-center">
              <Users className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-white mb-1">{candidateData.fullName}</h2>
            <p className="text-gray-400 mb-4">{candidateData.headline}</p>
            
            {/* Profile Completeness */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-400">Profile Completeness</span>
                <span className="text-white">{candidateData.profileCompleteness}%</span>
              </div>
              <Progress value={candidateData.profileCompleteness} className="h-2" />
            </div>

            {/* Job Seeking Status */}
            <Badge className={`mb-4 ${getStatusColor(candidateData.jobSeekingStatus)}`}>
              {getStatusText(candidateData.jobSeekingStatus)}
            </Badge>
          </div>

          {/* Contact Info */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-white mb-3">Key Contact Info</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{candidateData.contactInfo.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{candidateData.contactInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Linkedin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{candidateData.contactInfo.linkedin}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-white mb-3">Quick Links / Navigation</h3>
            <div className="space-y-2">
              {["summary", "experience", "education", "skills", "projects", "preferences"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    activeTab === tab
                      ? "bg-[#333333] text-white"
                      : "text-gray-400 hover:text-white hover:bg-[#222222]"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button className="w-full bg-[#333333] text-white hover:bg-[#444444]">
              <Download className="w-4 h-4 mr-2" />
              Download Resume
            </Button>
            <Button variant="outline" className="w-full bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
              <Share2 className="w-4 h-4 mr-2" />
              Share Profile
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="bg-[#333333] border-[#444444] mb-6">
              <TabsTrigger value="summary" className="data-[state=active]:bg-[#444444] data-[state=active]:text-white">Summary</TabsTrigger>
              <TabsTrigger value="experience" className="data-[state=active]:bg-[#444444] data-[state=active]:text-white">Experience</TabsTrigger>
              <TabsTrigger value="education" className="data-[state=active]:bg-[#444444] data-[state=active]:text-white">Education</TabsTrigger>
              <TabsTrigger value="skills" className="data-[state=active]:bg-[#444444] data-[state=active]:text-white">Skills</TabsTrigger>
              <TabsTrigger value="projects" className="data-[state=active]:bg-[#444444] data-[state=active]:text-white">Projects</TabsTrigger>
              <TabsTrigger value="preferences" className="data-[state=active]:bg-[#444444] data-[state=active]:text-white">Preferences</TabsTrigger>
            </TabsList>

            {/* Professional Summary */}
            <TabsContent value="summary">
              <Card className="bg-[#1A1A1A] border-[#333333]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Professional Summary</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 leading-relaxed">{candidateData.professionalSummary}</p>
                </CardContent>
              </Card>

              {/* Resume Management */}
              <Card className="bg-[#1A1A1A] border-[#333333] mt-6">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Resume / CV Management</CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                      <Plus className="w-4 h-4 mr-2" />
                      Upload New
                    </Button>
                    <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{candidateData.resume.fileName}</p>
                      <p className="text-gray-400 text-sm">Last updated: {candidateData.resume.lastUpdated} • {candidateData.resume.size}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Certifications */}
              <Card className="bg-[#1A1A1A] border-[#333333] mt-6">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Certifications & Licenses</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Certification
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {candidateData.certifications.map((cert) => (
                      <div key={cert.id} className="flex items-center justify-between p-4 bg-[#222222] rounded-lg">
                        <div>
                          <p className="text-white font-medium">{cert.name}</p>
                          <p className="text-gray-400 text-sm">{cert.issuer} • {cert.date}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Work Experience */}
            <TabsContent value="experience">
              <Card className="bg-[#1A1A1A] border-[#333333]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Work Experience</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {candidateData.workExperience.map((exp) => (
                      <div key={exp.id} className="border-l-4 border-blue-500 pl-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-white">{exp.position}</h3>
                            <p className="text-blue-400 font-medium">{exp.company}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                              <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {exp.duration}
                              </span>
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {exp.location}
                              </span>
                            </div>
                            <p className="text-gray-300 mt-2">{exp.description}</p>
                          </div>
                          <div className="flex space-x-2 ml-4">
                            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education */}
            <TabsContent value="education">
              <Card className="bg-[#1A1A1A] border-[#333333]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Education</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {candidateData.education.map((edu) => (
                      <div key={edu.id} className="border-l-4 border-green-500 pl-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                            <p className="text-green-400 font-medium">{edu.institution}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                              <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {edu.duration}
                              </span>
                              <span className="flex items-center">
                                <Star className="w-4 h-4 mr-1" />
                                GPA: {edu.gpa}
                              </span>
                            </div>
                          </div>
                          <div className="flex space-x-2 ml-4">
                            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills */}
            <TabsContent value="skills">
              <Card className="bg-[#1A1A1A] border-[#333333]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Skills</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Skill
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {Object.entries(candidateData.skills).map(([category, skills]) => (
                      <div key={category}>
                        <h3 className="text-lg font-semibold text-white mb-3">{category}</h3>
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill) => (
                            <div key={skill} className="flex items-center space-x-2">
                              <Badge className={`${getProficiencyColor(skill)} text-white`}>
                                {skill}
                              </Badge>
                              <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444] p-1">
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Portfolio/Projects */}
            <TabsContent value="projects">
              <Card className="bg-[#1A1A1A] border-[#333333]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Portfolio / Projects</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {candidateData.projects.map((project) => (
                      <div key={project.id} className="bg-[#222222] rounded-lg p-4">
                        <div className="w-full h-32 bg-[#333333] rounded mb-4 flex items-center justify-center">
                          <Code className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">{project.title}</h3>
                        <p className="text-gray-300 text-sm mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="border-[#555555] text-gray-300">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                            <Eye className="w-4 h-4 mr-2" />
                            View Project
                          </Button>
                          <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Job Preferences & Settings */}
            <TabsContent value="preferences">
              <Card className="bg-[#1A1A1A] border-[#333333]">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white">Job Preferences & Settings</CardTitle>
                  <Button variant="outline" size="sm" className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Preferences
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Desired Job Titles</h3>
                      <div className="flex flex-wrap gap-2">
                        {candidateData.jobPreferences.desiredTitles.map((title) => (
                          <Badge key={title} variant="outline" className="border-[#555555] text-gray-300">
                            {title}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Job Type</h3>
                      <Badge className="bg-[#444444] text-white">{candidateData.jobPreferences.jobType}</Badge>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Salary Range</h3>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-300">
                          ${candidateData.jobPreferences.salaryRange.min.toLocaleString()} - ${candidateData.jobPreferences.salaryRange.max.toLocaleString()} {candidateData.jobPreferences.salaryRange.currency}
                        </span>
                        <Lock className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Location Preferences</h3>
                      <div className="flex flex-wrap gap-2">
                        {candidateData.jobPreferences.locationPreferences.map((location) => (
                          <Badge key={location} variant="outline" className="border-[#555555] text-gray-300">
                            {location}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Preferred Industries</h3>
                      <div className="flex flex-wrap gap-2">
                        {candidateData.jobPreferences.industries.map((industry) => (
                          <Badge key={industry} variant="outline" className="border-[#555555] text-gray-300">
                            {industry}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
} 