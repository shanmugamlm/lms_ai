# Deploy Check

Run the following pre-deployment verification checklist:

1. Run `npm test` — all tests must pass
2. Run `npm run test:coverage` — verify 80%+ coverage
3. Run `npm run build` — production build must succeed
4. Run `npm audit --audit-level=high` — no high severity vulnerabilities
5. Check that `.env` has no hardcoded secrets committed to git
6. Verify `prisma migrate status` shows no pending migrations
7. Confirm all API endpoints return proper error codes (test with curl)

Report the status of each check as PASS or FAIL.
