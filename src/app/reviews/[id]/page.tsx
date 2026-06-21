import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import ReviewDetail from "@/components/review-detail";

export const dynamic = "force-dynamic";

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const review = await prisma.review.findUnique({
    where: { id },
    include: { repo: true, findings: true },
  });

  if (!review) notFound();

  return (
    <ReviewDetail
      review={{
        id: review.id,
        prNumber: review.prNumber,
        prTitle: review.prTitle,
        status: review.status,
        repoName: review.repo.name,
        createdAt: review.createdAt.toISOString(),
        findings: review.findings,
      }}
    />
  );
}
