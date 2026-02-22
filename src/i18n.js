export const translations = {
  hi: {
    appName: "योजना मित्र",
    tagline: "आपकी भाषा में सरकारी मदद",
    languageTitle: "अपनी भाषा चुनें",
    languageSubtitle: "आगे बढ़ने के लिए हिंदी या अंग्रेज़ी चुनें",
    hindi: "हिंदी",
    english: "English",
    tabs: {
      home: "मुख्य",
      speak: "बोलकर",
      fill: "फॉर्म",
      language: "भाषा",
      about: "जानकारी"
    },
    home: {
      speakBtn: "बोलकर पूछना है",
      fillBtn: "फॉर्म भरकर जांचें"
    },
    greeting:
      "नमस्ते। आप योजना मित्र पर आए हैं। आप बोलकर पूछ सकते हैं या फॉर्म भरकर जांच सकते हैं।",
    intro: "नमस्ते। चलिए, चरण दर चरण देखते हैं।",
    repeatPrefix: "मैं फिर से पूछ रही हूँ।",
    flowQuestions: [
      "आप किस श्रेणी में हैं? किसान, मज़दूर, महिला, विद्यार्थी या अन्य?",
      "आपकी उम्र क्या है?",
      "आपकी वार्षिक आय कितनी है?"
    ],
    flowValidation: {
      invalidAge: "कृपया अपनी सही उम्र संख्या में बताएं।",
      invalidIncome: "कृपया अपनी वार्षिक आय संख्या में बताएं।",
      invalidStatus:
        "कृपया बताएं: बीपीएल, दिव्यांग, विधवा, मज़दूर, किसान या विद्यार्थी में क्या लागू होता है। अगर कुछ नहीं है तो 'नहीं' कहें।"
    },
    speakMode: {
      listening: "सुन रही हूँ...",
      speaking: "बोल रही हूँ...",
      tapMic: "माइक दबाकर बोलें",
      autoListeningOn: "स्वतः सुनना चालू है",
      autoListeningOff: "स्वतः सुनना रुका है",
      startListening: "फिर से सुनना शुरू करें",
      chatTitle: "बातचीत",
      thinking: "कृपया रुकें, मैं सोच रही हूँ...",
      inputLabel: "अपना सवाल लिखें",
      inputPlaceholder: "आप यहाँ लिखकर भी पूछ सकते हैं",
      send: "भेजें",
      sending: "भेज रहा हूँ...",
      schemesTitle: "आपके लिए योजनाएँ"
    },
    fillMode: {
      title: "फॉर्म भरकर जांचें",
      age: "उम्र",
      agePlaceholder: "उम्र लिखें",
      gender: "लिंग",
      income: "वार्षिक आय",
      category: "श्रेणी",
      checkBtn: "योजना जांचें",
      checkingBtn: "जांच रहा हूँ...",
      aiTitle: "एआई सलाह",
      thinking: "उत्तर तैयार हो रहा है...",
      cardsTitle: "योग्य योजना कार्ड",
      incomeOptions: [
        { label: "1 लाख से कम", value: "100000" },
        { label: "1 से 2 लाख", value: "200000" },
        { label: "2 से 5 लाख", value: "500000" },
        { label: "5 लाख से ऊपर", value: "600000" }
      ],
      genderOptions: ["पुरुष", "महिला", "अन्य"],
      categoryOptions: [
        { label: "दिव्यांग", value: "divyang" },
        { label: "बीपीएल", value: "bpl" },
        { label: "मज़दूर", value: "labor" },
        { label: "विधवा", value: "widow" },
        { label: "किसान", value: "farmer" },
        { label: "विद्यार्थी", value: "student" }
      ]
    },
    scheme: {
      benefitLabel: "लाभ",
      eligibilityLabel: "कौन आवेदन कर सकता है",
      explainBtn: "मुझे और समझाएँ",
      listenBtn: "सुनें"
    },
    common: {
      listenBtn: "सुनें",
      stopVoiceBtn: "आवाज़ रोकें"
    },
    ai: {
      explainPrompt: "को बहुत सरल हिंदी में समझाइए।",
      bestPrompt: "मेरे लिए सबसे सही योजनाएँ बताइए।"
    },
    about: {
      title: "इस ऐप के बारे में",
      description:
        "योजना मित्र एक वॉइस-फर्स्ट ऐप है जो सरकारी योजनाओं को सरल भाषा में बताता है।",
      builtByLabel: "यह ऐप बनाया है",
      note:
        "हमारा लक्ष्य ग्रामीण और कम पढ़े-लिखे लोगों को सही योजना आसानी से पहुँचाना है।",
      profileTitle: "मेरी जानकारी",
      profile: {
        nameLabel: "नाम",
        name: "Jyoti",
        ageLabel: "उम्र",
        age: "19 वर्ष",
        schoolLabel: "स्कूल",
        school: "गवर्नमेंट गर्ल्स पॉलीटेक्निक अल्मोरा",
        fatherLabel: "पिता का नाम",
        father: "Harish Singh Bisht",
        motherLabel: "माता का नाम",
        mother: "Khashti Devi",
        educationLabel: "शिक्षा",
        education: "मैं अभी कंप्यूटर साइंस में डिप्लोमा कर रही हूँ।",
        locationLabel: "वर्तमान स्थान",
        location: "अल्मोरा, उत्तराखंड",
        interestsLabel: "रुचियाँ",
        interests:
          "मुझे तकनीक और डिजाइन पसंद है। मुझे उपयोगकर्ता अनुभव बनाना अच्छा लगता है।",
        hobbiesLabel: "शौक",
        hobbies:
          "कोडिंग, तकनीक के बारे में सीखना, और 3D प्रिंटिंग।",
        journeyLabel: "कोडिंग यात्रा",
        journey:
          "मैंने गवर्नमेंट गर्ल्स पॉलीटेक्निक में पढ़ना शुरू किया और वहां से कोडिंग सीखना शुरू हुआ। CodeYogi में सीखने से मेरा कौशल बेहतर हुआ।",
        projectTitle: "प्रोजेक्ट अवलोकन",
        project:
          "यह प्रोजेक्ट एक क्विज़ वेबसाइट प्रोटोटाइप है जो सीखने के लिए बनाया गया है। इसमें प्रश्न, उत्तर और स्कोर दिखाए गए हैं। इससे मुझे वेबसाइट और फॉर्म डिजाइन समझने में मदद मिली।"
      }
    }
  },
  en: {
    appName: "Yojana Mitra",
    tagline: "Government Help In Your Language",
    languageTitle: "Choose Your Language",
    languageSubtitle: "Please select Hindi or English to continue",
    hindi: "Hindi",
    english: "English",
    tabs: {
      home: "Home",
      speak: "Speak Mode",
      fill: "Fill Mode",
      language: "Language",
      about: "About"
    },
    home: {
      speakBtn: "Ask by Voice",
      fillBtn: "Check by Filling Form"
    },
    greeting:
      "Namaste. Welcome to Yojana Mitra. You can ask by voice or check by filling the form.",
    intro: "Namaste. Let us check step by step.",
    repeatPrefix: "I am asking again.",
    flowQuestions: [
      "What is your category? Farmer, labor, woman, student, or other?",
      "What is your age?",
      "What is your annual income?"
    ],
    flowValidation: {
      invalidAge: "Please tell your correct age in numbers.",
      invalidIncome: "Please tell your annual income in numbers.",
      invalidStatus:
        "Please answer with BPL, divyang, widow, labor, farmer, or student. If none apply, say 'no'."
    },
    speakMode: {
      listening: "Listening...",
      speaking: "Speaking...",
      tapMic: "Tap mic and speak",
      autoListeningOn: "Auto listening is on",
      autoListeningOff: "Auto listening is paused",
      startListening: "Start listening again",
      chatTitle: "Conversation",
      thinking: "Please wait, I am thinking...",
      inputLabel: "Type your question",
      inputPlaceholder: "You can type your question here",
      send: "Send",
      sending: "Sending...",
      schemesTitle: "Schemes for you"
    },
    fillMode: {
      title: "Check by Filling Form",
      age: "Age",
      agePlaceholder: "Enter age",
      gender: "Gender",
      income: "Income",
      category: "Category",
      checkBtn: "Check Schemes",
      checkingBtn: "Checking...",
      aiTitle: "AI Advice",
      thinking: "Preparing your answer...",
      cardsTitle: "Eligible Scheme Cards",
      incomeOptions: [
        { label: "Below 1 lakh", value: "100000" },
        { label: "1-2 lakh", value: "200000" },
        { label: "2-5 lakh", value: "500000" },
        { label: "Above 5 lakh", value: "600000" }
      ],
      genderOptions: ["Male", "Female", "Other"],
      categoryOptions: [
        { label: "Divyang", value: "divyang" },
        { label: "BPL", value: "bpl" },
        { label: "Labor", value: "labor" },
        { label: "Widow", value: "widow" },
        { label: "Farmer", value: "farmer" },
        { label: "Student", value: "student" }
      ]
    },
    scheme: {
      benefitLabel: "Benefits",
      eligibilityLabel: "Who can apply",
      explainBtn: "Explain More",
      listenBtn: "Listen"
    },
    common: {
      listenBtn: "Listen",
      stopVoiceBtn: "Stop Voice"
    },
    ai: {
      explainPrompt: "in very simple English.",
      bestPrompt: "Tell me the best schemes for me"
    },
    about: {
      title: "About This App",
      description:
        "Yojana Mitra is a voice-first app built to explain government schemes in very simple language.",
      builtByLabel: "Built by",
      note:
        "Our goal is to help rural and low-literacy users quickly find relevant government support.",
      profileTitle: "My Information",
      profile: {
        nameLabel: "Name",
        name: "Jyoti",
        ageLabel: "Age",
        age: "19 year old",
        schoolLabel: "School",
        school: "Government Girls Polytechnic Almora",
        fatherLabel: "My Father Name",
        father: "Harish Singh Bisht",
        motherLabel: "My Mother Name",
        mother: "Khashti Devi",
        educationLabel: "My Education",
        education: "I am currently pursuing Diploma in Computer Science.",
        locationLabel: "My Currently Location",
        location: "Almora, Uttarakhand",
        interestsLabel: "Interests",
        interests:
          "I have been interested in technology since childhood. I find joy in the design side of technology. Crafting user experiences and exploring the aesthetic appeal of digital interfaces is something I am passionate about.",
        hobbiesLabel: "Hobbies",
        hobbies:
          "Coding, learning about technology, and 3D printing.",
        journeyLabel: "Journey to Coding",
        journey:
          "My journey into coding started when I took admission in Government Girls Polytechnic. There, I began learning technology and developing my technical skills. After joining CodeYogi, I improved my skills further and gained more confidence in coding.",
        projectTitle: "Project Overview",
        project:
          "This project is a Rapid Fire Quiz Website prototype created for learning and demonstration purposes. The project shows how quiz questionnaires and scoring systems can be designed. Users can enter answers to questions, scores, and leaderboard information. It is built using HTML, CSS, and basic JavaScript. This project helped me understand real-world website structure and form design."
      }
    }
  }
};
