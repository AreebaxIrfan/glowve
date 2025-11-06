"use client"

import { useState } from "react"
import { LanguageProvider } from "@/context/language-context"
import Landing from "@/components/landing"
import Onboarding from "@/components/onboarding"
import AnalysisFlow from "@/components/analysis-flow"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  const [stage, setStage] = useState<"landing" | "onboarding" | "analysis">("landing")

  return (
    <LanguageProvider>
      <Header />
      <div className="min-h-screen">
        {stage === "landing" && <Landing onStart={() => setStage("onboarding")} />}
        {stage === "onboarding" && <Onboarding onComplete={() => setStage("analysis")} />}
        {stage === "analysis" && <AnalysisFlow />}
      </div>
      <Footer />
    </LanguageProvider>
  )
}
