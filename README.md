# Student Project Assistant

Student Project Assistant helps students turn a software project idea into a practical development plan, then ask an AI mentor questions about that specific project.

## Features

- Project planning with Gemini
- Structured AI-generated breakdown of features, modules, and development order
- Context-aware project chat
- Responsive developer-tool-inspired interface
- In-memory browser session state (no account or database)

## Setup

```bash
npm install
```

Create `.env.local` and add your server-only Gemini key:

```env
GEMINI_API_KEY=your_key
```

Run the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Architecture

```text
Next.js Client
      ↓
Next.js API Routes (/api/project-plan, /api/chat)
      ↓
Gemini API (server-side only)
      ↓
Structured project plan / contextual reply
      ↓
Next.js UI
```

The Gemini key is never exposed through client code. Project and chat state live in `sessionStorage` for the current browser session.

## Limitations

Version 1 has no authentication, database, saved projects, persistent conversations, file uploads, or collaboration features.
