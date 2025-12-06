"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Loader2, ExternalLink } from "lucide-react"

export default function StudyAssistant({ gradeInfo, onBack }: any) {
  const [topic, setTopic] = useState("")
  const [video, setVideo] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!topic.trim()) return

    setLoading(true)
    try {
      const response = await fetch("/api/search-videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          gradeInfo,
        }),
      })
      const data = await response.json()
      setVideo(data)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background to-primary/5">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="font-bold bg-transparent">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-4xl font-bold text-primary">Study Assistant</h1>
        </div>

        {/* Search Section */}
        {!video && (
          <Card className="p-8 mb-6 border-2 border-primary">
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-bold text-foreground mb-3">What would you like to study?</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="e.g., Organic Chemistry, Human Anatomy, Linear Algebra..."
                  className="w-full px-4 py-3 border-2 border-primary rounded-lg font-sans text-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <Button
                onClick={handleSearch}
                disabled={loading || !topic.trim()}
                className="w-full bg-primary text-white py-6 text-lg font-bold hover:bg-primary/90 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Searching YouTube...
                  </>
                ) : (
                  "Find Best Video"
                )}
              </Button>
            </div>
          </Card>
        )}

        {/* Video Results */}
        {video && (
          <div className="space-y-6">
            <Card className="p-8 bg-white border-2 border-primary">
              <h2 className="text-2xl font-bold text-primary mb-4">Found Perfect Video!</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{(video as any).title}</h3>
                  <p className="text-muted-foreground font-sans mb-3">{(video as any).description}</p>
                  <div className="flex flex-wrap gap-3 text-sm font-sans">
                    <span className="bg-secondary/20 text-foreground px-3 py-1 rounded-full">
                      Channel: {(video as any).channel}
                    </span>
                    <span className="bg-accent/20 text-foreground px-3 py-1 rounded-full">
                      Duration: {(video as any).duration}
                    </span>
                  </div>
                </div>
                <a href={(video as any).url} target="_blank" rel="noopener noreferrer" className="block">
                  <Button className="w-full bg-primary text-white font-bold text-base h-12 hover:bg-primary/90 flex items-center justify-center gap-2">
                    Watch on YouTube
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                onClick={() => {
                  setVideo(null)
                  setTopic("")
                }}
                variant="outline"
                className="flex-1 font-bold text-base h-12 border-2"
              >
                Search Again
              </Button>
              <Button className="flex-1 bg-primary text-white font-bold text-base h-12 hover:bg-primary/90">
                Generate Quiz
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
