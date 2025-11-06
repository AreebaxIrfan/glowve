"use client"

import { useLanguage } from "@/context/language-context"
import { LanguageToggle } from "./language-toggle"
import Image from "next/image"

export function Header() {
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="Glowve" width={40} height={40} className="w-10 h-10" />
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-primary">Glowve</h1>
            <p className="text-xs text-muted-foreground">{t("landing.subtitle")}</p>
          </div>
        </div>

        {/* Language toggle */}
        <LanguageToggle />
      </div>
    </header>
  )
}
