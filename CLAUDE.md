# App Template — Claude Code Instructions

## Stack (exact versions)
- **Framework**: Next.js 15 App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **ORM**: Prisma 6
- **Database**: Supabase (PostgreSQL)
- **Auth**: NextAuth v5 (Auth.js) — Google OAuth
- **Deployment**: Vercel (default)
- **AI (optional)**: Vercel AI SDK (`ai` + `@ai-sdk/anthropic`) — uses `ANTHROPIC_API_KEY` directly, no Vercel gateway

## First-Run Setup (fresh clone)

If this looks like a fresh clone (no `node_modules`, no `.env.local`):

```bash
npm install
cp .env.example .env.local
# Fill in .env.local — see each variable's comment for where to find it
npx prisma db push
npm run dev
```

Or run `/setup` and Claude will walk you through it interactively.

## Required Environment Variables

See `.env.example` — every variable is documented with what it does and where to get it.

**Minimum to run locally:**
- `POSTGRES_PRISMA_URL` + `POSTGRES_URL_NON_POOLING` — from Supabase dashboard
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — `http://localhost:3000` for local dev
- `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` — from Google Cloud Console

## File & Folder Conventions

```
src/
├── app/
│   ├── (app)/          ← authenticated app routes (grouped layout)
│   ├── (marketing)/    ← public pages
│   ├── api/            ← API routes (route.ts files)
│   └── layout.tsx      ← root layout
├── components/
│   ├── ui/             ← primitive UI components (Button, Input, etc.)
│   └── [feature]/      ← feature-specific components
├── lib/
│   ├── auth.ts         ← NextAuth config (never import in client components)
│   ├── prisma.ts       ← Prisma client singleton
│   └── ai.ts           ← Vercel AI SDK client (if AI enabled)
└── types/              ← shared TypeScript types
```

- **Route files**: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`
- **API routes**: `route.ts` with named exports (`GET`, `POST`, etc.)
- **File names**: kebab-case for all files and directories
- **Component names**: PascalCase
- **Functions/variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Types/Interfaces**: PascalCase, prefer `interface` over `type` for objects

## Auth Patterns

```typescript
// ✅ Server components / API routes — get session server-side
import { auth } from "@/lib/auth"
const session = await auth()
if (!session) redirect("/login")

// ✅ Client components — use useSession hook
"use client"
import { useSession } from "next-auth/react"
const { data: session } = useSession()

// ❌ Never expose tokens client-side
// ❌ Never use getServerSideProps (Pages Router)
```

## Database Patterns

```typescript
// ✅ Always use Prisma
import { prisma } from "@/lib/prisma"
const user = await prisma.user.findUnique({ where: { id } })

// ✅ Use transactions for multi-step writes
await prisma.$transaction([...])

// ❌ Never raw SQL unless absolutely necessary
// ❌ Never import PrismaClient directly — use the singleton in src/lib/prisma.ts
```

## API Route Patterns

```typescript
// src/app/api/[resource]/route.ts
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  // ...
  return NextResponse.json(data)
}
```

## Anti-Patterns (never do these)

- No class components — function components only
- No Pages Router (`pages/` directory) — App Router only
- No `any` types — use `unknown` and narrow, or define proper types
- No raw `fetch` to your own API from Server Components — call the function directly
- No client-side secrets — all env vars used client-side must be prefixed `NEXT_PUBLIC_`
- No `console.log` left in production code

## Commit Style — Conventional Commits

```
feat: add user dashboard
fix: correct session expiry handling
chore: update dependencies
docs: add API documentation
refactor: extract auth helpers
```

## Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run lint         # ESLint
npx prisma studio    # Open DB GUI
npx prisma db push   # Push schema changes (dev)
npx prisma migrate dev --name [name]  # Create migration (production-ready)
```

## Skills

- `/setup` — Interactive first-run setup: probes what your app needs, prunes unused dependencies, walks through env vars (defined in `.claude/commands/setup.md`)
