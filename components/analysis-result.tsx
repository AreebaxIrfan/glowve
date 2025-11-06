"use client"

import { useState } from "react"
import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "@/components/language-toggle"
import {
  ChevronDown,
  ChevronUp,
  Share2,
  ShoppingCart,
  RotateCcw,
  Lightbulb,
  Leaf,
  AlertTriangle,
  Calendar,
  AlertCircle,
  Zap,
  Stethoscope,
} from "lucide-react"

export default function AnalysisResult({
  data,
  onReset,
}: {
  data: any
  onReset: () => void
}) {
  const { t, language } = useLanguage()
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null)
  const [expandedRemedy, setExpandedRemedy] = useState<number | null>(null)

  const isLipAnalysis = data.imageType === "lip"

  const shareToWhatsApp = () => {
    const greeting = language === "ur" ? data.message_ur : data.message_en
    const conditions = data.conditions?.map((c: any) => t(`condition.${c.name}`)).join(", ") || ""
    const tips = language === "ur" ? data.tips_ur : data.tips_en
    const text = `${greeting}\n\nDetected: ${conditions}\n\n💡 ${tips}\n\nGet personalized product recommendations: ${window.location.href}`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <main className="min-h-screen bg-background pb-8">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header with Language Toggle */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            {isLipAnalysis ? "💋 Lip Care Analysis" : "🧴 Skin Care Analysis"}
          </h1>
          <LanguageToggle />
        </div>

        {data.detectedCondition && (
          <div className="bg-gradient-to-r from-primary/15 to-accent/15 p-6 mb-8 rounded-lg border-2 border-primary/40">
            <div className="flex items-start gap-4">
              <Stethoscope className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {language === "ur" ? data.detectedCondition.name_ur : data.detectedCondition.name_en}
                </h2>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-primary/20 text-primary">
                    Severity: {data.detectedCondition.severity || "Moderate"}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-accent/20 text-accent">
                    {data.detectedCondition.healthRisk || "Beauty concern"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {isLipAnalysis ? "Primary lip condition detected" : "Primary skin condition detected"}
                </p>
              </div>
            </div>
          </div>
        )}

        {data.personalized_advice_en && (
          <div className="card-subtle p-6 mb-8 border-l-4 border-l-primary bg-primary/5">
            <div className="flex items-start gap-3 mb-4">
              <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <h3 className="text-lg font-bold text-foreground">
                {language === "ur" ? "ذاتی نصیحت" : "Personalized Advice"}
              </h3>
            </div>
            <p className="text-foreground leading-relaxed text-base">
              {language === "ur" ? data.personalized_advice_ur : data.personalized_advice_en}
            </p>
          </div>
        )}

        {/* Greeting Card */}
        <div className="card-subtle p-6 mb-8 border-l-4 border-l-accent">
          <p className="text-lg font-semibold text-foreground mb-2">
            {language === "ur" ? data.message_ur : data.message_en}
          </p>
          <p className="text-foreground mb-3">{language === "ur" ? data.tips_ur : data.tips_en}</p>
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-6">
          {language === "ur" ? "تفصیلی تجزیے کے سکور" : "Detailed Analysis Scores"}
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {data.conditions?.map((condition: any, i: number) => {
            const severityColor =
              condition.severity === "High"
                ? "bg-red-500/20 border-red-500/30"
                : condition.severity === "Moderate"
                  ? "bg-yellow-500/20 border-yellow-500/30"
                  : "bg-green-500/20 border-green-500/30"

            return (
              <div key={i} className={`card-subtle p-6 border-2 ${severityColor}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-foreground">{t(`condition.${condition.name}`)}</h3>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      condition.severity === "High"
                        ? "bg-red-500/30 text-red-700"
                        : condition.severity === "Moderate"
                          ? "bg-yellow-500/30 text-yellow-700"
                          : "bg-green-500/30 text-green-700"
                    }`}
                  >
                    {condition.severity}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="w-full bg-border rounded-full h-3">
                    <div
                      className={`rounded-full h-3 transition-all ${
                        condition.severity === "High"
                          ? "bg-gradient-to-r from-red-500 to-orange-500"
                          : condition.severity === "Moderate"
                            ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                            : "bg-gradient-to-r from-green-500 to-emerald-500"
                      }`}
                      style={{ width: `${condition.confidence}%` }}
                    />
                  </div>
                  <p className="text-sm font-bold text-foreground">{condition.confidence}% Confidence</p>
                </div>
              </div>
            )
          })}
        </div>

        {data.causes_en && (
          <div className="card-subtle p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                {language === "ur" ? "ممکنہ وجوہات (وجہ)" : "Possible Causes (Waja)"}
              </h2>
            </div>
            <ul className="space-y-2">
              {(language === "ur" ? data.causes_ur : data.causes_en).map((cause: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span className="text-foreground">{cause}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.prevention_en && (
          <div className="card-subtle p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                {language === "ur" ? "بچاؤ کے نکات" : "Prevention Tips"}
              </h2>
            </div>
            <ul className="space-y-2">
              {(language === "ur" ? data.prevention_ur : data.prevention_en).map((tip: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.key_precautions_en && (
          <div className="bg-red-50 border-2 border-red-200 p-6 mb-8 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <h2 className="text-xl font-bold text-red-900">
                {language === "ur" ? "اہم احتیاطیں (Key Precautions)" : "Key Precautions"}
              </h2>
            </div>
            <ul className="space-y-3">
              {(language === "ur" ? data.key_precautions_ur : data.key_precautions_en).map(
                (precaution: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-red-600 font-bold text-lg mt-0.5">⚠</span>
                    <span className="text-red-900 font-medium">{precaution}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        )}

        {data.homeRemedies && data.homeRemedies.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                {language === "ur" ? "دیسی ٹوٹکے (گھریلو علاج)" : "Desi Totka (Home Remedies)"}
              </h2>
            </div>
            <div className="space-y-3">
              {data.homeRemedies.map((remedy: any, i: number) => (
                <div key={i} className="card-subtle overflow-hidden">
                  <button
                    onClick={() => setExpandedRemedy(expandedRemedy === i ? null : i)}
                    className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 text-left">
                      <h3 className="font-bold text-lg text-foreground">
                        {language === "ur" ? remedy.name_ur : remedy.name}
                      </h3>
                    </div>
                    {expandedRemedy === i ? (
                      <ChevronUp className="w-5 h-5 text-primary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-primary" />
                    )}
                  </button>
                  {expandedRemedy === i && (
                    <div className="px-6 pb-6 border-t border-border">
                      <p className="text-sm text-foreground leading-relaxed">
                        {language === "ur" ? remedy.how_ur : remedy.how_en}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Products Section */}
        {data.products && data.products.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {language === "ur" ? "تجویز کردہ مصنوعات" : "Recommended Products"}
            </h2>
            <div className="space-y-4">
              {data.products.map((product: any, idx: number) => (
                <div key={product.id} className="card-subtle overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground font-semibold">{product.brand}</p>
                        <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                        <p className="text-lg text-primary font-bold mt-1">PKR {product.price}</p>
                      </div>
                      <button
                        onClick={() => setExpandedProduct(expandedProduct === idx ? null : idx)}
                        className="text-primary ml-4"
                      >
                        {expandedProduct === idx ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    <p className="text-foreground font-semibold text-sm">{product.benefit}</p>

                    {expandedProduct === idx && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <p className="text-sm text-foreground mb-4">
                          <span className="font-semibold">Why this:</span>{" "}
                          {language === "ur" ? product.why_ur : product.why_en}
                        </p>
                        <Button
                          onClick={() => window.open(product.darazLink, "_blank")}
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {language === "ur" ? "اب خریدیں" : "Buy on Daraz"}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.urgentRemedy_en && (
          <div className="bg-orange-50 border-2 border-orange-300 p-6 mb-8 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-orange-600 flex-shrink-0" />
              <h2 className="text-lg font-bold text-orange-900">
                {language === "ur" ? "فوری سہولت (24-48 گھنٹے)" : "Quick Fix for Immediate Relief (24-48 hrs)"}
              </h2>
            </div>
            <p className="text-orange-900 font-medium">
              {language === "ur" ? data.urgentRemedy_ur : data.urgentRemedy_en}
            </p>
          </div>
        )}

        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg border border-primary/20 mb-8">
          <div className="flex items-start gap-4">
            <Calendar className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {language === "ur" ? "دوبارہ اسکین کریں" : "Re-scan in 7 Days"}
              </h3>
              <p className="text-foreground mb-4">
                {language === "ur"
                  ? "بہتری کو ٹریک کرنے کے لیے 7 دن بعد دوبارہ اسکین کریں اور نتائج کا موازنہ کریں۔"
                  : "Track your progress by re-scanning after 7 days to compare results and monitor improvement."}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={shareToWhatsApp} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Share2 className="w-4 h-4 mr-2" />
            {language === "ur" ? "واٹس ایپ پر شیئر کریں" : "Share on WhatsApp"}
          </Button>
          <Button onClick={onReset} variant="outline" className="flex-1 bg-transparent">
            <RotateCcw className="w-4 h-4 mr-2" />
            {language === "ur" ? "نیا تجزیہ" : "New Analysis"}
          </Button>
        </div>
      </div>
    </main>
  )
}
