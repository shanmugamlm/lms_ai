import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import AddRepoForm from "@/components/add-repo-form";

afterEach(cleanup);

describe("AddRepoForm", () => {
  it("renders form fields", () => {
    render(<AddRepoForm onAdd={vi.fn()} />);
    expect(screen.getByPlaceholderText("owner/repo")).toBeDefined();
    expect(screen.getByPlaceholderText("Webhook secret")).toBeDefined();
    expect(screen.getByRole("button", { name: "Add Repository" })).toBeDefined();
  });

  it("submits form data", async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({}) });
    global.fetch = mockFetch;

    const onAdd = vi.fn();
    render(<AddRepoForm onAdd={onAdd} />);

    fireEvent.change(screen.getByPlaceholderText("owner/repo"), { target: { value: "test/repo" } });
    fireEvent.change(screen.getByPlaceholderText("Webhook secret"), { target: { value: "secret123" } });
    fireEvent.click(screen.getByRole("button", { name: "Add Repository" }));

    await vi.waitFor(() => {
      expect(mockFetch).toHaveBeenCalled();
    });
  });

  it("shows error on failed submission", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: [{ message: "Duplicate repo" }] }),
    });

    render(<AddRepoForm onAdd={vi.fn()} />);
    fireEvent.change(screen.getByPlaceholderText("owner/repo"), { target: { value: "dup/repo" } });
    fireEvent.change(screen.getByPlaceholderText("Webhook secret"), { target: { value: "s" } });
    fireEvent.click(screen.getByRole("button", { name: "Add Repository" }));

    await vi.waitFor(() => {
      expect(screen.getByText("Duplicate repo")).toBeDefined();
    });
  });
});
