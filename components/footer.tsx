'use client';

import { useState, useEffect } from 'react';
import { Instagram, MessageCircle, Facebook, Mail } from 'lucide-react';

const translations = {
    en: {
        logo: "LipScan AI",
        tagline: "Instant lip health insights",
        quickLinks: "Quick Links",
        home: "Home",
        scan: "Scan Now",
        blog: "Blog",
        faqs: "FAQs",
        legal: "Legal",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        disclaimer: "Medical Disclaimer",
        contact: "Contact",
        email: "support@lipscan.ai",
        whatsapp: "WhatsApp: +92 300 1234567",
        copyright: "© 2025 LipScan AI. All rights reserved.",
    },
    ur: {
        logo: "لِپ اسکین اے آئی",
        tagline: "فوری ہونٹوں کی صحت کی رپورٹ",
        quickLinks: "فوری روابط",
        home: "ہوم",
        scan: "اب اسکین کریں",
        blog: "بلاگ",
        faqs: "سوالات",
        legal: "قانونی",
        privacy: "پرائیویسی پالیسی",
        terms: "استعمال کی شرائط",
        disclaimer: "طبی اعلان",
        contact: "رابطہ",
        email: "support@lipscan.ai",
        whatsapp: "واٹس ایپ: +92 300 1234567",
        copyright: "© ۲۰۲۵ لِپ اسکین اے آئی۔ جملہ حقوق محفوظ۔",
    },
};

export default function Footer() {
    const [lang, setLang] = useState<'en' | 'ur'>('en');
    const t = translations[lang];

    useEffect(() => {
        document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    }, [lang]);

    return (
        <footer className=" bg-primary/5 text-cream mt-16 pt-12 pb-6 font-sans">

            <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{t.logo}</h3>
                    <p className="text-sm opacity-90 italic">{t.tagline}</p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-primary font-semibold mb-3">{t.quickLinks}</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/" className="hover:text-primary transition">{t.home}</a></li>
                        <li><a href="/scan" className="hover:text-primary transition">{t.scan}</a></li>
                        <li><a href="/blog" className="hover:text-primary transition">{t.blog}</a></li>
                        <li><a href="/faqs" className="hover:text-primary transition">{t.faqs}</a></li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h4 className="text-primary font-semibold mb-3">{t.legal}</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/privacy" className="hover:text-primary transition">{t.privacy}</a></li>
                        <li><a href="/terms" className="hover:text-primary transition">{t.terms}</a></li>
                        <li><a href="/disclaimer" className="hover:text-primary transition">{t.disclaimer}</a></li>
                    </ul>
                </div>

                {/* Contact & Social */}
                <div>
                    <h4 className="text-primary font-semibold mb-3">{t.contact}</h4>
                    {/* <ul className="space-y-2 text-sm mb-4">
                        <li><a href="mailto:support@lipscan.ai" className="hover:text-primary">{t.email}</a></li>
                        <li>
                            <a
                                href="https://wa.me/923001234567"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-primary flex items-center gap-1"
                            >
                                <MessageCircle className="w-4 h-4" />
                                {t.whatsapp}
                            </a>
                        </li>
                        
                    </ul> */}

                    <div className="flex gap-3">
                        <a href="https://www.instagram.com/areebaxirfan/" aria-label="Instagram" className="social-icon">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="the.areebairfan@gmail.com" aria-label="gmail" className="gmail-icon">
                            <Mail className="w-5 h-5"/>
                            <div className="w-5 h-5 bg-cream rounded-sm" />
                        </a>
                        <a href="https://www.facebook.com/AreebaxIrfan" aria-label="facebook" className="social-icon">
                            <Facebook className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto px-5 mt-8 pt-5 border-t border-cream/20 flex flex-col md:flex-row justify-between items-center gap-3 text-xs">

            </div>
        </footer>
    );
}