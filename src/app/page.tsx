import { prisma } from "@/lib/db";
import ReviewList from "@/components/review-list";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const reviews = await prisma.review.findMany({
    include: { repo: true, _count: { select: { findings: true } } },
    orderBy: { createdAt: "desc" },
  });

  const data = reviews.map((r) => ({
    id: r.id,
    prNumber: r.prNumber,
    prTitle: r.prTitle,
    status: r.status,
    repoName: r.repo.name,
    findingCount: r._count.findings,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Review Dashboard</h1>
      <ReviewList reviews={data} />
    </div>
  );
}
