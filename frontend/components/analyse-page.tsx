"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, TrendingUp, Zap, Award } from "lucide-react"
import { calculatePerformanceMetrics, getMethodPerformance, type PerformanceMetrics } from "@/lib/user-score-store"

export default function AnalysePage({ gradeInfo, onBack }: any) {
  const [performanceData, setPerformanceData] = useState<PerformanceMetrics | null>(null)
  const [methodPerformance, setMethodPerformance] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const metrics = calculatePerformanceMetrics()
    setPerformanceData(metrics)

    const methodPerf = getMethodPerformance()
    setMethodPerformance(methodPerf)
    setLoading(false)
  }, [])

  if (loading || !performanceData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-foreground">Loading performance data...</p>
      </div>
    )
  }

  const strongMethods = methodPerformance.filter((m) => m.accuracy >= 75).map((m) => m.method)
  const improveMethods = methodPerformance.filter((m) => m.accuracy < 75).map((m) => m.method)

  // Provide defaults if no data exists
  const effectiveMethodsList =
    strongMethods.length > 0 ? strongMethods : ["Start taking quizzes to see your strong methods"]
  const improveMethodsList =
    improveMethods.length > 0 ? improveMethods : ["Take more quizzes to identify areas for improvement"]

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background to-accent/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="font-bold bg-transparent">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-4xl font-bold text-primary">Performance Analysis</h1>
            <p className="text-lg text-foreground font-sans">
              {gradeInfo?.display_name} • {gradeInfo?.board_name}
            </p>
          </div>
        </div>

        {/* Main Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Accuracy */}
          <Card className="p-8 bg-white border-2 border-accent hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Accuracy</h2>
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div className="mb-4">
              <p className="text-5xl font-bold text-accent mb-2">{performanceData.accuracy}%</p>
              <div className="w-full bg-secondary/20 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-accent h-full rounded-full transition-all duration-500"
                  style={{ width: `${performanceData.accuracy}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-sans">
              {performanceData.correctAnswers} out of {performanceData.totalQuestions} correct
            </p>
          </Card>

          {/* Speed */}
          <Card className="p-8 bg-white border-2 border-secondary hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Speed</h2>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
            </div>
            <div className="mb-4">
              <p className="text-5xl font-bold text-secondary mb-2">{performanceData.speed}%</p>
              <div className="w-full bg-accent/20 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-secondary h-full rounded-full transition-all duration-500"
                  style={{ width: `${performanceData.speed}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-sans">
              Avg {performanceData.averageTimePerQuestion}s per question
            </p>
          </Card>

          {/* Overall Performance */}
          <Card className="p-8 bg-white border-2 border-primary hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Overall Performance</h2>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="mb-4">
              <p className="text-5xl font-bold text-primary mb-2">{performanceData.overallPerformance}%</p>
              <div className="w-full bg-secondary/20 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${performanceData.overallPerformance}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-sans">Session time: {performanceData.timeSpent}</p>
          </Card>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Strong Areas */}
          <Card className="p-6 bg-white border-2 border-accent">
            <h3 className="text-2xl font-bold text-primary mb-4">Effective Learning Methods</h3>
            <p className="text-sm text-muted-foreground mb-4">Methods that work best for you</p>
            <div className="space-y-3">
              {effectiveMethodsList.map((method, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-accent/10 rounded-lg">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold">
                    ✓
                  </div>
                  <p className="font-semibold text-foreground">{method}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Areas to Improve */}
          <Card className="p-6 bg-white border-2 border-destructive">
            <h3 className="text-2xl font-bold text-primary mb-4">Methods to Work On</h3>
            <p className="text-sm text-muted-foreground mb-4">Learning approaches that need improvement</p>
            <div className="space-y-3">
              {improveMethodsList.map((method, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-destructive/10 rounded-lg">
                  <div className="w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-white text-sm font-bold">
                    ⚠
                  </div>
                  <p className="font-semibold text-foreground">{method}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Button
            onClick={onBack}
            className="flex-1 bg-primary text-white font-bold text-base h-12 hover:bg-primary/90"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
