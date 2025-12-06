"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Loader2 } from "lucide-react"

export default function FlowchartGenerator({ gradeInfo, onBack }: any) {
  const [topic, setTopic] = useState("")
  const [complexity, setComplexity] = useState("medium")
  const [flowchart, setFlowchart] = useState("")
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!topic.trim()) return

    setLoading(true)
    try {
      const response = await fetch("/api/generate-flowchart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          complexity,
          gradeInfo,
        }),
      })
      const data = await response.json()
      setFlowchart(data.content || "")
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background to-secondary/5">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="font-bold bg-transparent">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-4xl font-bold text-primary">Flowchart Generator</h1>
        </div>

        {/* Input Section */}
        {!flowchart && (
          <Card className="p-8 mb-6 border-2 border-secondary">
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-foreground mb-3">
                  What process would you like to visualize?
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g., Water Cycle, Binary Search, Mitosis..."
                  className="w-full px-4 py-3 border-2 border-secondary rounded-lg font-sans text-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="block text-lg font-bold text-foreground mb-3">Complexity Level</label>
                <div className="grid grid-cols-3 gap-3">
                  {["simple", "medium", "complex"].map((opt) => (
                    <Button
                      key={opt}
                      variant={complexity === opt ? "default" : "outline"}
                      className={`font-bold text-base capitalize ${
                        complexity === opt ? "bg-secondary text-white" : "border-2 border-secondary text-secondary"
                      }`}
                      onClick={() => setComplexity(opt)}
                    >
                      {opt}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
                className="w-full bg-secondary text-white py-6 text-lg font-bold hover:bg-secondary/90 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating Flowchart...
                  </>
                ) : (
                  "Generate Flowchart"
                )}
              </Button>
            </div>
          </Card>
        )}

        {/* Results */}
        {flowchart && (
          <div className="space-y-6">
            <Card className="p-8 bg-white overflow-x-auto border-2 border-secondary">
              <h2 className="text-2xl font-bold text-primary mb-4">Your Flowchart</h2>
              <pre className="font-mono text-sm text-foreground bg-muted/20 p-6 rounded-lg border border-border overflow-x-auto">
                {flowchart}
              </pre>
            </Card>

            <div className="flex gap-4">
              <Button
                onClick={() => {
                  setFlowchart("")
                  setTopic("")
                }}
                variant="outline"
                className="flex-1 font-bold text-base h-12 border-2"
              >
                Create Another
              </Button>
              <Button className="flex-1 bg-secondary text-white font-bold text-base h-12 hover:bg-secondary/90">
                Take Quiz
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
