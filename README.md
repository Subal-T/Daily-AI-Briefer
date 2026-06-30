# Daily AI Briefer 🌟

> **Understand any topic in less than one minute.**

Daily AI Briefer is a modern, responsive, and visually stunning web application built to generate structured AI-powered briefs on any topic instantly. Leveraging React 18, Tailwind CSS, Framer Motion, and the official Google Gemini API (`@google/generative-ai`), this application delivers a premium, dark-mode glassmorphic user experience for learning on-the-go.

---

## 🚀 Features

- **Dynamic Typing Animation:** Engaging intro that rotates through hot search suggestions.
- **Glassmorphism Design:** Beautiful dark layouts with blur effects, rounded corners, soft glow shadows, and animated gradients.
- **Structured AI Summaries:** Generates exact 3 key-point takeaways, a deep dive core insight, and an actionable rocket plan.
- **Exporting Options:**
  - **Copy Brief:** Copy to clipboard with success toasts.
  - **Download TXT:** Fast, client-side downloading of summarized text.
  - **Print Brief:** Custom print stylesheets that clean the DOM and print *only* the formatted brief card in ink-friendly black-and-white.
- **Persistence Storage:** Track total briefs generated, recent searches (up to 5 clickable history pills), and the exact time of the last summary.
- **Robust Error Tolerances:** Friendly retry overlays and strict JSON cleaning that manages API communication and parsing securely.
- **Full Keyboard Access:** Submit using `Enter` or the `Ctrl + Enter` shortcut.

---

## 🛠️ Technologies Used

- **Core UI:** React 18 (with TypeScript)
- **Bundler:** Vite
- **Styles:** Tailwind CSS + PostCSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **AI Engine:** Google Gemini API (`@google/generative-ai`)

---

## 📂 Folder Structure

```text
src/
│
├── components/
│   ├── Navbar.tsx         # Transparent sticky navigation header
│   ├── Hero.tsx           # Logo tagline and typing suggestions loop
│   ├── TopicInput.tsx     # Main search form with controls, limits & suggestions
│   ├── BriefCard.tsx      # Multi-action summary card (Copy, Download, Print)
│   ├── LoadingCard.tsx    # Shimmer skeleton layout loader
│   ├── ErrorCard.tsx      # Retry card overlay for offline alerts
│   ├── RecentTopics.tsx   # Row of 5 clickable previous searches
│   └── Footer.tsx         # Total brief counts and last generated times
│
├── services/
│   └── gemini.ts          # Google Generative AI integration & JSON parsers
│
├── utils/
│   ├── prompt.ts          # Structured rules prompt compiler
│   └── localStorage.ts    # History and count synchronization
│
├── types/
│   └── brief.ts           # Shared BriefResponse interfaces
│
├── App.tsx                # Central state workflow and scrolling orchestrator
├── main.tsx               # DOM React entry-point
└── index.css              # Tailwind base imports & custom media print rules
```

---

## ⚡ Getting Started

Follow these steps to run the project locally on your machine:

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (Node 18+ is recommended).

### 2. Installation

Clone or copy the directory, and navigate to the project root:

```bash
npm install
```

### 3. Setup Environment variables

Create a `.env` file in the root directory. You can copy the template:

```bash
cp .env.example .env
```

Open `.env` and fill in your Google Gemini API key:

```env
VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
```

#### 🔑 How to obtain a Gemini API key:
1. Go to [Google AI Studio](https://aistudio.google.com/).
2. Log in with your Google account.
3. Click on the **Get API key** button on the top left or top right.
4. Click **Create API key** and copy it to your `.env` file.

### 4. Run the Development Server

Start the local Vite dev server:

```bash
npm run dev
```

The application will launch, typically at `http://localhost:5173`. Open this URL in your web browser.

---

## 🎨 Design Philosophy

- **Colors:** Deep purple backgrounds (`#0F0C29` -> `#302B63` -> `#24243E`) with radiant violet text gradients and glowing borders.
- **UX Micro-interactions:** Spring hover scales, fade transitions, bouncing alerts, and typing timers.
- **Accessibility:** Uses semantic tag elements, labels, buttons with default focus indices, and keyboard helpers.
