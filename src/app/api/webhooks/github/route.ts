import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { prisma } from "@/lib/db";
import { analyzeDiff } from "@/lib/analysis";

const webhookSchema = z.object({
  action: z.string(),
  number: z.number(),
  pull_request: z.object({
    title: z.string(),
  }),
  repository: z.object({
    full_name: z.string(),
  }),
  files: z.array(z.object({
    filename: z.string(),
    content: z.string(),
  })).optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  const parsed = webhookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }

  const { number, pull_request, repository, files } = parsed.data;

  const repo = await prisma.repository.findUnique({ where: { name: repository.full_name } });
  if (!repo) {
    return NextResponse.json({ error: "Repository not configured" }, { status: 404 });
  }

  const findings = analyzeDiff(files ?? []);

  const review = await prisma.review.create({
    data: {
      repoId: repo.id,
      prNumber: number,
      prTitle: pull_request.title,
      status: "completed",
      findings: { create: findings },
    },
  });

  return NextResponse.json({ reviewId: review.id, findingCount: findings.length }, { status: 201 });
}
