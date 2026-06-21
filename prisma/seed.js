const Database = require("better-sqlite3");
const { randomUUID } = require("crypto");
const path = require("path");

const db = new Database(path.join(__dirname, "..", "dev.db"));

function cuid() {
  return randomUUID().replace(/-/g, "").slice(0, 25);
}

// Clear
db.exec("DELETE FROM Finding");
db.exec("DELETE FROM Review");
db.exec("DELETE FROM Repository");

const now = new Date().toISOString();

// Repo 1
const repo1Id = cuid();
db.prepare("INSERT INTO Repository (id, name, webhookSecret, createdAt) VALUES (?, ?, ?, ?)").run(repo1Id, "acme/web-app", "whsec_test123", now);

const review1Id = cuid();
db.prepare("INSERT INTO Review (id, repoId, prNumber, prTitle, status, createdAt) VALUES (?, ?, ?, ?, ?, ?)").run(review1Id, repo1Id, 42, "Add user authentication", "completed", now);
db.prepare("INSERT INTO Finding (id, reviewId, file, line, severity, category, message) VALUES (?, ?, ?, ?, ?, ?, ?)").run(cuid(), review1Id, "src/auth.ts", 15, "high", "security", "Detected eval() usage");
db.prepare("INSERT INTO Finding (id, reviewId, file, line, severity, category, message) VALUES (?, ?, ?, ?, ?, ?, ?)").run(cuid(), review1Id, "src/db.ts", 8, "medium", "performance", "SELECT * detected - specify columns");

const review2Id = cuid();
db.prepare("INSERT INTO Review (id, repoId, prNumber, prTitle, status, createdAt) VALUES (?, ?, ?, ?, ?, ?)").run(review2Id, repo1Id, 43, "Refactor utils", "completed", now);
db.prepare("INSERT INTO Finding (id, reviewId, file, line, severity, category, message) VALUES (?, ?, ?, ?, ?, ?, ?)").run(cuid(), review2Id, "src/utils.js", 3, "low", "style", "Use const or let instead of var");

// Repo 2
const repo2Id = cuid();
db.prepare("INSERT INTO Repository (id, name, webhookSecret, createdAt) VALUES (?, ?, ?, ?)").run(repo2Id, "acme/api-service", "whsec_test456", now);

const review3Id = cuid();
db.prepare("INSERT INTO Review (id, repoId, prNumber, prTitle, status, createdAt) VALUES (?, ?, ?, ?, ?, ?)").run(review3Id, repo2Id, 10, "Add payment endpoint", "completed", now);
db.prepare("INSERT INTO Finding (id, reviewId, file, line, severity, category, message) VALUES (?, ?, ?, ?, ?, ?, ?)").run(cuid(), review3Id, "src/payments.ts", 22, "high", "security", "Hardcoded secret detected: password = admin123");

console.log("Seeded: acme/web-app, acme/api-service");
db.close();
