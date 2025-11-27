# Sayluno

> Your AI-Powered Voice Daily Planner

Sayluno is a minimalist voice-based daily planner that organizes your tasks for today effortlessly. Just speak naturally, and AI generates your to-do list automatically.

[![React Native](https://img.shields.io/badge/React%20Native-Expo-blue.svg)](https://expo.dev/)
[![Cloudflare Workers](https://img.shields.io/badge/Backend-Cloudflare%20Workers-orange.svg)](https://workers.cloudflare.com/)
[![AI Powered](https://img.shields.io/badge/AI-Whisper%20%26%20GPT-green.svg)](https://developers.cloudflare.com/workers-ai/)

---

## Features

- **Voice-First Interface** – Speak naturally to create today's tasks.
- **AI-Powered Transcription** – Converts your voice to text accurately using Whisper.
- **Daily Task Extraction** – Automatically extracts actionable tasks from your speech to create a clean to-do list for today.
- **Multilingual Support** – Works in English (more languages coming soon).
- **Minimal Design** – Clean, distraction-free interface.

---

## How It Works

1. **Speak Your Plan** – Open the app and describe your tasks for today.

   Examples:

   - _"Finish the report, call mom, and buy groceries after lunch."_
   - _"Plan my meetings and gym session for today."_

2. **AI Transcribes** – Your voice is converted into text instantly using OpenAI Whisper.

3. **Tasks Extracted** – AI generates a clear, concise to-do list from your spoken input using GPT-OSS-120B.

No typing. No complex menus. Just speak, and let AI handle the planning.

---

## Who Is It For?

Sayluno is perfect for:

- Busy professionals capturing daily tasks quickly
- Parents managing their day efficiently
- Students or anyone who prefers voice interaction
- Users seeking a minimal, distraction-free daily planner
- ⏱ People who want less screen time and more productivity

---

## Architecture

```
┌─────────────────┐
│   Sayluno App   │  (React Native + Expo)
│   Mobile/Web    │
└────────┬────────┘
         │
         │ HTTPS
         │
         ▼
┌─────────────────────────────┐
│  Schedule AI Backend        │
│  (Cloudflare Workers)       │
│                             │
│  • Audio-to-Text API        │
│  • Task Extraction API      │
└──────────┬──────────────────┘
           │
           ▼
┌─────────────────────────────┐
│   Cloudflare Workers AI     │
│                             │
│  • Whisper (Transcription)  │
│  • GPT-OSS-120B (Extraction)│
└─────────────────────────────┘
```

---

## Tech Stack

### Frontend

- **Framework:** React Native with Expo
- **Language:** TypeScript/JavaScript
- **UI:** Minimal, voice-first design

### Backend

- **Platform:** Cloudflare Workers (Serverless)
- **AI Models:**
  - OpenAI Whisper - Audio transcription
  - GPT-OSS-120B - Task extraction
- **Repository:** [schedule-ai-backend](https://github.com/muhammadazhariqbal/schedule-ai-backend)

### API Integration

The app connects to the Schedule AI Backend which provides:

- `/audio-to-text` - Converts audio recordings to text
- `/extract-values` - Extracts structured tasks from text

---

## Setup & Installation

### Prerequisites

- Node.js (v16 or later)
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Studio
- Cloudflare Account (for backend deployment)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/sayluno.git
cd sayluno
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Backend

The backend is hosted separately. Follow the setup guide:

👉 **[Schedule AI Backend Setup Guide](https://github.com/muhammadazhariqbal/schedule-ai-backend)**

Quick backend setup:

```bash
# Clone backend repo
git clone https://github.com/muhammadazhariqbal/schedule-ai-backend.git
cd schedule-ai-backend

# Install dependencies
npm install

# Deploy to Cloudflare Workers
wrangler login
wrangler deploy
```

After deployment, you'll get a URL like:

```
https://schedule-ai-backend.<your-subdomain>.workers.dev
```

### 4. Configure API Endpoint

Create a `.env` file in your Sayluno project:

```bash
EXPO_PUBLIC_API_URL=https://schedule-ai-backend.<your-subdomain>.workers.dev
```

### 5. Run the App

```bash
# Start Expo development server
npm start

# Or run on specific platform
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web browser
```

---

## 🎤 Usage

1. **Launch the App** - Open Sayluno on your device
2. **Tap the Microphone** - Start recording your daily plan
3. **Speak Naturally** - Describe your tasks for today
4. **Review Tasks** - AI-generated to-do list appears instantly
5. **Manage Your Day** - Check off tasks as you complete them

### Example Voice Commands

```
"I need to finish the project report by 3 PM,
call mom after lunch, and buy groceries in the evening"
```

AI will extract:

- ✅ Finish project report (3 PM)
- ✅ Call mom (after lunch)
- ✅ Buy groceries (evening)

---

## 🔌 API Integration

Sayluno communicates with the Schedule AI Backend through two main endpoints:

### 1. Audio Transcription

```javascript
// Record audio and send to backend
const audioBuffer = await recordAudio();

const response = await fetch(`${API_URL}/audio-to-text`, {
  method: "POST",
  body: audioBuffer,
  headers: {
    "Content-Type": "application/octet-stream",
  },
});

const { text, words } = await response.json();
```

### 2. Task Extraction

```javascript
// Extract tasks from transcribed text
const response = await fetch(`${API_URL}/extract-values`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    text: transcribedText,
    now: new Date().toISOString(),
  }),
});

const tasks = await response.json();
```

---

## 🛠️ Development

### Project Structure

```
sayluno/
├── app/                    # App screens and navigation
├── components/             # Reusable UI components
├── services/              # API integration
│   ├── api.ts            # Backend API calls
│   └── audio.ts          # Audio recording logic
├── utils/                 # Helper functions
├── assets/               # Images, fonts, etc.
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

### Key Features to Implement

- [ ] Audio recording with expo-av
- [ ] Real-time transcription display
- [ ] Task list management
- [ ] Daily task persistence
- [ ] Task completion tracking
- [ ] Dark mode support
- [ ] Offline mode

---

## 🔒 Privacy & Security

- 🔐 No personal data stored on servers
- 🎤 Audio processed in real-time and discarded
- 🌐 Secure HTTPS communication
- ✅ No third-party tracking
- 🔓 Open source backend code

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Muhammad Azhar Iqbal**

- GitHub: [@muhammadazhariqbal](https://github.com/muhammadazhariqbal)
- Backend: [schedule-ai-backend](https://github.com/muhammadazhariqbal/schedule-ai-backend)

---

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) - React Native framework
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) - Serverless AI platform
- [OpenAI Whisper](https://openai.com/research/whisper) - Speech recognition
- GPT-OSS-120B - Task extraction model

---

## 📚 Related Resources

- 📖 [Schedule AI Backend Documentation](https://github.com/muhammadazhariqbal/schedule-ai-backend)
- 📖 [Cloudflare Workers AI Docs](https://developers.cloudflare.com/workers-ai/)
- 📖 [Expo Audio Documentation](https://docs.expo.dev/versions/latest/sdk/audio/)

---

## 🐛 Troubleshooting

### Audio Recording Issues

```bash
# iOS: Add microphone permissions to app.json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSMicrophoneUsageDescription": "Sayluno needs access to your microphone to record voice notes."
      }
    }
  }
}
```

### Backend Connection Issues

```bash
# Verify backend is running
curl https://your-worker.workers.dev/

# Test audio endpoint
curl -X POST https://your-worker.workers.dev/audio-to-text \
  --data-binary @test-audio.wav
```

---

**Sayluno: Speak your plan. AI creates your to-do list. Done.**

⭐ Star this repo if you find it helpful!
