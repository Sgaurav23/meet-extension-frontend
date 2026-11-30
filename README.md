# Ria — Meet Extension Frontend 🎙️✨

**Ria** is a **React** and **Vite-based Chrome Extension** built for **multilingual teams**. It captures Google Meet sessions where participants speak in different languages, transcribes speech in its **original language**, and generates a **unified, structured English recap**—complete with key decisions and action items.

> **Note:** This repository contains the Chrome Extension frontend (`Manifest V3`). It communicates with a separate **Spring Boot backend** (`meet-extension-backend`) for multilingual audio processing, CRUD operations, and AI summary generation.

---

## 🚀 Features

- **Built for Multilingual Teams:** Preserves spoken dialogue in its **original language** (`TranscriptSection`) while delivering a clear, standardized **English summary** (`SummaryCard`) for the entire team.
- **Google Meet Audio & Session Capture:** Captures active meeting tab and microphone audio directly during Google Meet calls via `MeetingCapture`—without relying on Google Meet's built-in captions.
- **Saved Summaries History:** Locally persists past meeting summaries using Chrome Storage (`SavedSummaries` & `callStorage.js`) for quick reference anytime.
- **Offline Resilience & Retry:** Automatically queues interrupted uploads in `IndexedDB` and lets you retry summary generation without losing recordings.
- **Custom React Hook Architecture:** Powered by `useRia.js` to streamline state management, backend communication, and extension lifecycle workflows.
- **Responsive Extension UI:** Clean, intuitive interface featuring a `Welcome` onboarding view, `TopBar` navigation, and real-time status notifications (`FeedbackBanner`).


---

## 💡 Why Raw Audio Instead of Caption Scraping?

Most meeting extensions scrape text from Google Meet's live captions, which fails when captions are disabled, breaks on UI updates, and struggles with mixed-language conversations. 

**Ria** solves this by capturing raw tab and microphone audio streams directly via browser APIs and processing the audio through a Spring Boot + Gemini multimodal pipeline—preserving **original-language transcripts** while delivering **clear English summaries** for multilingual teams.

---

## 🛠️ Tech Stack

- **Frontend:** React (JavaScript / JSX), Vite
- **Extension Standard:** Chrome Manifest V3 (`chrome.storage`, `chrome.tabs`, `chrome.runtime`)
- **Styling:** CSS (`index.css`)
- **Backend (Separate Repo):** Java, Spring Boot, Gemini AI Service

---

## 📂 Project Structure

```text
meet-extension-frontend/
├── public/
│   └── manifest.json              # Chrome Extension Manifest V3 configuration
├── src/
│   ├── assets/
│   │   └── react.svg              # Static assets
│   ├── components/
│   │   ├── FeedbackBanner.jsx     # Status, error, and success alert banners
│   │   ├── Footer.jsx             # Extension footer component
│   │   ├── MeetingCapture.jsx     # Active Google Meet session & audio capture controls
│   │   ├── SavedSummaries.jsx     # List/history of locally saved meeting summaries
│   │   ├── SummaryCard.jsx        # Formatted display card for AI-generated summaries
│   │   ├── TopBar.jsx             # Header and navigation controls
│   │   ├── TranscriptSection.jsx  # Processed meeting transcript viewer
│   │   └── Welcome.jsx            # Initial landing/empty state screen
│   ├── constants/
│   │   └── summaryEndpoing.js     # Spring Boot backend API endpoint configuration
│   ├── function/
│   │   ├── callStorage.js         # Chrome local/sync storage helper functions
│   │   └── normalizeSummary.js    # Data parser/formatter for backend summary responses
│   ├── hooks/
│   │   └── useRia.js              # Custom hook for AI summary requests & app state
│   ├── App.jsx                    # Root UI layout and view orchestration
│   ├── index.css                  # Global stylesheet
│   └── main.jsx                   # React application entry point
├── package.json
└── vite.config.js                 # Vite build configuration
```

---

## ⚙️ Prerequisites

Before running this project locally, ensure you have:

1. **Node.js** (v18 or higher) & **npm**
2. **Google Chrome** (or any Chromium-based browser)
3. **Spring Boot Backend** running locally or deployed (refer to the [backend repository](https://github.com/Sgaurav23/meet-extension-backend) for setup)

---

## 📦 Installation & Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sgaurav23/meet-extension-frontend.git
cd meet-extension-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend Endpoint

Update the backend API URL inside `src/constants/summaryEndpoing.js` to point to your running Spring Boot server:

```javascript
// Example inside src/constants/summaryEndpoing.js
export const SUMMARY_ENDPOINT = "http://localhost:8080/api/summarize";
```

### 4. Build the Extension

```bash
npm run build
```

This compiles the React application into the **`dist/`** directory ready for Chrome.

---

## 🧩 Loading the Extension into Chrome

1. Open Chrome and go to `chrome://extensions/`.
2. Toggle **Developer mode** ON in the top-right corner.
3. Click **Load unpacked**.
4. Select the generated **`dist/`** folder from your project root.
5. Pin the extension to your Chrome toolbar for easy access during Google Meet calls.

---

## 🔄 How It Works

1. **Start/Join a Meet:** Open a Google Meet session and launch the extension.
2. **Capture Audio:** Use `MeetingCapture` to record the active meeting audio stream.
3. **Process & Summarize:** The `useRia` hook sends the recorded audio to the Spring Boot endpoint defined in `summaryEndpoing.js` for AI transcription and summarization.
4. **Normalize & Save:** The backend response is formatted via `normalizeSummary.js`, rendered in `SummaryCard` and `TranscriptSection`, and saved locally via `callStorage.js` so it appears in `SavedSummaries`.

---

## 🔗 Related Repositories

- **Backend Service:** [meet-extension-backend](https://github.com/Sgaurav23/meet-extension-backend) _(Spring Boot REST API, CRUD operations & Gemini AI Integration)_

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.
