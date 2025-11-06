"use client"

import { useLanguage } from "@/context/language-context"
import Image from "next/image"
import { Heart, Mail, Phone } from "lucide-react"

export function Footer() {
  const { t, language } = useLanguage()
  const currentYear = new Date().getFullYear()

  const isUrdu = language === "ur"

  return (
    <footer className="bg-primary/5 border-t border-primary/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Footer Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.png" alt="Glowve" width={40} height={40} className="w-10 h-10" />
              <div>
                <h3 className="font-bold text-primary">Glowve</h3>
                <p className="text-xs text-muted-foreground">Pakistan</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {isUrdu
                ? "اپنی جلد کو AI سے تجزیہ کریں اور مقامی برانڈز سے مصنوعات حاصل کریں۔"
                : "Analyze your skin with AI and get products from local brands."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{isUrdu ? "جڑیں" : "Quick Links"}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition">
                  {isUrdu ? "ہمارے بارے میں" : "About Us"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  {isUrdu ? "رازداری" : "Privacy Policy"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  {isUrdu ? "شرائط" : "Terms of Service"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  {isUrdu ? "رابطہ کریں" : "Contact"}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">{isUrdu ? "رابطہ" : "Get in Touch"}</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2 hover:text-primary transition">
                <Mail className="w-4 h-4" />
                <a href="mailto:support@glowve.pk">support@glowve.pk</a>
              </li>
              <li className="flex items-center gap-2 hover:text-primary transition">
                <Phone className="w-4 h-4" />
                <a href="tel:+923001234567">+92 300 123 4567</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary/10 pt-8">
          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              {isUrdu
                ? `© ${currentYear} Glowve Pakistan. تمام حقوق محفوظ ہیں۔`
                : `© ${currentYear} Glowve Pakistan. All rights reserved.`}
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {isUrdu ? "اپنی جلد کی دیکھ بھال کریں۔ " : "Made with "}
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              {isUrdu ? "" : " for your skin."}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
