# Security Scan

Run a security audit on the codebase. Check every API endpoint for:

1. Missing input validation (all request bodies must use Zod schemas)
2. Authentication gaps (protected routes must call `requireApiKey`)
3. Injection vulnerabilities (check for raw SQL, unsanitized user input in templates)
4. Hardcoded secrets (grep for password, secret, api_key, token literals)
5. Missing error handling (all async operations should have try/catch or .catch())
6. CORS/CSRF exposure

For each finding, report: severity (HIGH/MEDIUM/LOW), file, line, description, and recommended fix.
