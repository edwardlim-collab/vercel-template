# Code Conventions

## Naming

| Thing | Convention | Example |
|-------|-----------|---------|
| Files & dirs | kebab-case | `user-profile.tsx`, `api-client.ts` |
| React components | PascalCase | `UserProfile`, `NavBar` |
| Functions | camelCase | `getUserById`, `formatDate` |
| Variables | camelCase | `currentUser`, `isLoading` |
| Constants | UPPER_SNAKE_CASE | `MAX_FILE_SIZE`, `API_BASE_URL` |
| Types & interfaces | PascalCase | `User`, `ApiResponse` |
| Enums | PascalCase values | `Role.Admin`, `Status.Active` |

## Component Structure

```tsx
// 1. Imports (external libs first, then internal)
import { useState } from "react"
import { prisma } from "@/lib/prisma"

// 2. Types
interface Props {
  userId: string
}

// 3. Component (default export)
export default function UserCard({ userId }: Props) {
  // hooks first
  const [loading, setLoading] = useState(false)

  // handlers
  async function handleClick() { ... }

  // render
  return <div>...</div>
}
```

## API Route Structure

```typescript
// src/app/api/[resource]/route.ts
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const data = await prisma.resource.findMany()
    return NextResponse.json(data)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
```

## TypeScript

- Enable strict mode (`"strict": true` in tsconfig)
- Prefer `interface` over `type` for object shapes
- Use `unknown` instead of `any`, narrow with type guards
- Prefer explicit return types on exported functions
- Use `as const` for literal types

## Tailwind

- Use Tailwind utility classes directly — no CSS modules, no styled-components
- Group classes: layout → spacing → typography → color → interactive
- Extract to component when you need to reuse the same combination 3+ times
- Use `cn()` helper (from `clsx` + `tailwind-merge`) for conditional classes

## Git

- **Branch naming**: `feature/short-description`, `fix/issue-description`
- **Commit style**: Conventional Commits
  ```
  feat: add user profile page
  fix: handle expired session redirect
  chore: update prisma schema
  docs: add setup instructions
  refactor: extract session check to middleware
  ```
- Commit small, focused changes — one logical change per commit
- Never commit `.env.local` or secrets

## Error Handling

- API routes: always return structured JSON errors with appropriate status codes
- Server components: use Next.js `error.tsx` boundary files
- Client components: show user-friendly messages, log technical details to console
- Never swallow errors silently

## Testing (if added)

- Unit tests: Vitest
- E2E tests: Playwright
- Test files: co-located with source (`*.test.ts`) or in `__tests__/`
- Name tests descriptively: `it("returns 401 when user is not authenticated")`
