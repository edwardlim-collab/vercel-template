# app-template

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white" alt="Prisma 6" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/NextAuth-v5-purple?logo=auth0&logoColor=white" alt="NextAuth v5" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/AI_SDK-Vercel-black?logo=vercel&logoColor=white" alt="Vercel AI SDK" />
</p>

<p align="center">
  Sendbird's internal starter template for vibe-coded apps — standardized stack, Claude Code–first workflow, zero boilerplate debates.
</p>

---

## What's included

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| ORM | Prisma 6 |
| Database | Supabase (PostgreSQL) |
| Auth | NextAuth v5 — Google OAuth |
| AI (optional) | Vercel AI SDK + `@ai-sdk/anthropic` (`claude-sonnet-4-6`) |
| Deployment | Vercel |

Everything ships pre-wired: Google OAuth, Prisma adapter, Supabase connection, health endpoint. Run `/setup` in Claude Code and it walks you through the rest.

---

## Getting started

### Option 1 — Use this template (recommended)

1. Click **"Use this template"** → **"Create a new repository"**
2. Clone your new repo
3. Open it in Claude Code
4. Type `/setup` — Claude will probe what your app needs, prune what it doesn't, and walk you through every env var

### Option 2 — Manual setup

```bash
git clone <your-repo-url>
cd <your-repo>

npm install
cp .env.example .env.local
# Fill in .env.local — each var has instructions in the file

npx prisma db push
npm run dev
```

App runs at [http://localhost:3000](http://localhost:3000). Hit `/api/health` to verify.

---

## Environment variables

All variables are documented in [`.env.example`](.env.example) with what they do and exactly where to find them.

| Variable | Required | Source |
|----------|----------|--------|
| `POSTGRES_PRISMA_URL` | Yes (if DB) | Supabase → Project Settings → Database |
| `POSTGRES_URL_NON_POOLING` | Yes (if DB) | Supabase → Project Settings → Database |
| `NEXTAUTH_SECRET` | Yes (if auth) | `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Yes (if auth) | `http://localhost:3000` locally |
| `GOOGLE_CLIENT_ID` | Yes (if auth) | Google Cloud Console → Credentials |
| `GOOGLE_CLIENT_SECRET` | Yes (if auth) | Google Cloud Console → Credentials |
| `ANTHROPIC_API_KEY` | No | platform.anthropic.com → API Keys |

---

## Project structure

```
├── CLAUDE.md                        ← Claude Code reads this automatically
├── .claude/
│   ├── skills/
│   │   └── setup.md                 ← /setup skill definition
│   └── shared/
│       ├── architecture.md          ← system design reference
│       └── conventions.md           ← coding conventions
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/  ← NextAuth handler
│   │   │   └── health/              ← GET /api/health → { ok: true }
│   │   ├── layout.tsx               ← root layout + SessionProvider
│   │   └── page.tsx                 ← landing page
│   └── lib/
│       ├── auth.ts                  ← NextAuth config (Google + Prisma adapter)
│       └── prisma.ts                ← Prisma client singleton
├── prisma/
│   └── schema.prisma                ← NextAuth base models; add yours below
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Commands

```bash
npm run dev          # Start dev server
npm run build        # prisma generate + next build
npm run lint         # ESLint

npx prisma studio    # Open DB browser GUI
npx prisma db push   # Push schema to DB (dev)
npx prisma migrate dev --name <name>  # Create migration
```

---

## The `/setup` skill

This template ships with a Claude Code skill at `.claude/skills/setup.md`. When you run `/setup`, Claude will:

1. **Probe** — ask what your app does and which features it needs (DB, auth, AI)
2. **Prune** — remove unused dependencies and files based on your answers
3. **Configure** — walk through each env var interactively (what it is + where to get it)
4. **Initialize** — run `npm install`, `prisma db push`, `npm run dev`
5. **Summarize** — print what was kept/removed and your next steps

No auth? Prisma and NextAuth are removed. No DB? The whole `prisma/` dir goes. Need AI? Anthropic SDK is added and a client stub is created.

---

## Claude Code workflow

This template is designed for Claude Code. `CLAUDE.md` is read automatically on every session — it contains:

- Exact stack versions
- First-run setup steps
- File/folder conventions
- Auth and DB patterns
- Anti-patterns to avoid
- Commit style guide

Claude knows the conventions before you type a single message.

---

## Deploying

### Vercel (recommended)

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo
3. Add all env vars from `.env.local` in the Vercel dashboard
4. Change `NEXTAUTH_URL` to your production Vercel URL
5. Deploy

### Supabase + Vercel preview branches

Supabase's GitHub integration can automatically inject a branch-specific `DATABASE_URL` into Vercel preview deployments — each PR gets its own isolated DB. Enable it in Supabase → Project Settings → Integrations.

---

## Adding features

The base is intentionally minimal. Common additions:

```bash
# UI component library
npx shadcn@latest init

# Testing
npm install -D vitest @vitejs/plugin-react
npm install -D playwright

# AI — already in the template, just set ANTHROPIC_API_KEY in .env.local
# import { defaultModel } from "@/lib/ai"
# import { generateText } from "ai"

# Email
npm install resend

# File storage
npm install @supabase/storage-js

# Background jobs
npm install trigger.dev
```

Add your first page:
```
src/app/dashboard/page.tsx
```

Add your first DB model:
```prisma
// prisma/schema.prisma — add below the NextAuth models
model Post {
  id        String   @id @default(cuid())
  title     String
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
}
```

Then:
```bash
npx prisma db push
```

---

## Stack decisions

**Why Next.js App Router?** Server Components reduce client bundle size and simplify data fetching. No more API calls from components — just `async` components with direct DB access.

**Why Prisma?** Type-safe queries, excellent migration tooling, and first-class Next.js support. Schema-as-code means the DB structure is always in version control.

**Why Supabase?** Managed PostgreSQL with preview branches, storage, and a generous free tier. Pairs cleanly with Prisma — Supabase handles hosting, Prisma handles queries.

**Why NextAuth v5?** Handles the OAuth complexity (PKCE, token rotation, session management) so you don't have to. Google OAuth works out of the box with two env vars.

**Why Vercel AI SDK?** Provider-agnostic interface (`generateText`, `streamText`, `generateObject`) that works across models. We use it with `@ai-sdk/anthropic` and your own `ANTHROPIC_API_KEY` — direct to Anthropic, no token routing through Vercel's AI Gateway.

---

## Contributing

This is a Sendbird internal template. To propose changes:

1. Open an issue describing what's missing or broken
2. Or submit a PR — keep changes minimal and well-reasoned

Changes to `CLAUDE.md` and `.claude/skills/setup.md` are highest leverage — that's where Claude's behavior comes from.

---

<p align="center">
  Built and maintained by Team Pantheon
</p>
