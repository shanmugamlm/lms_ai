import { NextRequest, NextResponse } from "next/server";
import { z } from "zod/v4";
import { prisma } from "@/lib/db";
import { requireApiKey } from "@/lib/auth";

const createRepoSchema = z.object({
  name: z.string().min(1),
  webhookSecret: z.string().min(1),
});

export async function GET(req: NextRequest) {
  const authError = requireApiKey(req);
  if (authError) return authError;

  const repos = await prisma.repository.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(repos);
}

export async function POST(req: NextRequest) {
  const authError = requireApiKey(req);
  if (authError) return authError;

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  const parsed = createRepoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues }, { status: 400 });
  }

  const repo = await prisma.repository.create({ data: parsed.data });
  return NextResponse.json(repo, { status: 201 });
}
