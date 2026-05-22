<div align="center">

<img src="favicon.svg" width="96" height="96" alt="VoteSmart AI Logo"/>

# VoteSmart AI 🇮🇳

### *Your AI-Powered Guide to Voting in India*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Made for India](https://img.shields.io/badge/Made%20for-India%20🇮🇳-FF6B35?style=for-the-badge)](https://eci.gov.in)

> **Empowering 97 crore+ Indian voters** with AI-guided, step-by-step election literacy —  
> completely free, no sign-up required.

[🚀 Live Demo](#) · [📖 Documentation](#features) · [🐛 Report Bug](#) · [💡 Request Feature](#)

---

</div>

## 📸 Preview

| Dark Mode | Light Mode |
|-----------|------------|
| *Futuristic glassmorphism dark theme with saffron glow accents* | *Clean ivory light theme with warm tones* |

> **UI Highlights:** Glassmorphism cards · Ashoka Chakra animations · Tricolor particle burst on click · Scrolling facts ticker · Bilingual EN/HI toggle

---

## 🌟 What is VoteSmart AI?

**VoteSmart AI** is a civic-tech web application built to make the Indian voting process accessible, understandable, and engaging for every citizen — especially first-time voters.

India has one of the world's most complex democratic systems. With 28 states, 8 union territories, and hundreds of millions of voters, navigating the process — from registration to results — can feel overwhelming. VoteSmart AI solves this with:

- 🤖 **AI chatbot (VIVA)** that answers any voting question in plain language
- 🗺️ **Guided step-by-step journey** through the entire voting process
- 🏆 **Gamified quiz** to test and build civic knowledge
- 📅 **Smart election timeline** with live countdown timers
- 🧠 **Bilingual DYK flip cards** packed with fascinating election facts
- 🗺️ **State-specific information** personalized to your constituency

---

## ✨ Features

### 🤖 VIVA — Virtual Indian Voting Assistant
An AI chatbot trained on Indian election knowledge:
- Answers questions on registration, EVM machines, VVPAT, booth finder, documents needed, and more
- Supports **English and Hindi** modes — switch mid-conversation
- Pre-loaded **Quick Questions** for instant answers
- Smooth typing animation and timestamped messages

### 🗺️ 6-Step Guided Voting Journey
An interactive walkthrough of the complete voting lifecycle:

| Step | Title |
|------|-------|
| 1 | 🎂 Check Your Eligibility |
| 2 | 📋 Register as a Voter |
| 3 | 🪪 Get Your Voter ID |
| 4 | 📍 Find Your Polling Booth |
| 5 | 🗳️ Cast Your Vote |
| 6 | 🏆 Follow the Results |

Each step includes a detailed checklist, pro tips, and progress tracking.

### 📅 Smart Election Timeline
- Visual calendar of all election phases with status indicators (`Done` / `Active` / `Upcoming`)
- **Live countdown timers** to the next polling phase, counting day, and results
- Smart reminder buttons to set calendar alerts

### 🧠 Did You Know? — Bilingual Flip Cards
- 8 beautifully designed flip cards with fascinating Indian election facts
- **One-card-at-a-time** flip logic — clicking a new card auto-unflips the previous
- **Language-aware**: in Hindi mode, cards show Hindi on front and English on the back
- Facts cover: indelible ink history, world's largest electorate, NOTA, EVM origin, and more

### 🏆 Election IQ Challenge
A fully gamified quiz experience:
- **10 questions** covering constitutional articles, electoral history, and voting procedures
- Instant feedback with explanations for every answer
- Score tracking out of 100 points
- **Achievement badges** — Voter Novice → Voter Expert → Election Maestro
- Shareable results with social share buttons

### 🗺️ State Picker
- Select from all 28 states and 8 union territories
- Instant state-specific voting guidance
- Direct link to the ECI voter registration portal

### 📰 Live Election Facts Ticker
- A seamless scrolling ticker at the bottom of the screen
- 15+ curated Indian election facts that rotate continuously

### 🌗 Day / Night Mode
- Smooth animated theme toggle with flash transition effect
- Persists preference in `localStorage`
- Updates browser chrome colour on mobile via `<meta theme-color>`

### 🌐 Full EN / HI Language Switch
- One-click toggle between English and Hindi for the **entire website**
- Translates: navbar, hero section, all section headers, buttons, footer, chatbot, and DYK cards
- Persists language preference in `localStorage`
- VIVA chatbot language syncs automatically

### 🎆 Click Burst Animation
- Tricolor particle burst (Saffron · White · Green) on every mouse click
- Smooth gravity and air-drag physics
- Canvas-based, zero impact on performance

---

## 🎨 Design System

VoteSmart AI uses a meticulously crafted design system:

```
Color Palette
├── Saffron:   #FF6B35  (primary accent — energy, courage)
├── Green:     #138808  (secondary accent — prosperity, life)
├── Navy:      #05090F  (background — depth, trustworthiness)
├── Surface:   #0D1829  (card backgrounds)
├── Glass:     rgba(255,255,255,0.04) (glassmorphism)
└── Ashoka:    #1447A0  (Chakra accent)

Typography
├── Inter      — UI labels, body text
├── Outfit     — headings, display text
└── Noto Sans Devanagari — Hindi text rendering

Effects
├── Glassmorphism cards with backdrop-filter blur
├── Ashoka Chakra SVG animation (rotating, 24 spokes)
├── Gradient meshes and radial glow backgrounds
├── Smooth CSS transitions (var(--transition))
└── Animate-in stagger with CSS custom property delays
```

---

## 🛠️ Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic page structure, accessibility |
| **CSS3** | Custom design system, glassmorphism, animations, responsive layout |
| **Vanilla JavaScript (ES2020+)** | All interactivity — no frameworks, no dependencies |
| **Canvas API** | Click-burst particle animation engine |
| **Web Storage API** | Theme, language, quiz progress persistence |
| **CSS Custom Properties** | Design token system (colours, spacing, radius, transitions) |
| **Google Fonts** | Inter · Outfit · Noto Sans Devanagari |
| **SVG** | Ashoka Chakra animation, favicon |

> ⚡ **Zero dependencies.** No React, no Vue, no jQuery — just clean, fast, native web technology.

---

## 📁 Folder Structure

```
vote/
│
├── index.html          # Main application — single page
├── styles.css          # Complete design system (1670+ lines)
│   ├── CSS custom properties (design tokens)
│   ├── Navbar, mobile menu, hero section
│   ├── State picker, journey, timeline
│   ├── DYK flip cards, quiz, chatbot
│   ├── Glassmorphism components
│   ├── Day/Night theme system
│   ├── Language switch button
│   ├── Responsive breakpoints (5 levels)
│   └── Print + reduced-motion overrides
│
├── app.js              # Application logic (1275+ lines)
│   ├── LANGUAGE SYSTEM  — TRANSLATIONS object, applyLanguage()
│   ├── JOURNEY DATA     — 6 step objects with checklists & tips
│   ├── TIMELINE DATA    — Election phase events & countdowns
│   ├── QUIZ DATA        — 10 questions with explanations
│   ├── DYK CARDS        — 8 bilingual flip card facts
│   ├── ELECTION FACTS   — 15+ ticker facts
│   ├── STATE INFO       — 36 state/UT descriptions
│   ├── VIVA KB          — AI chatbot knowledge base
│   ├── QUICK QUESTIONS  — EN + HI chatbot quick prompts
│   ├── initCursor()     — Click-burst particle engine
│   ├── initDYK()        — One-at-a-time flip card logic
│   ├── initQuiz()       — Gamified quiz with badges
│   ├── initChatbot()    — VIVA AI assistant
│   ├── applyTheme()     — Day/Night toggle with animation
│   └── applyLanguage()  — Full EN/HI page translation
│
├── favicon.svg         # Primary favicon (SVG — scales perfectly)
└── favicon.png         # Fallback favicon (512×512 PNG)
```

---

## 🚀 Getting Started

### Option 1 — Open Directly (Simplest)
```bash
# Just open the file in your browser
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option 2 — Live Server (Recommended for Development)
```bash
# Requires Node.js installed
npx live-server --port=5500 .
```
Then visit → **[http://127.0.0.1:5500](http://127.0.0.1:5500)**

### Option 3 — VS Code Extension
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

> No build step. No npm install. No configuration. It just works.

---

## 📱 Responsive Design

VoteSmart AI is fully responsive across **5 breakpoint levels**:

| Breakpoint | Target Device |
|------------|--------------|
| `≥ 1280px` | Large desktop / widescreen |
| `1024px` | Laptop / tablet landscape |
| `768px` | Tablet portrait / large mobile |
| `480px` | Standard smartphone |
| `360px` | Small phones (Galaxy A, older iPhones) |

**Mobile-specific optimizations:**
- `font-size: 16px` on inputs → prevents iOS auto-zoom
- Safe-area insets for notched devices (iPhone X+)
- Touch-friendly tap targets (min 44×44px per Apple HIG)
- Horizontal scroll with snap for step pills and quick questions
- Custom cursor disabled on touch devices
- `prefers-reduced-motion` support for accessibility

---

## 🧩 Key Sections

| Section | ID | Description |
|---------|-----|-------------|
| Hero | `#hero` | Landing with stats, CTA buttons, animated card stack |
| State Picker | `#state-picker` | Personalized state-level voting info |
| Guided Journey | `#journey` | 6-step interactive voting walkthrough |
| Timeline | `#timeline` | Election calendar with live countdowns |
| Did You Know | `#didYouKnow` | Bilingual flip card facts grid |
| IQ Quiz | `#quiz` | Gamified 10-question election quiz |
| VIVA Chatbot | `#chatbot` | AI voting assistant in EN/HI |

---

## 🌐 Official Resources Linked

| Resource | URL |
|---------|-----|
| Voter Registration | [voters.eci.gov.in](https://voters.eci.gov.in) |
| Election Commission of India | [eci.gov.in](https://eci.gov.in) |
| Electoral Search | [electoralsearch.eci.gov.in](https://electoralsearch.eci.gov.in) |
| Results Portal | [results.eci.gov.in](https://results.eci.gov.in) |
| Voter Helpline | **1950** |

---

## ♿ Accessibility

- Semantic HTML5 elements (`<nav>`, `<section>`, `<footer>`, `<main>`)
- `lang` attribute updated dynamically on language switch
- ARIA-friendly button labels and `title` attributes
- High-contrast text ratios across both themes
- `prefers-reduced-motion` — all animations disabled for users with vestibular disorders
- `@media print` — clean black-and-white print layout

---

## 🔒 Privacy

- **No data collection.** Zero analytics, zero tracking.
- **No backend.** Everything runs locally in the browser.
- **No cookies.** Only `localStorage` is used for theme/language/quiz preferences — stored on-device only.
- **No sign-up required.** Open and use instantly.

---

## 🗺️ Roadmap

- [ ] 🔔 Push notification reminders for election phases
- [ ] 📍 Real-time polling booth locator via Maps API
- [ ] 🎙️ Voice-enabled VIVA chatbot (Web Speech API)
- [ ] 📊 Live election results dashboard
- [ ] 📲 PWA support (installable on home screen)
- [ ] 🌍 More regional languages (Tamil, Telugu, Bengali, Marathi)
- [ ] 🧾 Downloadable voter guide PDF

---

## 📄 Disclaimer

> This is an **independent educational tool** and is not affiliated with or endorsed by the Election Commission of India (ECI) or any government body. All data and information are provided for educational and awareness purposes only. For official and legally binding information, always refer to [eci.gov.in](https://eci.gov.in).

---

## 👨‍💻 Author

Built with ❤️ for India's voters by **Antigravity Civic Tech**

---

<div align="center">

**🇮🇳 जनतंत्र में भाग लें — Participate in Democracy 🇮🇳**

*"The vote is the most powerful nonviolent tool we have."*  
— John Lewis

<br/>

⭐ **Star this repo if you found it useful!** ⭐

</div>
