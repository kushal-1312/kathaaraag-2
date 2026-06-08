"use client";

import { Suspense, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { useRouter, useSearchParams } from "next/navigation";

function CreateSongContent() {
  const { language } = useLanguage();
  const hi = language === "hi";
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedPackage = searchParams.get("package");
  const selectedPrice = searchParams.get("price");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("");
  const [story, setStory] = useState("");

  async function handleProceedToPayment() {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (phone.length !== 10) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    if (!occasion) {
      alert("Please select an occasion");
      return;
    }

    if (!preferredLanguage.trim()) {
      alert("Please enter preferred language");
      return;
    }

    if (!story.trim()) {
      alert("Please enter your story/details");
      return;
    }

    const response = await fetch("/api/orders/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customer_name: name,
        phone,
        occasion,
        language: preferredLanguage,
        story,
        package_name: selectedPackage,
        amount: Number((selectedPrice || "").replace("₹", "").replace(",", "")),
      }),
    });

    if (!response.ok) {
      alert("Failed to save order");
      return;
    }

    const order = await response.json();

    router.push(
      `/payment?orderId=${order.id}&package=${encodeURIComponent(
        selectedPackage || "",
      )}&price=${encodeURIComponent(selectedPrice || "")}`,
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <div className="eyebrow">
            {hi ? "अपना गीत बनवाएँ" : "Create your song"}
          </div>
          <h1>{hi ? "हमें अवसर बताइए।" : "Tell us the occasion."}</h1>
          <p>
            {hi
              ? "कहानी, भाषा और तारीख साझा करें। हम उचित पैकेज चुनने में सहायता करेंगे।"
              : "Share the story, language and date. We will help you choose the most suitable package."}
          </p>
          <div className="hero-actions">
            <a
              className="button"
              href="https://wa.me/919341636400"
              target="_blank"
              rel="noopener noreferrer"
            >
              {hi ? "WhatsApp पर संपर्क करें" : "WhatsApp Kamalesh"}
            </a>
            <a className="button button-secondary" href="tel:+919341636400">
              +91 93416 36400
            </a>
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="shell">
          <form className="form-card">
            <div
              style={{
                background: "#FFF7E8",
                padding: "16px",
                borderRadius: "12px",
                marginBottom: "20px",
              }}
            >
              <h3>Selected Package: {selectedPackage}</h3>

              <p>Price: {selectedPrice}</p>
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">
                  {hi ? "आपका नाम" : "Your name"}{" "}
                  <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="phone">
                  {hi ? "फोन / WhatsApp" : "Phone / WhatsApp"}{" "}
                  <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  id="phone"
                  required
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="date">
                  {hi ? "कब तक चाहिए" : "Required by"}
                </label>
                <input id="date" type="date" />
              </div>
              <div className="field">
                <label htmlFor="occasion">
                  {hi ? "अवसर" : "Occasion"}{" "}
                  <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  id="occasion"
                  required
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                >
                  <option value="">{hi ? "चुनें" : "Select"}</option>
                  <option>
                    {hi
                      ? "जन्मदिन / वर्षगाँठ / व्यक्तिगत उपहार"
                      : "Birthday / Anniversary / Personal Gift"}
                  </option>
                  <option>
                    {hi
                      ? "विवाह — मिनी मोमेंट / रील"
                      : "Wedding — Mini Moment / Reel"}
                  </option>
                  <option>
                    {hi ? "विवाह — रस्म गीत" : "Wedding — Ritual Song"}
                  </option>
                  <option>
                    {hi
                      ? "विवाह — पूर्ण पैकेज / रील"
                      : "Wedding — Complete Package / Reels"}
                  </option>
                  <option>{hi ? "जैन अवसर" : "Jain Occasion"}</option>
                  <option>{hi ? "हिंदू भक्ति" : "Hindu Devotional"}</option>
                  <option>
                    {hi ? "कॉर्पोरेट / संस्थागत" : "Corporate / Institutional"}
                  </option>
                  <option>{hi ? "वॉइस नैरेशन" : "Voice Narration"}</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="language">
                  {hi ? "पसंदीदा भाषा" : "Preferred language"}{" "}
                  <span style={{ color: "red" }}>*</span>
                </label>
                <input
                  id="language"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  placeholder={
                    hi ? "हिंदी, कन्नड़, गुजराती…" : "Hindi, Kannada, Gujarati…"
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="voice">
                  {hi ? "पसंदीदा आवाज़" : "Preferred voice"}
                </label>
                <select id="voice">
                  <option>
                    {hi ? "चुनने में सहायता चाहिए" : "Help me choose"}
                  </option>
                  <option>{hi ? "पुरुष आवाज़" : "Male voice"}</option>
                  <option>{hi ? "महिला आवाज़" : "Female voice"}</option>
                  <option>{hi ? "डुएट" : "Duet"}</option>
                  <option>{hi ? "कोरस" : "Chorus"}</option>
                  <option>
                    {hi
                      ? "मानवीय गायक — आवश्यकतानुसार प्रस्ताव"
                      : "Human vocalist — custom quotation"}
                  </option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="delivery">
                  {hi ? "डिलीवरी प्रारूप" : "Preferred delivery format"}
                </label>
                <select id="delivery">
                  <option>MP3</option>
                  <option>MP3 + WAV</option>
                  <option>MP3 + WAV + Lyrics PDF</option>
                  <option>{hi ? "रील-रेडी ऑडियो" : "Reel-ready audio"}</option>
                  <option>
                    {hi ? "चुनने में सहायता चाहिए" : "Help me choose"}
                  </option>
                </select>
              </div>
              <div className="field field-full">
                <label htmlFor="story">
                  {hi
                    ? "कहानी और महत्वपूर्ण विवरण"
                    : "Tell us the story and important details"}{" "}
                  <span style={{ color: "red" }}>*</span>
                </label>
                <textarea
                  id="story"
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  required
                  placeholder={
                    hi
                      ? "नाम, रिश्ते, यादें, रस्म, सांस्कृतिक विवरण, उच्चारण और अपेक्षित भाव"
                      : "Names, relationships, memories, ritual, cultural details, pronunciation and desired emotion"
                  }
                />
              </div>
              <div className="field field-full">
                <button
                  className="button"
                  type="button"
                  onClick={handleProceedToPayment}
                >
                  {hi ? "भुगतान करें" : "Proceed to Payment"}
                </button>
                <p className="note">
                  {hi
                    ? "विस्तृत जानकारी साझा करने के लिए WhatsApp या इस फॉर्म का उपयोग करें। कार्य समय सुबह 10 बजे से शाम 6 बजे तक है।"
                    : "Use WhatsApp or this form to share the details. Working hours are 10:00 AM to 6:00 PM."}
                </p>
              </div>
            </div>
          </form>
          <div className="contact-strip">
            <a href="tel:+919341636400">
              <strong>{hi ? "कॉल करें" : "Call"}</strong>
              <br />
              +91 93416 36400
            </a>
            <a
              href="https://wa.me/919341636400"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>WhatsApp</strong>
              <br />
              {hi ? "कमलेश दुमावत" : "Kamalesh Dumawat"}
            </a>
            <div>
              <strong>{hi ? "कंपनी" : "Company"}</strong>
              <br />
              Ma Lalita Kalyani Music Company
              <br />
              {hi ? "बैंगलोर" : "Bangalore"}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default function CreateSongPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CreateSongContent />
    </Suspense>
  );
}
