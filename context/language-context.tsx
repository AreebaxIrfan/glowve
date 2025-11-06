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

    "auth.title": "Welcome to Glowve",
    "auth.subtitle": "Scan your skin and get personalized recommendations",
    "auth.benefit1": "20 free scans per month",
    "auth.benefit2": "Instant AI analysis",
    "auth.benefit3": "Personalized recommendations",
    "auth.benefit4": "Local brands only",
    "auth.signUpGoogle": "Sign Up with Google",
    "auth.signingIn": "Signing in...",
    "auth.disclaimer": "Your information is secure and never shared",

    "premium.title": "Get Unlimited Scans",
    "premium.price": "PKR 200",
    "premium.description": "Unlimited skin scans + priority support",
    "premium.fullName": "Full Name",
    "premium.email": "Email",
    "premium.phone": "Phone Number (Optional)",
    "premium.submit": "Proceed to Payment",
    "premium.required": "This field is required",

    "checkout.title": "Checkout",
    "checkout.plan": "Premium Unlimited",
    "checkout.amount": "PKR 200",
    "checkout.paymentMethod": "Payment Method",
    "checkout.proceed": "Complete Purchase",
    "checkout.success": "Payment successful!",
    "checkout.failed": "Payment failed. Please try again.",

    "scans.remaining": "Scans Remaining",
    "scans.limitReached": "You've used all your free scans",
    "scans.upgradeNow": "Upgrade to Premium",
    "scans.scanCount": "{count} scans left this month",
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

    "auth.title": "Glowve میں خوش آمدید",
    "auth.subtitle": "اپنی جلد کو اسکین کریں اور ذاتی نوعیت کے مطابق سفارشات حاصل کریں",
    "auth.benefit1": "ماہانہ 20 مفت سکین",
    "auth.benefit2": "فوری AI تجزیہ",
    "auth.benefit3": "ذاتی نوعیت کی سفارشات",
    "auth.benefit4": "صرف مقامی برانڈز",
    "auth.signUpGoogle": "Google سے سائن اپ کریں",
    "auth.signingIn": "سائن ان ہو رہے ہیں...",
    "auth.disclaimer": "آپ کی معلومات محفوظ ہے اور کبھی شیئر نہیں کی جائے گی",

    "premium.title": "لامحدود سکین حاصل کریں",
    "premium.price": "PKR 200",
    "premium.description": "لامحدود جلد سکین + ترجیحی معاونت",
    "premium.fullName": "مکمل نام",
    "premium.email": "ای میل",
    "premium.phone": "فون نمبر (اختیاری)",
    "premium.submit": "ادائیگی کے لیے آگے بڑھیں",
    "premium.required": "یہ فیلڈ ضروری ہے",

    "checkout.title": "چیک آؤٹ",
    "checkout.plan": "پریمیم لامحدود",
    "checkout.amount": "PKR 200",
    "checkout.paymentMethod": "ادائیگی کا طریقہ",
    "checkout.proceed": "خریداری مکمل کریں",
    "checkout.success": "ادائیگی کامیاب!",
    "checkout.failed": "ادائیگی ناکام۔ براہ کرم دوبارہ کوشش کریں۔",

    "scans.remaining": "باقی سکین",
    "scans.limitReached": "آپ نے اپنے تمام مفت سکین استعمال کر دیے",
    "scans.upgradeNow": "پریمیم میں اپ گریڈ کریں",
    "scans.scanCount": "اس ماہ {count} سکین باقی ہیں",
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
