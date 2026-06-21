interface Finding {
  id: string;
  file: string;
  line: number;
  severity: string;
  category: string;
  message: string;
}

interface ReviewData {
  id: string;
  prNumber: number;
  prTitle: string;
  status: string;
  repoName: string;
  createdAt: string;
  findings: Finding[];
}

const severityColor: Record<string, string> = {
  high: "bg-red-100 text-red-800",
  medium: "bg-yellow-100 text-yellow-800",
  low: "bg-blue-100 text-blue-800",
};

export default function ReviewDetail({ review }: { review: ReviewData }) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">#{review.prNumber} {review.prTitle}</h1>
      <p className="text-sm text-gray-500 mb-6">{review.repoName} · {new Date(review.createdAt).toLocaleDateString()}</p>

      {review.findings.length === 0 ? (
        <p className="text-green-600 font-medium">✓ No issues found</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left text-sm text-gray-600">
              <th className="py-2">Severity</th>
              <th className="py-2">Category</th>
              <th className="py-2">File</th>
              <th className="py-2">Line</th>
              <th className="py-2">Message</th>
            </tr>
          </thead>
          <tbody>
            {review.findings.map((f) => (
              <tr key={f.id} className="border-b">
                <td className="py-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${severityColor[f.severity] ?? ""}`}>{f.severity}</span>
                </td>
                <td className="py-2 text-sm">{f.category}</td>
                <td className="py-2 text-sm font-mono">{f.file}</td>
                <td className="py-2 text-sm">{f.line}</td>
                <td className="py-2 text-sm">{f.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
