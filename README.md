# CodeReview Bot

AI-Powered PR Review Assistant that receives GitHub webhook events and runs automated code analysis (security, performance, style).

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Create database and seed
npx prisma migrate dev
npx prisma db seed

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the review dashboard with seed data.

## Architecture

```
codereview-bot/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── webhooks/github/   POST — receive PR events
│   │   │   ├── reviews/           GET — list reviews
│   │   │   ├── reviews/[id]/      GET — review detail
│   │   │   └── repositories/     GET/POST — manage repos
│   │   ├── page.tsx               Dashboard
│   │   ├── reviews/[id]/page.tsx  Review detail page
│   │   └── repositories/page.tsx  Repo management
│   ├── components/                5 React components
│   └── lib/
│       ├── analysis.ts            Regex-based code analysis
│       ├── auth.ts                API key middleware
│       └── db.ts                  Prisma client singleton
├── prisma/
│   ├── schema.prisma              3 tables: Repository, Review, Finding
│   └── seed.js                    Sample data
├── tests/                         21 tests, 100% line coverage
├── docs/
│   ├── SPEC.md                    5-phase specification
│   ├── API.md                     Endpoint documentation
│   └── SECURITY-AUDIT.md         Audit report
├── .github/workflows/ci.yml      CI/CD pipeline
├── .claude/commands/              3 custom commands
├── .mcp.json                      GitHub MCP integration
└── CLAUDE.md                      Project conventions
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm test` | Run all tests |
| `npm run test:coverage` | Tests with coverage report |
| `npm run build` | Production build |
| `npm run lint` | ESLint check |
| `npx prisma studio` | Browse database |

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** SQLite via Prisma 7 + better-sqlite3 adapter
- **Styling:** Tailwind CSS v4
- **Validation:** Zod v4
- **Testing:** Vitest + Testing Library
- **CI/CD:** GitHub Actions
