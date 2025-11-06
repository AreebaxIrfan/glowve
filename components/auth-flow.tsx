"use client"

import { useState } from "react"
import { useUser } from "@/context/user-context"
import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export default function AuthFlow({ onComplete }: { onComplete: () => void }) {
  const { signUpWithGoogle } = useUser()
  const { language } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGoogleSignUp = async () => {
    try {
      setLoading(true)
      setError("")
      await signUpWithGoogle()
      // Wait a moment for auth state to update
      setTimeout(() => {
        onComplete()
      }, 1000)
    } catch (err) {
      setError(language === "ur" ? "سائن ان میں خرابی" : "Sign in failed")
      console.error(err)
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full card-subtle p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {language === "ur" ? "Glowve میں خوش آمدید" : "Welcome to Glowve"}
          </h1>
          <p className="text-muted-foreground">
            {language === "ur"
              ? "اپنی جلد کو اسکین کریں اور ذاتی نوعیت کے مطابق سفارشات حاصل کریں"
              : "Scan your skin and get personalized recommendations"}
          </p>
        </div>

        <div className="space-y-3 mb-8 bg-primary/5 p-4 rounded-lg">
          {[
            language === "ur" ? "ماہانہ 20 مفت سکین" : "20 free scans per month",
            language === "ur" ? "فوری AI تجزیہ" : "Instant AI analysis",
            language === "ur" ? "ذاتی نوعیت کی سفارشات" : "Personalized recommendations",
            language === "ur" ? "صرف مقامی برانڈز" : "Local brands only",
          ].map((benefit, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <p className="text-sm text-foreground">{benefit}</p>
            </div>
          ))}
        </div>

        {error && <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-6 text-sm">{error}</div>}

        <Button
          onClick={handleGoogleSignUp}
          disabled={loading}
          size="lg"
          className="w-full mb-4 bg-primary hover:bg-primary/90"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {language === "ur" ? "سائن ان ہو رہے ہیں..." : "Signing in..."}
            </>
          ) : (
            <>{language === "ur" ? "Google سے سائن اپ کریں" : "Sign Up with Google"}</>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          {language === "ur"
            ? "آپ کی معلومات محفوظ ہے اور کبھی شیئر نہیں کی جائے گی"
            : "Your information is secure and never shared"}
        </p>
      </div>
    </main>
  )
}
