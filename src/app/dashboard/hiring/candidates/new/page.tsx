// app/dashboard/hiring/candidates/new/page.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

export default function NewCandidatePage() {
  const router = useRouter();

  const handleNextClick = () => {
    // Navigate to the assessment selection page
    router.push("/dashboard/hiring/assessments");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">New Candidate Application</h1>
          
          <Card className="bg-[#1A1A1A] border-[#333333]">
            <CardContent className="p-6">
              <form className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="text-xl font-semibold text-white mb-4">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-gray-300">First Name</Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Enter first name"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-gray-300">Last Name</Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Enter last name"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter email address"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-gray-300">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div>
                  <h2 className="text-xl font-semibold text-white mb-4">Professional Information</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="position" className="text-gray-300">Position Applied For</Label>
                      <Input
                        id="position"
                        type="text"
                        placeholder="Enter position title"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="experience" className="text-gray-300">Years of Experience</Label>
                      <Input
                        id="experience"
                        type="number"
                        placeholder="Enter years of experience"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="currentCompany" className="text-gray-300">Current Company</Label>
                      <Input
                        id="currentCompany"
                        type="text"
                        placeholder="Enter current company"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="expectedSalary" className="text-gray-300">Expected Salary</Label>
                      <Input
                        id="expectedSalary"
                        type="number"
                        placeholder="Enter expected salary"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Resume Upload */}
                <div>
                  <h2 className="text-xl font-semibold text-white mb-4">Resume & Documents</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="resume" className="text-gray-300">Resume/CV</Label>
                      <Input
                        id="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="bg-[#333333] border-[#444444] text-white file:bg-[#444444] file:border-[#555555] file:text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="coverLetter" className="text-gray-300">Cover Letter (Optional)</Label>
                      <Input
                        id="coverLetter"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="bg-[#333333] border-[#444444] text-white file:bg-[#444444] file:border-[#555555] file:text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <h2 className="text-xl font-semibold text-white mb-4">Additional Information</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="linkedin" className="text-gray-300">LinkedIn Profile</Label>
                      <Input
                        id="linkedin"
                        type="url"
                        placeholder="Enter LinkedIn profile URL"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="portfolio" className="text-gray-300">Portfolio/Website</Label>
                      <Input
                        id="portfolio"
                        type="url"
                        placeholder="Enter portfolio or website URL"
                        className="bg-[#333333] border-[#444444] text-white placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="notes" className="text-gray-300">Additional Notes</Label>
                      <textarea
                        id="notes"
                        rows={4}
                        placeholder="Enter any additional notes or comments"
                        className="w-full px-3 py-2 border border-[#444444] rounded-md focus:outline-none focus:ring-2 focus:ring-white bg-[#333333] text-white placeholder-gray-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-[#333333] border-[#444444] text-white hover:bg-[#444444]"
                  >
                    Save Draft
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNextClick}
                    className="bg-white text-black hover:bg-gray-100"
                  >
                    Next
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}