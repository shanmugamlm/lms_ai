"use client";

import { useState } from "react";

export default function AddRepoForm({ onAdd }: { onAdd: () => void }) {
  const [name, setName] = useState("");
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/repositories", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": process.env.NEXT_PUBLIC_API_KEY ?? "" },
      body: JSON.stringify({ name, webhookSecret: secret }),
    });

    setLoading(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error?.[0]?.message ?? "Failed to add repository");
      return;
    }

    setName("");
    setSecret("");
    onAdd();
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded p-4 space-y-3">
      <h3 className="font-semibold">Add Repository</h3>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <input
        type="text"
        placeholder="owner/repo"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border rounded px-3 py-2 text-sm"
        required
      />
      <input
        type="text"
        placeholder="Webhook secret"
        value={secret}
        onChange={(e) => setSecret(e.target.value)}
        className="w-full border rounded px-3 py-2 text-sm"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Repository"}
      </button>
    </form>
  );
}
