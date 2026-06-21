import { describe, it, expect, vi, beforeEach } from "vitest";
import { requireApiKey } from "@/lib/auth";
import { NextRequest } from "next/server";

describe("requireApiKey", () => {
  beforeEach(() => {
    vi.stubEnv("API_KEY", "test-key-123");
  });

  it("returns null for valid API key", () => {
    const req = new NextRequest("http://localhost/api/test", {
      headers: { "x-api-key": "test-key-123" },
    });
    expect(requireApiKey(req)).toBeNull();
  });

  it("returns 401 for missing API key", () => {
    const req = new NextRequest("http://localhost/api/test");
    const res = requireApiKey(req);
    expect(res?.status).toBe(401);
  });

  it("returns 401 for invalid API key", () => {
    const req = new NextRequest("http://localhost/api/test", {
      headers: { "x-api-key": "wrong-key" },
    });
    const res = requireApiKey(req);
    expect(res?.status).toBe(401);
  });
});
