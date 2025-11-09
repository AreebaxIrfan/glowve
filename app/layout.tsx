import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AI Skincare Analyzer - Pakistan",
  description: "Analyze your skin with AI and get personalized product recommendations from top local brands",
  generator: "areeba irfan",
  icons: {
    icon: "/favicon.ico", // ✅ favicon path
    shortcut: "/favicon.ico", // ✅ Add this line for Safari & old browsers
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Explicit link tag ensures favicon loads even in dev mode */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
