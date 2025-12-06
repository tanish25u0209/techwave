import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { topic, complexity, gradeInfo } = await request.json()

    const pythonResponse = await fetch("http://localhost:5000/api/generate-flowchart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        complexity: complexity || "medium",
        grade_level: gradeInfo?.display_name || "Class 1-5",
        board: gradeInfo?.board_name || "CBSE",
        level: gradeInfo?.level || "beginner",
      }),
    })

    if (!pythonResponse.ok) {
      throw new Error("Python backend error")
    }

    const data = await pythonResponse.json()

    return NextResponse.json({
      content: data.content || data.flowchart || "",
      success: data.success !== false,
      topic,
      gradeLevel: gradeInfo?.display_name,
    })
  } catch (error) {
    console.error("Flowchart generation error:", error)
    return NextResponse.json({ error: "Failed to generate flowchart", success: false }, { status: 500 })
  }
}
