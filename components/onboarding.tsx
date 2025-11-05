"use client"

import { useState } from "react"
import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const { t, language } = useLanguage()
  const [step, setStep] = useState(0)

  const steps = [
    {
      title: "Skin Types",
      content: language === "ur" ? "جلد کی مختلف اقسام کو سمجھیں" : "Understand your skin type",
      details: [
        "Normal - Balanced",
        "Oily - Shiny, prone to acne",
        "Dry - Tight, flaky",
        "Combination - Mixed zones",
        "Sensitive - Reactive",
      ],
    },
    {
      title: "Lighting Tips",
      content: language === "ur" ? "بہترین روشنی کے لیے تجاویز" : "Get best results with proper lighting",
      details: [
        "Use natural daylight",
        "Avoid shadows on face",
        "Face the light source",
        "No filters or makeup",
        "Clear, clean phone lens",
      ],
    },
    {
      title: "Ready?",
      content: language === "ur" ? "تجزیہ شروع کرنے کے لیے تیار ہو جائیں" : "You are ready to begin analysis",
      details: [
        "Your data is private",
        "Results in seconds",
        "No signup required",
        "Share anytime",
        "Honest recommendations",
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col h-screen justify-center">
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all ${i <= step ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{t("onboarding.step" + (step + 1))}</p>
        </div>

        <div className="card-subtle p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4 text-foreground">{steps[step].title}</h2>
          <p className="text-lg text-muted-foreground mb-6">{steps[step].content}</p>

          <ul className="space-y-3">
            {steps[step].details.map((detail, i) => (
              <li key={i} className="flex items-center gap-3 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4 justify-between">
          <Button
            onClick={() => setStep(Math.max(0, step - 1))}
            variant="outline"
            disabled={step === 0}
            className="flex-1"
          >
            Back
          </Button>
          <Button
            onClick={() => {
              if (step === steps.length - 1) {
                onComplete()
              } else {
                setStep(step + 1)
              }
            }}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {step === steps.length - 1 ? (
              <>Start Analysis</>
            ) : (
              <>
                {t("onboarding.continue")} <ChevronRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </main>
  )
}
