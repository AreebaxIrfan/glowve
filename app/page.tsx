"use client"

import { useState } from "react"
import { LanguageProvider } from "@/context/language-context"
import { UserProvider, useUser } from "@/context/user-context"
import Landing from "@/components/landing"
import AuthFlow from "@/components/auth-flow"
import Onboarding from "@/components/onboarding"
import AnalysisFlow from "@/components/analysis-flow"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Loader2 } from "lucide-react"

function HomeContent() {
  const [stage, setStage] = useState<"landing" | "auth" | "onboarding" | "analysis">("landing")
  const { user, loading, profile } = useUser()

  const handleLandingStart = () => {
    if (user) {
      setStage("onboarding")
    } else {
      setStage("auth")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (user && stage === "landing") {
    setStage("onboarding")
  }

  return (
    <>
      <Header />
      <div className="min-h-screen">
        {stage === "landing" && <Landing onStart={handleLandingStart} />}
        {stage === "auth" && <AuthFlow onComplete={() => setStage("onboarding")} />}
        {stage === "onboarding" && <Onboarding onComplete={() => setStage("analysis")} />}
        {stage === "analysis" && (
          <AnalysisFlow
            scanLimit={profile?.isPremium ? Number.POSITIVE_INFINITY : 20}
            scansUsed={profile?.scansThisMonth || 0}
          />
        )}
      </div>
      <Footer />
    </>
  )
}


export default function Home() {
  return (
    <LanguageProvider>
      <UserProvider>
        <HomeContent />
      </UserProvider>
    </LanguageProvider>
  )
}
