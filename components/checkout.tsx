"use client"

import { useState } from "react"
import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react"

interface CheckoutProps {
  userEmail: string
  userName: string
  onBack: () => void
  onSuccess: () => void
}

export default function Checkout({ userEmail, userName, onBack, onSuccess }: CheckoutProps) {
  const { language, t } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const handlePayment = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/process-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          name: userName,
          amount: 200,
        }),
      })

      if (response.ok) {
        setStatus("success")
        setTimeout(() => {
          onSuccess()
        }, 2000)
      } else {
        setStatus("error")
      }
    } catch (error) {
      console.error("Payment error:", error)
      setStatus("error")
    } finally {
      setLoading(false)
    }
  }

  if (status === "success") {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-2">{t("checkout.success")}</h1>
          <p className="text-muted-foreground mb-6">
            {language === "ur"
              ? "آپ کو خوش آمدید! آپ اب لامحدود سکین استعمال کر سکتے ہیں۔"
              : "Welcome! You now have unlimited scans."}
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <button onClick={onBack} className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="w-5 h-5" />
          {language === "ur" ? "واپس جائیں" : "Back"}
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="card-subtle p-6">
            <h2 className="text-2xl font-bold text-foreground mb-6">{t("checkout.title")}</h2>

            <div className="space-y-4 mb-6 border-b border-border pb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("checkout.plan")}</span>
                <span className="font-semibold text-foreground">1x</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">{t("checkout.amount")}</span>
              </div>
            </div>

            <div className="bg-secondary/20 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-foreground mb-3">{language === "ur" ? "تفصیلات" : "Details"}</h3>
              <p className="text-sm text-muted-foreground mb-1">
                <span className="font-semibold">{language === "ur" ? "نام:" : "Name:"}</span> {userName}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">{language === "ur" ? "ای میل:" : "Email:"}</span> {userEmail}
              </p>
            </div>

            {status === "error" && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex gap-3 text-destructive text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{t("checkout.failed")}</span>
              </div>
            )}
          </div>

          {/* Payment Section */}
          <div className="card-subtle p-6">
            <h3 className="text-lg font-bold text-foreground mb-6">{t("checkout.paymentMethod")}</h3>

            <div className="space-y-3 mb-8">
              {[
                { name: "Card", id: "card" },
                { name: "JazzCash", id: "jazz" },
                { name: "EasyPaisa", id: "easy" },
              ].map((method) => (
                <label
                  key={method.id}
                  className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-secondary/10"
                >
                  <input type="radio" name="payment" defaultChecked={method.id === "card"} className="w-4 h-4" />
                  <span className="text-foreground font-medium">{method.name}</span>
                </label>
              ))}
            </div>

            <Button
              onClick={handlePayment}
              disabled={loading}
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? (
                <>
                  <span className="animate-spin mr-2">⚙️</span>
                  {language === "ur" ? "پروسیسنگ..." : "Processing..."}
                </>
              ) : (
                t("checkout.proceed")
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center mt-4">
              {language === "ur"
                ? "آپ کا پیمنٹ محفوظ ہے اور محفوظ سرورز کے ذریعے پروسیس کیا جاتا ہے"
                : "Your payment is secure and processed via secure servers"}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
