<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/sparkles.svg" width="60" alt="Sparkles Icon" />
  <h1 align="center">mnmeo ⚡️</h1>
  <p align="center">
    <strong>A high-energy, gamified Neo-Brutalist Vocabulary Builder powered by Spaced Repetition (SM-2).</strong>
  </p>

  <p align="center">
    <a href="#features">Features</a> •
    <a href="#design-system">Design</a> •
    <a href="#spaced-repetition-sm-2">SM-2 Algorithm</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a>
  </p>

  <p align="center">
    <img alt="React" src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" />
    <img alt="Vite" src="https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white" />
    <img alt="TailwindCSS" src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  </p>
</div>

---

## ⚡️ What is mnmeo?

**mnmeo** (pronounced *min-me-o*) is not your average flashcard app. Inspired by Duolingo's vibrant engagement loops and the bold aesthetics of **Neo-Brutalism & Modern Pop Art**, mnmeo makes learning vocabulary addictive, visual, and highly effective. 

Whether you're studying for the GRE, mastering tech jargon, or learning Spanish slang, mnmeo uses the proven **SuperMemo-2 (SM-2)** algorithm to optimize your memory retention.

---

## 🌟 Key Features

- **🔥 Duolingo-Style Gamification**: Keep your daily streak alive, earn XP, level up, and unlock mastery tiers (🐣 Novice ➔ 🌿 Learner ➔ 🧠 Scholar ➔ 👑 Master).
- **🧠 SuperMemo-2 (SM-2) Spaced Repetition**: An intelligent algorithm that schedules reviews precisely when you're about to forget them.
- **🔊 Zero-Dependency Sound Engine**: Built-in Web Audio API synthesizer for instant satisfying sound effects (chimes, clicks, level-up fanfares) + Web Speech API for word pronunciation.
- **🎮 Multiple Study Modes**: 
  - **Classic Flashcards**: 3D perspective flip cards with mnemonics, emojis, and context sentences.
  - **Quick Match**: A fast-paced drag-and-match challenge with a timer and combo multiplier.
  - **Sentence Builder**: A fill-in-the-blank contextual challenge.
- **📦 Open-Source JSON Word Packs**: Create, export, and import custom JSON vocabulary decks to share with the community. Includes 5 built-in high-quality starter packs!
- **📊 Progress & Analytics**: Track your 7-day activity heatmap, mastery distribution, and total lifetime XP.
- **🔔 Daily Push Reminders**: Built-in browser notification integration to nudge you before you lose your streak!

---

## 🎨 Design System: Neo-Brutalism

mnmeo embraces a bold, high-contrast visual aesthetic:
- **Thick Outlines**: Solid 3px–4px black borders defining every structural element.
- **Heavy Drop Shadows**: Distinctive, solid offset shadows (`4px 4px 0px 0px #000`) that create depth without blur.
- **High-Contrast Palette**: 
  - 🌑 Dark Slate / Black (`#0f172a`, `#000000`)
  - 🟡 Canary Yellow (`#FACC15`)
  - 💖 Hot Pink (`#EC4899`)
  - 🍏 Lime Green (`#84CC16`)
  - 🦋 Sky Blue (`#38BDF8`)
- **Dynamic Typography**: Heavy display fonts (*Space Grotesk*) paired with readable sans-serif (*Outfit*).
- **Playful Micro-Interactions**: Snappy active press states, sticker-wiggle animations, and celebratory confetti bursts!

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 (with custom Neo-Brutalist utility classes)
- **State Management**: React Hooks + Browser `LocalStorage` for zero-backend persistence.
- **Icons**: Lucide React
- **Effects**: Canvas Confetti
- **Audio**: Native `AudioContext` (Web Audio API) & `speechSynthesis` (Web Speech API)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Rushiiii505/Mnmeo.git
   cd Mnmeo
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173/`( or any port that is shown).

---

## 📚 Creating Custom JSON Packs

You can easily create your own vocabulary packs and import them into mnmeo. Create a JSON file following this schema:

```json
[
  {
    "word": "Idempotent",
    "phonetic": "/ˌaɪ.dæmˈpoʊ.tənt/",
    "definition": "An operation that produces the same result no matter how many times it is executed.",
    "example": "HTTP PUT requests should be idempotent.",
    "synonyms": ["Repeatable", "Consistent"],
    "mnemonic": "IDEM (Same) + POTENT (Power) -> Same outcome power every time.",
    "emoji": "🔄",
    "category": "Tech & Developer"
  }
]
```
Click **"IMPORT COMMUNITY PACK"** in the app to paste or upload your custom JSON!

---

<div align="center">
  <i>Built with 💛 using React & Tailwind CSS.</i>
</div>
