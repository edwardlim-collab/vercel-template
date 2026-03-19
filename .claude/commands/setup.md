# Skill: /setup

Interactive first-run setup for a fresh clone of this template.

## When to trigger
User runs `/setup` or says something like "help me get started", "set up this project", "I just cloned this".

## What you do

---

### Phase 1 — Probe

Ask these questions one at a time (wait for answers before proceeding):

1. "What does this app do? (one sentence)"
2. "Does it need a **database**? (yes / no / not sure yet)"
3. "Does it need **user authentication**? (yes / no)"
4. "Does it need **AI / Claude API**? (yes / no)"

---

### Phase 2 — Prune based on answers

Apply these rules:

**No database (answer: no):**
- Delete `prisma/` directory
- Remove `DATABASE_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING` from `.env.example`
- Remove Prisma adapter from `src/lib/auth.ts` (use JWT strategy instead)
- Delete `src/lib/prisma.ts`
- Remove `@auth/prisma-adapter`, `@prisma/client`, `prisma` from `package.json`

**No auth (answer: no):**
- Delete `src/lib/auth.ts`
- Delete `src/app/api/auth/` directory
- Delete `src/components/auth/sign-in-button.tsx`
- Remove `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` from `.env.example`
- Remove `next-auth` from `package.json`
- Remove Prisma adapter from auth if it was there
- Update `src/app/layout.tsx`: remove the `SessionProvider` import and unwrap children from `<SessionProvider>` — the body should just render `{children}` directly
- Replace `src/app/page.tsx` with a simple landing page — no auth imports, no redirect, just:
  ```tsx
  export default function Home() {
    return (
      <main className="flex min-h-screen items-center justify-center bg-app-grid">
        <div className="bg-app-glow fixed inset-0 pointer-events-none" />
        <div className="relative border border-border/60 bg-white p-8 w-full max-w-sm">
          <h1 className="text-lg font-bold mb-1">App Name</h1>
          <p className="text-sm text-muted-foreground">Your app starts here.</p>
        </div>
      </main>
    )
  }
  ```
- Update `src/app/(app)/layout.tsx`: remove the `auth()` check and session redirect, just render children with the sidebar — or delete the `(app)` route group entirely if they don't need protected routes
- Update `src/components/layout/sidebar.tsx`: remove `useSession` and `signOut` imports from `next-auth/react`, remove user avatar and sign out button from the sidebar footer

**No auth AND no database:**
- Also remove `@auth/prisma-adapter`, `@prisma/client`, `prisma` from `package.json` (if not already removed)

**AI needed (answer: yes):**
- Add `ai` and `@ai-sdk/anthropic` to `package.json` dependencies (already present in template)
- Create `src/lib/ai.ts` with this content:
  ```typescript
  import { createAnthropic } from "@ai-sdk/anthropic"

  // Uses ANTHROPIC_API_KEY directly — does not route through Vercel AI Gateway
  export const anthropic = createAnthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  export const defaultModel = anthropic("claude-sonnet-4-6")
  ```
- Add to `.env.example`:
  ```bash
  # Anthropic — platform.anthropic.com > API Keys
  ANTHROPIC_API_KEY=""
  ```

---

### Phase 3 — Environment setup

1. Copy `.env.example` to `.env.local` (only include vars relevant to their choices)
2. Walk through each required variable interactively:
   - Tell them what it's for
   - Tell them exactly where to find it (step-by-step)
   - For secrets (NEXTAUTH_SECRET, API keys): instruct them to write the value directly into `.env.local` themselves — never ask them to paste secrets into the chat

**Variable guide:**

`POSTGRES_PRISMA_URL` + `POSTGRES_URL_NON_POOLING`:
→ Supabase Dashboard → your project → Project Settings → Database → Connection string
→ Copy "Transaction pooler" URL for POSTGRES_PRISMA_URL
→ Copy "Session pooler" or "Direct connection" URL for POSTGRES_URL_NON_POOLING

`NEXTAUTH_SECRET`:
→ Run in your terminal: `openssl rand -base64 32`
→ Copy the output and paste it directly into `.env.local` — do not share it in this chat

`NEXTAUTH_URL`:
→ `http://localhost:3000` for local dev
→ Your production URL for Vercel (set this as a Vercel env var separately)

`GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`:
→ console.cloud.google.com → Select/create project → APIs & Services → Credentials
→ Create OAuth 2.0 Client ID → Web application
→ Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
→ Copy Client ID and Secret

`ANTHROPIC_API_KEY` (if AI):
→ platform.anthropic.com → API Keys → Create new key

---

### Phase 4 — Initialize

Run these commands in order:

```bash
npm install
```

If database:
```bash
npx prisma generate
npx prisma db push
```

Then tell the user to run the dev server themselves in their terminal (do NOT run it as a background process — it is long-running and will not behave correctly that way):

```bash
npm run dev
```

Tell them to confirm it loads at `http://localhost:3000` (or whichever port Next.js picks) and to come back if they hit any errors.

---

### Phase 5 — Summary

Print a clean summary:

**What's included:**
- [ ] Database (Prisma + Supabase) — if kept
- [ ] Auth (NextAuth + Google OAuth) — if kept
- [ ] AI (Anthropic SDK) — if added

**What was removed:**
- List anything pruned

**Next steps:**
- "Create your first page at `src/app/[your-feature]/page.tsx`"
- "Add your first DB model in `prisma/schema.prisma`, then run `npx prisma db push`"
- "Protect routes by checking session in your layout or page"
- "Deploy: push to GitHub, connect repo on vercel.com, add env vars in Vercel dashboard"
