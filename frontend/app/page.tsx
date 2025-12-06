"use client"

import { useState } from "react"
import Dashboard from "@/components/dashboard"
import ClassSelector from "@/components/class-selector"
import ParagraphGenerator from "@/components/paragraph-generator"
import FlowchartGenerator from "@/components/flowchart-generator"
import StudyAssistant from "@/components/study-assistant"
import AnalysePage from "@/components/analyse-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<
    "dashboard" | "paragraph" | "flowchart" | "study" | "class-select" | "analyse"
  >("class-select")
  const [selectedGrade, setSelectedGrade] = useState<any>(null)

  const handleClassSelect = (gradeInfo: any) => {
    setSelectedGrade(gradeInfo)
    setCurrentPage("dashboard")
  }

  const handleNavigation = (page: any) => {
    setCurrentPage(page)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-secondary/10">
      {currentPage === "class-select" && <ClassSelector onSelectClass={handleClassSelect} />}

      {currentPage === "dashboard" && selectedGrade && (
        <Dashboard
          gradeInfo={selectedGrade}
          onNavigate={handleNavigation}
          onChangeGrade={() => setCurrentPage("class-select")}
        />
      )}

      {currentPage === "paragraph" && selectedGrade && (
        <ParagraphGenerator gradeInfo={selectedGrade} onBack={() => setCurrentPage("dashboard")} />
      )}

      {currentPage === "flowchart" && selectedGrade && (
        <FlowchartGenerator gradeInfo={selectedGrade} onBack={() => setCurrentPage("dashboard")} />
      )}

      {currentPage === "study" && selectedGrade && (
        <StudyAssistant gradeInfo={selectedGrade} onBack={() => setCurrentPage("dashboard")} />
      )}

      {currentPage === "analyse" && selectedGrade && (
        <AnalysePage gradeInfo={selectedGrade} onBack={() => setCurrentPage("dashboard")} />
      )}
    </main>
  )
}
