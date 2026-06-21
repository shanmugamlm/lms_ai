"use client";

import { useEffect, useState } from "react";
import RepoList from "@/components/repo-list";
import AddRepoForm from "@/components/add-repo-form";

interface Repository {
  id: string;
  name: string;
  createdAt: string;
}

export default function RepositoriesPage() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchRepos() {
    setLoading(true);
    const res = await fetch("/api/repositories", { headers: { "x-api-key": process.env.NEXT_PUBLIC_API_KEY ?? "" } });
    if (res.ok) setRepos(await res.json());
    setLoading(false);
  }

  useEffect(() => { fetchRepos(); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Repositories</h1>
      {loading ? <p className="text-gray-500">Loading...</p> : <RepoList repos={repos} />}
      <AddRepoForm onAdd={fetchRepos} />
    </div>
  );
}
