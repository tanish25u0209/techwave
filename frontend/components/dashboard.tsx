"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, BarChart3, Video, ArrowLeft, TrendingUp, Zap, Lightbulb, Award, Sparkles } from "lucide-react"

export default function Dashboard({ gradeInfo, onNavigate, onChangeGrade }: any) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-background">
      {/* Header */}
      <div className="border-b border-gray-200/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-primary mb-1">Welcome to EduHub</h1>
            <p className="text-muted-foreground font-sans">{gradeInfo?.display_name}</p>
          </div>
          <Button
            variant="outline"
            size="lg"
            onClick={onChangeGrade}
            className="flex items-center gap-2 font-bold bg-transparent"
          >
            <ArrowLeft className="w-5 h-5" />
            Change Level
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Main Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {/* Paragraph Generator */}
          <Card
            className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 group border-0 bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden"
            onClick={() => onNavigate("paragraph")}
          >
            <div className="absolute -right-6 -top-6 w-20 h-20 bg-blue-200/40 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-300" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-blue-900 mb-2">Paragraphs</h3>
              <p className="text-xs text-blue-700 mb-4 font-sans leading-relaxed">Generate with quizzes</p>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-bold hover:from-blue-600 hover:to-blue-700 shadow-md">
                Start
              </Button>
            </div>
          </Card>

          {/* Flowchart Generator */}
          <Card
            className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 group border-0 bg-gradient-to-br from-purple-50 to-purple-100 relative overflow-hidden"
            onClick={() => onNavigate("flowchart")}
          >
            <div className="absolute -right-6 -top-6 w-20 h-20 bg-purple-200/40 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-300" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-purple-900 mb-2">Flowcharts</h3>
              <p className="text-xs text-purple-700 mb-4 font-sans leading-relaxed">Visualize concepts</p>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white text-sm font-bold hover:from-purple-600 hover:to-purple-700 shadow-md">
                Create
              </Button>
            </div>
          </Card>

          {/* Study Assistant */}
          <Card
            className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 group border-0 bg-gradient-to-br from-emerald-50 to-emerald-100 relative overflow-hidden"
            onClick={() => onNavigate("study")}
          >
            <div className="absolute -right-6 -top-6 w-20 h-20 bg-emerald-200/40 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-300" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Video className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 mb-2">Videos</h3>
              <p className="text-xs text-emerald-700 mb-4 font-sans leading-relaxed">Find & create quizzes</p>
              <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-bold hover:from-emerald-600 hover:to-emerald-700 shadow-md">
                Explore
              </Button>
            </div>
          </Card>

          {/* Performance Analysis */}
          <Card
            className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 group border-0 bg-gradient-to-br from-orange-50 to-orange-100 relative overflow-hidden"
            onClick={() => onNavigate("analyse")}
          >
            <div className="absolute -right-6 -top-6 w-20 h-20 bg-orange-200/40 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-300" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-orange-900 mb-2">Analysis</h3>
              <p className="text-xs text-orange-700 mb-4 font-sans leading-relaxed">Track performance</p>
              <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold hover:from-orange-600 hover:to-orange-700 shadow-md">
                View
              </Button>
            </div>
          </Card>
        </div>

        {/* Features Section */}
        <Card className="p-8 bg-gradient-to-br from-white to-blue-50 border border-gray-200/50 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h2 className="text-3xl font-bold text-primary">Why Choose EduHub?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold shadow-md">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-foreground mb-1">AI-Powered Content</h3>
                <p className="text-sm text-muted-foreground font-sans">Smart generation tailored to your grade level</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-500 text-white rounded-lg flex items-center justify-center font-bold shadow-md">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-foreground mb-1">Interactive Quizzes</h3>
                <p className="text-sm text-muted-foreground font-sans">Test your knowledge with smart evaluation</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold shadow-md">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-foreground mb-1">Visual Learning</h3>
                <p className="text-sm text-muted-foreground font-sans">
                  Flowcharts and diagrams for better understanding
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 bg-orange-500 text-white rounded-lg flex items-center justify-center font-bold shadow-md">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-foreground mb-1">Performance Tracking</h3>
                <p className="text-sm text-muted-foreground font-sans">Monitor your progress and learning methods</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
