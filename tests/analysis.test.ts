import { describe, it, expect } from "vitest";
import { analyzeDiff } from "@/lib/analysis";

describe("analyzeDiff", () => {
  it("detects eval() usage", () => {
    const findings = analyzeDiff([{ filename: "test.js", content: "const x = eval('code')" }]);
    expect(findings).toHaveLength(1);
    expect(findings[0].category).toBe("security");
    expect(findings[0].severity).toBe("high");
  });

  it("detects hardcoded secrets", () => {
    const findings = analyzeDiff([{ filename: "config.ts", content: "const password = 'admin123'" }]);
    expect(findings).toHaveLength(1);
    expect(findings[0].category).toBe("security");
  });

  it("detects SELECT *", () => {
    const findings = analyzeDiff([{ filename: "query.ts", content: "db.query('SELECT * FROM users')" }]);
    expect(findings).toHaveLength(1);
    expect(findings[0].category).toBe("performance");
    expect(findings[0].severity).toBe("medium");
  });

  it("detects var usage", () => {
    const findings = analyzeDiff([{ filename: "old.js", content: "var x = 1;" }]);
    expect(findings).toHaveLength(1);
    expect(findings[0].category).toBe("style");
    expect(findings[0].severity).toBe("low");
  });

  it("returns empty array for clean code", () => {
    const findings = analyzeDiff([{ filename: "clean.ts", content: "const x = 1;\nconst y = 2;" }]);
    expect(findings).toHaveLength(0);
  });

  it("reports correct file and line number", () => {
    const findings = analyzeDiff([{ filename: "app.js", content: "const x = 1;\neval('bad')" }]);
    expect(findings[0].file).toBe("app.js");
    expect(findings[0].line).toBe(2);
  });

  it("handles multiple files", () => {
    const findings = analyzeDiff([
      { filename: "a.js", content: "eval('x')" },
      { filename: "b.js", content: "var y = 1;" },
    ]);
    expect(findings).toHaveLength(2);
  });

  it("detects multiple findings in same file", () => {
    const findings = analyzeDiff([{ filename: "bad.js", content: "eval('x');\nvar y = 1;" }]);
    expect(findings).toHaveLength(2);
  });
});
