# Chatbot

A simple Next.js chatbot UI. You type a query, the app forwards it to the bot API, and the
answer is rendered in a chat thread (with source citations when the backend returns them).

## How it works

```
Browser  ──POST /api/ask { query }──►  Next.js proxy route  ──POST { message }──►  external bot API
                                       (app/api/ask/route.ts)
```

- The browser only ever calls the same-origin **`/api/ask`** route — this avoids CORS and keeps
  the backend URL server-side.
- The proxy translates our `{ query }` into the upstream's expected `{ message }` field and
  normalizes the response to `{ answer, sessionId, citations }`.
- Chat history is kept in memory for the session (cleared on reload).

## Requirements

- **Node.js 20.9+** (Next.js 16 requires it; Node 18 will not run this app).

## Setup

1. Copy the env template and set the backend URL:
   ```bash
   cp .env.local.example .env.local
   # .env.local:
   # ASK_API_URL=http://54.243.89.91/api/v1/bot/ask   (note: no trailing slash)
   ```
   `ASK_API_URL` is server-only — it is never exposed to the browser.

2. Install and run:
   ```bash
   npm install
   npm run dev
   ```
   Open http://localhost:3000.

## Project structure

- `app/api/ask/route.ts` — server-side proxy to the bot API.
- `components/Chat.tsx` — chat thread state, submit handler, fetch to `/api/ask`.
- `components/MessageBubble.tsx` / `ChatInput.tsx` / `Citations.tsx` — UI pieces.
- `lib/types.ts` — shared types (messages, citations, API contracts).

## Build

```bash
npm run build
```
