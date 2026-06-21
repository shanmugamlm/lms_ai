import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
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
  const body = await req.text();

  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = webhookSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }

  const { number, pull_request, repository, files } = parsed.data;

  const repo = await prisma.repository.findUnique({ where: { name: repository.full_name } });
  if (!repo) {
    return NextResponse.json({ error: "Repository not configured" }, { status: 404 });
  }

  // Verify webhook signature if present
  const signature = req.headers.get("x-hub-signature-256");
  if (signature) {
    const expected = "sha256=" + createHmac("sha256", repo.webhookSecret).update(body).digest("hex");
    if (signature !== expected) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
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
