import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getOrDemoUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const ALLOWED_AUDIO_TYPES = new Set(["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/mp4", "audio/x-m4a"]);

const EXT_MAP: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/wav": ".wav",
  "audio/x-wav": ".wav",
  "audio/mp4": ".m4a",
  "audio/x-m4a": ".m4a",
};

export async function POST(req: NextRequest) {
  try {
    const user = await getOrDemoUser();
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "image");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const isAudio = kind === "audio";
    const allowed = isAudio ? ALLOWED_AUDIO_TYPES : ALLOWED_IMAGE_TYPES;
    const maxBytes = isAudio ? 8 * 1024 * 1024 : 5 * 1024 * 1024;

    if (!allowed.has(file.type)) {
      return NextResponse.json(
        { error: isAudio ? "Please upload an MP3, M4A, or WAV audio file." : "Please upload a JPG, PNG, WebP, or AVIF image." },
        { status: 400 }
      );
    }
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: `File exceeds the ${isAudio ? "8 MB" : "5 MB"} limit.` },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = EXT_MAP[file.type] || (isAudio ? ".mp3" : ".webp");
    const fileName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;

    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      if (!supabase) {
        return NextResponse.json({ error: "Storage unavailable." }, { status: 500 });
      }
      const bucket = isAudio ? "invitations-audio" : "invitations-media";
      const objectPath = `${user.id}/${fileName}`;
      const { error } = await supabase.storage.from(bucket).upload(objectPath, buffer, {
        contentType: file.type,
        upsert: false,
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      const { data: pub } = supabase.storage.from(bucket).getPublicUrl(objectPath);
      return NextResponse.json({ url: pub.publicUrl, size: file.size, name: file.name });
    }

    if (process.env.VERCEL === "1") {
      return NextResponse.json({
        url: `data:${file.type};base64,${buffer.toString("base64")}`,
        size: file.size,
        name: file.name,
      });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", isAudio ? "audio" : "images");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);
    return NextResponse.json({
      url: `/uploads/${isAudio ? "audio" : "images"}/${fileName}`,
      size: file.size,
      name: file.name,
    });
  } catch (err) {
    if (err instanceof Error && err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
