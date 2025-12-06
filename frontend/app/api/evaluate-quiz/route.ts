import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { mcqAnswers, shortAnswers, quiz } = await request.json()

    const pythonResponse = await fetch("http://localhost:5000/api/evaluate-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mcq_answers: mcqAnswers || [],
        short_answers: shortAnswers || [],
        quiz: quiz || {},
      }),
    })

    if (!pythonResponse.ok) {
      throw new Error("Python backend error")
    }

    const data = await pythonResponse.json()

    return NextResponse.json({
      results: data.results || [],
      correct: data.correct || 0,
      total: data.total || 0,
      percentage: data.percentage || 0,
      success: data.success !== false,
    })
  } catch (error) {
    console.error("Quiz evaluation error:", error)
    return NextResponse.json({ error: "Failed to evaluate quiz", success: false }, { status: 500 })
  }
}
