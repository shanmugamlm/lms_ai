interface Repository {
  id: string;
  name: string;
  createdAt: string;
}

export default function RepoList({ repos }: { repos: Repository[] }) {
  if (repos.length === 0) {
    return <p className="text-gray-500 py-8 text-center">No repositories configured.</p>;
  }

  return (
    <ul className="divide-y">
      {repos.map((r) => (
        <li key={r.id} className="py-3 flex justify-between items-center">
          <span className="font-mono">{r.name}</span>
          <span className="text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</span>
        </li>
      ))}
    </ul>
  );
}
