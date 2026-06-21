import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireApiKey } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authError = requireApiKey(req);
  if (authError) return authError;

  const { id } = await params;
  const review = await prisma.review.findUnique({
    where: { id },
    include: { repo: true, findings: true },
  });

  if (!review) {
    return NextResponse.json({ error: "Review not found" }, { status: 404 });
  }

  return NextResponse.json({
    id: review.id,
    prNumber: review.prNumber,
    prTitle: review.prTitle,
    status: review.status,
    repoName: review.repo.name,
    createdAt: review.createdAt,
    findings: review.findings,
  });
}
