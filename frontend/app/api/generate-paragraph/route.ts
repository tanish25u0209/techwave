import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { topic, length, gradeInfo } = await request.json()

    const pythonResponse = await fetch("http://localhost:5000/api/generate-paragraph", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        length: length || "medium",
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
      content: data.content || data.paragraph || "",
      success: data.success !== false,
      topic,
      gradeLevel: gradeInfo?.display_name,
    })
  } catch (error) {
    console.error("Paragraph generation error:", error)
    return NextResponse.json({ error: "Failed to generate paragraph", success: false }, { status: 500 })
  }
}
