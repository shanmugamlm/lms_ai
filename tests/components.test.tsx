import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NavBar from "@/components/nav-bar";
import RepoList from "@/components/repo-list";
import ReviewList from "@/components/review-list";
import ReviewDetail from "@/components/review-detail";

describe("NavBar", () => {
  it("renders navigation links", () => {
    render(<NavBar />);
    expect(screen.getByText("CodeReview Bot")).toBeDefined();
    expect(screen.getByText("Dashboard")).toBeDefined();
    expect(screen.getByText("Repositories")).toBeDefined();
  });
});

describe("RepoList", () => {
  it("shows empty message when no repos", () => {
    render(<RepoList repos={[]} />);
    expect(screen.getByText("No repositories configured.")).toBeDefined();
  });

  it("renders repo names", () => {
    render(<RepoList repos={[{ id: "1", name: "acme/app", createdAt: "2024-01-01T00:00:00Z" }]} />);
    expect(screen.getByText("acme/app")).toBeDefined();
  });
});

describe("ReviewList", () => {
  it("shows empty message when no reviews", () => {
    render(<ReviewList reviews={[]} />);
    expect(screen.getByText("No reviews yet.")).toBeDefined();
  });

  it("renders review data", () => {
    render(
      <ReviewList reviews={[{
        id: "1", prNumber: 42, prTitle: "Fix bug", status: "completed",
        repoName: "acme/app", findingCount: 3, createdAt: "2024-01-01T00:00:00Z",
      }]} />
    );
    expect(screen.getByText(/Fix bug/)).toBeDefined();
  });
});

describe("ReviewDetail", () => {
  it("shows no issues message when findings empty", () => {
    render(
      <ReviewDetail review={{
        id: "1", prNumber: 10, prTitle: "Test PR", status: "completed",
        repoName: "acme/app", createdAt: "2024-01-01T00:00:00Z", findings: [],
      }} />
    );
    expect(screen.getByText("✓ No issues found")).toBeDefined();
  });

  it("renders findings table", () => {
    render(
      <ReviewDetail review={{
        id: "1", prNumber: 10, prTitle: "Test PR", status: "completed",
        repoName: "acme/app", createdAt: "2024-01-01T00:00:00Z",
        findings: [{ id: "f1", file: "a.ts", line: 5, severity: "high", category: "security", message: "eval detected" }],
      }} />
    );
    expect(screen.getByText("eval detected")).toBeDefined();
    expect(screen.getByText("a.ts")).toBeDefined();
  });
});
