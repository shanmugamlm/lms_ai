import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireApiKey } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const authError = requireApiKey(req);
  if (authError) return authError;

  const reviews = await prisma.review.findMany({
    include: { repo: true, _count: { select: { findings: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(
    reviews.map((r) => ({
      id: r.id,
      prNumber: r.prNumber,
      prTitle: r.prTitle,
      status: r.status,
      repoName: r.repo.name,
      findingCount: r._count.findings,
      createdAt: r.createdAt,
    }))
  );
}
