"use client"

import { useUser } from "@/context/user-context"
import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

interface ScanLimitBannerProps {
  onUpgradeClick: () => void
}

export default function ScanLimitBanner({ onUpgradeClick }: ScanLimitBannerProps) {
  const { profile } = useUser()
  const { language, t } = useLanguage()

  if (!profile || profile.isPremium) return null

  const scansRemaining = Math.max(0, 20 - profile.scansThisMonth)
  const percentage = (scansRemaining / 20) * 100

  return (
    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">{t("scans.remaining")}</span>
        </div>
        <span className="text-lg font-bold text-primary">{scansRemaining}/20</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-border rounded-full h-2 mb-3">
        <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${percentage}%` }} />
      </div>

      {/* Warning or upgrade prompt */}
      {scansRemaining <= 3 ? (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {language === "ur" ? "آپ کی حد قریب ہے" : "You're running low on scans"}
          </p>
          <Button onClick={onUpgradeClick} size="sm" className="bg-primary hover:bg-primary/90">
            {t("scans.upgradeNow")}
          </Button>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t("scans.scanCount").replace("{count}", scansRemaining.toString())}
        </p>
      )}
    </div>
  )
}
