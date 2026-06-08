"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const copy = {
  en: {
    eyebrow: "Original personalised music",
    title: ["Your story.", "Your tradition.", "Your song."],
    hero: "Original personalised songs and voice-led stories for weddings, religious occasions, family milestones and organisations—created with cultural understanding, not ready-made templates.",
    create: "Create your song",
    samples: "Listen to samples",
    cultureEye: "Culturally personal",
    cultureTitle: "More than names in a song.",
    cultureText:
      "We understand the occasion, relationships and emotion before writing. A Mayra song should understand the maternal bond. A Tapasya composition should express Anumodana. A corporate anthem should inspire without sounding like a list of slogans.",
    chooseEye: "Choose your occasion",
    chooseTitle: "Music for meaningful moments.",
    chooseText:
      "Start with the occasion. We will help you choose the right language, mood, duration and service.",
    explore: "Explore",
    weddingEye: "Complete wedding experiences",
    weddingTitle: "A song for every story in the wedding.",
    weddingText:
      "From ritual compositions and couple-story songs to parents’ tributes, guest-couple reels and a complete wedding soundtrack, the service is curated around your family and celebrations.",
    weddingCta: "Explore wedding services",
    proposal: "Request a proposal",
    pricingEye: "Simple pricing",
    pricingTitle: "Begin at the level your occasion needs.",
    pricingLink: "View full pricing",
    soundEye: "Premium sound delivery",
    soundTitle: "Made to sound as meaningful as the story.",
    soundText:
      "Premium packages include better vocal treatment, cleaner mixing and high-resolution delivery options.",
    processEye: "How it works",
    processTitle: "Simple from story to song.",
    ctaEye: "Tell us the occasion",
    ctaTitle: "Some moments pass. The right song makes them stay.",
    ctaText:
      "Share the occasion, language and date. We will guide you toward the most suitable composition.",
    start: "Start your song",
  },
  hi: {
    eyebrow: "मौलिक व्यक्तिगत संगीत",
    title: ["आपकी कहानी।", "आपकी परंपरा।", "आपका अपना गीत।"],
    hero: "विवाह, धार्मिक अवसरों, पारिवारिक उत्सवों और संस्थानों के लिए मौलिक व्यक्तिगत गीत एवं भावपूर्ण वॉइस नैरेशन—तैयार टेम्पलेट से नहीं, सांस्कृतिक समझ के साथ।",
    create: "अपना गीत बनवाएँ",
    samples: "नमूने सुनें",
    cultureEye: "सांस्कृतिक रूप से व्यक्तिगत",
    cultureTitle: "सिर्फ नाम जोड़ना नहीं।",
    cultureText:
      "हम गीत लिखने से पहले अवसर, रिश्तों और भावना को समझते हैं। मायरा गीत में मायके के रिश्ते की आत्मीयता होनी चाहिए। तपस्या रचना में साधारण बधाई नहीं, अनुमोदना का भाव होना चाहिए।",
    chooseEye: "अपना अवसर चुनें",
    chooseTitle: "हर अर्थपूर्ण पल के लिए संगीत।",
    chooseText:
      "अवसर चुनें। सही भाषा, भाव, अवधि और सेवा चुनने में हम आपका मार्गदर्शन करेंगे।",
    explore: "देखें",
    weddingEye: "संपूर्ण विवाह अनुभव",
    weddingTitle: "विवाह की हर कहानी के लिए एक गीत।",
    weddingText:
      "रस्मों, कपल स्टोरी, माता-पिता के सम्मान, विशेष अतिथि कपल रील और पूर्ण विवाह साउंडट्रैक तक—हर सेवा आपके परिवार और समारोह के अनुसार तैयार की जाती है।",
    weddingCta: "विवाह सेवाएँ देखें",
    proposal: "प्रस्ताव माँगें",
    pricingEye: "सरल पैकेज",
    pricingTitle: "अपने अवसर के अनुसार शुरुआत करें।",
    pricingLink: "सभी पैकेज देखें",
    soundEye: "प्रीमियम साउंड डिलीवरी",
    soundTitle: "जितनी अर्थपूर्ण कहानी, उतनी ही सुंदर ध्वनि।",
    soundText:
      "प्रीमियम पैकेज में बेहतर आवाज़, साफ़ मिक्सिंग और उच्च गुणवत्ता वाली फ़ाइलें शामिल हैं।",
    processEye: "प्रक्रिया",
    processTitle: "कहानी से गीत तक—सरल तरीके से।",
    ctaEye: "हमें अवसर बताइए",
    ctaTitle: "कुछ पल बीत जाते हैं। सही गीत उन्हें यादगार बना देता है।",
    ctaText:
      "अवसर, भाषा और तारीख साझा करें। हम उचित रचना चुनने में सहायता करेंगे।",
    start: "अपना गीत शुरू करें",
  },
};

const occasions = {
  en: [
    [
      "Weddings",
      "Songs for Vinayak Pujan, Paat Bithai, Mayra, Mameru, Mehendi, Haldi, Sangeet, entries and Vidaai.",
      "/wedding-experiences",
    ],
    [
      "Jain occasions",
      "Respectful compositions for Tapasya Anumodana, Diksha, Guru Pravesh, Dhwaja and Sangh Yatra.",
      "/occasions#jain",
    ],
    [
      "Hindu devotional",
      "Aarti, Stuti, Guru Vandana, Kuldevi songs, temple Mahima and spiritual narration.",
      "/occasions#devotional",
    ],
    [
      "Personal stories",
      "Birthdays, anniversaries, parents’ tributes, retirement, baby celebrations and remembrance.",
      "/occasions#personal",
    ],
    [
      "Corporate",
      "Company anthems, founder stories, leadership tributes and event-opening narration.",
      "/occasions#corporate",
    ],
    [
      "Voice narration",
      "Family histories, temple stories, wedding films, children’s stories and institutional journeys.",
      "/occasions#voice",
    ],
  ],
  hi: [
    [
      "विवाह",
      "विनायक पूजन, पाट बिठाई, मायरा, मामेरू, मेहंदी, हल्दी, संगीत, एंट्री और विदाई के लिए गीत।",
      "/wedding-experiences",
    ],
    [
      "जैन अवसर",
      "तपस्या अनुमोदना, दीक्षा, गुरु प्रवेश, ध्वजा और संघ यात्रा के लिए सम्मानपूर्ण रचनाएँ।",
      "/occasions#jain",
    ],
    [
      "हिंदू भक्ति",
      "आरती, स्तुति, गुरु वंदना, कुलदेवी गीत, मंदिर महिमा और आध्यात्मिक नैरेशन।",
      "/occasions#devotional",
    ],
    [
      "व्यक्तिगत कहानियाँ",
      "जन्मदिन, वर्षगाँठ, माता-पिता सम्मान, सेवानिवृत्ति, शिशु स्वागत और स्मृति गीत।",
      "/occasions#personal",
    ],
    [
      "कॉर्पोरेट",
      "कंपनी एंथम, संस्थापक कहानी, नेतृत्व सम्मान और कार्यक्रम उद्घाटन संगीत।",
      "/occasions#corporate",
    ],
    [
      "वॉइस नैरेशन",
      "परिवार इतिहास, मंदिर कथा, विवाह फ़िल्म, बच्चों की कहानियाँ और संस्थागत यात्राएँ।",
      "/occasions#voice",
    ],
  ],
};

const prices = {
  en: [
    [
      "Mini Song",
      "₹499",
      "A short personalised musical greeting.",
      ["45–75 seconds", "Name, occasion and message", "MP3 delivery"],
    ],
    [
      "Premium Mini",
      "₹899",
      "Short in duration. Premium in sound.",
      [
        "60–90 seconds",
        "Up to 5 personal details",
        "High-quality voice, MP3 + WAV",
      ],
    ],
    [
      "Signature Story",
      "₹1,999",
      "A fuller story shaped into an original song.",
      [
        "2–3 minutes",
        "Up to 12 personal details",
        "Pronunciation review + one revision",
      ],
    ],
    [
      "Wedding & Cultural",
      "Custom proposal",
      "Curated around rituals, families and traditions.",
      [
        "Wedding soundtracks",
        "Jain and devotional compositions",
        "Reels, tributes and institutional projects",
      ],
    ],
  ],
  hi: [
    [
      "मिनी गीत",
      "₹499",
      "एक छोटा व्यक्तिगत संगीत संदेश।",
      ["45–75 सेकंड", "नाम, अवसर और संदेश", "MP3 डिलीवरी"],
    ],
    [
      "प्रीमियम मिनी",
      "₹899",
      "अवधि छोटी, ध्वनि प्रीमियम।",
      [
        "60–90 सेकंड",
        "अधिकतम 5 व्यक्तिगत विवरण",
        "उच्च गुणवत्ता आवाज़, MP3 + WAV",
      ],
    ],
    [
      "सिग्नेचर स्टोरी",
      "₹1,999",
      "आपकी पूरी कहानी पर आधारित मौलिक गीत।",
      ["2–3 मिनट", "अधिकतम 12 व्यक्तिगत विवरण", "उच्चारण समीक्षा + एक संशोधन"],
    ],
    [
      "विवाह एवं सांस्कृतिक",
      "आवश्यकतानुसार प्रस्ताव",
      "रस्म, परिवार और परंपरा के अनुसार।",
      [
        "विवाह साउंडट्रैक",
        "जैन एवं भक्ति रचनाएँ",
        "रील, सम्मान गीत और संस्थागत परियोजनाएँ",
      ],
    ],
  ],
};

const weddingServices = {
  en: [
    "Couple reel songs",
    "Guest-couple reels",
    "Ritual songs",
    "Family chapters",
    "Wedding reel studio",
    "Wedding legacy album",
  ],
  hi: [
    "कपल रील गीत",
    "विशेष अतिथि कपल रील",
    "रस्म गीत",
    "परिवार अध्याय",
    "वेडिंग रील स्टूडियो",
    "वेडिंग लेगेसी एल्बम",
  ],
};
const soundFeatures = {
  en: [
    [
      "High-quality voice",
      "Clearer vocal treatment for phones, speakers and event systems.",
    ],
    [
      "Lossless WAV master",
      "Selected packages include WAV in addition to MP3.",
    ],
    [
      "Pronunciation review",
      "Names and cultural terms are checked before delivery.",
    ],
    [
      "Reel-ready audio",
      "Short songs can be structured for Instagram and wedding edits.",
    ],
  ],
  hi: [
    [
      "उच्च गुणवत्ता आवाज़",
      "मोबाइल, स्पीकर और समारोह के लिए साफ़ व संतुलित आवाज़।",
    ],
    ["लॉसलेस WAV मास्टर", "चयनित पैकेज में MP3 के साथ WAV फ़ाइल।"],
    [
      "उच्चारण समीक्षा",
      "नाम और सांस्कृतिक शब्द डिलीवरी से पहले जाँचे जाते हैं।",
    ],
    ["रील-रेडी ऑडियो", "इंस्टाग्राम और विवाह वीडियो के अनुरूप संरचना।"],
  ],
};
const steps = {
  en: [
    ["01", "Choose", "Select the occasion and service."],
    ["02", "Share", "Tell us the names, story and cultural details."],
    ["03", "Create", "We develop the lyrics, music and voice."],
    ["04", "Review", "Give structured feedback where included."],
    ["05", "Receive", "Get your final song digitally."],
  ],
  hi: [
    ["01", "चुनें", "अवसर और सेवा चुनें।"],
    ["02", "साझा करें", "नाम, कहानी और सांस्कृतिक विवरण दें।"],
    ["03", "रचना", "हम गीत, संगीत और आवाज़ तैयार करते हैं।"],
    ["04", "समीक्षा", "जहाँ शामिल हो, व्यवस्थित प्रतिक्रिया दें।"],
    ["05", "प्राप्त करें", "अंतिम गीत डिजिटल रूप में पाएँ।"],
  ],
};

export default function HomePage() {
  const { language } = useLanguage();
  const t = copy[language];
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-content">
            <div className="eyebrow">{t.eyebrow}</div>
            <h1>
              {t.title.map((x) => (
                <span key={x}>
                  {x}
                  <br />
                </span>
              ))}
            </h1>
            <p className="hero-copy">{t.hero}</p>
            <div className="hero-actions">
              <Link className="button" href="/pricing">
                {t.create}
              </Link>
              <Link className="button button-secondary" href="/samples">
                {t.samples}
              </Link>
              
            </div>
            <div className="language-line">
              Hindi · Kannada · Marwari · Rajasthani · Gujarati · Marathi ·
              Bhojpuri · Maithili · Sanskrit · Prakrit · English
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="record-disc" />
            <div className="sound-bars">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="shell intro">
          <div className="eyebrow">{t.cultureEye}</div>
          <h2>{t.cultureTitle}</h2>
          <p>{t.cultureText}</p>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t.chooseEye}</div>
              <h2>{t.chooseTitle}</h2>
            </div>
            <p>{t.chooseText}</p>
          </div>
          <div className="card-grid">
            {occasions[language].map(([title, description, href]) => (
              <article className="card" key={title as string}>
                <div className="card-kicker">KathaaRaag</div>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link className="card-link" href={href as string}>
                  {t.explore} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section wedding-feature">
        <div className="shell wedding-feature-grid">
          <div>
            <div className="eyebrow">{t.weddingEye}</div>
            <h2>{t.weddingTitle}</h2>
            <p>{t.weddingText}</p>
            <div className="hero-actions">
              <Link className="button" href="/wedding-experiences">
                {t.weddingCta}
              </Link>
              <Link
                className="button button-secondary"
                href="/create-your-song?project=wedding"
              >
                {t.proposal}
              </Link>
            </div>
          </div>
          <div className="wedding-feature-list">
            {weddingServices[language].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t.pricingEye}</div>
              <h2>{t.pricingTitle}</h2>
            </div>
            <Link className="card-link" href="/pricing">
              {t.pricingLink} →
            </Link>
          </div>
          <div className="price-grid">
            {prices[language].map(([name, price, description, items]) => (
              <article className="price-card" key={name as string}>
                <h3>{name}</h3>
                <div className="price">{price}</div>
                <p className="note">{description}</p>
                <ul>
                  {(items as string[]).map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t.soundEye}</div>
              <h2>{t.soundTitle}</h2>
            </div>
            <p>{t.soundText}</p>
          </div>
          <div className="card-grid">
            {soundFeatures[language].map(([title, description]) => (
              <article className="sample-card" key={title}>
                <div className="sample-category">Sound quality</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t.processEye}</div>
              <h2>{t.processTitle}</h2>
            </div>
          </div>
          <div className="steps">
            {steps[language].map(([n, title, description]) => (
              <div className="step" key={n}>
                <div className="step-number">{n}</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="cta">
            <div>
              <div className="eyebrow" style={{ color: "#dfbd83" }}>
                {t.ctaEye}
              </div>
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaText}</p>
            </div>
            <Link className="button" href="/pricing">
              {t.start}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
