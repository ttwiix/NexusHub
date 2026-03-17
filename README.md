# NexusHub — Unblocked Games + AI Tutor

A full-stack Next.js app deployable on Vercel. Features:

- 🎮 **16+ Unblocked Games** served via the Interstellar CDN network
- 🤖 **AI Study Assistant** (StudyBot) powered by Claude
- 🎭 **Tab Cloaking** — disguise as Google Classroom, Docs, Khan Academy & more
- 🚨 **Panic Key** — instant redirect with one keypress (configurable)
- 🔍 **Game search & category filtering**
- 📌 **Fullscreen game mode** with toolbar

---

## Deploy to Vercel

### 1. Clone & install
```bash
git clone <your-repo>
cd nexus-hub
npm install
```

### 2. Set environment variables
In your Vercel dashboard → Settings → Environment Variables, add:
```
ANTHROPIC_API_KEY = sk-ant-...
```

Or locally copy `.env.example` to `.env.local` and fill in your key.

### 3. Deploy
```bash
npx vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

---

## Interstellar Network

Games are loaded from the **Interstellar CDN** (`interstellar-cdn.pages.dev`).

To self-host the game network:
1. Clone [titaniumnetwork/interstellar](https://github.com/titaniumnetwork-dev/Interstellar)
2. Deploy to Cloudflare Pages or your own server
3. Update `INTERSTELLAR_BASE` in `lib/games.ts` to your domain

---

## Local Development

```bash
npm run dev
# Open http://localhost:3000
```

---

## Features

### Tab Cloaking
Go to **Settings → Tab Cloaking** and pick a disguise:
- Google Classroom
- Google Docs
- Khan Academy
- Canvas LMS
- Desmos
- Google Drive
- Quizlet

### Panic Mode
Go to **Settings → Panic Mode** to configure:
- **Panic Key**: `` ` ``, Escape, F1, or F2
- **Redirect URL**: any URL (default: google.com)

Press the panic key at any time to instantly navigate away.

### AI Tutor
Click **AI Tutor** in the sidebar. StudyBot can help with:
- Math (step-by-step solutions)
- Essay review & writing
- Science explanations
- History & social studies
- Code debugging
- Any school subject

---

## Tech Stack

- **Next.js 14** — App Router, API Routes
- **TypeScript**
- **Tailwind CSS**
- **Anthropic Claude API** — AI chat
- **Interstellar Network** — Game CDN
- **Vercel** — Deployment
