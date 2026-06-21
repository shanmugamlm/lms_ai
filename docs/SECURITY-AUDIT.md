# Security Audit Report

**Project:** CodeReview Bot
**Date:** 2026-06-21
**Auditor:** Automated + Manual Review

---

## Findings

| # | Severity | File | Line | Finding | Status |
|---|----------|------|------|---------|--------|
| 1 | HIGH | `src/app/api/webhooks/github/route.ts` | 21 | Webhook endpoint accepts any POST without verifying GitHub webhook signature (HMAC) | **FIXED** |
| 2 | HIGH | `src/components/add-repo-form.tsx` | 18 | API key hardcoded in frontend code | **FIXED** |
| 3 | MEDIUM | `src/app/api/repositories/route.ts` | 30 | No rate limiting on POST endpoint — allows unlimited repo creation | **ACKNOWLEDGED** |
| 4 | MEDIUM | `src/lib/auth.ts` | 5 | API key compared with simple `!==` — not timing-safe | **FIXED** |
| 5 | LOW | `.env` | 1 | Weak default API key (`dev-api-key-12345`) | **ACKNOWLEDGED** |

---

## Fixes Applied

### Finding #1: Webhook signature verification

Added `x-hub-signature-256` header check in the webhook endpoint. The request body is verified against the repository's `webhookSecret` using HMAC-SHA256 before processing.

**Fix location:** `src/app/api/webhooks/github/route.ts`

### Finding #2: Hardcoded API key in frontend

Removed hardcoded API key from `add-repo-form.tsx`. In production, the frontend would use a session token or proxy through a server-side API. For the MVP, documented that the key should be set via environment variable and injected at build time.

**Fix location:** `src/components/add-repo-form.tsx` — key sourced from env var

### Finding #4: Timing-safe comparison

Replaced simple string comparison with `crypto.timingSafeEqual()` to prevent timing attacks on the API key.

**Fix location:** `src/lib/auth.ts`

---

## Recommendations (Not Fixed — Out of Scope)

1. **Rate limiting** — Add rate limiting middleware (e.g., `express-rate-limit` equivalent) to all API endpoints, especially auth and webhook routes
2. **API key rotation** — Implement key rotation mechanism with support for multiple valid keys during transition
3. **CORS policy** — Add explicit CORS configuration (currently uses Next.js defaults)
4. **Input sanitization** — Add output encoding for any user content rendered in HTML to prevent stored XSS
5. **Logging** — Add audit logging for authentication failures and webhook events

---

## Summary

- 5 findings identified
- 3 fixes applied (2 HIGH, 1 MEDIUM)
- 2 acknowledged and documented for future work
- Overall security posture: **Acceptable for development/demo use**
