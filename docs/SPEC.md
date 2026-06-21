# CodeReview Bot — Specification Document

## 1. Requirements

### User Stories

**US-1: Receive PR Webhook**
As a developer, I want the system to receive GitHub webhook events so that new PRs are automatically analyzed.
- **Acceptance Criteria:** POST to `/api/webhooks/github` with valid PR payload creates a Review and Finding records.

**US-2: View Review Dashboard**
As a developer, I want to see a list of all PR reviews so that I can track analysis results.
- **Acceptance Criteria:** Dashboard page shows all reviews with PR title, repo name, status, and finding count.

**US-3: View Review Findings**
As a developer, I want to drill into a review to see individual findings so that I can fix issues.
- **Acceptance Criteria:** Detail page shows all findings with file, line, severity, category, and message.

**US-4: Manage Repositories**
As a developer, I want to add repositories so that the system knows which repos to analyze.
- **Acceptance Criteria:** Can add a repo with name and webhook secret. Repos are listed on the repositories page.

**US-5: Protected Access**
As a developer, I want API routes protected by an API key so that only authorized users can access data.
- **Acceptance Criteria:** Requests without valid `x-api-key` header receive 401. Webhook endpoint is exempt (uses webhook secret verification).

---

## 2. Technical Design

### Data Model

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│ Repository  │       │   Review    │       │   Finding   │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │──┐    │ id (PK)     │──┐    │ id (PK)     │
│ name        │  └───>│ repoId (FK) │  └───>│ reviewId(FK)│
│ webhookSecret│      │ prNumber    │       │ file        │
│ createdAt   │       │ prTitle     │       │ line        │
└─────────────┘       │ status      │       │ severity    │
                      │ createdAt   │       │ category    │
                      └─────────────┘       │ message     │
                                            └─────────────┘
```

**Relationships:**
- Repository 1 → N Review
- Review 1 → N Finding

### API Contracts

| # | Method | Path | Auth | Request Body | Response |
|---|--------|------|------|--------------|----------|
| 1 | POST | `/api/webhooks/github` | Webhook secret | GitHub PR event payload | `{ reviewId }` |
| 2 | GET | `/api/reviews` | API key | — | `Review[]` with repo name + finding count |
| 3 | GET | `/api/reviews/[id]` | API key | — | `Review` with `findings: Finding[]` |
| 4 | GET | `/api/repositories` | API key | — | `Repository[]` |
| 5 | POST | `/api/repositories` | API key | `{ name, webhookSecret }` | `Repository` |

### Component Tree

```
App Layout
├── NavBar
├── Pages
│   ├── Dashboard (/) → ReviewList
│   ├── Review Detail (/reviews/[id]) → ReviewDetail
│   └── Repositories (/repositories) → RepoList + AddRepoForm
└── Shared
    └── Layout (nav wrapper)
```

**Components (5):**
1. `Layout` — nav bar + page shell
2. `ReviewList` — table of reviews with status badges
3. `ReviewDetail` — findings table for a single PR review
4. `RepoList` — list of configured repositories
5. `AddRepoForm` — form to add a new repository

### Analysis Engine

Three regex-based rules applied to PR diff content:

| Category | Rule | Pattern | Severity |
|----------|------|---------|----------|
| Security | Eval usage | `eval\(` | high |
| Security | Hardcoded secret | `(password\|secret\|api_key)\s*=\s*['"]` | high |
| Performance | Select all | `SELECT\s+\*` | medium |
| Style | Var usage | `\bvar\s+` | low |

---

## 3. Implementation Plan

| Phase | Layer | Tasks | Time |
|-------|-------|-------|------|
| 1 | Planning | CLAUDE.md, SPEC.md, project init | 30 min |
| 2.1 | Database | Prisma schema, migration, seed | 20 min |
| 2.2 | API | 5 endpoints + Zod validation + tests | 40 min |
| 2.3 | Frontend | 5 components + Tailwind styling | 40 min |
| 2.4 | Auth | API key middleware + protected routes | 15 min |
| 2.5 | MCP | .mcp.json + GitHub MCP config | 10 min |
| 2.6 | Tests | Coverage to 80%+ | 20 min |
| 3.1 | CI/CD | GitHub Actions workflow | 10 min |
| 3.2 | Security | Audit + fix findings | 15 min |
| 3.3 | Commands | 3 custom commands | 10 min |
| 3.4 | Docs | README, API.md, CLAUDE.md update | 10 min |

---

## 4. Scope Boundaries

### Explicitly NOT included:
- Real GitHub OAuth / NextAuth session management
- User accounts or team management
- Rule configuration UI (rules are hardcoded)
- AST-based code analysis (regex only)
- Real deployment (CI verifies build only)
- WebSocket / real-time updates
- Multi-organization support
- Comment posting back to GitHub PRs

### Future enhancements (not in MVP):
- Configurable rule severity levels
- GitHub App integration for auto-commenting
- Historical trend analysis
- Team dashboards

---

## 5. Success Criteria

### Rubric Cross-Reference

| Rubric Item | How Met | Verified By |
|---|---|---|
| 5+ API endpoints | 5 endpoints defined above | API tests pass |
| 3+ related tables | Repository → Review → Finding | `npx prisma studio` shows data |
| 5+ frontend components | Layout, ReviewList, ReviewDetail, RepoList, AddRepoForm | Pages render in browser |
| 80%+ test coverage | Vitest with coverage | `npm run test:coverage` report |
| CI/CD pipeline | `.github/workflows/ci.yml` | Workflow file committed |
| Security audit | `docs/SECURITY-AUDIT.md` with 3+ fixes | File exists with findings |
| MCP integration | `.mcp.json` with GitHub server | Config file present |
| Documentation | README.md + docs/API.md | Files exist with content |
| CLAUDE.md + commands | CLAUDE.md + `.claude/commands/` | Files exist |
| Specification document | This file (docs/SPEC.md) | 5 phases present |

### Definition of Done
- All API tests pass
- All pages render without errors
- Test coverage ≥ 80%
- Build succeeds (`npm run build`)
- Lint passes (`npm run lint`)
- Security audit completed with fixes applied
- All documentation files present and accurate
