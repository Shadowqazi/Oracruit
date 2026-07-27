# Oracruit

**Smart Prep for Smart Careers** — an AI-powered mock interview platform. You
pick a role, seniority, and tech stack; the app generates a tailored question
set, conducts the interview as a real-time *voice* conversation, then scores
your performance against structured criteria and tells you what to fix.

Built as a final year project.

---

## Why voice

Typing answers into a textarea rehearses the wrong skill. Interviews are spoken,
interrupted, and time-pressured — so Oracruit runs the interview through a
real-time voice agent. You talk, it listens, it follows up. The transcript is
what gets graded, not a polished draft you edited three times.

---

## How it works

```
onboarding → generate → interview → feedback
```

1. **Onboarding** captures role, experience level, and tech stack.
2. **Question generation** (`app/api/vapi/generate/route.ts`) prompts Gemini
   through the Vercel AI SDK to produce a question set matched to those inputs,
   then persists the interview to Firestore.
3. **The interview** runs as a live voice session — `components/Agent.tsx`
   drives the Vapi web client through call state, streaming transcript, and
   turn handling.
4. **Feedback** (`lib/actions/general.action.ts`) sends the finished transcript
   back to Gemini under a **Zod schema**, so the model returns validated
   structured scores per category rather than free-form prose that has to be
   parsed and hoped over.

That last point is the part I'd defend in a code review: the grading step is
schema-constrained. An LLM asked for "feedback" returns an essay; an LLM
constrained by `feedbackSchema` returns fields you can store, sort, and trend.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui, Radix primitives |
| Auth | Clerk |
| Data | Firebase Firestore + Firebase Admin SDK |
| Voice | Vapi Web SDK, LiveKit |
| Model | Google Gemini via Vercel AI SDK |
| Validation | Zod, react-hook-form |

---

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Requires a `.env.local` with credentials for Clerk, Firebase (client + admin),
Vapi, and Google Generative AI. Nothing runs without them — the voice session
and both model calls all need live keys.

One of these is security-relevant: **`VAPI_SERVER_SECRET`**. Vapi calls
`/api/vapi/generate` server-to-server, with no Clerk cookie, so that route
accepts an identity from the request body *only* when the caller presents this
secret in an `x-vapi-secret` header. Set the same value in the Vapi workflow's
API-request tool headers. If it is unset, the Vapi path is rejected and only
signed-in browser sessions can generate interviews.

---

## Project layout

```
app/
  (auth)/          sign-in, sign-up  — Clerk catch-all routes
  (root)/          dashboard, onboarding, profile, interview/[id], feedback
  api/vapi/        question generation endpoint
components/        Agent (voice session), forms, interview cards, ui/
lib/actions/       auth + interview/feedback server actions
firebase/          client and admin initialization
types/             shared TypeScript definitions
```

---

## Status

Working end to end. Known rough edges: the generation endpoint's fallback auth
path is being tightened, and feedback categories are fixed rather than
configurable per role.

## Contributors

[@IZAQ18](https://github.com/IZAQ18) · [@MHashirAbdullah](https://github.com/MHashirAbdullah)
