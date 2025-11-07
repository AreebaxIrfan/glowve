"use client"

import type React from "react"

import { useState } from "react"
import { useUser } from "@/context/user-context"
import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { Loader2, AlertCircle, Mail } from "lucide-react"

export default function AuthFlow({ onComplete }: { onComplete: () => void }) {
  const { signUpWithGoogle, signUpWithEmail } = useUser()
  const { language } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showSetupGuide, setShowSetupGuide] = useState(false)

  const [showEmailForm, setShowEmailForm] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [displayName, setDisplayName] = useState("")

  const handleGoogleSignUp = async () => {
    try {
      setLoading(true)
      setError("")
      await signUpWithGoogle()
      setTimeout(() => {
        onComplete()
      }, 1000)
    } catch (err: any) {
      if (err.message?.includes("configuration-not-found")) {
        setShowSetupGuide(true)
        setError(language === "ur" ? "Google Sign-In کو فعال کریں" : "Enable Google Sign-In")
      } else {
        setError(err.message || (language === "ur" ? "سائن ان میں خرابی" : "Sign in failed"))
      }
      console.error(err)
      setLoading(false)
    }
  }

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!displayName || !email || !password) {
      setError(language === "ur" ? "تمام فیلڈز بھریں" : "Fill all fields")
      return
    }
    if (password.length < 6) {
      setError(language === "ur" ? "پاس ورڈ 6 حروف سے زیادہ ہونا چاہیے" : "Password must be 6+ characters")
      return
    }

    try {
      setLoading(true)
      setError("")
      await signUpWithEmail(email, password, displayName)
      setTimeout(() => {
        onComplete()
      }, 1000)
    } catch (err: any) {
      setError(err.message || (language === "ur" ? "سائن اپ میں خرابی" : "Sign up failed"))
      console.error(err)
      setLoading(false)
    }
  }

  const setupSteps =
    language === "ur"
      ? [
          "https://console.firebase.google.com/ پر جائیں",
          "اپنا Glowve پروجیکٹ منتخب کریں",
          "بائیں مینو میں 'Authentication' پر کلک کریں",
          "'Sign-in method' ٹیب پر جائیں",
          "'Google' پر کلک کریں اور اسے فعال کریں",
          "اپنی Support Email شامل کریں",
          "محفوظ کریں اور یہاں واپس آکر دوبارہ کوشش کریں",
        ]
      : [
          "Go to https://console.firebase.google.com/",
          "Select your Glowve project",
          "Click 'Authentication' in the left menu",
          "Go to 'Sign-in method' tab",
          "Click Google and enable it",
          "Add your Support Email",
          "Save and return here to try again",
        ]

  if (showSetupGuide) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full card-subtle p-8">
          <div className="flex items-center gap-3 mb-6 text-amber-600">
            <AlertCircle size={24} />
            <h2 className="text-xl font-bold">
              {language === "ur" ? "Google Sign-In کو فعال کریں" : "Enable Google Sign-In"}
            </h2>
          </div>

          <ol className="space-y-3 mb-6">
            {setupSteps.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="font-bold text-amber-600 flex-shrink-0">{i + 1}.</span>
                <span className="text-foreground">{step}</span>
              </li>
            ))}
          </ol>

          <Button
            onClick={() => {
              setShowSetupGuide(false)
              setError("")
            }}
            size="lg"
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {language === "ur" ? "ہو گیا! دوبارہ کوشش کریں" : "Done! Try Again"}
          </Button>
        </div>
      </main>
    )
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

        {showEmailForm ? (
          <form onSubmit={handleEmailSignUp} className="space-y-3 mb-4">
            <input
              type="text"
              placeholder={language === "ur" ? "آپ کا نام" : "Your name"}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="email"
              placeholder={language === "ur" ? "ای میل" : "Email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="password"
              placeholder={language === "ur" ? "پاس ورڈ (6+ حروف)" : "Password (6+ chars)"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button type="submit" disabled={loading} size="lg" className="w-full bg-green-600 hover:bg-green-700">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {language === "ur" ? "سائن اپ ہو رہے ہیں..." : "Signing up..."}
                </>
              ) : (
                <>{language === "ur" ? "سائن اپ کریں" : "Sign Up"}</>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full bg-transparent"
              onClick={() => {
                setShowEmailForm(false)
                setError("")
              }}
            >
              {language === "ur" ? "واپس جائیں" : "Back"}
            </Button>
          </form>
        ) : (
          <>
            <Button
              onClick={handleGoogleSignUp}
              disabled={loading}
              size="lg"
              className="w-full mb-3 bg-primary hover:bg-primary/90"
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

            <Button
              variant="outline"
              size="lg"
              className="w-full mb-3 bg-transparent"
              onClick={() => {
                setShowEmailForm(true)
                setError("")
              }}
            >
              <Mail className="w-4 h-4 mr-2" />
              {language === "ur" ? "ای میل سے سائن اپ کریں" : "Sign Up with Email"}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="w-full text-amber-600 hover:text-amber-700"
              onClick={() => setShowSetupGuide(true)}
            >
              {language === "ur" ? "Google سیٹ اپ میں مدد" : "Help setting up Google"}
            </Button>
          </>
        )}

        <p className="text-xs text-muted-foreground text-center mt-6">
          {language === "ur"
            ? "آپ کی معلومات محفوظ ہے اور کبھی شیئر نہیں کی جائے گی"
            : "Your information is secure and never shared"}
        </p>
      </div>
    </main>
  )
}
