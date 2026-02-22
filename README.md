# Yojana Mitra - Aapki Bhasha Mein Sarkari Yojana

Mobile-first React app for rural users to understand Indian government schemes with voice-first flow.

## Run

```bash
npm install
npm run dev
```

Optional Gemini key:

```bash
cp .env.example .env
```

Set `VITE_GEMINI_API_KEY` in `.env`.

## Main features

- Hindi-first UI with large touch targets
- Home: `Bolkar Poochna Hai` + `Form Bhar Kar Check Karein`
- Speak mode with mic, wave animation, chat bubbles, and `🔊 Sunen`
- Auto text-to-speech for AI messages
- 10-second silence repeat for pending questions
- Fill mode form and eligible scheme cards
- Smart filter logic:
  - `Age > 60` => pension
  - `Income < 2 lakh` => low-income/BPL schemes
  - `Labor` => e-Shram + Shram Yogi
  - `Divyang` => disability support
  - `Widow` => widow pension
- Gemini integration placeholder with fallback response

## Key files

- `src/App.jsx` - app flow, TTS, question flow, silence repeat, mode switching
- `src/components/SpeakMode.jsx` - voice UI, mic capture, chat
- `src/components/FillMode.jsx` - form flow
- `src/components/SchemeCard.jsx` - scheme cards
- `src/services/gemini.js` - Gemini API call + fallback
- `src/utils/filterSchemes.js` - scheme eligibility logic
- `src/styles.css` - mobile-first theme and accessibility-oriented styling
