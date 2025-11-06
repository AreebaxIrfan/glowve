"use client"

import { useState } from "react"
import { useLanguage } from "@/context/language-context"
import { useUser } from "@/context/user-context"
import { Button } from "@/components/ui/button"
import { LanguageToggle } from "@/components/language-toggle"
import ImageUpload from "@/components/image-upload"
import AnalysisResult from "@/components/analysis-result"
import ScanLimitBanner from "@/components/scan-limit-banner"
import PremiumUpgradeModal from "@/components/premium-upgrade-modal"
import Checkout from "@/components/checkout"
import type { PremiumFormData } from "@/components/premium-upgrade-modal"

interface AnalysisFlowProps {
  scanLimit?: number
  scansUsed?: number
}

export default function AnalysisFlow({ scanLimit = 20, scansUsed = 0 }: AnalysisFlowProps) {
  const { t, language } = useLanguage()
  const { profile, incrementScanCount, updateProfile } = useUser()
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutData, setCheckoutData] = useState<PremiumFormData | null>(null)

  const canScan = profile?.isPremium || (profile?.scansThisMonth || 0) < (scanLimit || 20)

  const handleImageUpload = async (imageData: string) => {
    if (!canScan) {
      setError(language === "ur" ? t("scans.limitReached") : "You've used all your free scans")
      return
    }

    setUploadedImage(imageData)
    setAnalyzing(true)
    setError(null)

    try {
      const response = await fetch("/api/analyze-skin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageData,
          language,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.details || "Failed to analyze skin")
      }

      const jsonResponse = await response.json()

      if (!jsonResponse.data) {
        throw new Error("Invalid response format from server")
      }

      const { data } = jsonResponse

      if (data.imageType === "invalid") {
        setError(language === "ur" ? data.message_ur : data.message_en)
        setUploadedImage(null)
        setAnalyzing(false)
        return
      }

      if (!data.conditions || !Array.isArray(data.conditions)) {
        throw new Error("Invalid response format from server")
      }

      const { getProductsByConditions } = await import("@/lib/product-database")
      const conditionNames = data.conditions.filter((c: any) => c && c.name).map((c: any) => c.name)

      const recommendedProducts = getProductsByConditions(conditionNames)

      setResult({
        imageType: data.imageType,
        message_en: data.message_en,
        message_ur: data.message_ur,
        tips_en: data.tips_en,
        tips_ur: data.tips_ur,
        conditions: data.conditions,
        products: recommendedProducts,
      })

      await incrementScanCount()
    } catch (err) {
      console.error("[v0] Analysis error:", err)
      const errorMessage = err instanceof Error ? err.message : "Failed to analyze image. Please try again."
      setError(errorMessage)
      setUploadedImage(null)
    } finally {
      setAnalyzing(false)
    }
  }

  const handleCheckout = (formData: PremiumFormData) => {
    setCheckoutData(formData)
    setShowPremiumModal(false)
    setShowCheckout(true)
  }

  const handlePaymentSuccess = async () => {
    if (profile) {
      await updateProfile({ isPremium: true })
      setShowCheckout(false)
      setCheckoutData(null)
    }
  }

  if (error && !showPremiumModal && !showCheckout) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col h-screen justify-center">
          <div className="card-subtle p-8 text-center mb-8">
            <p className="text-red-600 font-semibold mb-4">{error}</p>
            {error === (language === "ur" ? t("scans.limitReached") : "You've used all your free scans") && (
              <Button
                onClick={() => setShowPremiumModal(true)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground mb-2"
              >
                {t("scans.upgradeNow")}
              </Button>
            )}
            <Button
              onClick={() => {
                setError(null)
                setUploadedImage(null)
              }}
              variant="outline"
            >
              {t("analysis.newAnalysis") || "Try Again"}
            </Button>
          </div>
        </div>
      </main>
    )
  }

  if (showCheckout && checkoutData) {
    return (
      <Checkout
        userEmail={checkoutData.email}
        userName={checkoutData.fullName}
        onBack={() => {
          setShowCheckout(false)
          setCheckoutData(null)
          setShowPremiumModal(true)
        }}
        onSuccess={handlePaymentSuccess}
      />
    )
  }

  if (!uploadedImage) {
    return (
      <main className="min-h-screen bg-background">
        <div className="absolute top-4 right-4">
          <LanguageToggle />
        </div>

        <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col h-screen justify-center">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">{t("analysis.upload")}</h1>
            <p className="text-muted-foreground">No filters, natural lighting recommended</p>
          </div>

          {profile && !profile.isPremium && <ScanLimitBanner onUpgradeClick={() => setShowPremiumModal(true)} />}

          <ImageUpload onImageUpload={handleImageUpload} />
        </div>

        <PremiumUpgradeModal
          isOpen={showPremiumModal}
          onClose={() => setShowPremiumModal(false)}
          onCheckout={handleCheckout}
        />
      </main>
    )
  }

  if (analyzing) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xl text-muted-foreground">{t("analysis.analyzing")}</p>
        </div>
      </main>
    )
  }

  if (result) {
    return <AnalysisResult data={result} onReset={() => setUploadedImage(null)} />
  }

  return null
}
