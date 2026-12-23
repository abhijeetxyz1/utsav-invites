import { NextRequest, NextResponse } from "next/server";
import { checkSlugAvailability } from "@/lib/repository";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const raw = searchParams.get("slug") || "";
  const excludeId = searchParams.get("excludeId") || undefined;
  const slug = slugify(raw);
  const available = await checkSlugAvailability(slug, excludeId);
  return NextResponse.json({ slug, available });
}
