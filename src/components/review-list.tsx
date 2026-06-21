import Link from "next/link";

interface Review {
  id: string;
  prNumber: number;
  prTitle: string;
  status: string;
  repoName: string;
  findingCount: number;
  createdAt: string;
}

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-gray-500 py-8 text-center">No reviews yet.</p>;
  }

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b text-left text-sm text-gray-600">
          <th className="py-2">PR</th>
          <th className="py-2">Repository</th>
          <th className="py-2">Findings</th>
          <th className="py-2">Status</th>
          <th className="py-2">Date</th>
        </tr>
      </thead>
      <tbody>
        {reviews.map((r) => (
          <tr key={r.id} className="border-b hover:bg-gray-50">
            <td className="py-2">
              <Link href={`/reviews/${r.id}`} className="text-blue-600 hover:underline">
                #{r.prNumber} {r.prTitle}
              </Link>
            </td>
            <td className="py-2 text-sm text-gray-600">{r.repoName}</td>
            <td className="py-2">
              <span className={`px-2 py-0.5 rounded text-xs ${r.findingCount > 0 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                {r.findingCount}
              </span>
            </td>
            <td className="py-2 text-sm">{r.status}</td>
            <td className="py-2 text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
