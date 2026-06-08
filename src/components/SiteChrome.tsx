"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";

const nav = {
  en: [
    ["Occasions", "/occasions"],
    ["Weddings", "/wedding-experiences"],
    ["Samples", "/samples"],
    ["Pricing", "/pricing"],
    ["About", "/about"],
  ],
  hi: [
    ["अवसर", "/occasions"],
    ["विवाह", "/wedding-experiences"],
    ["नमूने", "/samples"],
    ["पैकेज", "/pricing"],
    ["हमारे बारे में", "/about"],
  ],
};

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand" aria-label="KathaaRaag home">
          <img
            src="/logo.png"
            alt="KathaaRaag Logo"
            style={{
              height: "48px",
              width: "48px",
              objectFit: "contain",
            }}
          />

          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.5px",
            }}
          >
            KathaaRaag
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav[language].map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="language-switcher" aria-label="Language selector">
            <button
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
            <span>/</span>
            <button
              className={language === "hi" ? "active" : ""}
              onClick={() => setLanguage("hi")}
            >
              हिं
            </button>
          </div>
          <Link className="button button-small" href="/pricing">
            {language === "hi" ? "अपना गीत बनवाएँ" : "Create your song"}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { language } = useLanguage();
  const hi = language === "hi";
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">क</span>
            <span>KathaaRaag</span>
          </div>
          <p>
            {hi
              ? "जहाँ परंपराएँ बनती हैं यादगार धुनें।"
              : "Where traditions become timeless melodies."}
          </p>
          <p>
            {hi
              ? "मा ललिता कल्याणी म्यूज़िक कंपनी, बैंगलोर का ब्रांड।"
              : "A brand of Ma Lalita Kalyani Music Company, Bangalore."}
          </p>
        </div>
        <div>
          <strong>{hi ? "देखें" : "Explore"}</strong>
          <Link href="/occasions">{hi ? "अवसर" : "Occasions"}</Link>
          <Link href="/wedding-experiences">
            {hi ? "विवाह सेवाएँ" : "Wedding experiences"}
          </Link>
          <Link href="/samples">{hi ? "नमूने" : "Samples"}</Link>
          <Link href="/pricing">{hi ? "पैकेज" : "Pricing"}</Link>
        </div>
        <div>
          <strong>{hi ? "संपर्क" : "Contact"}</strong>

          <span>Kamalesh Dumawat</span>

          <a href="tel:+919341636400">+91 93416 36400</a>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <a
              href="https://wa.me/919341636400"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp size={34} color="#25D366" />
            </a>

            <a
              href="https://www.facebook.com/share/1BEG4M2CaT/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook size={34} color="#1877F2" />
            </a>

            <a
              href="https://www.instagram.com/kathaaraag/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram size={34} color="#E4405F" />
            </a>
          </div>

          <span>
            {hi
              ? "कार्य समय: सुबह 10 बजे–शाम 6 बजे"
              : "Working hours: 10:00 AM–6:00 PM"}
          </span>

          <span>
            {hi ? "बैंगलोर, कर्नाटक, भारत" : "Bangalore, Karnataka, India"}
          </span>
        </div>
      </div>
      <div className="shell footer-bottom">
        © {new Date().getFullYear()} Ma Lalita Kalyani Music Company.{" "}
        {hi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
      </div>
    </footer>
  );
}
