"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/context/language-context"
import { useUser } from "@/context/user-context"
import { Button } from "@/components/ui/button"
import { X, Loader2 } from "lucide-react"

interface PremiumUpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  onCheckout: (formData: PremiumFormData) => void
}

export interface PremiumFormData {
  fullName: string
  email: string
  phone?: string
}

export default function PremiumUpgradeModal({ isOpen, onClose, onCheckout }: PremiumUpgradeModalProps) {
  const { language, t } = useLanguage()
  const { profile } = useUser()
  const [formData, setFormData] = useState<PremiumFormData>({
    fullName: profile?.displayName || "",
    email: profile?.email || "",
    phone: profile?.phone || "",
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = t("premium.required")
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      newErrors.email = t("premium.required")
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    try {
      onCheckout(formData)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-lg max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="text-2xl font-bold text-foreground">{t("premium.title")}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Price display */}
          <div className="bg-primary/10 rounded-lg p-4 mb-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">{t("premium.description")}</p>
            <p className="text-3xl font-bold text-primary">{t("premium.price")}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("premium.fullName")}</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => {
                  setFormData({ ...formData, fullName: e.target.value })
                  if (errors.fullName) setErrors({ ...errors, fullName: "" })
                }}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.fullName ? "border-destructive" : "border-border"
                }`}
                placeholder="Ahmed Khan"
              />
              {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("premium.email")}</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value })
                  if (errors.email) setErrors({ ...errors, email: "" })
                }}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.email ? "border-destructive" : "border-border"
                }`}
                placeholder="ahmed@example.com"
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("premium.phone")}</label>
              <input
                type="tel"
                value={formData.phone || ""}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="+92 300 1234567"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
                {language === "ur" ? "منسوخ کریں" : "Cancel"}
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {language === "ur" ? "پروسیسنگ..." : "Processing..."}
                  </>
                ) : (
                  t("premium.submit")
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
