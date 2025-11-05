"use client"

import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { Leaf, Zap, ShoppingBag, Share2 } from "lucide-react"

export default function Landing({ onStart }: { onStart: () => void }) {
  const { t } = useLanguage()

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background">
      {/* Hero Section */}
      <section className="px-4 py-12 md:py-24 text-center">
        <div className="mb-8 inline-flex gap-2">
          <Leaf className="w-8 h-8 text-primary" />
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">{t("landing.title")}</h1>
        </div>
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto">{t("landing.subtitle")}</p>
        <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-xl mx-auto">{t("landing.desc")}</p>
        <Button
          onClick={onStart}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
        >
          {t("landing.cta")}
        </Button>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-12 md:py-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Zap, label: "landing.feature1" },
            { icon: ShoppingBag, label: "landing.feature2" },
            { icon: Leaf, label: "landing.feature3" },
            { icon: Share2, label: "landing.feature4" },
          ].map((feature, i) => {
            const Icon = feature.icon
            return (
              <div key={i} className="card-subtle p-6 text-center">
                <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="font-semibold text-foreground">{t(feature.label)}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 py-12 md:py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "1", text: "Take a Selfie" },
              { num: "2", text: "AI Analyzes" },
              { num: "3", text: "Get Products" },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  {step.num}
                </div>
                <p className="text-lg font-semibold text-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-12 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Ready to Find Your Perfect Skincare?</h2>
        <Button
          onClick={onStart}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
        >
          {t("landing.cta")}
        </Button>
      </section>
    </main>
  )
}
