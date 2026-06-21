# CLAUDE.md — CodeReview Bot

## Project Description
A minimal web app that receives GitHub webhook events for new PRs and runs automated code analysis (security, performance, style). Built as a capstone project demonstrating full-stack development with AI tooling.

## Architecture
```
Next.js 15 (App Router) + TypeScript
├── API Routes (/app/api/)
│   ├── POST /api/webhooks/github — receive PR events
│   ├── GET  /api/reviews — list reviews
│   ├── GET  /api/reviews/[id] — review detail
│   ├── GET  /api/repositories — list repos
│   └── POST /api/repositories — add repo
├── Frontend (React + Tailwind CSS)
│   ├── Dashboard (review list)
│   ├── Review detail (findings)
│   ├── Repositories page
│   └── Add repo form
├── Database (Prisma + SQLite)
│   ├── Repository
│   ├── Review
│   └── Finding
└── Analysis Engine (regex-based rules)
    ├── Security: eval(), hardcoded secrets
    ├── Performance: SELECT *, N+1 patterns
    └── Style: var usage, naming violations
```

## Coding Conventions
- **Naming:** camelCase for variables/functions, PascalCase for components/types
- **Files:** kebab-case for file names (e.g., `review-list.tsx`)
- **Imports:** absolute imports via `@/` alias
- **Validation:** Zod schemas for all API input
- **Error handling:** Return proper HTTP status codes (400, 401, 404, 500)
- **Types:** No `any` — explicit TypeScript types everywhere

## File Structure
```
src/
├── app/
│   ├── api/          # Route handlers
│   ├── page.tsx      # Dashboard
│   ├── reviews/      # Review pages
│   └── repositories/ # Repo pages
├── components/       # Shared UI components
├── lib/
│   ├── analysis.ts   # Analysis engine (regex rules)
│   ├── db.ts         # Prisma client singleton
│   └── auth.ts       # API key middleware
└── types/            # Shared TypeScript types
```

## Testing Strategy
- **Unit tests:** Analysis engine, validation schemas
- **Integration tests:** API endpoints (using Next.js test helpers)
- **Target:** 80%+ coverage
- **Runner:** Vitest

## Auth Approach
- Simple API key in `x-api-key` header
- Middleware checks key on protected routes
- No OAuth/sessions (out of scope)

## Scope Boundaries (NOT included)
- No real-time WebSocket updates
- No GitHub OAuth login
- No team/user management
- No rule configuration UI (rules are hardcoded)
- No actual deployment (CI builds only)
- No AST parsing (regex-only analysis)

## MCP Integration
- GitHub MCP server configured in `.mcp.json`
- Uses `@modelcontextprotocol/server-github` with `GITHUB_TOKEN` env var
- Enables fetching PR file diffs when webhook fires (production use)
- In development, diff content is passed directly in the webhook payload

## Commands
- `npm run dev` — start dev server
- `npm test` — run tests
- `npm run test:coverage` — tests with coverage report
- `npm run lint` — ESLint
- `npm run build` — production build
- `npx prisma studio` — view database
