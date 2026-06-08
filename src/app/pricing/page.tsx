"use client";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
const plans = {
  en: [
    [
      "Mini Song",
      "₹499",
      "A short personalised musical greeting.",
      [
        "45–75 seconds",
        "Name, occasion and one short message",
        "One language",
        "MP3 delivery",
      ],
      "Choose Mini Song",
    ],
    [
      "Premium Mini",
      "₹899",
      "Short in duration. Premium in sound.",
      [
        "60–90 seconds",
        "Up to 5 personal details",
        "High-quality voice",
        "Pronunciation review",
        "MP3 + lossless WAV",
      ],
      "Choose Premium Mini",
    ],
    [
      "Premium Mini Reel Song",
      "₹1,299",
      "A short original song structured for reels.",
      [
        "60–90 seconds",
        "Up to 7 personal details",
        "Reel-ready structure",
        "MP3 + WAV",
        "One revision",
      ],
      "Choose Reel Song",
    ],
    [
      "Signature Story",
      "₹1,999",
      "A fuller composition built from memories and relationships.",
      [
        "2–3 minutes",
        "Up to 12 personal details",
        "Lyrics PDF",
        "MP3 + WAV",
        "One creative revision",
      ],
      "Choose Signature Story",
    ],
    [
      "Signature Plus",
      "₹2,999",
      "For detailed milestone and family stories.",
      [
        "3–4 minutes",
        "Up to 20 details",
        "Enhanced arrangement",
        "Instrumental version",
        "Two revisions",
      ],
      "Choose Signature Plus",
    ],
    [
      "Wedding Mini Moment",
      "₹1,299",
      "For save-the-date, engagement and entry reels.",
      [
        "45–75 seconds",
        "Couple names",
        "Occasion-specific lyrics",
        "MP3 + WAV",
      ],
      "Choose Wedding Mini",
    ],
    [
      "Wedding Ritual Song",
      "₹2,999",
      "For one ritual such as Paat Bithai, Mayra, Matkor or Vidaai.",
      [
        "2–3 minutes",
        "Ritual-specific brief",
        "Family and cultural details",
        "Lyrics PDF",
        "One revision",
      ],
      "Choose Ritual Song",
    ],
    [
      "Wedding & Cultural Experiences",
      "Custom proposal",
      "For complete weddings, Jain, Hindu and institutional projects.",
      [
        "Multiple songs or reels",
        "Guest-couple and family tributes",
        "Cultural review where needed",
        "Human vocalist options",
      ],
      "Request a proposal",
    ],
  ],
  hi: [
    [
      "मिनी गीत",
      "₹499",
      "एक छोटा व्यक्तिगत संगीत संदेश।",
      ["45–75 सेकंड", "नाम, अवसर और छोटा संदेश", "एक भाषा", "MP3 डिलीवरी"],
      "मिनी गीत चुनें",
    ],
    [
      "प्रीमियम मिनी",
      "₹899",
      "अवधि छोटी, ध्वनि प्रीमियम।",
      [
        "60–90 सेकंड",
        "अधिकतम 5 व्यक्तिगत विवरण",
        "उच्च गुणवत्ता आवाज़",
        "उच्चारण समीक्षा",
        "MP3 + लॉसलेस WAV",
      ],
      "प्रीमियम मिनी चुनें",
    ],
    [
      "प्रीमियम मिनी रील गीत",
      "₹1,299",
      "रील के लिए संरचित छोटा मौलिक गीत।",
      [
        "60–90 सेकंड",
        "अधिकतम 7 विवरण",
        "रील-रेडी संरचना",
        "MP3 + WAV",
        "एक संशोधन",
      ],
      "रील गीत चुनें",
    ],
    [
      "सिग्नेचर स्टोरी",
      "₹1,999",
      "यादों और रिश्तों पर आधारित विस्तृत रचना।",
      [
        "2–3 मिनट",
        "अधिकतम 12 विवरण",
        "लिरिक्स PDF",
        "MP3 + WAV",
        "एक रचनात्मक संशोधन",
      ],
      "सिग्नेचर स्टोरी चुनें",
    ],
    [
      "सिग्नेचर प्लस",
      "₹2,999",
      "विशेष उपलब्धियों और विस्तृत पारिवारिक कहानी के लिए।",
      [
        "3–4 मिनट",
        "अधिकतम 20 विवरण",
        "उन्नत संगीत संयोजन",
        "इंस्ट्रुमेंटल संस्करण",
        "दो संशोधन",
      ],
      "सिग्नेचर प्लस चुनें",
    ],
    [
      "वेडिंग मिनी मोमेंट",
      "₹1,299",
      "सेव-द-डेट, सगाई और एंट्री रील के लिए।",
      ["45–75 सेकंड", "कपल के नाम", "अवसर-विशेष बोल", "MP3 + WAV"],
      "वेडिंग मिनी चुनें",
    ],
    [
      "विवाह रस्म गीत",
      "₹2,999",
      "पाट बिठाई, मायरा, मटकोर या विदाई जैसी एक रस्म के लिए।",
      [
        "2–3 मिनट",
        "रस्म-विशेष विवरण",
        "परिवार और सांस्कृतिक संदर्भ",
        "लिरिक्स PDF",
        "एक संशोधन",
      ],
      "रस्म गीत चुनें",
    ],
    [
      "विवाह एवं सांस्कृतिक अनुभव",
      "आवश्यकतानुसार प्रस्ताव",
      "पूर्ण विवाह, जैन, हिंदू और संस्थागत परियोजनाओं के लिए।",
      [
        "एकाधिक गीत या रील",
        "विशेष अतिथि और परिवार सम्मान",
        "आवश्यक सांस्कृतिक समीक्षा",
        "मानवीय गायक विकल्प",
      ],
      "प्रस्ताव माँगें",
    ],
  ],
};
const addOns = {
  en: [
    ["WAV upgrade for Mini Song", "₹199"],
    ["Lyrics PDF", "₹149"],
    ["Instrumental version", "₹399"],
    ["Karaoke version", "₹499"],
    ["Basic reel edit", "₹699"],
    ["Premium reel edit", "₹1,299"],
    ["Additional language adaptation", "₹699"],
    ["Full bilingual rewrite", "₹999"],
    ["Additional revision", "₹399–₹599"],
    ["48-hour priority", "40% extra"],
    ["24-hour urgent delivery", "75% extra"],
    ["Human vocalist / duet / chorus", "Custom quotation"],
  ],
  hi: [
    ["मिनी गीत के लिए WAV अपग्रेड", "₹199"],
    ["लिरिक्स PDF", "₹149"],
    ["इंस्ट्रुमेंटल संस्करण", "₹399"],
    ["कराओके संस्करण", "₹499"],
    ["बेसिक रील एडिट", "₹699"],
    ["प्रीमियम रील एडिट", "₹1,299"],
    ["अतिरिक्त भाषा रूपांतरण", "₹699"],
    ["पूर्ण द्विभाषी पुनर्लेखन", "₹999"],
    ["अतिरिक्त संशोधन", "₹399–₹599"],
    ["48 घंटे प्राथमिकता", "40% अतिरिक्त"],
    ["24 घंटे अर्जेंट डिलीवरी", "75% अतिरिक्त"],
    ["मानवीय गायक / डुएट / कोरस", "आवश्यकतानुसार प्रस्ताव"],
  ],
};
export default function PricingPage() {
  const { language } = useLanguage();
  const hi = language === "hi";
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <div className="eyebrow">{hi ? "पैकेज" : "Pricing"}</div>
          <h1>
            {hi
              ? "सरल शुरुआत। कहानी के अनुसार प्रीमियम विकल्प।"
              : "Affordable to begin. Premium when the story needs more."}
          </h1>
          <p>
            {hi
              ? "साधारण संगीत संदेश, प्रीमियम छोटा गीत, विस्तृत स्टोरी गीत या चयनित विवाह एवं सांस्कृतिक अनुभव चुनें।"
              : "Choose a simple musical greeting, a premium short song, a fuller story composition or a curated wedding and cultural experience."}
          </p>
        </div>
      </section>
      <section className="section section-white">
        <div className="shell">
          <div className="price-grid">
            {plans[language].map(
              ([name, price, description, items, cta], i) => (
                <article className="price-card" key={name as string}>
                  {i === 1 && (
                    <span className="tag">
                      {hi ? "सबसे लोकप्रिय" : "Most popular"}
                    </span>
                  )}
                  <h3>{name}</h3>
                  <div className="price">{price}</div>
                  <p className="note">{description}</p>
                  <ul>
                    {(items as string[]).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <Link
                    className="button"
                    href={`/create-your-song?package=${encodeURIComponent(
                      name as string,
                    )}&price=${encodeURIComponent(price as string)}`}
                  >
                    {cta}
                  </Link>
                </article>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                {hi ? "वैकल्पिक ऐड-ऑन" : "Optional add-ons"}
              </div>
              <h2>
                {hi
                  ? "केवल वही जोड़ें जिसकी आवश्यकता हो।"
                  : "Upgrade only what you need."}
              </h2>
            </div>
            <p>
              {hi
                ? "उपलब्धता चुने गए पैकेज, भाषा, उत्पादन दायरे और समय पर निर्भर है।"
                : "Final availability depends on the selected package, language, production scope and delivery timeline."}
            </p>
          </div>
          <div className="list-grid">
            {addOns[language].map(([name, price]) => (
              <div className="detail-card" key={name}>
                <h3>{name}</h3>
                <p>
                  <strong>{price}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="shell intro">
          <div className="eyebrow">
            {hi ? "प्रीमियम साउंड डिलीवरी" : "Premium sound delivery"}
          </div>
          <h2>
            {hi
              ? "सुविधा के लिए MP3। गुणवत्ता के लिए WAV।"
              : "MP3 for convenience. WAV for quality."}
          </h2>
          <p>
            {hi
              ? "प्रीमियम पैकेज में MP3 के साथ लॉसलेस WAV मास्टर, बेहतर आवाज़ स्पष्टता, संतुलित मिक्सिंग और उच्चारण समीक्षा शामिल है।"
              : "Premium packages include a lossless WAV master alongside the standard MP3, with improved voice clarity, balanced mixing and pronunciation review."}
          </p>
        </div>
      </section>
    </>
  );
}
