"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Loader2 } from "lucide-react"

export default function ParagraphGenerator({ gradeInfo, onBack }: any) {
  const [topic, setTopic] = useState("")
  const [length, setLength] = useState("medium")
  const [paragraph, setParagraph] = useState("")
  const [loading, setLoading] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)

  const handleGenerate = async () => {
    if (!topic.trim()) return

    setLoading(true)
    try {
      const response = await fetch("/api/generate-paragraph", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          length,
          gradeInfo,
        }),
      })
      const data = await response.json()
      setParagraph(data.content || "")
      setShowQuiz(true)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background to-accent/5">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="font-bold bg-transparent">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-4xl font-bold text-primary">Paragraph Generator</h1>
        </div>

        {/* Input Section */}
        {!paragraph && (
          <Card className="p-8 mb-6 border-2 border-accent">
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-foreground mb-3">
                  What topic would you like to learn about?
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g., Photosynthesis, World War 2, Mitochondria..."
                  className="w-full px-4 py-3 border-2 rounded-lg font-sans text-lg focus:outline-none focus:ring-2 focus:ring-accent border-primary"
                />
              </div>

              <div>
                <label className="block text-lg font-bold text-foreground mb-3">Paragraph Length</label>
                <div className="grid grid-cols-3 gap-3">
                  {["short", "medium", "long"].map((opt) => (
                    <Button
                      key={opt}
                      variant={length === opt ? "default" : "outline"}
                      className={`font-bold text-base capitalize ${
                        length === opt ? "bg-primary text-white" : "border-2 border-primary text-primary"
                      }`}
                      onClick={() => setLength(opt)}
                    >
                      {opt}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
                className="w-full bg-accent text-white py-6 text-lg font-bold hover:bg-accent/90 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Paragraph"
                )}
              </Button>
            </div>
          </Card>
        )}

        {/* Results */}
        {paragraph && (
          <div className="space-y-6">
            <Card className="p-8 bg-white border-2 border-accent">
              <h2 className="text-2xl font-bold text-primary mb-4">Generated Paragraph</h2>
              <div className="font-sans text-foreground leading-relaxed whitespace-pre-wrap bg-secondary/5 p-6 rounded-lg border border-secondary">
                {paragraph}
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                onClick={() => {
                  setParagraph("")
                  setTopic("")
                  setShowQuiz(false)
                }}
                variant="outline"
                className="flex-1 font-bold text-base h-12 border-2"
              >
                Generate Another
              </Button>
              <Button className="flex-1 bg-primary text-white font-bold text-base h-12 hover:bg-primary/90">
                Take Quiz
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
