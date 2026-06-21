export interface AnalysisFinding {
  file: string;
  line: number;
  severity: "high" | "medium" | "low";
  category: "security" | "performance" | "style";
  message: string;
}

interface Rule {
  pattern: RegExp;
  severity: "high" | "medium" | "low";
  category: "security" | "performance" | "style";
  message: string;
}

const rules: Rule[] = [
  { pattern: /eval\s*\(/, severity: "high", category: "security", message: "Detected eval() usage — potential code injection" },
  { pattern: /(password|secret|api_key)\s*=\s*['"]/, severity: "high", category: "security", message: "Hardcoded secret detected" },
  { pattern: /SELECT\s+\*/i, severity: "medium", category: "performance", message: "SELECT * detected — specify columns explicitly" },
  { pattern: /\bvar\s+/, severity: "low", category: "style", message: "Use 'const' or 'let' instead of 'var'" },
];

export function analyzeDiff(files: { filename: string; content: string }[]): AnalysisFinding[] {
  const findings: AnalysisFinding[] = [];
  for (const file of files) {
    const lines = file.content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      for (const rule of rules) {
        if (rule.pattern.test(lines[i])) {
          findings.push({
            file: file.filename,
            line: i + 1,
            severity: rule.severity,
            category: rule.category,
            message: rule.message,
          });
        }
      }
    }
  }
  return findings;
}
