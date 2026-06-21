# API Documentation

Base URL: `http://localhost:3000`

All protected endpoints require the `x-api-key` header.

---

## POST /api/webhooks/github

Receive GitHub PR webhook events. Analyzes PR diff for security, performance, and style issues.

**Auth:** Webhook signature (`x-hub-signature-256` header, optional)

**Request:**
```json
{
  "action": "opened",
  "number": 42,
  "pull_request": { "title": "Add new feature" },
  "repository": { "full_name": "acme/web-app" },
  "files": [
    { "filename": "src/index.ts", "content": "eval('code')" }
  ]
}
```

**Response (201):**
```json
{ "reviewId": "clx...", "findingCount": 1 }
```

**Errors:** 400 (invalid JSON/schema), 404 (repo not configured), 401 (invalid signature)

---

## GET /api/reviews

List all PR reviews with finding count.

**Auth:** `x-api-key` header required

**Response (200):**
```json
[
  {
    "id": "clx...",
    "prNumber": 42,
    "prTitle": "Add new feature",
    "status": "completed",
    "repoName": "acme/web-app",
    "findingCount": 3,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

## GET /api/reviews/:id

Get a single review with all findings.

**Auth:** `x-api-key` header required

**Response (200):**
```json
{
  "id": "clx...",
  "prNumber": 42,
  "prTitle": "Add new feature",
  "status": "completed",
  "repoName": "acme/web-app",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "findings": [
    {
      "id": "clf...",
      "file": "src/index.ts",
      "line": 1,
      "severity": "high",
      "category": "security",
      "message": "Detected eval() usage — potential code injection"
    }
  ]
}
```

**Errors:** 401 (unauthorized), 404 (not found)

---

## GET /api/repositories

List configured repositories.

**Auth:** `x-api-key` header required

**Response (200):**
```json
[
  { "id": "clx...", "name": "acme/web-app", "webhookSecret": "whsec_...", "createdAt": "..." }
]
```

---

## POST /api/repositories

Add a new repository.

**Auth:** `x-api-key` header required

**Request:**
```json
{ "name": "owner/repo", "webhookSecret": "your-webhook-secret" }
```

**Response (201):**
```json
{ "id": "clx...", "name": "owner/repo", "webhookSecret": "...", "createdAt": "..." }
```

**Errors:** 400 (validation failed), 401 (unauthorized)
