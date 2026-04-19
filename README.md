# 🪙 FD Advisor — Multilingual Fixed Deposit Guide

> *"Don't just save money, learn to grow it too"*

A simple, human-centered Fixed Deposit advisor built for everyday Indians — in their own language, at their own pace. No jargon, no confusion, just clear guidance.

![Languages](https://img.shields.io/badge/Languages-Hindi%20%7C%20English%20%7C%20Bengali%20%7C%20Bhojpuri-orange)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Live-brightgreen)

---

## 🌐 Live Demo

Open `index.html` in any modern browser — no build step or server required.

---

## ✨ Features

### 🗣️ Multilingual Support
Switch instantly between **Hindi**, **English**, **Bengali**, and **Bhojpuri** using the floating language button. Every label, description, tip, and FAQ is fully translated.

### 🤖 AI Assistant
A built-in AI chat widget powered by a rule-based knowledge base. Ask it anything about Fixed Deposits — it responds in the currently selected language. Supports **voice input** via the Web Speech API (Chrome recommended).

### 🧮 FD Calculator
Interactive sliders for:
- Principal amount (₹10K – ₹10L)
- Interest rate (4% – 10%)
- Tenure (3 months – 10 years)
- Interest type: Cumulative (compound) or Non-Cumulative (simple)

Displays maturity amount, interest earned, and a detailed breakdown. Supports **print/download** of the result.

### 🎯 Goal-Based FD Recommender
Choose a financial goal (Emergency Fund, Marriage, Education, Tax Saving, Wealth Growth), set your amount and duration, and get a personalized FD recommendation with estimated returns.

### 📊 FD Maturity Tracker
Enter your existing FD's deposit amount, rate, start date, and maturity date to see:
- Days elapsed vs. days remaining (progress bar)
- Interest earned so far
- Total amount at maturity

### 🏦 Bank Rate Comparison Table
Side-by-side FD rates for major Indian banks (SBI, HDFC, ICICI, PNB, BOB, Axis, Post Office) with minimum deposit amounts and safety ratings — updated as of April 2026.

### 📖 Jargon Buster
Plain-language explanations of confusing FD terms like `p.a.`, `tenor`, `cumulative`, `DICGC`, `TDS`, and `Small Finance Bank` — in all four languages.

### 🚀 Guided FD Booking Simulator
A 5-step modal walkthrough (Bank → Amount → Tenure → KYC → Summary) that educates users on the actual FD booking process, complete with a DICGC warning for amounts over ₹5 lakh and a confetti celebration on completion.

### 🌙 Dark Mode
Toggle between light and dark themes. Preference is saved to `localStorage`.

### 📱 Responsive Design
Fully mobile-optimized layout with adapted grids, navigation, and FAB buttons for small screens.

---

## 🗂️ Project Structure

```
fd-advisor/
├── index.html       # Main HTML — all sections and UI structure
├── css/
│   └── style.css    # All styles, variables, animations, dark mode, responsive
└── js/
    └── app.js       # Language engine, calculator, AI assistant, tracker, booking
```

> **Note:** The HTML file references `css/style.css` and `js/app.js` via relative paths. Make sure the folder structure matches.

---

## 🚀 Getting Started

No dependencies, no build tools, no npm.

```bash
git clone https://github.com/your-username/fd-advisor.git
cd fd-advisor
open index.html   # or just double-click it
```

That's it.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styles | Pure CSS (custom properties, CSS Grid, Flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Noto Sans Devanagari, Noto Sans Bengali, Sora, DM Sans |
| Voice | Web Speech API (browser-native) |
| Storage | `localStorage` (dark mode preference) |

No frameworks. No dependencies. Zero npm installs.

---

## 🌍 Language System

All UI strings are stored in a single `T` object in `app.js`, keyed by component and language:

```js
T['hero-h1'] = {
  en: '<span class="accent">Fixed Deposit</span> — Explained in <span class="gold">Your Language</span>',
  hi: '<span class="accent">Fixed Deposit</span> समझें — <span class="gold">अपनी भाषा में</span>',
  bn: '...',
  bh: '...'
}
```

Calling `applyLang('hi')` walks every `[data-key]` element in the DOM and swaps content instantly. Adding a new language is as simple as adding a new key to each entry.

---

## 🤖 AI Assistant

The AI chat uses a local pattern-matching knowledge base (`aiKB` in `app.js`) — no API calls, no internet required. Each language has its own set of regex patterns and responses covering common FD questions.

To extend it, add new `[pattern, reply]` pairs to the relevant language array in `aiKB`.

---

## 📐 CSS Architecture

- **Custom properties** (`:root`) control the entire color palette — saffron, gold, teal, cream, and ink tones
- **Dark mode** is a single `body.dark` class that overrides all variables
- **Responsive breakpoints** at `900px` and `640px`
- Animations use `@keyframes` with `cubic-bezier` easing for a polished feel

---

## ⚙️ Customization

| What | Where |
|---|---|
| Add/edit translations | `T` object in `js/app.js` |
| Update bank FD rates | Bank table in `index.html` + `bmRates` object in `app.js` |
| Change color palette | `:root` variables in `css/style.css` |
| Extend AI responses | `aiKB` object in `js/app.js` |
| Add a new language | Add new key to every entry in `T` and `aiKB`, add option to FAB menu |

---

## 🙏 Mission

> *"A simple FD advisor built for you — in your language, at your pace, with guidance that feels human."*

This project was built for first-time investors in India who are intimidated by financial jargon and lack access to clear, localized information about one of the country's most popular savings instruments.

---

## 📄 Disclaimer

This website is for **informational purposes only** and does not constitute investment advice. Always consult a qualified financial advisor before making investment decisions. FD rates shown are indicative and subject to change.

---

## 📃 License

MIT — free to use, modify, and distribute.
