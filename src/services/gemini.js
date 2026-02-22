const MODEL_CANDIDATES = [
  import.meta.env.VITE_GEMINI_MODEL,
  "gemini-2.5-flash",
  "gemini-2.0-flash"
].filter(Boolean);

const getByLanguage = (scheme, language, key) => {
  const suffix = language === "hi" ? "hi" : "en";
  return scheme[`${key}_${suffix}`] || scheme[key] || "";
};

const buildPrompt = ({ profile, eligibleSchemes, userQuestion = "", language }) => {
  const schemeList = eligibleSchemes
    .map(
      (s, i) =>
        `${i + 1}. ${getByLanguage(s, language, "name")} - ${getByLanguage(s, language, "benefit")}`
    )
    .join("\n");

  if (language === "hi") {
    return `
आप एक मददगार एआई हैं। हिंदी बहुत सरल रखें।
नियम:
1) छोटे वाक्य लिखें।
2) कठिन या तकनीकी शब्द न लिखें।
3) जवाब 8 से 10 पंक्तियों में रखें।
4) हर जवाब में साफ बताएं: लाभ, कौन आवेदन कर सकता है, ज़रूरी दस्तावेज।
5) जानकारी कम हो तो सवाल पूछें: उम्र, वार्षिक आय, बीपीएल, दिव्यांग, मज़दूर, किसान या विद्यार्थी।

उपयोगकर्ता प्रोफाइल:
उम्र: ${profile.age || "नहीं बताया"}
आय: ${profile.income || "नहीं बताया"}
स्थिति: ${(profile.statuses || []).join(", ") || "नहीं बताया"}

संबंधित योजनाएँ:
${schemeList || "कोई योजना नहीं मिली"}

उपयोगकर्ता का सवाल:
${userQuestion || "मेरे लिए योजना समझाइए"}
`;
  }

  return `
You are a helper AI. Use very simple English.
Rules:
1) Use short sentences.
2) Avoid technical words.
3) Keep response within 8 to 10 lines.
4) Explain clearly: benefits, who can apply, required documents.
5) If data is missing, ask follow-up questions: age, annual income, BPL, divyang, labor, farmer, or student status.

User profile:
Age: ${profile.age || "Not provided"}
Income: ${profile.income || "Not provided"}
Status: ${(profile.statuses || []).join(", ") || "Not provided"}

Relevant schemes:
${schemeList || "No schemes found"}

User question:
${userQuestion || "Please explain my best schemes"}
`;
};

const fallbackAdvice = ({ eligibleSchemes, language }) => {
  const top = eligibleSchemes
    .slice(0, 3)
    .map((s) => `- ${getByLanguage(s, language, "name")}`)
    .join("\n");

  if (language === "hi") {
    return [
      "आपके लिए कुछ योजनाएँ मिल रही हैं।",
      top || "- PM Awas Yojana",
      "लाभ: घर, इलाज या पेंशन जैसी मदद मिल सकती है।",
      "कौन आवेदन कर सकता है: कम आय, बीपीएल, मज़दूर, किसान, विद्यार्थी, दिव्यांग या विधवा समूह।",
      "ज़रूरी दस्तावेज: आधार, आय प्रमाण, बैंक पासबुक, मोबाइल नंबर।",
      "कुछ योजनाओं में श्रेणी प्रमाण पत्र भी लगता है।",
      "सही योजना चुनने के लिए उम्र और आय सही बताएं।"
    ].join("\n");
  }

  return [
    "You may be eligible for these schemes.",
    top || "- PM Awas Yojana",
    "Benefits: You can get support for home, health, or pension.",
    "Who can apply: Low income, BPL, labor, farmer, student, divyang, or widow groups.",
    "Required documents: Aadhaar, income proof, bank passbook, mobile number.",
    "Some schemes also need category proof or certificate.",
    "Share correct age and income for better matching."
  ].join("\n");
};

const trimLines = (text, maxLines = 10) => {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return lines.slice(0, maxLines).join("\n");
};

export const askGeminiForSchemes = async ({
  profile,
  eligibleSchemes,
  userQuestion,
  language = "hi"
}) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    return fallbackAdvice({ eligibleSchemes, language });
  }

  const prompt = buildPrompt({ profile, eligibleSchemes, userQuestion, language });

  try {
    let lastError = null;
    let text = "";

    for (const model of MODEL_CANDIDATES) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }]
            }
          ]
        })
      });

      if (!response.ok) {
        let errorPayload = "";
        try {
          errorPayload = await response.text();
        } catch {
          errorPayload = "";
        }

        const message = `Gemini request failed: ${response.status} ${response.statusText} (${model}) ${errorPayload}`;
        lastError = new Error(message);

        // Try next model if current model is unavailable.
        if (response.status === 404) {
          continue;
        }

        throw lastError;
      }

      const data = await response.json();
      text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      if (text) {
        break;
      }
    }

    if (!text) {
      if (lastError) {
        throw lastError;
      }
      return fallbackAdvice({ eligibleSchemes, language });
    }

    return trimLines(text, 10);
  } catch (error) {
    console.error("Gemini fallback:", error);
    return fallbackAdvice({ eligibleSchemes, language });
  }
};
