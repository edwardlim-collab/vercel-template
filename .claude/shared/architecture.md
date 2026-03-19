# Architecture

## Overview

Next.js 15 App Router application with optional database (Prisma + Supabase), auth (NextAuth v5), and AI (Anthropic SDK). Designed to be pruned to what the specific app needs via `/setup`.

## Directory Structure

```
src/
├── app/
│   ├── (app)/               ← authenticated route group
│   │   └── layout.tsx       ← checks session, redirects if not authed
│   ├── (marketing)/         ← public route group
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/route.ts  ← NextAuth handler
│   │   └── health/
│   │       └── route.ts     ← GET /api/health → { ok: true }
│   ├── layout.tsx           ← root layout (SessionProvider, fonts)
│   └── page.tsx             ← landing page
├── components/
│   ├── ui/                  ← primitive components (Button, Input, etc.)
│   └── [feature]/           ← feature-specific components
├── lib/
│   ├── auth.ts              ← NextAuth config
│   ├── prisma.ts            ← Prisma singleton
│   └── anthropic.ts         ← Anthropic client (if AI enabled)
└── types/
    └── index.ts             ← shared types
prisma/
└── schema.prisma            ← DB schema (NextAuth models + your models)
```

## Data Flow

1. Request hits Next.js edge
2. If App Router page: `auth()` call validates session via NextAuth
3. If API route: same `auth()` call, return 401 if no session
4. Business logic runs — DB access via Prisma client
5. Response returned

## Key Decisions

- **App Router only** — no Pages Router, no getServerSideProps
- **Server Components by default** — add `"use client"` only when needed (event handlers, hooks, browser APIs)
- **Prisma singleton** — import from `@/lib/prisma`, never instantiate PrismaClient directly
- **Auth singleton** — import `auth` and `signIn`/`signOut` from `@/lib/auth`
- **No ORM alternatives** — Prisma only, no Drizzle, no raw SQL
