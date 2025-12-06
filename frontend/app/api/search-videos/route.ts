import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { topic, gradeInfo } = await request.json()

    const pythonResponse = await fetch("http://localhost:5000/api/search-videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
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
      id: data.id || "",
      title: data.title || "",
      description: data.description || "",
      channel: data.channel || "Unknown",
      duration: data.duration || "0s",
      views: data.views || 0,
      url: data.url || "",
      score: data.score || 0,
      success: data.success !== false,
    })
  } catch (error) {
    console.error("Video search error:", error)
    return NextResponse.json({ error: "Failed to search videos", success: false }, { status: 500 })
  }
}
