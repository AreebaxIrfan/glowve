"use client"

import { useLanguage } from "@/context/language-context"
import { Button } from "@/components/ui/button"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex gap-2">
      <Button onClick={() => setLanguage("en")} variant={language === "en" ? "default" : "outline"} size="sm">
        EN
      </Button>
      <Button onClick={() => setLanguage("ur")} variant={language === "ur" ? "default" : "outline"} size="sm">
        اردو
      </Button>
    </div>
  )
}
