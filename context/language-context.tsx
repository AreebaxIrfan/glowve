"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

type Language = "en" | "ur"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Landing
    "landing.title": "AI Skincare Analyzer",
    "landing.subtitle": "Analyze Your Skin, Get Perfect Product Match",
    "landing.desc": "Just one selfie. Instant AI analysis. Get 3-5 products recommended based on your skin type.",
    "landing.cta": "Start Analysis",
    "landing.feature1": "Instant AI Analysis",
    "landing.feature2": "Local Products Only",
    "landing.feature3": "Affiliate Links",
    "landing.feature4": "Share on WhatsApp",

    // Onboarding
    "onboarding.step1": "Step 1 of 3: Learn about skin types",
    "onboarding.step2": "Step 2 of 3: Lighting tips",
    "onboarding.step3": "Step 3 of 3: Ready to analyze",
    "onboarding.continue": "Continue",

    // Analysis
    "analysis.upload": "Upload Selfie",
    "analysis.analyzing": "Analyzing your skin...",
    "analysis.conditions": "Detected Skin Conditions",
    "analysis.products": "Recommended Products",
    "analysis.why": "Why This?",
    "analysis.buyNow": "Buy on Daraz",
    "analysis.share": "Share on WhatsApp",
    "analysis.newAnalysis": "New Analysis",

    // Conditions
    "condition.acne": "Acne",
    "condition.dryness": "Dryness",
    "condition.darkspots": "Dark Spots",
    "condition.oilytzone": "Oily T-Zone",
    "condition.lipdryness": "Lip Dryness",

    // Products
    "product.garnier": "Garnier",
    "product.nivea": "Nivea",
    "product.ponds": "Ponds",
    "product.conatural": "Conatural",
    "product.vince": "Vince",
  },
  ur: {
    // Landing
    "landing.title": "AI اسکن کریٹر - جلد کا تجزیہ",
    "landing.subtitle": "اپنی جلد کا تجزیہ کریں، بہترین پروڈکٹ تلاش کریں",
    "landing.desc": "صرف ایک سیلفی۔ فوری AI تجزیہ۔ اپنی جلد کی قسم کی بنیاد پر 3-5 پروڈکٹس حاصل کریں۔",
    "landing.cta": "تجزیہ شروع کریں",
    "landing.feature1": "فوری AI تجزیہ",
    "landing.feature2": "صرف مقامی پروڈکٹس",
    "landing.feature3": "Affiliate لنکس",
    "landing.feature4": "WhatsApp پر شیئر کریں",

    // Onboarding
    "onboarding.step1": "مرحلہ 1 از 3: جلد کی اقسام کے بارے میں جانیں",
    "onboarding.step2": "مرحلہ 2 از 3: روشنی کی تجاویز",
    "onboarding.step3": "مرحلہ 3 از 3: تجزیہ کے لیے تیار",
    "onboarding.continue": "جاری رکھیں",

    // Analysis
    "analysis.upload": "سیلفی اپ لوڈ کریں",
    "analysis.analyzing": "آپ کی جلد کا تجزیہ جاری ہے...",
    "analysis.conditions": "دریافت شدہ جلد کی حالت",
    "analysis.products": "تجویز کردہ پروڈکٹس",
    "analysis.why": "یہ کیوں؟",
    "analysis.buyNow": "Daraz پر خریدیں",
    "analysis.share": "WhatsApp پر شیئر کریں",
    "analysis.newAnalysis": "نیا تجزیہ",

    // Conditions
    "condition.acne": "مہاسے",
    "condition.dryness": "خشکی",
    "condition.darkspots": "سیاہ دھبے",
    "condition.oilytzone": "تیل والا T-Zone",
    "condition.lipdryness": "ہونٹوں کی خشکی",

    // Products
    "product.garnier": "گارنیر",
    "product.nivea": "نیویا",
    "product.ponds": "Ponds",
    "product.conatural": "Conatural",
    "product.vince": "Vince",
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
