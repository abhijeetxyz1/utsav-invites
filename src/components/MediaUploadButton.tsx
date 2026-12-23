"use client";

import { useRef, useState } from "react";
import { Loader2, Music2, Upload } from "lucide-react";
import { compressImage, formatBytes } from "@/lib/image-compress";
import { cn } from "@/lib/utils";

interface MediaUploadButtonProps {
  kind: "image" | "audio";
  label?: string;
  onUploaded: (url: string, meta?: { name?: string; savedPercent?: number }) => void;
  className?: string;
}

export function MediaUploadButton({
  kind,
  label,
  onUploaded,
  className,
}: MediaUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;
    setError("");
    setStatus("");
    setUploading(true);

    try {
      let uploadFile = rawFile;
      let savedPercent = 0;

      if (kind === "image") {
        setStatus("Compressing...");
        const compressed = await compressImage(rawFile, { maxDimension: 1280, quality: 0.82 });
        uploadFile = compressed.file;
        savedPercent = compressed.savedPercent;
        setStatus(
          savedPercent > 0
            ? `Saved ${savedPercent}% (${formatBytes(compressed.compressedBytes)})`
            : "Uploading..."
        );
      } else {
        setStatus("Uploading audio...");
      }

      const fd = new FormData();
      fd.append("file", uploadFile);
      fd.append("kind", kind);

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        setStatus("");
        return;
      }
      onUploaded(data.url, { name: rawFile.name, savedPercent });
      setStatus(
        savedPercent > 0
          ? `Uploaded • ${savedPercent}% smaller`
          : `Uploaded (${formatBytes(uploadFile.size)})`
      );
    } catch {
      setError("Could not process file. Please try another.");
      setStatus("");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-1">
      <input
        ref={inputRef}
        type="file"
        accept={kind === "image" ? "image/jpeg,image/png,image/webp,image/avif" : "audio/mpeg,audio/mp3,audio/mp4,audio/wav,.mp3,.m4a,.wav"}
        onChange={handleFile}
        className="sr-only"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "min-h-[42px] px-4 rounded-xl border border-[#D4C4B4] bg-[#FBF7F2] hover:bg-[#F3EAE0] text-xs font-semibold text-[#3C2F2B] inline-flex items-center gap-2 transition cursor-pointer disabled:opacity-60",
          className
        )}
      >
        {uploading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : kind === "audio" ? (
          <Music2 className="w-3.5 h-3.5 text-[#5E1722]" />
        ) : (
          <Upload className="w-3.5 h-3.5 text-[#5E1722]" />
        )}
        <span>{label || (kind === "audio" ? "Upload MP3" : "Upload Photo")}</span>
      </button>
      {status && !error && <p className="text-[11px] text-emerald-700 font-medium">{status}</p>}
      {error && (
        <p role="alert" className="text-[11px] text-red-700 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
