"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { GraduationCap, Sparkles, BookOpen, Zap } from "lucide-react"

const GRADE_OPTIONS = [
  {
    level: "beginner",
    display: "Class 1-5",
    description: "Primary Education",
    board: "primary",
  },
  {
    level: "middle",
    display: "Class 6-8",
    description: "Middle School",
    board: "secondary",
  },
  {
    level: "intermediate",
    display: "Class 9-10",
    description: "High School",
    board: "high-school",
  },
  {
    level: "advanced",
    display: "Class 11-12",
    description: "Senior Secondary",
    board: "senior",
  },
  {
    level: "competitive",
    display: "JEE/NEET",
    description: "Competitive Exams",
    board: "competitive",
  },
  {
    level: "college",
    display: "College",
    description: "University Level",
    board: "higher-ed",
  },
]

export default function ClassSelector({ onSelectClass }: { onSelectClass: (info: any) => void }) {
  const handleSelect = (grade: any) => {
    const gradeInfo = {
      level: grade.level,
      display_name: grade.display,
      board: "general",
      board_name: "General",
    }
    onSelectClass(gradeInfo)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-background">
      {/* Header */}
      <div className="border-b border-gray-200/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2">
            
            <div>
              <h1 className="text-2xl font-bold text-primary">EduHub</h1>
              <p className="text-xs bg-background text-primary-foreground">Smart Learning Platform</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              Welcome to Smart Learning
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Learn Smarter with AI</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4 text-balance font-sans">
            Generate paragraphs, create flowcharts, find videos, and track your performance—all in one place
          </p>
        </div>

        {/* Select Your Level */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Select Your Level</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GRADE_OPTIONS.map((grade) => (
              <Card
                key={grade.level}
                className="group cursor-pointer bg-white border border-gray-200/50 hover:border-blue-300 transition-all duration-300 p-6 hover:shadow-xl hover:shadow-blue-500/10 relative overflow-hidden"
                onClick={() => handleSelect(grade)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/10 transition-all duration-300 text-primary" />
                <div className="relative z-10 text-primary">
                  <div className="inline-block p-3 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg mb-4 group-hover:shadow-md transition-all duration-300">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{grade.display}</h3>
                  <p className="text-sm text-muted-foreground mb-6 font-sans">{grade.description}</p>
                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                    onClick={() => handleSelect(grade)}
                  >
                    Continue
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-8 bg-white rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-bold text-foreground mb-2">AI-Powered</h4>
            <p className="text-sm text-muted-foreground font-sans">Smart content generation tailored to your level</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-bold text-foreground mb-2">Fast & Efficient</h4>
            <p className="text-sm text-muted-foreground font-sans">Get instant results with quick learning tools</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-bold text-foreground mb-2">For Everyone</h4>
            <p className="text-sm text-muted-foreground font-sans">From primary to university level education</p>
          </div>
        </div>
      </div>
    </div>
  )
}
