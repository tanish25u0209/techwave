import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { topic, gradeInfo, content, type } = await request.json()

    const pythonResponse = await fetch("http://localhost:5000/api/generate-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        content: content || "",
        content_type: type || "paragraph",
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
      mcq: data.mcq || [],
      short: data.short || [],
      raw: data.raw || "",
      success: data.success !== false,
    })
  } catch (error) {
    console.error("Quiz generation error:", error)
    return NextResponse.json({ error: "Failed to generate quiz", success: false }, { status: 500 })
  }
}
