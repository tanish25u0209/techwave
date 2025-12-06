export interface UserScore {
  totalQuestions: number
  correctAnswers: number
  timeSpentMs: number // in milliseconds
  timestamp: number
  method?: string // learning method used
}

export interface PerformanceMetrics {
  accuracy: number // percentage
  speed: number // percentage based on average time
  overallPerformance: number // combined score
  totalQuestions: number
  correctAnswers: number
  timeSpent: string // formatted
  averageTimePerQuestion: number // in seconds
}

export function getUserScores(): UserScore[] {
  if (typeof window === "undefined") return []
  try {
    const scores = localStorage.getItem("userScores")
    return scores ? JSON.parse(scores) : []
  } catch {
    return []
  }
}

export function addUserScore(score: UserScore): void {
  if (typeof window === "undefined") return
  try {
    const scores = getUserScores()
    scores.push(score)
    localStorage.setItem("userScores", JSON.stringify(scores))
  } catch (error) {
    console.error("Error saving score:", error)
  }
}

export function calculatePerformanceMetrics(): PerformanceMetrics {
  const scores = getUserScores()

  if (scores.length === 0) {
    return {
      accuracy: 0,
      speed: 100,
      overallPerformance: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      timeSpent: "0m",
      averageTimePerQuestion: 0,
    }
  }

  // Calculate totals
  const totalQuestions = scores.reduce((sum, s) => sum + s.totalQuestions, 0)
  const correctAnswers = scores.reduce((sum, s) => sum + s.correctAnswers, 0)
  const totalTimeMs = scores.reduce((sum, s) => sum + s.timeSpentMs, 0)

  // Calculate accuracy
  const accuracy = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0

  // Calculate average time per question (in seconds)
  const averageTimePerQuestion = totalQuestions > 0 ? totalTimeMs / totalQuestions / 1000 : 0

  // Calculate speed score (100 is perfect, slower = lower score)
  // Ideal time is 2-3 seconds per question, scale accordingly
  const idealTimePerQuestion = 2.5
  const speedScore = Math.max(0, Math.min(100, (idealTimePerQuestion / Math.max(0.1, averageTimePerQuestion)) * 100))

  // Calculate overall performance (average of accuracy and speed)
  const overallPerformance = (accuracy + speedScore) / 2

  // Format time spent
  const totalSeconds = Math.floor(totalTimeMs / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const hours = Math.floor(minutes / 60)
  const timeSpent = hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`

  return {
    accuracy: Math.round(accuracy * 10) / 10,
    speed: Math.round(speedScore * 10) / 10,
    overallPerformance: Math.round(overallPerformance * 10) / 10,
    totalQuestions,
    correctAnswers,
    timeSpent,
    averageTimePerQuestion: Math.round(averageTimePerQuestion * 10) / 10,
  }
}

export function getMethodPerformance() {
  const scores = getUserScores()
  const methodStats: { [key: string]: { correct: number; total: number } } = {}

  scores.forEach((score) => {
    const method = score.method || "Other Methods"
    if (!methodStats[method]) {
      methodStats[method] = { correct: 0, total: 0 }
    }
    methodStats[method].correct += score.correctAnswers
    methodStats[method].total += score.totalQuestions
  })

  // Calculate accuracy per method
  const methodPerformance = Object.entries(methodStats).map(([method, stats]) => ({
    method,
    accuracy: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0,
  }))

  // Sort by accuracy
  methodPerformance.sort((a, b) => b.accuracy - a.accuracy)

  return methodPerformance
}
