import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, House, Info, Languages, Mic } from "lucide-react";
import AppHeader from "./components/AppHeader";
import FillMode from "./components/FillMode";
import HomeScreen from "./components/HomeScreen";
import LanguageScreen from "./components/LanguageScreen";
import AboutScreen from "./components/AboutScreen";
import SpeakMode from "./components/SpeakMode";
import { schemes } from "./data/schemes";
import { translations } from "./i18n";
import { askGeminiForSchemes } from "./services/gemini";
import { filterSchemes } from "./utils/filterSchemes";

const parseNumber = (text) => {
  const numeric = text.match(/\d+/)?.[0];
  return numeric ? Number(numeric) : 0;
};

const STEP = {
  CATEGORY: 0,
  AGE: 1,
  INCOME: 2,
  COMPLETE: 3
};

const stripMarkdownForSpeech = (text) =>
  String(text || "")
    .replace(/^\s*[*_-]{3,}\s*$/gm, " ")
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/~~(.+?)~~/g, "$1")
    .replace(/[>*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const getSchemeName = (scheme, language) => {
  const suffix = language === "hi" ? "hi" : "en";
  return scheme[`name_${suffix}`] || scheme.name || "";
};

const sanitizeForMatch = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const GREETING_HINTS = [
  "नमस्ते",
  "नमस्कार",
  "hello",
  "hi",
  "hey",
  "good morning",
  "good evening"
];

const stripGreetingPrefix = (text) => {
  const cleaned = sanitizeForMatch(text);
  if (!cleaned) {
    return "";
  }

  let output = cleaned;
  let changed = true;

  while (changed) {
    changed = false;
    for (const hint of GREETING_HINTS) {
      const normalizedHint = sanitizeForMatch(hint);
      if (!normalizedHint) {
        continue;
      }
      if (output.startsWith(`${normalizedHint} `)) {
        output = output.slice(normalizedHint.length).trim();
        changed = true;
      } else if (output === normalizedHint) {
        output = "";
        changed = true;
      }
    }
  }

  return output;
};

const isGreetingOnly = (text) => {
  const stripped = stripGreetingPrefix(text);
  return stripped.length === 0;
};

const findMatchingScheme = (text) => {
  const query = sanitizeForMatch(text);
  if (!query) {
    return null;
  }

  return (
    schemes.find((scheme) => {
      const terms = [
        scheme.name_en,
        scheme.name_hi,
        scheme.id,
        ...(scheme.tags || [])
      ]
        .map(sanitizeForMatch)
        .filter(Boolean);

      return terms.some((term) => query.includes(term) || term.includes(query));
    }) || null
  );
};

const looksLikeInfoQuestion = (text) => {
  const query = sanitizeForMatch(text);
  const hints = [
    "yojana",
    "scheme",
    "scholarship",
    "nsp",
    "portal",
    "about",
    "jankari",
    "जानकारी",
    "बारे",
    "बताओ",
    "explain",
    "details",
    "लाभ",
    "दस्तावेज"
  ];
  return hints.some((hint) => query.includes(sanitizeForMatch(hint)));
};

const FEMALE_HINTS = [
  "female",
  "woman",
  "heera",
  "swara",
  "kalpana",
  "priya",
  "sushma",
  "zira",
  "neerja"
];

const getPreferredVoice = (voices, language) => {
  if (!voices.length) {
    return null;
  }

  const targetLangPrefix = language === "hi" ? "hi" : "en";
  const byLanguage = voices.filter((voice) =>
    String(voice.lang || "").toLowerCase().startsWith(targetLangPrefix)
  );
  const pool = byLanguage.length > 0 ? byLanguage : voices;

  const femaleVoice = pool.find((voice) => {
    const voiceName = String(voice.name || "").toLowerCase();
    return FEMALE_HINTS.some((hint) => voiceName.includes(hint));
  });

  return femaleVoice || pool[0] || null;
};

const detectStatuses = (text) => {
  const lower = text.toLowerCase();
  const statuses = [];

  if (lower.includes("bpl")) {
    statuses.push("bpl");
  }
  if (lower.includes("बीपीएल")) {
    statuses.push("bpl");
  }
  if (lower.includes("divyang") || lower.includes("disabled") || lower.includes("disability")) {
    statuses.push("divyang");
  }
  if (lower.includes("दिव्यांग")) {
    statuses.push("divyang");
  }
  if (lower.includes("widow") || lower.includes("vidhwa")) {
    statuses.push("widow");
  }
  if (lower.includes("विधवा")) {
    statuses.push("widow");
  }
  if (lower.includes("mazdoor") || lower.includes("labor") || lower.includes("worker")) {
    statuses.push("labor");
  }
  if (lower.includes("मज़दूर") || lower.includes("मजदूर")) {
    statuses.push("labor");
  }
  if (lower.includes("kisan") || lower.includes("farmer")) {
    statuses.push("farmer");
  }
  if (lower.includes("किसान")) {
    statuses.push("farmer");
  }
  if (lower.includes("student")) {
    statuses.push("student");
  }
  if (lower.includes("विद्यार्थी") || lower.includes("छात्र")) {
    statuses.push("student");
  }

  return statuses;
};

const getEmptyProfile = () => ({
  category: "",
  age: "",
  income: "",
  statuses: []
});

export default function App() {
  const [language, setLanguage] = useState("");
  const [mode, setMode] = useState("language");
  const [isListening, setIsListening] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [profile, setProfile] = useState(getEmptyProfile());
  const [flowStep, setFlowStep] = useState(0);
  const [schemeResults, setSchemeResults] = useState([]);
  const [fillSummary, setFillSummary] = useState("");
  const [awaitingAnswer, setAwaitingAnswer] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechCooldownUntil, setSpeechCooldownUntil] = useState(0);
  const [ttsVoices, setTtsVoices] = useState([]);

  const speechRef = useRef(window.speechSynthesis);
  const silenceTimerRef = useRef(null);
  const listenResumeTimerRef = useRef(null);
  const speechCooldownRef = useRef(0);
  const modeRef = useRef(mode);
  const isHandlingInputRef = useRef(false);
  const lastUserInputRef = useRef({ text: "", at: 0 });

  const t = translations[language || "hi"];
  const flowQuestions = t.flowQuestions;
  const builderName =
    import.meta.env.VITE_APP_BUILDER_NAME || "jyoti";

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const stopEverything = () => {
      setIsListening(false);
      setIsSpeaking(false);
      setIsThinking(false);
      setAwaitingAnswer(false);
      speechCooldownRef.current = 0;
      setSpeechCooldownUntil(0);
      if (speechRef.current) {
        speechRef.current.cancel();
      }
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }
      if (listenResumeTimerRef.current) {
        clearTimeout(listenResumeTimerRef.current);
      }
    };

    window.addEventListener("beforeunload", stopEverything);
    window.addEventListener("pagehide", stopEverything);

    return () => {
      window.removeEventListener("beforeunload", stopEverything);
      window.removeEventListener("pagehide", stopEverything);
      stopEverything();
    };
  }, []);

  const requestListeningStart = useCallback(() => {
    const wait = Math.max(0, speechCooldownRef.current - Date.now());
    if (listenResumeTimerRef.current) {
      clearTimeout(listenResumeTimerRef.current);
    }
    listenResumeTimerRef.current = setTimeout(() => {
      if (modeRef.current === "speak" && !isSpeaking) {
        setIsListening(true);
      }
    }, wait);
  }, [isSpeaking]);

  const handleToggleListening = useCallback(
    (nextState) => {
      if (!nextState) {
        if (listenResumeTimerRef.current) {
          clearTimeout(listenResumeTimerRef.current);
        }
        setIsListening(false);
        return;
      }

      requestListeningStart();
    },
    [requestListeningStart]
  );

  useEffect(() => {
    if (!speechRef.current) {
      return undefined;
    }

    const synth = speechRef.current;
    const loadVoices = () => {
      const voices = synth.getVoices();
      if (voices.length > 0) {
        setTtsVoices(voices);
      }
    };

    loadVoices();
    synth.addEventListener("voiceschanged", loadVoices);
    return () => {
      synth.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  useEffect(() => {
    if (isListening && speechRef.current) {
      speechRef.current.cancel();
      setIsSpeaking(false);
    }
  }, [isListening]);

  const speakText = useCallback(
    (text, onEnd) => {
      const cleanText = stripMarkdownForSpeech(text);

      if (!cleanText) {
        if (onEnd) {
          onEnd();
        }
        return;
      }

      const synth = speechRef.current;
      if (!synth) {
        if (onEnd) {
          onEnd();
        }
        return;
      }

      // Speaking and listening should not run together.
      setIsListening(false);
      setIsSpeaking(true);
      if (listenResumeTimerRef.current) {
        clearTimeout(listenResumeTimerRef.current);
      }
      speechCooldownRef.current = Date.now() + 600;
      setSpeechCooldownUntil(speechCooldownRef.current);
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
      const selectedVoice = getPreferredVoice(ttsVoices, language);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || utterance.lang;
      }
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.onend = () => {
        setIsSpeaking(false);
        speechCooldownRef.current = Date.now() + 1200;
        setSpeechCooldownUntil(speechCooldownRef.current);
        if (onEnd) {
          onEnd();
        }
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        speechCooldownRef.current = Date.now() + 1200;
        setSpeechCooldownUntil(speechCooldownRef.current);
        if (onEnd) {
          onEnd();
        }
      };
      synth.speak(utterance);
    },
    [language, ttsVoices]
  );

  const stopVoice = useCallback(() => {
    if (speechRef.current) {
      speechRef.current.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const addAIMessage = useCallback(
    (text, expectsAnswer = false) => {
      setChatMessages((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), role: "ai", text }
      ]);
      setIsListening(false);
      speakText(text, () => {
        if (expectsAnswer && modeRef.current === "speak") {
          requestListeningStart();
        }
      });
      setAwaitingAnswer(expectsAnswer);
    },
    [requestListeningStart, speakText]
  );

  const resetSilenceTimer = useCallback(
    (questionText) => {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }

      silenceTimerRef.current = setTimeout(() => {
        if (mode !== "speak" || !awaitingAnswer) {
          return;
        }
        const repeat = `${t.repeatPrefix} ${questionText}`;
        addAIMessage(repeat, true);
      }, 10000);
    },
    [addAIMessage, awaitingAnswer, mode, t.repeatPrefix]
  );

  useEffect(() => {
    if (language && mode === "home") {
      speakText(t.greeting);
    }
  }, [language, mode, speakText, t.greeting]);

  useEffect(() => {
    if (mode !== "speak" || !language) {
      return;
    }

    if (chatMessages.length === 0) {
      addAIMessage(t.intro);
      addAIMessage(flowQuestions[0], true);
      setFlowStep(0);
    }
  }, [addAIMessage, chatMessages.length, flowQuestions, language, mode, t.intro]);

  useEffect(() => {
    if (mode !== "speak" || !awaitingAnswer) {
      return undefined;
    }

    const lastAI = [...chatMessages].reverse().find((msg) => msg.role === "ai");
    if (!lastAI) {
      return undefined;
    }

    resetSilenceTimer(lastAI.text);
    return () => {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }
    };
  }, [awaitingAnswer, chatMessages, mode, resetSilenceTimer]);

  const processFlow = async (text) => {
    const coreInput = stripGreetingPrefix(text) || text;
    const lower = coreInput.toLowerCase();
    let nextProfile = { ...profile };

    if (flowStep === STEP.CATEGORY && isGreetingOnly(text)) {
      addAIMessage(flowQuestions[0], true);
      return;
    }

    const directScheme = findMatchingScheme(coreInput);
    const directInfoQuery = looksLikeInfoQuestion(coreInput);
    const canUseDirectInfo = Boolean(directScheme) || flowStep >= STEP.COMPLETE;

    if (canUseDirectInfo && (directScheme || directInfoQuery)) {
      const mergedStatuses = Array.from(
        new Set([
          ...(nextProfile.statuses || []),
          ...detectStatuses(lower),
          ...detectStatuses(String(nextProfile.category || ""))
        ])
      );
      nextProfile = { ...nextProfile, statuses: mergedStatuses };
      setProfile(nextProfile);
      setFlowStep(STEP.COMPLETE);
      setAwaitingAnswer(false);

      const targetedSchemes = directScheme
        ? [directScheme]
        : filterSchemes(nextProfile);

      setSchemeResults(targetedSchemes);
      setIsThinking(true);
      try {
        const aiSummary = await askGeminiForSchemes({
          profile: nextProfile,
          eligibleSchemes: targetedSchemes,
          userQuestion: coreInput,
          language
        });
        addAIMessage(aiSummary, false);
      } finally {
        setIsThinking(false);
      }
      return;
    }

    if (flowStep === STEP.CATEGORY) {
      nextProfile = { ...nextProfile, category: lower };
      setFlowStep(STEP.AGE);
      setProfile(nextProfile);
      addAIMessage(flowQuestions[1], true);
      return;
    }

    if (flowStep === STEP.AGE) {
      const age = parseNumber(text);
      if (!age || age <= 0 || age > 120) {
        addAIMessage(t.flowValidation.invalidAge, true);
        return;
      }
      nextProfile = { ...nextProfile, age };
      setFlowStep(STEP.INCOME);
      setProfile(nextProfile);
      addAIMessage(flowQuestions[2], true);
      return;
    }

    if (flowStep === STEP.INCOME) {
      const income = parseNumber(text);
      if (!income || income <= 0) {
        addAIMessage(t.flowValidation.invalidIncome, true);
        return;
      }
      const statuses = Array.from(
        new Set([
          ...(nextProfile.statuses || []),
          ...detectStatuses(String(nextProfile.category || ""))
        ])
      );
      nextProfile = { ...nextProfile, income, statuses };
      setProfile(nextProfile);
      setFlowStep(STEP.COMPLETE);
      setAwaitingAnswer(false);

      const eligible = filterSchemes(nextProfile);
      setSchemeResults(eligible);
      setIsThinking(true);
      try {
        const aiSummary = await askGeminiForSchemes({
          profile: nextProfile,
          eligibleSchemes: eligible,
          userQuestion: coreInput,
          language
        });
        addAIMessage(aiSummary);
      } finally {
        setIsThinking(false);
      }
      return;
    }

    const statuses = Array.from(
      new Set([
        ...detectStatuses(lower),
        ...detectStatuses(String(nextProfile.category || ""))
      ])
    );

    nextProfile = { ...nextProfile, statuses };
    setProfile(nextProfile);
    setFlowStep(STEP.COMPLETE);
    setAwaitingAnswer(false);

    const eligible = filterSchemes(nextProfile);
    setSchemeResults(eligible);
    setIsThinking(true);
    try {
      const aiSummary = await askGeminiForSchemes({
        profile: nextProfile,
        eligibleSchemes: eligible,
        userQuestion: coreInput,
        language
      });
      addAIMessage(aiSummary);
    } finally {
      setIsThinking(false);
    }
  };

  const onSendText = async (text) => {
    const normalizedText = text.trim();
    if (!normalizedText) {
      return;
    }

    if (isHandlingInputRef.current) {
      return;
    }

    const now = Date.now();
    const last = lastUserInputRef.current;
    if (
      normalizedText.toLowerCase() === last.text.toLowerCase() &&
      now - last.at < 1500
    ) {
      return;
    }
    lastUserInputRef.current = { text: normalizedText, at: now };
    isHandlingInputRef.current = true;

    setAwaitingAnswer(false);
    setIsListening(false);
    setChatMessages((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), role: "user", text: normalizedText }
    ]);

    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
    }
    if (listenResumeTimerRef.current) {
      clearTimeout(listenResumeTimerRef.current);
    }

    try {
      await processFlow(normalizedText);
    } finally {
      isHandlingInputRef.current = false;
    }
  };

  const onExplainScheme = async (scheme) => {
    const name = getSchemeName(scheme, language);
    const userQuestion =
      language === "hi"
        ? `${name} ${t.ai.explainPrompt}`
        : `Explain ${name} ${t.ai.explainPrompt}`;

    setIsThinking(true);
    try {
      const summary = await askGeminiForSchemes({
        profile,
        eligibleSchemes: [scheme],
        userQuestion,
        language
      });

      if (mode === "speak") {
        addAIMessage(summary);
      } else {
        setFillSummary(summary);
        speakText(summary);
      }
    } finally {
      setIsThinking(false);
    }
  };

  const onSubmitFillProfile = async (formProfile) => {
    const eligible = filterSchemes(formProfile);
    setSchemeResults(eligible);
    setProfile(formProfile);

    setIsThinking(true);
    try {
      const summary = await askGeminiForSchemes({
        profile: formProfile,
        eligibleSchemes: eligible,
        userQuestion: t.ai.bestPrompt,
        language
      });
      setFillSummary(summary);
      speakText(summary);
    } finally {
      setIsThinking(false);
    }
  };

  const resetJourney = () => {
    setFlowStep(0);
    setProfile(getEmptyProfile());
    setChatMessages([]);
    setSchemeResults([]);
    setFillSummary("");
    setIsListening(false);
    setIsSpeaking(false);
    setAwaitingAnswer(false);
    setIsThinking(false);
    speechCooldownRef.current = 0;
    setSpeechCooldownUntil(0);
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
    }
    if (listenResumeTimerRef.current) {
      clearTimeout(listenResumeTimerRef.current);
    }
  };

  const moveToSpeak = () => {
    setMode("speak");
    resetJourney();
  };

  const moveToFill = () => {
    setMode("fill");
    setSchemeResults([]);
    setFillSummary("");
    setIsListening(false);
    setIsSpeaking(false);
    setIsThinking(false);
    speechCooldownRef.current = 0;
    setSpeechCooldownUntil(0);
  };

  const moveToHome = () => {
    setMode("home");
    setIsListening(false);
    setIsSpeaking(false);
    setIsThinking(false);
    speechCooldownRef.current = 0;
    setSpeechCooldownUntil(0);
  };

  const moveToLanguage = () => {
    setMode("language");
    setIsListening(false);
    setIsSpeaking(false);
    setIsThinking(false);
    speechCooldownRef.current = 0;
    setSpeechCooldownUntil(0);
  };

  const moveToAbout = () => {
    setMode("about");
    setIsListening(false);
    setIsSpeaking(false);
    setIsThinking(false);
  };

  const onSelectLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    setMode("home");
    resetJourney();
  };

  return (
    <main className="app-shell">
      <AppHeader t={t} />

      {language && (
        <nav className="top-tabs">
          <button
            type="button"
            className={mode === "home" ? "tab active" : "tab"}
            onClick={moveToHome}
          >
            <span className="tab-content">
              <House size={15} />
              {t.tabs.home}
            </span>
          </button>
          <button
            type="button"
            className={mode === "speak" ? "tab active" : "tab"}
            onClick={moveToSpeak}
          >
            <span className="tab-content">
              <Mic size={15} />
              {t.tabs.speak}
            </span>
          </button>
          <button
            type="button"
            className={mode === "fill" ? "tab active" : "tab"}
            onClick={moveToFill}
          >
            <span className="tab-content">
              <FileText size={15} />
              {t.tabs.fill}
            </span>
          </button>
          <button
            type="button"
            className={mode === "language" ? "tab active" : "tab"}
            onClick={moveToLanguage}
          >
            <span className="tab-content">
              <Languages size={15} />
              {t.tabs.language}
            </span>
          </button>
          <button
            type="button"
            className={mode === "about" ? "tab active" : "tab"}
            onClick={moveToAbout}
          >
            <span className="tab-content">
              <Info size={15} />
              {t.tabs.about}
            </span>
          </button>
        </nav>
      )}

      {(!language || mode === "language") && (
        <LanguageScreen
          onSelectLanguage={onSelectLanguage}
          t={t}
        />
      )}

      {language && mode === "home" && (
        <HomeScreen
          onSpeakMode={moveToSpeak}
          onFillMode={moveToFill}
          t={t}
        />
      )}

      {language && mode === "speak" && (
        <SpeakMode
          chatMessages={chatMessages}
          isListening={isListening}
          isSpeaking={isSpeaking}
          isThinking={isThinking}
          speechCooldownUntil={speechCooldownUntil}
          onToggleMic={handleToggleListening}
          onSendText={onSendText}
          onListenText={speakText}
          onStopVoice={stopVoice}
          schemeResults={schemeResults}
          onExplainScheme={onExplainScheme}
          t={t}
          language={language}
        />
      )}

      {language && mode === "fill" && (
        <FillMode
          onSubmitProfile={onSubmitFillProfile}
          schemeResults={schemeResults}
          summary={fillSummary}
          isThinking={isThinking}
          onListenText={speakText}
          onExplainScheme={onExplainScheme}
          t={t}
          language={language}
        />
      )}

      {language && mode === "about" && (
        <AboutScreen
          t={t}
          builderName={builderName}
        />
      )}
    </main>
  );
}
